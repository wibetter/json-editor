const { initialSchema, metrics } = require('./chartConfig');

const list = (value) => (Array.isArray(value) ? value : []);
const text = (value) => (typeof value === 'string' ? value.trim() : '');
const number = (value) => {
  const n = typeof value === 'string' ? Number(value) : value;
  return Number.isFinite(n) && n > 0 ? n : 0;
};

function format(value, precision) {
  return value.toLocaleString('zh-CN', {
    minimumFractionDigits: precision ?? 0,
    maximumFractionDigits: precision ?? 2,
  });
}

// 级联和多选控件保存选项值，样例行保存中文标签。筛选时同时接受这两种写法。
function matchesFilters(filters, fields) {
  const regions = list(fields?.region?.options);
  const channels = list(fields?.channels?.options);
  const [area, city] = list(filters?.region);
  const children = list(regions.find((item) => item?.value === area)?.children);
  const cities = city ? children.filter((item) => item?.value === city) : children;
  const allowedCities = new Set(cities.flatMap((item) => [item?.label, item?.value]));
  const allowedChannels = new Set(
    list(filters?.channels).flatMap((item) => {
      const value = item?.value ?? item;
      const label = channels.find((channel) => channel?.value === value)?.label;
      return [value, item?.label, label].filter(Boolean);
    }),
  );
  return (row) =>
    (!area || area === 'all' || allowedCities.has(row.name)) &&
    (!allowedChannels.size || allowedChannels.has(row.channel));
}

// 数据行是唯一数据源。图例、提示、图表和明细表共用这一次分组的结果。
function chartModel(config, schema = initialSchema) {
  const data = config?.data ?? {};
  const props = config?.props ?? {};
  const fields = schema?.properties?.data?.properties;
  const dimension = text(data.xfield_x) || 'name';
  const dimensionLabel =
    dimension === 'name'
      ? '地区'
      : text(list(fields?.xfield_x?.options).find((item) => item?.value === dimension)?.label) || dimension;
  const key = text(data.field_y) || 'pv';
  const metric = metrics.find((item) => item.value === key) || {
    value: key,
    label: text(list(fields?.field_y?.options).find((item) => item?.value === key)?.label) || key,
    unit: '',
  };
  const comparison = metrics.filter(
    (item) =>
      item.value !== key && list(data.comparison).some((choice) => (choice?.value ?? choice) === item.value),
  );
  const columns = [metric, ...comparison];
  const rows = list(data.rows)
    .filter((row) => row && typeof row === 'object')
    .filter(matchesFilters(data.filters, fields?.filters?.properties));
  const totals = new Map(columns.map(({ value }) => [value, 0]));
  const groups = new Map();
  for (const row of rows) {
    const name = text(row[dimension]) || '未命名';
    if (!groups.has(name)) {
      groups.set(name, { name, labels: new Set(), sums: new Map(columns.map(({ value }) => [value, 0])) });
    }
    const group = groups.get(name);
    group.labels.add(text(row[text(props.legend) || dimension]) || name);
    for (const { value } of columns) {
      const amount = number(row[value]);
      totals.set(value, totals.get(value) + amount);
      group.sums.set(value, group.sums.get(value) + amount);
    }
  }
  const total = totals.get(key);
  const precision = Math.min(4, Math.floor(number(props.precision ?? 1)));
  const slices = Array.from(groups.values(), ({ name, labels, sums }, index) => {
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
  });
  if (props.sort === 'asc') slices.sort((a, b) => a.value - b.value);
  if (props.sort === 'desc') slices.sort((a, b) => b.value - a.value);
  return {
    title: text(config?.content?.title) || dimensionLabel + metric.label + '分布',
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
