const { TypeDataList, objClone, schema2json } = require('@wibetter/json-utils');

// 声明顺序就是设计树及表单中的显示顺序。仅固定顶层分组，组内字段仍可编辑。
function object(title, properties) {
  return {
    type: 'object',
    title,
    properties,
    propertyOrder: Object.keys(properties),
  };
}

const metrics = [
  { label: '浏览量', value: 'pv', unit: '次' },
  { label: '访客数', value: 'uv', unit: '人' },
  { label: '订单数', value: 'orders', unit: '单' },
  { label: '成交额', value: 'total', unit: '万元' },
];

const data = object('数据', {
  xfield_x: {
    type: 'select',
    title: '分组维度',
    options: [
      { label: '地区名称', value: 'name' },
      { label: '渠道', value: 'channel' },
    ],
    default: 'name',
  },
  field_y: {
    type: 'select',
    title: '统计指标',
    options: metrics.map(({ label, value }) => ({ label, value })),
    default: 'pv',
  },
  comparison: {
    type: 'input-table',
    title: '对比指标',
    description: '可搜索并选择多个指标，每项保存整行数据。',
    columns: [
      { name: 'label', label: '指标' },
      { name: 'value', label: '字段' },
      { name: 'unit', label: '单位' },
    ],
    options: metrics,
    multiple: true,
    showSearch: true,
  },
  filters: object('数据筛选', {
    region: {
      type: 'cascader',
      title: '所属地区',
      options: [
        { label: '全部地区', value: 'all' },
        {
          label: '华东',
          value: 'east',
          children: [
            { label: '上海', value: 'shanghai' },
            { label: '杭州', value: 'hangzhou' },
          ],
        },
        {
          label: '华北',
          value: 'north',
          children: [{ label: '北京', value: 'beijing' }],
        },
        {
          label: '华南',
          value: 'south',
          children: [
            { label: '广州', value: 'guangzhou' },
            { label: '深圳', value: 'shenzhen' },
          ],
        },
      ],
    },
    channels: {
      type: 'select',
      title: '统计渠道',
      placeholder: '全部渠道',
      multiple: true,
      withLabel: true,
      options: [
        { label: '网站', value: 'web' },
        { label: '小程序', value: 'mini' },
        { label: '客户端', value: 'app' },
      ],
    },
  }),
  rows: {
    type: 'array',
    title: '样例数据',
    description: '可新增、复制、移动或删除数据行。',
    items: object('地区', {
      name: { type: 'input', title: '地区名称', default: '新地区' },
      channel: { type: 'input', title: '渠道', default: '网站' },
      pv: { type: 'number', title: '浏览量', minimum: 0, default: 0 },
      uv: { type: 'number', title: '访客数', minimum: 0, default: 0 },
      orders: { type: 'number', title: '订单数', minimum: 0, default: 0 },
      total: {
        type: 'number',
        title: '成交额（万）',
        minimum: 0,
        precision: 2,
        step: 0.1,
        default: 0,
      },
    }),
  },
  chartApi: { ...TypeDataList.api, title: '图表数据接口' },
});

const props = object('属性', {
  showLegend: { type: 'boolean', title: '显示图例', default: true },
  legendAlign: {
    title: '图例位置',
    type: 'select',
    onShow: 'showLegend',
    options: [
      { label: '上', value: 'top' },
      { label: '右', value: 'right' },
      { label: '下', value: 'bottom' },
      { label: '左', value: 'left' },
    ],
    default: 'right',
  },
  legend: {
    type: 'input',
    title: '图例字段',
    default: '',
    placeholder: '跟随分组维度',
    description: '可填 name 或 channel。留空时显示分组维度。',
    onShow: 'showLegend',
  },
  labelMode: {
    type: 'radio',
    title: '标签内容',
    options: [
      { label: '数值', value: 'value' },
      { label: '百分比', value: 'percent' },
    ],
    default: 'percent',
  },
  precision: {
    type: 'number',
    title: '小数位数',
    minimum: 0,
    maximum: 4,
    precision: 0,
    step: 1,
    default: 1,
  },
  sort: {
    type: 'button-group-select',
    title: '扇区顺序',
    options: [
      { label: '原顺序', value: 'original' },
      { label: '升序', value: 'asc' },
      { label: '降序', value: 'desc' },
    ],
    default: 'original',
  },
  tooltipFields: {
    type: 'checkboxes',
    title: '提示框内容',
    options: [
      { label: '地区', value: 'name' },
      { label: '数值', value: 'value' },
      { label: '占比', value: 'percent' },
    ],
    default: ['name', 'percent'],
  },
  rating: {
    title: '图表评分',
    type: 'input-rate',
    default: 3,
    description: '对该图表进行评分',
    count: 5,
    allowHalf: true,
    allowClear: true,
    size: 'default',
    tooltips: '差,较差,一般,良好,优秀',
  },
  ratingFormula: {
    type: 'input-formula',
    title: '评分公式',
    default: "IF(rating >= 4, '推荐', '普通')",
  },
});

const schedule = object('时间', {
  reportDate: { type: 'date', title: '报表日期', default: '2026-06-30' },
  refreshAt: { type: 'time', title: '每日刷新', default: '08:30:00' },
  publishAt: {
    type: 'date-time',
    title: '发布时间',
    default: '2026-07-01 09:00',
  },
  period: {
    type: 'date-range',
    title: '统计日期范围',
    timeType: 'date',
    default: { rangeStart: '2026-06-01', rangeEnd: '2026-06-30' },
  },
  hours: {
    type: 'date-range',
    title: '每日查询时段',
    timeType: 'time',
    startKey: 'opensAt',
    endKey: 'closesAt',
    default: { opensAt: '09:00', closesAt: '18:00' },
  },
  campaign: {
    type: 'date-range',
    title: '活动起止时间',
    timeType: 'date-time',
    default: { rangeStart: '2026-06-18 10:00', rangeEnd: '2026-06-20 20:00' },
  },
});

const content = object('内容', {
  title: { type: 'input', title: '图表标题', default: '', placeholder: '根据分组维度和统计指标生成' },
  summary: {
    type: 'textarea',
    title: '图表摘要',
    default: '按地区汇总各渠道的访问情况。\n环形扇区表示各地区的占比。',
  },
  detailUrl: {
    type: 'url',
    title: '详情链接',
    default: 'https://example.com/reports/traffic',
  },
  cover: {
    type: 'input-image',
    title: '封面图片',
    accept: '.png,.jpg,.jpeg',
    default: '',
    description: '选择本地 PNG 或 JPEG 图片预览，图片仅保存在当前页面。',
  },
  notes: {
    type: 'text-editor',
    title: '报表说明',
    default: '<p><strong>统计说明</strong></p><p>同一访客在统计周期内只计一次。</p>',
  },
  footer: {
    type: 'htmlarea',
    title: '页脚 HTML',
    default: '<small>数据来源：渠道访问统计</small>',
  },
  formatter: {
    type: 'codearea',
    title: '标签格式化函数',
    description: '编辑器仅检查语法，示例页不会运行这段代码。',
    default: "function formatLabel(row) {\n  return row.name + ' · ' + row.pv + ' 次';\n}",
  },
  extra: {
    type: 'json',
    title: '扩展参数',
    default: {
      locale: 'zh-CN',
      animation: { duration: 500, easing: 'linear' },
    },
  },
});

// 宽和高各自持有独立的单位选项，修改一个字段不会影响另一个。
function dimension(title) {
  const field = objClone(TypeDataList.quantity);
  field.title = title;
  field.properties.unit.default = 288;
  field.properties.unit.maximum = 10000;
  return field;
}

const style = object('外观', {
  width: dimension('图形宽度'),
  height: dimension('图形高度'),
  innerRadius: {
    type: 'slider',
    title: '内径占比',
    minimum: 0,
    maximum: 0.9,
    step: 0.05,
    default: 0.69,
  },
  chartColor: {
    type: 'color',
    title: '图表颜色',
    default: 'var(--brand-color)',
  },
  paddingMargin: { ...TypeDataList['padding-margin'], title: '边距' },
  flexStyle: { ...TypeDataList['flex-style'] },
  textStyle: {
    type: 'text-style',
    title: '字体样式',
    default: { fontSize: 22, fontWeight: 'bold' },
  },
  border: { type: 'border', title: '边框样式', borderMode: 'theme' },
  borderRadius: { type: 'border-radius', title: '圆角样式', default: 20 },
  backgroundStyle: {
    type: 'background-style',
    title: '背景与阴影样式',
    styleMode: 'theme',
  },
});

const cmpEvent = object('事件', {
  onEvent: { type: 'event-action', title: '事件配置' },
});

const initialSchema = {
  ...object('circle 圆环图', {
    data,
    props,
    schedule,
    content,
    style,
    cmpEvent,
  }),
  name: 'circle',
  'ui-type': 'ui-materiel',
  'ui-name': 'AntV',
  'ui-framework': 'AntV',
};
for (const group of Object.values(initialSchema.properties)) group.isFixed = true;

// 简单字段沿用 Schema 默认值，接口、筛选条件、样例数据和事件演示业务值回填。
const initialJsonData = schema2json(initialSchema, {
  data: {
    chartApi: {
      url: '/api/chart',
      method: 'get',
      dataType: 'json',
      headers: {},
      data: { limit: 20 },
    },
    comparison: [metrics[1], metrics[2], metrics[3]],
    filters: {
      region: ['all'],
      channels: [
        { label: '网站', value: 'web' },
        { label: '小程序', value: 'mini' },
        { label: '客户端', value: 'app' },
      ],
    },
    rows: [
      {
        name: '上海',
        channel: '网站',
        pv: 8600,
        uv: 3210,
        orders: 426,
        total: 28.6,
      },
      {
        name: '杭州',
        channel: '小程序',
        pv: 6200,
        uv: 2350,
        orders: 318,
        total: 19.2,
      },
      { name: '北京', channel: '客户端', pv: 5120, uv: 1960, orders: 257, total: 15.8 },
      { name: '深圳', channel: '网站', pv: 4030, uv: 1530, orders: 196, total: 11.9 },
      { name: '广州', channel: '小程序', pv: 2890, uv: 1080, orders: 131, total: 8.7 },
    ],
  },
  style: {
    flexStyle: {
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
    },
    border: { border: '1px solid #e4e6ef' },
    backgroundStyle: {
      background: '#ffffff',
      boxShadow: '0 12px 36px 0 rgba(39, 43, 79, 0.08)',
    },
  },
  cmpEvent: {
    onEvent: {
      click: {
        actions: [
          {
            actionType: 'setValue',
            componentId: 'sales',
            args: {
              value: '${event.data.region} · 成交额 ${event.data.total} 万元',
            },
          },
          {
            actionType: 'highlight',
            componentId: 'sales',
            args: { active: true },
          },
        ],
      },
    },
  },
});

module.exports = { initialSchema, initialJsonData, metrics };
