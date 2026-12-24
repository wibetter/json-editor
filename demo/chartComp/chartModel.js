/**
 * 根据当前配置生成圆环图和明细表共同使用的数据。
 * 这一层只读取传入的 JSON 和 Schema，所有分组、排序和汇总都在新建的集合上完成。
 * 与 React 和 DOM 分离后，测试可以直接用一组配置验证图表计算结果。
 */
const { schemaData, metrics } = require('./schemaData');

// 源码编辑可能带来缺失字段或数字字符串。圆环图只接受有限的正值，其余数值按零计。
const list = (value) => (Array.isArray(value) ? value : []);
const text = (value) => (typeof value === 'string' ? value.trim() : '');
const number = (value) => {
  const n = typeof value === 'string' ? Number(value) : value;
  return Number.isFinite(n) && n > 0 ? n : 0;
};

/** 指定精度时保留固定小数位，未指定时最多保留两位，避免给整数合计额外补零。 */
function format(value, precision) {
  return value.toLocaleString('zh-CN', {
    minimumFractionDigits: precision ?? 0,
    maximumFractionDigits: precision ?? 2,
  });
}

/**
 * 先把筛选条件转换为集合，再用返回的函数检查每一行，避免按行反复遍历选项。
 * 地区级联保存路径，例如 ['east', 'hangzhou']。只选大区时包含其下所有城市。
 * 渠道多选可保存选项值或带 label 的对象。集合同时收录值和中文标签，
 * 因而能匹配样例中的「小程序」和接口数据中可能使用的 mini。
 */
function matchesFilters(filters, fields) {
  const regions = list(fields?.region?.options);
  const channels = list(fields?.channels?.options);
  const [area, city] = list(filters?.region);
  const children = list(regions.find((item) => item?.value === area)?.children);
  const cities = city
    ? children.filter((item) => item?.value === city)
    : children;
  const allowedCities = new Set(
    cities.flatMap((item) => [item?.label, item?.value]),
  );
  const allowedChannels = new Set(
    list(filters?.channels).flatMap((item) => {
      const value = item?.value ?? item;
      const label = channels.find((channel) => channel?.value === value)?.label;
      return [value, item?.label, label].filter(Boolean);
    }),
  );
  // 地区与渠道同时生效。空条件表示不限制该项，「全部地区」也跳过地区过滤。
  return (row) =>
    (!area || area === 'all' || allowedCities.has(row.name)) &&
    (!allowedChannels.size || allowedChannels.has(row.channel));
}

/**
 * 读取 data.rows，先筛选再按选中的维度分组，最后计算占比和显示顺序。
 * 例如按渠道分组时，上海和深圳的「网站」行汇入同一扇区。
 * 返回的 total 是主指标合计，totals 和各组的 sums 按字段名保存所有展示指标。
 */
function chartModel(config, schema = schemaData) {
  const data = config?.data ?? {};
  const props = config?.props ?? {};
  const fields = schema?.properties?.data?.properties;
  const dimension = text(data.xfield_x) || 'name';
  const dimensionLabel =
    dimension === 'name'
      ? '地区'
      : text(
          list(fields?.xfield_x?.options).find(
            (item) => item?.value === dimension,
          )?.label,
        ) || dimension;
  // 已知指标带单位。用户在 SchemaEditor 中新增指标时，优先采用新选项的文案。
  const key = text(data.field_y) || 'pv';
  const metric = metrics.find((item) => item.value === key) || {
    value: key,
    label:
      text(
        list(fields?.field_y?.options).find((item) => item?.value === key)
          ?.label,
      ) || key,
    unit: '',
  };
  // 主指标已经用在圆环和明细首列。即使多选中包含它，也只统计一次。
  const comparison = metrics.filter(
    (item) =>
      item.value !== key &&
      list(data.comparison).some(
        (choice) => (choice?.value ?? choice) === item.value,
      ),
  );
  const columns = [metric, ...comparison];
  const rows = list(data.rows)
    .filter((row) => row && typeof row === 'object')
    .filter(matchesFilters(data.filters, fields?.filters?.properties));
  // 一次遍历同时更新分组和全局合计。Map 保留各分组在筛选结果中首次出现的顺序。
  const totals = new Map(columns.map(({ value }) => [value, 0]));
  const groups = new Map();
  for (const row of rows) {
    const name = text(row[dimension]) || '未命名';
    if (!groups.has(name)) {
      groups.set(name, {
        name,
        labels: new Set(),
        sums: new Map(columns.map(({ value }) => [value, 0])),
      });
    }
    const group = groups.get(name);
    // 当图例字段和分组维度不同时，一个分组可能对应多个名称。去重后再拼成图例文字。
    group.labels.add(text(row[text(props.legend) || dimension]) || name);
    for (const { value } of columns) {
      const amount = number(row[value]);
      totals.set(value, totals.get(value) + amount);
      group.sums.set(value, group.sums.get(value) + amount);
    }
  }
  const total = totals.get(key);
  // 精度与表单的 0 到 4 位限制保持一致。保留原始 ratio 绘图，只对展示文字舍入。
  const precision = Math.min(4, Math.floor(number(props.precision ?? 1)));
  const slices = Array.from(
    groups.values(),
    ({ name, labels, sums }, index) => {
      const value = sums.get(key);
      const ratio = total ? value / total : 0;
      return {
        index,
        name,
        label: Array.from(labels).join(' / '),
        sums,
        value,
        ratio,
        percent: format(ratio * 100, precision) + '%',
        formatted: format(value, precision),
      };
    },
  );
  // 排序只改变预览顺序，原始行和用于配色的 index 保持不变。
  if (props.sort === 'asc') slices.sort((a, b) => a.value - b.value);
  if (props.sort === 'desc') slices.sort((a, b) => b.value - a.value);
  return {
    title: text(props.content?.title) || dimensionLabel + metric.label + '分布',
    metric,
    comparison,
    columns,
    dimensionLabel,
    totals,
    total,
    slices,
  };
}

module.exports = { chartModel, format };
