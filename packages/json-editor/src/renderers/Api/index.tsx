/*
 * 通过弹窗编辑请求方法、地址、数据格式、缓存时间、请求头和请求参数。
 * 确认时校验表单，将键值行还原为对象并移除空配置，再交给外部回调或 Store 保存。
 */

import React from 'react';
import { BaseRendererProps } from '$types/index';
import { registerRenderer } from '$core/factory';
import {
  Modal,
  Form,
  Input,
  Select,
  Tabs,
  Switch,
  InputNumber,
  Button,
  Space,
} from 'antd';
import {
  MinusCircleOutlined,
  PlusOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { buildStyle } from '$utils/index';
import FieldRoot from '$components/FieldRoot';
import { assemble, conflicts, preview, safePath } from './request';
import './index.scss';

interface ApiSchemaState {
  visible: boolean;
  tab: string;
  draft: any;
}

class ApiSchema extends React.PureComponent<BaseRendererProps, ApiSchemaState> {
  form: any;
  state: ApiSchemaState = { visible: false, tab: '1', draft: null };
  private trigger = React.createRef<HTMLButtonElement>();

  /** 依次选中包含错误的页签、等待输入框显示，再把焦点移到出错的行。 */
  private locate = (name: (string | number)[]) => {
    this.setState(
      { tab: ['headers', 'data'].includes(String(name[0])) ? '2' : '1' },
      () => {
        // 等待页签可见后再聚焦，避免隐藏面板中的输入框拒绝焦点。
        requestAnimationFrame(() => {
          if (!this.state.visible || !this.form) return;
          this.form.getFieldInstance(name)?.focus();
        });
      },
    );
  };

  private changed = new Set<string>();

  /** 将弹窗的打开、确认和取消操作绑定到当前 API 字段。 */
  constructor(props: BaseRendererProps) {
    super(props);
    this.showModal = this.showModal.bind(this);
    this.handleOk = this.handleOk.bind(this);
    this.handleCancel = this.handleCancel.bind(this);
  }

  /** 打开当前字段的请求配置表单。 */
  showModal = () => {
    this.changed.clear();
    this.setState({ visible: true, tab: '1', draft: null });
  };

  /**
   * 校验通过后将请求头和参数行还原为对象，整理缓存时间并移除空配置。
   * 优先调用外部回调，否则按字段路径写入 Store，完成后关闭弹窗。
   */
  handleOk = async () => {
    const form = this.form;
    if (this.props.targetJsonSchema.readOnly || !form) return;
    let values;
    try {
      values = await form.validateFields();
    } catch (error: any) {
      const name = error.errorFields?.[0]?.name;
      if (name && form === this.form && this.state.visible) this.locate(name);
      return;
    }
    if (!this.state.visible || this.form !== form) return;
    // 提交时重新从表单计算，避免快速增删行后使用上一次渲染的标记。
    for (const group of ['headers', 'data']) {
      const duplicates = conflicts(values[group], group === 'headers');
      if (duplicates.size)
        // 发布包将展开参数转换为 apply，Set 没有数组下标，按表单顺序查找可兼容两种构建。
        return this.locate([
          group,
          values[group].findIndex((_: unknown, i: number) => duplicates.has(i)),
          'key',
        ]);
    }
    const { keyRoute, jsonStore, onChange } = this.props;
    const initial = jsonStore.getJSONDataByKeyRoute(keyRoute) || {};
    const result = assemble(initial, values, this.changed);
    if (onChange) onChange(result);
    else jsonStore.updateFormValueData(keyRoute, result);
    this.setState({ visible: false });
  };

  /** 关闭弹窗，跳过请求配置的校验和提交。 */
  handleCancel = () => {
    this.setState({ visible: false });
  };

  /** 在表单行展示请求摘要，按字段配置为弹窗中的请求设置和键值列表填入初值。 */
  render() {
    const { schemaStore, jsonStore } = this.props;
    const { pageScreen } = schemaStore || {};
    const { keyRoute, targetJsonSchema, nodeKey } = this.props;
    const { visible } = this.state || {};

    if (!targetJsonSchema) {
      return null;
    }

    // 从jsonData中获取对应的数值
    const curJsonData =
      keyRoute != null && jsonStore
        ? jsonStore.getJSONDataByKeyRoute?.(keyRoute)
        : {};
    const currentValue = curJsonData || {};

    // 从 schema 中获取各个字段的配置信息
    const properties = targetJsonSchema.properties || {};
    const urlSchema = properties.url || {};
    const methodSchema = properties.method || {};
    const headersSchema = properties.headers || {};
    const dataSchema = properties.data || {};
    const dataTypeSchema = properties.dataType || {};
    const cacheSchema = properties.cache || {};
    const cacheTimeSchema = properties.cacheTime || {};

    const methodUpper = currentValue.method?.toUpperCase() || 'GET';
    const readOnly = !!targetJsonSchema.readOnly;
    /** 将请求头拆为可编辑的键值行，非字符串值先转为 JSON 文本。 */
    const headersToArray = (headers: any) => {
      if (!headers || typeof headers !== 'object') return [];
      return Object.keys(headers).map((key: string) => ({
        key,
        value:
          typeof headers[key] === 'string'
            ? headers[key]
            : JSON.stringify(headers[key]),
      }));
    };

    /** 将请求参数逐项转换为键值行，对象或数组以 JSON 文本显示。 */
    const dataToArray = (data: any) => {
      if (!data || typeof data !== 'object') return [];
      return Object.keys(data).map((key: string) => ({
        key,
        value:
          typeof data[key] === 'string' ? data[key] : JSON.stringify(data[key]),
      }));
    };

    // 两个页签共享一份即时快照，比较规则分组执行，空白键由必填校验处理。
    const initialValues = {
      url: currentValue.url || '',
      method: currentValue.method || 'get',
      dataType: currentValue.dataType || 'json',
      cache:
        typeof currentValue.cache === 'number' || currentValue.cache === true,
      cacheTime:
        typeof currentValue.cache === 'number' ? currentValue.cache : 3000,
      headers: headersToArray(currentValue.headers),
      data: dataToArray(currentValue.data),
    };
    const draft = this.state.draft ?? initialValues;
    const headers = conflicts(draft.headers, true);
    const data = conflicts(draft.data);
    const count = headers.size + data.size;

    return (
      <FieldRoot
        className={
          pageScreen === 'wideScreen'
            ? 'wide-screen-element-warp'
            : 'mobile-screen-element-warp'
        }
        id={nodeKey}
        schema={targetJsonSchema}
      >
        <div
          className="element-title"
          style={buildStyle(targetJsonSchema.titleStyle)}
        >
          <span className="title-text" title={targetJsonSchema.title}>
            {targetJsonSchema.title}
            {targetJsonSchema.showKey && (
              <span>（{targetJsonSchema.jsonKey}）</span>
            )}
          </span>
        </div>
        <div
          className="content-item"
          style={buildStyle(targetJsonSchema.contentStyle)}
        >
          {/* 原生按钮统一接收整行点击、空格和回车。只读用户仍可展开结构预览。 */}
          <button
            ref={this.trigger}
            type="button"
            className="api-schema-input"
            onClick={this.showModal}
          >
            <b>{methodUpper}</b>
            <span>{safePath(currentValue.url) || '配置接口'}</span>
            <small>
              请求头 {Object.keys(currentValue.headers || {}).length} · 参数{' '}
              {Object.keys(currentValue.data || {}).length}
            </small>
            <SettingOutlined />
          </button>
        </div>
        <Modal
          className="je-api-dialog"
          afterClose={() => this.trigger.current?.focus()}
          okButtonProps={{ disabled: readOnly }}
          title={targetJsonSchema.title || 'API 配置'}
          open={visible}
          destroyOnHidden
          onOk={this.handleOk}
          onCancel={this.handleCancel}
          width={800}
          okText="确定"
          cancelText="取消"
        >
          <Form
            preserve={false}
            disabled={readOnly}
            onValuesChange={(fields, values) => {
              Object.keys(fields).forEach((name) => this.changed.add(name));
              this.setState({ draft: values });
            }}
            ref={(form) => {
              this.form = form;
            }}
            initialValues={initialValues}
            layout="vertical"
          >
            <details className="je-api-preview">
              <summary>请求预览（仅显示结构，已脱敏）</summary>
              {count ? (
                '请先处理重复键'
              ) : (
                <pre>
                  {preview(assemble(currentValue, draft, this.changed))}
                </pre>
              )}
            </details>
            <Tabs
              activeKey={this.state.tab}
              onChange={(tab) => this.setState({ tab })}
              items={[
                {
                  key: '1',
                  label: targetJsonSchema.tabTitles?.basic || '接口设置',
                  children: (
                    <>
                      <Form.Item
                        name="method"
                        label={methodSchema.title || '发送方式'}
                        rules={[
                          { required: methodSchema.isRequired !== false },
                        ]}
                      >
                        <Select
                          options={[
                            { value: 'get', label: 'GET' },
                            { value: 'post', label: 'POST' },
                            { value: 'put', label: 'PUT' },
                            { value: 'patch', label: 'PATCH' },
                            { value: 'delete', label: 'DELETE' },
                          ]}
                        />
                      </Form.Item>

                      <Form.Item
                        name="url"
                        label={urlSchema.title || '接口地址'}
                        rules={[{ required: urlSchema.isRequired !== false }]}
                      >
                        <Input
                          placeholder={urlSchema.placeholder || 'http://'}
                        />
                      </Form.Item>

                      <Form.Item
                        name="dataType"
                        label={dataTypeSchema.title || '数据格式'}
                      >
                        <Select
                          options={[
                            { value: 'json', label: 'JSON' },
                            { value: 'form-data', label: 'FormData' },
                            { value: 'form', label: 'Form' },
                          ]}
                        />
                      </Form.Item>
                      <Form.Item
                        noStyle
                        shouldUpdate={(prevValues: any, currentValues: any) =>
                          prevValues.dataType !== currentValues.dataType
                        }
                      >
                        {({ getFieldValue }: any) => {
                          const dataType = getFieldValue('dataType') || 'json';
                          const formatMap: Record<string, string> = {
                            json: 'application/json',
                            'form-data': 'multipart/form-data',
                            form: 'application/x-www-form-urlencoded',
                          };
                          return (
                            <div
                              style={{
                                fontSize: '12px',
                                color: '#999',
                                marginTop: '4px',
                              }}
                            >
                              {dataTypeSchema.description ||
                                `发送体格式为：${formatMap[dataType] || 'application/json'}，当发送内容中存在文件时会自动使用 form-data 格式。`}
                            </div>
                          );
                        }}
                      </Form.Item>

                      <Form.Item
                        name="cache"
                        label={cacheSchema.title || '是否设置缓存'}
                        valuePropName="checked"
                      >
                        <Switch />
                      </Form.Item>

                      <Form.Item
                        noStyle
                        shouldUpdate={(prevValues: any, currentValues: any) =>
                          prevValues.cache !== currentValues.cache
                        }
                      >
                        {({ getFieldValue }: any) =>
                          getFieldValue('cache') ? (
                            <Form.Item
                              name="cacheTime"
                              extra={
                                cacheTimeSchema.description ||
                                '缓存有效时间（毫秒），0 表示立即过期'
                              }
                              label={cacheTimeSchema.title || '缓存时间（ms）'}
                            >
                              <InputNumber
                                min={0}
                                step={500}
                                style={{ width: '100%' }}
                              />
                            </Form.Item>
                          ) : null
                        }
                      </Form.Item>
                    </>
                  ),
                },
                {
                  key: '2',
                  forceRender: true,
                  label: (
                    <>
                      {targetJsonSchema.tabTitles?.http || 'HTTP配置'}
                      {count > 0 && <strong> · {count} 行重复键</strong>}
                    </>
                  ),
                  children: (
                    <>
                      <div style={{ marginBottom: '16px' }}>
                        <h4 style={{ marginBottom: '12px' }}>
                          {headersSchema.title || '请求头 (Headers)'}
                        </h4>
                        <Form.List name="headers">
                          {(
                            fields: any[],
                            {
                              add,
                              remove,
                            }: {
                              /** 在当前表单列表中追加一行，可指定初始键值。 */
                              add: (defaultValue?: any) => void;
                              /** 按行下标移除当前列表中的键值对。 */
                              remove: (index: number) => void;
                            },
                          ) => (
                            <>
                              {fields.map(
                                ({ key, name, ...restField }: any) => (
                                  <Space
                                    key={key}
                                    style={{ display: 'flex', marginBottom: 8 }}
                                    align="baseline"
                                  >
                                    <Form.Item
                                      {...restField}
                                      name={[name, 'key']}
                                      rules={[
                                        {
                                          required: true,
                                          whitespace: true,
                                          message: '请输入Key',
                                        },
                                      ]}
                                      {...(headers.has(name)
                                        ? {
                                            validateStatus: 'error' as const,
                                            help: '键名重复',
                                          }
                                        : {})}
                                      style={{ flex: 1 }}
                                    >
                                      <Input placeholder="Key" />
                                    </Form.Item>
                                    <Form.Item
                                      {...restField}
                                      name={[name, 'value']}
                                      style={{ flex: 1 }}
                                    >
                                      <Input placeholder="Value" />
                                    </Form.Item>
                                    <Button
                                      type="text"
                                      aria-label="移除此行"
                                      icon={<MinusCircleOutlined />}
                                      onClick={() => remove(name)}
                                    />
                                  </Space>
                                ),
                              )}
                              <Form.Item>
                                <Button
                                  type="dashed"
                                  onClick={(event: React.MouseEvent) => add()}
                                  block
                                  icon={<PlusOutlined />}
                                >
                                  添加请求头
                                </Button>
                              </Form.Item>
                            </>
                          )}
                        </Form.List>
                      </div>

                      <div style={{ marginBottom: '16px' }}>
                        <h4 style={{ marginBottom: '12px' }}>
                          {dataSchema.title || '发送数据 (Data)'}
                        </h4>
                        <Form.List name="data">
                          {(
                            fields: any[],
                            {
                              add,
                              remove,
                            }: {
                              /** 在当前表单列表中追加一行，可指定初始键值。 */
                              add: (defaultValue?: any) => void;
                              /** 按行下标移除当前列表中的键值对。 */
                              remove: (index: number) => void;
                            },
                          ) => (
                            <>
                              {fields.map(
                                ({ key, name, ...restField }: any) => (
                                  <Space
                                    key={key}
                                    style={{ display: 'flex', marginBottom: 8 }}
                                    align="baseline"
                                  >
                                    <Form.Item
                                      {...restField}
                                      name={[name, 'key']}
                                      rules={[
                                        {
                                          required: true,
                                          whitespace: true,
                                          message: '请输入Key',
                                        },
                                      ]}
                                      {...(data.has(name)
                                        ? {
                                            validateStatus: 'error' as const,
                                            help: '键名重复',
                                          }
                                        : {})}
                                      style={{ flex: 1 }}
                                    >
                                      <Input placeholder="Key" />
                                    </Form.Item>
                                    <Form.Item
                                      {...restField}
                                      name={[name, 'value']}
                                      style={{ flex: 1 }}
                                    >
                                      <Input placeholder="Value (支持JSON)" />
                                    </Form.Item>
                                    <Button
                                      type="text"
                                      aria-label="移除此行"
                                      icon={<MinusCircleOutlined />}
                                      onClick={() => remove(name)}
                                    />
                                  </Space>
                                ),
                              )}
                              <Form.Item>
                                <Button
                                  type="dashed"
                                  onClick={(event: React.MouseEvent) => add()}
                                  block
                                  icon={<PlusOutlined />}
                                >
                                  添加发送数据
                                </Button>
                              </Form.Item>
                              {dataSchema.description && (
                                <div
                                  style={{
                                    fontSize: '12px',
                                    color: '#999',
                                    marginTop: '8px',
                                  }}
                                >
                                  {dataSchema.description}
                                </div>
                              )}
                            </>
                          )}
                        </Form.List>
                      </div>
                    </>
                  ),
                },
              ]}
            />
          </Form>
        </Modal>
      </FieldRoot>
    );
  }
}

registerRenderer({
  type: 'api',
  component: ApiSchema,
});

export default ApiSchema;
