/**
 * 圆环图首次加载和「重置示例」共用的默认 JSON。
 * schema2json 依据 schemaData 补齐未显式提供的字段，如统计周期、图例位置和内径。
 * 下面仅列出示例需要回填的值。新增普通字段时，在 Schema 中设置默认值即可。
 */
const { schema2json } = require('@wibetter/json-utils');
const { schemaData, metrics } = require('./schemaData');

const jsonData = schema2json(schemaData, {
  data: {
    // 供「图表数据接口」控件展示请求配置。图表直接读取 rows，不会请求该地址。
    chartApi: {
      url: '/api/chart',
      method: 'get',
      dataType: 'json',
      headers: {},
      data: { limit: 20 },
    },
    // 初始主指标为浏览量，底部对比区域展示其余三个指标。
    comparison: metrics.filter(({ value }) => value !== 'pv'),
    filters: {
      region: ['all'],
      channels: [
        { label: '网站', value: 'web' },
        { label: '小程序', value: 'mini' },
        { label: '客户端', value: 'app' },
      ],
    },
    // 五个城市分布在三个渠道。切换到渠道维度时，同一渠道的各项指标相加。
    // 成交额 total 以万元为单位，和 schemaData 中的指标定义保持一致。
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
      {
        name: '北京',
        channel: '客户端',
        pv: 5120,
        uv: 1960,
        orders: 257,
        total: 15.8,
      },
      {
        name: '深圳',
        channel: '网站',
        pv: 4030,
        uv: 1530,
        orders: 196,
        total: 11.9,
      },
      {
        name: '广州',
        channel: '小程序',
        pv: 2890,
        uv: 1080,
        orders: 131,
        total: 8.7,
      },
    ],
  },
  // 为复合控件回填初始样式，表单和卡片预览都会使用这些值。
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
  // 两个动作以 sales 为目标，对应 editorOptions.js 中的销售卡片。
  // 模板保留为字符串，宿主应用可以在实际触发点击时再解析事件变量。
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

module.exports = { jsonData };
