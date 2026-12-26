import * as React from 'react';
import {
  Button,
  ColorPicker,
  ConfigProvider,
  Drawer,
  Popconfirm,
  Select,
  Switch,
  Tooltip,
} from 'antd';
import {
  ApartmentOutlined,
  AppstoreOutlined,
  CodeOutlined,
  CompressOutlined,
  ControlOutlined,
  CopyOutlined,
  ExpandOutlined,
  GithubOutlined,
  InfoCircleOutlined,
  InsertRowRightOutlined,
  MinusOutlined,
  PlusOutlined,
  ReloadOutlined,
  SettingOutlined,
  LockOutlined,
  UnlockOutlined,
} from '@ant-design/icons';
import { schema2json } from '@wibetter/json-utils';
import ChartPreview from './chartComp/ChartPreview';
import { schemaData as initialSchema } from './chartComp/schemaData';
import { jsonData as initialJsonData } from './chartComp/jsonData';
import { createEventOptions } from './chartComp/editorOptions';
import './demo.scss';

const editorKey = 'json-editor-demo';
const editorDescriptions = {
  SchemaEditor:
    '用于设计组件的配置面板结构，变更后会实时驱动 JSONEditor 重新渲染。',
  JSONEditor: '用于渲染组件的配置面板',
};
const themeColors = [
  { name: '靛紫色（默认）', value: '#6856ef' },
  { name: '蓝色', value: '#1890ff' },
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
const typeCount = new Set(
  exampleGroups.flatMap(({ fields }) => fields.map((field) => field.type)),
).size;

function TypeIndex() {
  return (
    <div className="showcase-types">
      <dl>
        {exampleGroups.map(({ title, fields }) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>
              {fields.map((field) => (
                <span key={field.title}>
                  {field.title} <code>{field.type}</code>
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function EditorInfo({ editor, settings = false }) {
  const description = settings
    ? `用于调整 ${editor} 编辑器参数配置。`
    : editorDescriptions[editor];
  return (
    <Tooltip
      title={description}
      trigger={['hover', 'focus']}
      styles={{
        root: { maxWidth: 'min(300px, 94vw)' },
        container: { textWrap: 'balance' },
      }}
    >
      <button
        type="button"
        className="editor-info"
        aria-label={editor + (settings ? ' 设置说明' : ' 使用说明')}
      >
        <InfoCircleOutlined />
      </button>
    </Tooltip>
  );
}

function Setting({ title, description, children }) {
  return (
    <div className="showcase-controls__item">
      <div className="showcase-controls__meta">
        <div className="showcase-controls__label">{title}</div>
        {description && (
          <div className="showcase-controls__desc">{description}</div>
        )}
      </div>
      {children}
    </div>
  );
}

function ThemeSettings({ editor, theme, onChange, children }) {
  return (
    <div
      className="showcase-controls__item showcase-theme"
      role="group"
      aria-label={editor + ' 主题色'}
    >
      <div className="showcase-controls__label">主题色</div>
      <div className="showcase-controls__desc">{children}</div>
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
            onClick={() => onChange(value)}
          />
        ))}
        <ColorPicker
          value={theme}
          disabledAlpha
          onChangeComplete={(color) => onChange(color.toHexString())}
        >
          <Button size="small">
            <span
              className="showcase-theme__preview"
              style={{ backgroundColor: theme }}
            />
            自定义 {theme.toUpperCase()}
          </Button>
        </ColorPicker>
      </div>
    </div>
  );
}

function SourceSettings({
  editor,
  enabled,
  readOnly,
  locked,
  onToggle,
  onReadOnly,
}) {
  return (
    <>
      <Setting title="源码模式" description={'查看 ' + editor + ' 的源码。'}>
        <Switch
          aria-label={editor + ' 源码模式'}
          checked={enabled}
          onChange={onToggle}
        />
      </Setting>
      {enabled && (
        <Setting
          title="可编辑"
          description={
            locked ? '结构已锁定，源码仅供查看。' : '允许直接编辑源码。'
          }
        >
          <Switch
            aria-label={editor + ' 源码可编辑'}
            checked={!locked && !readOnly}
            disabled={locked}
            onChange={(checked) => onReadOnly(!checked)}
          />
        </Setting>
      )}
    </>
  );
}

function LayoutSelect({ title, choices, value, onChange }) {
  return (
    <Setting title={title}>
      <Select
        aria-label={title}
        value={value}
        onChange={onChange}
        options={choices.map(([value, label]) => ({ value, label }))}
      />
    </Setting>
  );
}

export default class IndexDemo extends React.PureComponent {
  /**
   * 初始化共享 Demo 的 Schema、数据和展示选项，供开发与生产环境共用。
   */
  constructor(props) {
    super(props);
    this.state = {
      editor: 'json',
      split: false,
      expanded: false,
      zoom: 100,
      revision: 0,
      drawer: null,
      jsonSchema: initialSchema,
      jsonData: initialJsonData,
      options: {
        GlobalOptions: [
          { value: 'default0' },
          { value: 'default1' },
          { value: 'default2' },
        ],
        ...createEventOptions(),
        theme: themeColors[0].value,
        darkMode: false,
        wideScreen: false,
        jsonView: false,
        viewStyle: 'tabs',
        tabPosition: 'top',
        tabType: 'floating',
        jsonViewReadOnly: true,
      },
      schemaTheme: themeColors[0].value,
      schemaDarkMode: false,
      schemaCodeView: false,
      schemaViewReadOnly: true,
      // 结构锁只影响 SchemaEditor。解锁后保留此前的源码编辑偏好。
      lockStatus: false,
    };
  }

  /** 从实际使用的入口注册通用动作。这里只描述可配置的参数，导出行为交给业务组件实现。 */
  componentDidMount() {
    document.addEventListener('keydown', this.exitPreview);
    this.removeExportAction = this.props.JSONEditor.registerEventAction({
      type: 'exportData',
      label: '导出数据',
      fields: [{ name: 'fileName', label: '文件名', required: true }],
    });
  }

  /** 卸载时释放本次注册，避免 Demo 重新挂载时重复注册同名动作。 */
  componentWillUnmount() {
    document.removeEventListener('keydown', this.exitPreview);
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

  // Schema 变化时同步生成新的字段值，预览和复制使用与表单一致的数据。
  updateSchema = (jsonSchema) => {
    if (jsonSchema.reset) this.props.clearEditorCache(editorKey);
    this.setState(({ jsonData }) => ({
      jsonSchema,
      jsonData: schema2json(jsonSchema, jsonSchema.reset ? {} : jsonData),
    }));
  };

  updateData = (jsonData) => {
    // 源码提交的是完整文档。回到表单后，旧的单字段草稿不能覆盖刚提交的值。
    if (this.state.options.jsonView) this.props.clearEditorCache(editorKey);
    this.setState({ jsonData });
  };

  exitPreview = (event) => {
    if (event.key === 'Escape' && this.state.expanded)
      this.setState({ expanded: false });
  };

  reset = () => {
    this.props.clearEditorCache(editorKey);
    this.setState(({ revision }) => ({
      revision: revision + 1,
      jsonSchema: initialSchema,
      jsonData: initialJsonData,
      zoom: 100,
    }));
  };

  copyJSON = async () => {
    const { editor, split, jsonData, jsonSchema } = this.state;
    const isSchema = !split && editor === 'schema';
    const source = JSON.stringify(isSchema ? jsonSchema : jsonData, null, 2);
    try {
      await navigator.clipboard.writeText(source);
      this.props.message.success(isSchema ? '已复制 Schema' : '已复制 JSON');
    } catch {
      this.props.modal.info({
        title: '请手动复制以下内容',
        content: (
          <textarea
            aria-label="待复制的内容"
            style={{ width: '100%' }}
            readOnly
            rows={10}
            value={source}
            onFocus={(e) => e.target.select()}
          />
        ),
        okText: '关闭',
      });
    }
  };

  renderSettings() {
    const { options, schemaCodeView, schemaViewReadOnly, lockStatus } =
      this.state;
    const {
      theme,
      wideScreen,
      jsonView,
      viewStyle,
      tabPosition,
      tabType,
      jsonViewReadOnly,
    } = options;
    return (
      <section className="showcase-controls">
        <div className="showcase-controls__group">
          <h3>
            SchemaEditor
            <EditorInfo editor="SchemaEditor" settings />
          </h3>
          <ThemeSettings
            editor="SchemaEditor"
            theme={this.state.schemaTheme}
            onChange={(schemaTheme) => this.setState({ schemaTheme })}
          >
            设计树和高级设置使用同一主题色。
          </ThemeSettings>
          <Setting title="暗黑模式">
            <Switch
              aria-label="SchemaEditor 暗黑模式"
              checked={this.state.schemaDarkMode}
              onChange={(schemaDarkMode) => this.setState({ schemaDarkMode })}
            />
          </Setting>
          <Setting
            title="锁定结构"
            description="固定字段结构，仍可编辑标题和高级属性。"
          >
            <Switch
              aria-label="SchemaEditor 锁定结构"
              checked={lockStatus}
              onChange={(checked) => this.setState({ lockStatus: checked })}
            />
          </Setting>
          <SourceSettings
            editor="SchemaEditor"
            enabled={schemaCodeView}
            readOnly={schemaViewReadOnly}
            locked={lockStatus}
            onToggle={(schemaCodeView) => this.setState({ schemaCodeView })}
            onReadOnly={(schemaViewReadOnly) =>
              this.setState({ schemaViewReadOnly })
            }
          />
        </div>
        <div className="showcase-controls__group">
          <h3>
            JSONEditor
            <EditorInfo editor="JSONEditor" settings />
          </h3>
          <ThemeSettings
            editor="JSONEditor"
            theme={theme}
            onChange={(value) => this.updateOption('theme', value)}
          >
            主按钮和使用主题色的扇区会同步更新。
          </ThemeSettings>
          <Setting title="暗黑模式">
            <Switch
              aria-label="JSONEditor 暗黑模式"
              checked={options.darkMode}
              onChange={(value) => this.updateOption('darkMode', value)}
            />
          </Setting>
          <Setting
            title="宽屏模式"
            description="增加编辑区宽度，字段标题和控件并排显示。"
          >
            <Switch
              aria-label="宽屏模式"
              checked={wideScreen}
              onChange={(value) => this.updateOption('wideScreen', value)}
            />
          </Setting>
          <SourceSettings
            editor="JSONEditor"
            enabled={jsonView}
            readOnly={jsonViewReadOnly}
            onToggle={(value) => this.updateOption('jsonView', value)}
            onReadOnly={(value) => this.updateOption('jsonViewReadOnly', value)}
          />
          <LayoutSelect
            title="展示模式"
            choices={[
              ['tabs', '标签页'],
              ['fold', '折叠面板'],
            ]}
            value={viewStyle}
            onChange={(value) => this.updateOption('viewStyle', value)}
          />
          {viewStyle === 'tabs' && (
            <>
              <LayoutSelect
                title="Tab 位置"
                choices={[
                  ['top', '上方'],
                  ['left', '左侧'],
                  ['bottom', '下方'],
                  ['right', '右侧'],
                ]}
                value={tabPosition}
                onChange={(value) => this.updateOption('tabPosition', value)}
              />
              <LayoutSelect
                title="Tab 样式"
                choices={[
                  ['line', '线条'],
                  ['card', '卡片'],
                  ['floating', '悬浮按钮'],
                ]}
                value={tabType}
                onChange={(value) => this.updateOption('tabType', value)}
              />
            </>
          )}
        </div>
      </section>
    );
  }

  render() {
    const { JSONEditor, JSONSchemaEditor } = this.props;
    const {
      jsonSchema,
      jsonData,
      options,
      revision,
      editor,
      drawer,
      split,
      expanded,
      zoom,
      schemaCodeView,
      schemaViewReadOnly,
      lockStatus,
    } = this.state;
    const schemaActive = editor === 'schema' && !split;
    const isSource = schemaActive ? schemaCodeView : options.jsonView;
    const inspector = schemaActive ? 'SchemaEditor' : 'JSONEditor';
    const title = schemaActive ? 'Schema' : 'JSON';
    const closeDrawer = () => this.setState({ drawer: null });
    const toggleSource = () =>
      schemaActive
        ? this.setState({ schemaCodeView: !schemaCodeView })
        : this.updateOption('jsonView', !options.jsonView);
    const sourceButton = (label, checked, action) => (
      <Tooltip title={checked ? '返回表单' : '查看源码'}>
        <button
          type="button"
          aria-label={label + ' 源码模式'}
          aria-pressed={checked}
          onClick={action}
        >
          <CodeOutlined />
        </button>
      </Tooltip>
    );
    return (
      <div className={'showcase-page' + (expanded ? ' is-expanded' : '')}>
        <header className="showcase-header">
          <div className="studio-brand">
            <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
              <defs>
                <linearGradient id="studio-mark" x1="0" y1="0" x2="1" y2="1">
                  <stop stopColor="#8971ff" />
                  <stop offset="1" stopColor="#5141e6" />
                </linearGradient>
              </defs>
              <rect width="36" height="36" rx="10" fill="url(#studio-mark)" />
              <path
                d="M14 8c-3 0-3 2-3 5v1c0 3-1 4-3 4 2 0 3 1 3 4v1c0 3 0 5 3 5m8-20c3 0 3 2 3 5v1c0 3 1 4 3 4-2 0-3 1-3 4v1c0 3 0 5-3 5"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="m18 13 1.4 3.6L23 18l-3.6 1.4L18 23l-1.4-3.6L13 18l3.6-1.4Z"
                fill="white"
              />
            </svg>
            <strong>JSONEditor</strong>
            <span>Playground</span>
          </div>
          <nav className="studio-actions" aria-label="演示工具">
            <button
              type="button"
              aria-label="配置类型"
              onClick={() => this.setState({ drawer: 'types' })}
            >
              <AppstoreOutlined />
              <span>配置类型</span>
              <small>{typeCount}</small>
            </button>
            <a
              aria-label="GitHub 仓库"
              href="https://github.com/wibetter/json-editor"
              target="_blank"
              rel="noreferrer"
            >
              <GithubOutlined />
            </a>
            <i />
            <button
              type="button"
              className="studio-settings"
              aria-label="编辑器设置"
              onClick={() => this.setState({ drawer: 'settings' })}
            >
              <SettingOutlined />
              <span>编辑器设置</span>
            </button>
            <button
              type="button"
              className="studio-copy"
              onClick={this.copyJSON}
              aria-label={'复制 ' + title}
            >
              <CopyOutlined />
              <span>复制 {title}</span>
            </button>
          </nav>
        </header>

        <main
          className={
            'showcase-editors' +
            (split ? ' is-split' : '') +
            (schemaActive || options.wideScreen ? ' is-wide' : '')
          }
        >
          <section
            className="preview-canvas"
            aria-label="实时预览"
            hidden={split}
          >
            <div className="canvas-toolbar">
              <div className="canvas-title">
                <i />
                示例组件（图表组件）实时预览
              </div>
              <div>
                <Popconfirm
                  title="恢复初始配置并清空示例草稿？"
                  okText="重置"
                  cancelText="取消"
                  onConfirm={this.reset}
                >
                  <button type="button" className="canvas-reset">
                    <ReloadOutlined />
                    重置示例
                  </button>
                </Popconfirm>
                <Tooltip title={expanded ? '退出全屏 (Esc)' : '全屏预览'}>
                  <button
                    type="button"
                    aria-label={expanded ? '退出全屏' : '全屏预览'}
                    onClick={() => this.setState({ expanded: !expanded })}
                  >
                    {expanded ? <CompressOutlined /> : <ExpandOutlined />}
                  </button>
                </Tooltip>
              </div>
            </div>
            <div className="preview-scroll">
              <div className="preview-stage">
                <div className="preview-scale" style={{ zoom: zoom / 100 }}>
                  <ChartPreview
                    key={revision}
                    data={jsonData}
                    schema={jsonSchema}
                    theme={options.theme}
                    expanded={expanded}
                  />
                </div>
              </div>
            </div>
            <div className="preview-zoom" role="group" aria-label="缩放预览">
              <button
                type="button"
                aria-label="缩小"
                disabled={zoom <= 50}
                onClick={() => this.setState({ zoom: zoom - 10 })}
              >
                <MinusOutlined />
              </button>
              <button
                type="button"
                aria-label="重置缩放"
                onClick={() => this.setState({ zoom: 100 })}
              >
                {zoom}%
              </button>
              <button
                type="button"
                aria-label="放大"
                disabled={zoom >= 160}
                onClick={() => this.setState({ zoom: zoom + 10 })}
              >
                <PlusOutlined />
              </button>
            </div>
          </section>

          <section
            className="showcase-panel studio-schema"
            hidden={!split && !schemaActive}
          >
            {split && (
              <div className="inspector-header">
                <strong>
                  <ApartmentOutlined />
                  SchemaEditor
                  <EditorInfo editor="SchemaEditor" />
                </strong>
                <div className="inspector-actions">
                  <Tooltip title={lockStatus ? '解锁结构' : '锁定结构'}>
                    <button
                      type="button"
                      aria-label="锁定结构"
                      aria-pressed={lockStatus}
                      onClick={() => this.setState({ lockStatus: !lockStatus })}
                    >
                      {lockStatus ? <LockOutlined /> : <UnlockOutlined />}
                    </button>
                  </Tooltip>
                  {sourceButton('SchemaEditor', schemaCodeView, () =>
                    this.setState({ schemaCodeView: !schemaCodeView }),
                  )}
                </div>
              </div>
            )}
            <div
              className="showcase-panel__body"
              data-dark={this.state.schemaDarkMode}
            >
              <JSONSchemaEditor
                key={revision}
                data={jsonSchema}
                theme={this.state.schemaTheme}
                darkMode={this.state.schemaDarkMode}
                lockStatus={lockStatus}
                jsonView={schemaCodeView}
                jsonViewReadOnly={lockStatus || schemaViewReadOnly}
                onChange={this.updateSchema}
              />
            </div>
          </section>

          <div className="inspector-header inspector-tabs">
            {split ? (
              <strong>
                <ControlOutlined />
                JSONEditor
                <EditorInfo editor="JSONEditor" />
              </strong>
            ) : (
              <div className="inspector-modes" role="group" aria-label="编辑器">
                <div className="inspector-mode">
                  <button
                    type="button"
                    aria-pressed={!schemaActive}
                    onClick={() => this.setState({ editor: 'json' })}
                  >
                    <ControlOutlined />
                    JSONEditor
                  </button>
                  <EditorInfo editor="JSONEditor" />
                </div>
                <div className="inspector-mode">
                  <button
                    type="button"
                    aria-pressed={schemaActive}
                    onClick={() => this.setState({ editor: 'schema' })}
                  >
                    <ApartmentOutlined />
                    SchemaEditor
                  </button>
                  <EditorInfo editor="SchemaEditor" />
                </div>
              </div>
            )}
            <div className="inspector-actions">
              {sourceButton(inspector, isSource, toggleSource)}
              <Tooltip title={split ? '返回实时预览' : '双栏编辑'}>
                <button
                  type="button"
                  aria-label={split ? '返回实时预览' : '双栏编辑'}
                  aria-pressed={split}
                  onClick={() => this.setState({ split: !split })}
                >
                  <InsertRowRightOutlined />
                </button>
              </Tooltip>
            </div>
          </div>
          <section className="showcase-panel studio-json" hidden={schemaActive}>
            <div className="showcase-panel__body" data-dark={options.darkMode}>
              <ConfigProvider upload={demoUpload}>
                <JSONEditor
                  key={revision}
                  editorKey={editorKey}
                  schemaData={jsonSchema}
                  jsonData={jsonData}
                  options={options}
                  onChange={this.updateData}
                />
              </ConfigProvider>
            </div>
          </section>
        </main>
        <Drawer
          size={440}
          title="编辑器设置"
          open={drawer === 'settings'}
          onClose={closeDrawer}
        >
          {this.renderSettings()}
        </Drawer>
        <Drawer
          size={500}
          title={'全部 ' + typeCount + ' 种配置类型'}
          open={drawer === 'types'}
          onClose={closeDrawer}
        >
          <TypeIndex />
        </Drawer>
      </div>
    );
  }
}
