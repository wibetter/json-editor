import * as React from 'react';
import { Button, ColorPicker, ConfigProvider, Select, Switch } from 'antd';
import { initialJsonData, initialSchema } from './chartConfig';
import './demo.scss';

const themeColors = [
  { name: '蓝色（默认）', value: '#1890ff' },
  { name: '紫色', value: '#722ed1' },
  { name: '绿色', value: '#08946b' },
  { name: '橙色', value: '#e86512' },
  { name: '玫红色', value: '#c92668' },
];

// 仅在 Demo 中把文件读成 data URL，上传控件仍走正常的成功、失败和移除流程。
const demoUpload = {
  customRequest({ file, onSuccess, onError }) {
    const reader = new FileReader();
    reader.onload = () => onSuccess({ url: reader.result });
    reader.onerror = () => onError(reader.error);
    reader.readAsDataURL(file);
    return { abort: () => reader.abort() };
  },
};

// 索引按初始分组展示。只展开用户能直接编辑的对象字段，跳过 API、尺寸等内部定义。
function listFields(group) {
  return group.propertyOrder.flatMap((key) => {
    const field = group.properties[key];
    return field.type === 'object' ? [field, ...listFields(field)] : [field];
  });
}

const exampleGroups = initialSchema.propertyOrder.map((key) => {
  const group = initialSchema.properties[key];
  return { title: group.title, fields: listFields(group) };
});
const typeCount = new Set(exampleGroups.flatMap(({ fields }) => fields.map((field) => field.type))).size;

function TypeIndex() {
  return (
    <details className="showcase-types">
      <summary>查看全部 {typeCount} 种配置类型</summary>
      <dl>
        {exampleGroups.map(({ title, fields }) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>
              {fields.map((field) => (
                <span key={field.title}>{field.title} <code>{field.type}</code></span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </details>
  );
}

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
            <TypeIndex />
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
            <div className="showcase-panel__desc">切换分组编辑圆环图配置，开启源码模式可查看修改后的 JSON。</div>
            <div className="showcase-panel__body">
              <ConfigProvider upload={demoUpload}>
                <JSONEditor
                  editorKey="json-editor-demo"
                  schemaData={jsonSchema}
                  jsonData={jsonData}
                  options={options}
                  onChange={(nextData) => this.setState({ jsonData: nextData })}
                />
              </ConfigProvider>
            </div>
          </div>
        </section>
      </div>
    );
  }
}
