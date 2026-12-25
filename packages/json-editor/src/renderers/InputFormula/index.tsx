/*
 * 连接 input-formula 字段与公式弹窗，负责预览、缓存恢复和源码提交。
 * 依次从字段、实例配置和同层 Schema 获取变量候选，供预览与编辑共用。
 */

import * as React from 'react';
import { Button, Tooltip } from 'antd';
import { FunctionOutlined } from '@ant-design/icons';
import { getSchemaVariables } from '@wibetter/json-utils';
import { trialSnapshot, trialContext } from '../../formula';
import { catchJsonDataByWebCache } from '$mixins/index';
import type { BaseRendererProps } from '$types/index';
import { buildStyle } from '$utils/index';
import FieldRoot from '$components/FieldRoot';
import FormulaDialog from './FormulaDialog';
import FormulaPreview from './FormulaPreview';
import { variableRows } from './variables';
import './index.scss';

/**
 * 表单字段负责读取和提交公式源码，弹窗负责本次编辑的草稿、校验和试算。
 * 例如源码 SUM(1, user.id) 保存在 Store 中，字段预览可将 user.id 显示为「人员对象.ID」。
 */
export default class InputFormula extends React.PureComponent<
  BaseRendererProps,
  { open: boolean }
> {
  state = { open: false };

  /** 复用表单字段的浏览器缓存恢复逻辑，按编辑器实例、字段路径和类型查找最近的提交值。 */
  componentDidMount() {
    catchJsonDataByWebCache.call(this, this.props.keyRoute);
  }

  /** 字段转为只读时关闭弹窗，组件复用到新路径时恢复该位置的缓存。 */
  componentDidUpdate(previous: BaseRendererProps) {
    // 编辑期间宿主可以锁定字段；关闭本次草稿，以后解除只读时由用户重新打开。
    if (this.state.open && this.props.targetJsonSchema.readOnly)
      this.setState({ open: false });
    // 数组行移动后组件实例可能复用，字段路径变化时重新查找对应位置的缓存。
    if (previous.keyRoute !== this.props.keyRoute) {
      catchJsonDataByWebCache.call(this, this.props.keyRoute);
    }
  }

  /**
   * 确认时再次检查只读状态，再将校验通过的源码交给宿主提供的 onChange。
   * 常规表单由 Store 按 keyRoute 写入，并按实例配置处理缓存和数据变更通知。
   */
  save = (source: string) => {
    const { onChange, jsonStore, keyRoute, targetJsonSchema } = this.props;
    if (targetJsonSchema.readOnly) return;
    this.setState({ open: false });
    if (onChange) onChange(source);
    else jsonStore.updateFormValueData(keyRoute, source);
  };

  /** 按字段、实例和同级节点的优先顺序获取变量目录，供公式预览与弹窗共用。 */
  render() {
    const {
      jsonStore,
      schemaStore,
      targetJsonSchema: schema,
      indexRoute,
      keyRoute,
      nodeKey,
      jsonKey,
    } = this.props;
    // readField 可订阅当前路径的 MobX 数据，旧版 Store 则通过快照接口读取。
    // 使用空值合并保留已清空的公式 ''，仅在字段值为 null 或 undefined 时读取默认值。
    const read = jsonStore.readField || jsonStore.getJSONDataByKeyRoute;
    const stored = read(keyRoute) ?? schema.default;
    const value = typeof stored === 'string' ? stored : '';
    // 保留宿主显式提供的目录。未指定时订阅同层 Schema，预览和弹窗共用最新的变量。
    const formulaOptions = jsonStore.options?.formula;
    const rows = variableRows(
      Array.isArray(schema.variables) && schema.variables.length
        ? schema.variables
        : (formulaOptions?.variables ??
            jsonStore.options?.formulaVariables ??
            getSchemaVariables(schemaStore.jsonSchema, indexRoute)),
    );
    const placeholder = schema.placeholder || '请输入公式';
    return (
      <FieldRoot
        id={nodeKey}
        className={
          schemaStore.pageScreen === 'wideScreen'
            ? 'wide-screen-element-warp'
            : 'mobile-screen-element-warp'
        }
        schema={schema}
      >
        <div className="element-title" style={buildStyle(schema.titleStyle)}>
          <Tooltip title={schema.description}>
            <span className="title-text">
              {schema.title}
              {schema.isRequired && (
                <span className="je-formula-error"> *</span>
              )}
              {schema.showKey && '（' + jsonKey + '）'}
            </span>
          </Tooltip>
        </div>
        <div
          className="content-item je-formula-field"
          style={buildStyle(schema.contentStyle)}
        >
          <Button
            className="je-formula-open"
            aria-label={'编辑公式：' + (schema.title || jsonKey)}
            title={value || placeholder}
            disabled={schema.readOnly}
            onClick={() => this.setState({ open: true })}
          >
            <span className="je-formula-value">
              {value ? (
                <FormulaPreview source={value} rows={rows} />
              ) : (
                <span className="je-formula-placeholder">{placeholder}</span>
              )}
            </span>
            <FunctionOutlined />
          </Button>
        </div>
        {/*
          路径或已提交源码变化时重建弹窗，让表单外部更新同步到新草稿。取消时卸载弹窗。
          展开试算时才获取数据，父级同名字段覆盖根数据，独立的根公式以空对象起步。
        */}
        {this.state.open && !schema.readOnly && (
          <FormulaDialog
            key={JSON.stringify([keyRoute, value])}
            initial={value}
            rows={rows}
            required={schema.isRequired}
            formulaOptions={formulaOptions}
            getContext={() =>
              trialContext(trialSnapshot(jsonStore, keyRoute), formulaOptions, {
                keyRoute,
              })
            }
            onSave={this.save}
            onCancel={() => this.setState({ open: false })}
          />
        )}
      </FieldRoot>
    );
  }
}
