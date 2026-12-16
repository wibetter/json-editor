import * as React from 'react';
import { Button, ColorPicker, Select, Switch } from 'antd';
import { TypeDataList } from '@wibetter/json-utils';
import './demo.scss';

const themeColors = [
  { name: '蓝色（默认）', value: '#1890ff' },
  { name: '紫色', value: '#722ed1' },
  { name: '绿色', value: '#08946b' },
  { name: '橙色', value: '#e86512' },
  { name: '玫红色', value: '#c92668' },
];

const initialSchema = {
  "type": "object",
  "name": "circle",
  "title": "circle 圆环图",
  "ui-type": "ui-materiel",
  "ui-name": "AntV",
  "ui-framework": "AntV",
  "properties": {
    "cmpEvent": {
      "type": "object",
      "title": "事件",
      "isFixed": true,
      "properties": {
        "onEvent": {
          "type": "event-action",
          "title": "事件配置"
        }
      },
      "propertyOrder": ["onEvent"]
    },
    "props": {
      "type": "object",
      "title": "属性",
      "isFixed": true,
      "properties": {
        "legendAlign": {
          "title": "图例位置",
          "type": "select",
          "options": [
            {
              "label": "上",
              "value": "top"
            },
            {
              "label": "右",
              "value": "right"
            },
            {
              "label": "下",
              "value": "bottom"
            },
            {
              "label": "左",
              "value": "left"
            }
          ],
          "default": "top",
          "readOnly": false,
          "isRequired": false,
          "multiple": false,
          "defaultActiveFirstOption": false,
          "withLabel": false,
          "showKey": false,
          "titleStyle": {}
        },
        "legend": {
          "title": "图例字段",
          "type": "input",
          "default": "type"
        },
        "rating": {
          "title": "图表评分",
          "type": "input-rate",
          "default": 3,
          "description": "对该图表进行评分",
          "count": 5,
          "allowHalf": true,
          "allowClear": true,
          "size": "default",
          "tooltips": "差,较差,一般,良好,优秀"
        },
        "ratingFormula": {
          "type": "input-formula",
          "title": "评分公式",
          "default": "IF(rating >= 4, '推荐', '普通')"
        }
      },
      "propertyOrder": [
        "legendAlign",
        "legend",
        "rating",
        "ratingFormula"
      ]
    },
    "style": {
      "type": "object",
      "title": "外观",
      "isFixed": true,
      "properties": {
        "width": {
          "type": "quantity",
          "title": "宽",
          "properties": {
            "unit": {
              "type": "number",
              "title": "单位数值",
              "default": 220,
              "minimum": 0,
              "maximum": "10000"
            },
            "quantity": {
              "type": "select",
              "default": "px",
              "options": [
                {
                  "label": "px",
                  "value": "px"
                },
                {
                  "label": "rem",
                  "value": "rem"
                },
                {
                  "label": "em",
                  "value": "em"
                },
                {
                  "label": "%",
                  "value": "%"
                }
              ],
              "title": "单位类型"
            }
          },
          "propertyOrder": [
            "unit",
            "quantity"
          ]
        },
        "height": {
          "type": "quantity",
          "title": "高",
          "properties": {
            "unit": {
              "type": "number",
              "title": "单位数值",
              "default": 220,
              "minimum": 0,
              "maximum": "10000"
            },
            "quantity": {
              "type": "select",
              "default": "px",
              "options": [
                {
                  "label": "px",
                  "value": "px"
                },
                {
                  "label": "rem",
                  "value": "rem"
                },
                {
                  "label": "em",
                  "value": "em"
                },
                {
                  "label": "%",
                  "value": "%"
                }
              ],
              "title": "单位类型"
            }
          },
          "propertyOrder": [
            "unit",
            "quantity"
          ]
        },
        "chartColor": { "type": "color", "title": "图表颜色", "default": "var(--brand-color)" },
        "paddingMargin": {
          ...TypeDataList['padding-margin'],
          "title": "边距"
        },
        "flexStyle": { ...TypeDataList['flex-style'] },
        "textStyle": { "type": "text-style", "title": "字体样式" },
        "border": { "type": "border", "title": "边框样式", "borderMode": "theme" },
        "borderRadius": { "type": "border-radius", "title": "圆角样式", "default": 0 },
        "backgroundStyle": { "type": "background-style", "title": "背景与阴影样式" }
      },
      "propertyOrder": [
        "width",
        "height",
        "chartColor",
        "paddingMargin",
        "flexStyle",
        "textStyle",
        "border",
        "borderRadius",
        "backgroundStyle"
      ]
    },
    "data": {
      "type": "object",
      "title": "数据",
      "isFixed": true,
      "properties": {
        "chartApi": { ...TypeDataList.api, "title": "图表数据接口" },
        "xfield_x": {
          "type": "select",
          "title": "x轴字段",
          "options": [
            {
              "label": "name",
              "value": "a"
            },
            {
              "label": "选项b",
              "value": "b"
            },
            {
              "label": "选项c",
              "value": "c"
            }
          ],
          "description": "",
          "readOnly": false,
          "isRequired": false,
          "multiple": false,
          "defaultActiveFirstOption": false,
          "withLabel": false,
          "default": "name",
          "showKey": false,
          "titleStyle": {}
        },
        "field_y": {
          "type": "select",
          "title": "y轴字段",
          "options": [
            {
              "label": "pv",
              "value": "a"
            },
            {
              "label": "uv",
              "value": "b"
            },
            {
              "label": "orders",
              "value": "c"
            }
          ],
          "description": "",
          "readOnly": false,
          "isRequired": false,
          "multiple": false,
          "defaultActiveFirstOption": false,
          "withLabel": false,
          "default": "pv",
          "showKey": false,
          "titleStyle": {}
        }
      },
      "propertyOrder": [
        "chartApi",
        "xfield_x",
        "field_y"
      ]
    }
  },
  "propertyOrder": [
    "data",
    "props",
    "style",
    "cmpEvent"
  ],
  "lastUpdateTime": 1777736615634
};

const initialJsonData = {
  // 「事件 / 事件配置」对应 cmpEvent.onEvent。示例按顺序配置内置动作和组件特性动作，
  // 可直接在面板编辑或排序。删除最后一条事件后，onChange 会把空对象写回此路径。
  cmpEvent: {
    onEvent: {
      click: {
        actions: [
          {
            actionType: 'setValue',
            componentId: 'sales',
            args: { value: '${event.data.region} · 成交额 ${event.data.total} 万元' },
          },
          { actionType: 'highlight', componentId: 'sales', args: { active: true } },
        ],
      },
    },
  },
  data: {
    chartApi: { url: '/api/chart', method: 'get', dataType: 'json' },
  },
  props: {
    legendAlign: 'top',
    legend: 'type',
    rating: 3,
  },
  style: {
    flexStyle: { flexDirection: 'column', justifyContent: 'center', alignItems: 'center' },
    border: { border: '2px dashed rgb(201,127,127)' },
    width: '220px',
    height: '220px',
  },
};

export default class IndexDemo extends React.PureComponent {
  /**
   * 初始化共享 Demo 的 Schema、数据和展示选项，供开发入口与生产轻量入口使用。
   */
  constructor(props) {
    super(props);
    this.state = {
      jsonSchema: initialSchema,
      jsonData: initialJsonData,
      options: {
        GlobalOptions: [{ value: 'default0' }, { value: 'default1' }, { value: 'default2' }],
        // 同一份 Schema 可在不同画布中复用，按实例传入事件、上下文、可选目标及组件特性动作。
        // 「点击地区」已有两条动作，「初始化」留给用户通过「添加事件」自行配置。
        events: [
          {
            eventName: 'click',
            eventLabel: '点击地区',
            variables: [
              { label: '地区', value: 'event.data.region' },
              { label: '成交额', value: 'event.data.total' },
            ],
          },
          { eventName: 'init', eventLabel: '初始化' },
        ],
        variables: [{ label: '当前用户', value: 'context.user.name' }],
        components: [{ id: 'sales', label: '销售卡片', actions: ['highlight'] }],
        cmpActions: [{
          type: 'highlight',
          label: '高亮销售卡片',
          description: '切换目标卡片的高亮状态。',
          target: true,
          fields: [{ name: 'active', label: '开启高亮', type: 'boolean', default: true }],
        }],
        theme: themeColors[0].value,
        wideScreen: false,
        jsonView: false,
        viewStyle: 'tabs',
        tabPosition: 'top',
        tabType: 'line',
        jsonViewReadOnly: true,
      },
      schemaCodeView: false,
      schemaViewReadOnly: true,
      // 结构锁仅作用于左侧 SchemaEditor，独立于右侧 JSONEditor 的 options 和示例数据。
      lockStatus: false,
    };
  }

  /** 从实际使用的入口注册通用动作。这里只描述可配置的参数，导出行为交给业务组件实现。 */
  componentDidMount() {
    this.removeExportAction = this.props.JSONEditor.registerEventAction({
      type: 'exportData',
      label: '导出数据',
      fields: [{ name: 'fileName', label: '文件名', required: true }],
    });
  }

  /** 卸载时释放本次注册，避免 Demo 重新挂载时重复注册同名动作。 */
  componentWillUnmount() {
    this.removeExportAction();
  }

  /**
   * 更新指定的展示选项，并保留其他选项的当前值。使用函数式 setState 处理连续更新。
   */
  updateOption = (key, value) => {
    this.setState((prevState) => ({
      options: {
        ...prevState.options,
        [key]: value,
      },
    }));
  };

  /**
   * 通过 props 接收两个编辑器组件，让源码联调和轻量构建共用同一套界面及配置。
   */
  render() {
    const { JSONEditor, JSONSchemaEditor } = this.props;
    const { jsonSchema, jsonData, options, schemaCodeView, schemaViewReadOnly, lockStatus } = this.state;
    // 锁定时源码只能查看，保留用户原先的编辑偏好，解锁后自动恢复。
    const schemaSourceReadOnly = lockStatus || schemaViewReadOnly;
    const { theme, wideScreen, jsonView, viewStyle, tabPosition, tabType, jsonViewReadOnly } = options;

    return (
      <div className="showcase-page">
        <header className="showcase-header">
          <h1>json-editor 示例页</h1>
          <p>提供 JSON 与 JSON Schema 的可视化编辑能力，内置 JSONEditor、SchemaEditor，可通过表单化界面维护
          schema 和 json 数据，可用于支持组件与页面的配置可视化。</p>
        </header>

        <section className="showcase-intro">
          <div className="showcase-card showcase-card--full">
            <h3>功能概览</h3>
            <ul>
              <li>SchemaEditor：以表单的形式编辑 schema 数据，可用于在线设计组件的配置面板。</li>
              <li>JSONEditor：以表单的形式编辑 json 数据，可用于充当组件的配置面板。</li>
            </ul>
          </div>
        </section>

        <section className="showcase-controls">
          <h2>配置开关</h2>
          <div className="showcase-controls__groups">
            <div className="showcase-controls__group">
              <h3>SchemaEditor 配置（左）</h3>
              <div className="showcase-controls__grid">
                <div className="showcase-controls__item">
                  <div className="showcase-controls__meta">
                    <div className="showcase-controls__label">锁定结构</div>
                    <div className="showcase-controls__desc">固定字段结构，仍可编辑标题和高级属性。</div>
                  </div>
                  <div className="showcase-controls__control">
                    <Switch
                      aria-label="SchemaEditor 锁定结构"
                      checked={lockStatus}
                      checkedChildren="开"
                      unCheckedChildren="关"
                      onChange={(checked) => this.setState({ lockStatus: checked })}
                    />
                  </div>
                </div>

                <div className="showcase-controls__item">
                  <div className="showcase-controls__meta">
                    <div className="showcase-controls__label">源码模式</div>
                    <div className="showcase-controls__desc">开启后展示对应的 schema 数据。</div>
                  </div>
                  <div className="showcase-controls__control">
                    <Switch
                      checked={schemaCodeView}
                      checkedChildren="code"
                      unCheckedChildren="view"
                      onChange={(checked) => this.setState({ schemaCodeView: checked })}
                    />
                  </div>
                </div>

                {schemaCodeView && (
                  <div className="showcase-controls__item">
                    <div className="showcase-controls__meta">
                      <div className="showcase-controls__label">可编辑</div>
                      <div className="showcase-controls__desc">
                        {lockStatus ? '结构已锁定，源码仅供查看。' : '开启后可编辑 Schema 源码。'}
                      </div>
                    </div>
                    <div className="showcase-controls__control">
                      <Switch
                        checked={!schemaSourceReadOnly}
                        disabled={lockStatus}
                        checkedChildren="开"
                        unCheckedChildren="关"
                        onChange={(checked) => this.setState({ schemaViewReadOnly: !checked })}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="showcase-controls__group">
              <h3>JSONEditor 配置（右）</h3>
              <div className="showcase-controls__grid">
                <div className="showcase-controls__item showcase-theme" role="group" aria-label="JSONEditor 主题色">
                  <div className="showcase-controls__meta">
                    <div className="showcase-controls__label">主题色</div>
                    <div className="showcase-controls__desc">主按钮跟随主题色。</div>
                  </div>
                  <div className="showcase-theme__colors">
                    {themeColors.map(({ name, value }) => (
                      <button
                        key={value}
                        type="button"
                        className="showcase-theme__swatch"
                        style={{ color: value }}
                        title={name}
                        aria-label={name}
                        aria-pressed={theme === value}
                        onClick={() => this.updateOption('theme', value)}
                      />
                    ))}
                    <ColorPicker
                      value={theme}
                      disabledAlpha
                      onChangeComplete={(color) => this.updateOption('theme', color.toHexString())}
                    >
                      <Button size="small">
                        <span className="showcase-theme__preview" style={{ backgroundColor: theme }} />
                        自定义 {theme.toUpperCase()}
                      </Button>
                    </ColorPicker>
                  </div>
                </div>

                <div className="showcase-controls__item">
                  <div className="showcase-controls__meta">
                    <div className="showcase-controls__label">宽屏模式</div>
                    <div className="showcase-controls__desc">开启后编辑器以PC宽屏模式展示配置内容。</div>
                  </div>
                  <div className="showcase-controls__control">
                    <Switch
                      checked={wideScreen}
                      checkedChildren="开"
                      unCheckedChildren="关"
                      onChange={(checked) => this.updateOption('wideScreen', checked)}
                    />
                  </div>
                </div>

                <div className="showcase-controls__item">
                  <div className="showcase-controls__meta">
                    <div className="showcase-controls__label">源码模式</div>
                    <div className="showcase-controls__desc">开启后展示对应的 json 数据。</div>
                  </div>
                  <div className="showcase-controls__control">
                    <Switch
                      checked={jsonView}
                      checkedChildren="code"
                      unCheckedChildren="view"
                      onChange={(checked) => this.updateOption('jsonView', checked)}
                    />
                  </div>
                </div>

                {jsonView && (
                  <div className="showcase-controls__item">
                    <div className="showcase-controls__meta">
                      <div className="showcase-controls__label">可编辑</div>
                      <div className="showcase-controls__desc">开启后 json 内容支持编辑。</div>
                    </div>
                    <div className="showcase-controls__control">
                      <Switch
                        checked={!jsonViewReadOnly}
                        checkedChildren="开"
                        unCheckedChildren="关"
                        onChange={(checked) => this.updateOption('jsonViewReadOnly', !checked)}
                      />
                    </div>
                  </div>
                )}

                <div className="showcase-controls__item">
                  <div className="showcase-controls__meta">
                    <div className="showcase-controls__label">展示模式</div>
                    <div className="showcase-controls__desc">tabs 或折叠面板分组展示模式。</div>
                  </div>
                  <div className="showcase-controls__control">
                    <Select value={viewStyle} onChange={(value) => this.updateOption('viewStyle', value)}>
                      <Select.Option value="tabs">tabs</Select.Option>
                      <Select.Option value="fold">fold</Select.Option>
                    </Select>
                  </div>
                </div>

                {viewStyle === 'tabs' && (
                  <div className="showcase-controls__item">
                    <div className="showcase-controls__meta">
                      <div className="showcase-controls__label">Tab 位置</div>
                      <div className="showcase-controls__desc">控制 tabs 展示在上、下、左、右位置。</div>
                    </div>
                    <div className="showcase-controls__control">
                      <Select value={tabPosition} onChange={(value) => this.updateOption('tabPosition', value)}>
                        <Select.Option value="top">top</Select.Option>
                        <Select.Option value="bottom">bottom</Select.Option>
                        <Select.Option value="left">left</Select.Option>
                        <Select.Option value="right">right</Select.Option>
                      </Select>
                    </div>
                  </div>
                )}

                {viewStyle === 'tabs' && (
                  <div className="showcase-controls__item">
                    <div className="showcase-controls__meta">
                      <div className="showcase-controls__label">Tab 样式</div>
                      <div className="showcase-controls__desc">设置 tab 使用 line 或 card 视觉风格。</div>
                    </div>
                    <div className="showcase-controls__control">
                      <Select value={tabType} onChange={(value) => this.updateOption('tabType', value)}>
                        <Select.Option value="line">line</Select.Option>
                        <Select.Option value="card">card</Select.Option>
                      </Select>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="showcase-editors">
          <div className="showcase-panel">
            <div className="showcase-panel__title">SchemaEditor</div>
            <div className="showcase-panel__desc">用于设计配置面板结构，变更后会实时驱动右侧 JSONEditor 渲染。</div>
            <div className="showcase-panel__body">
              <JSONSchemaEditor
                data={jsonSchema}
                lockStatus={lockStatus}
                jsonView={schemaCodeView}
                jsonViewReadOnly={schemaSourceReadOnly}
                onChange={(nextSchema) => this.setState({ jsonSchema: nextSchema })}
              />
            </div>
          </div>

          <div className={`showcase-panel${!wideScreen ? ' showcase-panel--narrow' : ''}`}>
            <div className="showcase-panel__title">JSONEditor</div>
            <div className="showcase-panel__desc">用于编辑 JSON 配置数据，编辑器行为由上方 options 配置实时控制。</div>
            <div className="showcase-panel__body">
              <JSONEditor
                schemaData={jsonSchema}
                jsonData={jsonData}
                options={options}
                onChange={(nextData) => this.setState({ jsonData: nextData })}
              />
            </div>
          </div>
        </section>
      </div>
    );
  }
}
