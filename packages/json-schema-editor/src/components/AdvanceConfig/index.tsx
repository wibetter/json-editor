/*
 * 根据当前字段类型生成高级配置表单，按结构锁筛选可编辑项，并将修改写回对应的 Schema 节点。
 */

import * as React from 'react';
import { toJS } from 'mobx';
import { inject, observer } from 'mobx-react';
// @ts-ignore
import JSONEditor from '@wibetter/json-editor';
import { inputTableValue } from '@wibetter/json-utils';
import { schemaRegistry } from '$core/index';
import { getVisibilityVariables } from '$utils/visibilityVariables';

/**
 * 高级配置面板
 * 根据元素描述文件中的 propsSchema，由 JSONEditor 动态渲染配置表单
 */

interface AdvanceConfigProps {
  jsonKey?: string;
  indexRoute?: string;
  nodeKey?: string;
  targetJsonSchema?: any;
  schemaStore?: any;
}

class AdvanceConfig extends React.PureComponent<AdvanceConfigProps> {
  /** 按当前类型构建配置表单，注入公式变量与表格选项，保存时只提交面板中定义的属性。 */
  render() {
    const { indexRoute, jsonKey, schemaStore } = this.props;
    // 隔离安装时两个编辑器可能使用不同的 MobX 实例，跨包传递普通数据。
    const targetJsonSchema = toJS(this.props.targetJsonSchema);
    const { editSchemaData } = schemaStore || {};
    const curType = targetJsonSchema?.type;

    if (!curType || !targetJsonSchema) {
      return <div className="advance-config-empty">暂无高级配置</div>;
    }

    const descriptor = schemaRegistry.get(curType);
    const definition = descriptor?.propsSchema;

    if (!definition?.properties) {
      return <div className="advance-config-empty">当前类型暂无高级配置</div>;
    }

    const instanceKey = `${indexRoute}-${jsonKey}-${curType}`;

    // 插件可自定义高级配置。锁定时同步移除结构字段及其排序项，避免展示无法保存的控件。
    // 浅拷贝后再注入变量，避免影响同页未锁定的编辑器。
    const properties = {
      ...schemaStore.getEditableProperties(curType, definition.properties),
    };
    const propertyOrder = schemaStore.lockStatus
      ? (definition.propertyOrder ?? Object.keys(properties)).filter((key) =>
          Object.prototype.hasOwnProperty.call(properties, key),
        )
      : definition.propertyOrder;
    if (!Object.keys(properties).length) {
      return <div className="advance-config-empty">当前类型暂无高级配置</div>;
    }
    // 直接读取 observable jsonSchema，使兄弟节点的增删、改名和排序也能更新变量目录；
    // 不使用带 @action 的 Store 快照方法，避免在 observer 渲染时丢失读取追踪。
    const variables = getVisibilityVariables(
      schemaStore?.jsonSchema,
      indexRoute,
    );
    // 即使没有兄弟节点也要传空目录，避免取到高级配置面板自身的配置项。
    const formulaVariables = variables.filter((item) => item.tag !== 'self');
    if (properties.onShow) {
      properties.onShow = {
        ...properties.onShow,
        type: 'input-formula',
        variables,
      };
    }
    // 保留宿主在 Schema 中显式提供的默认公式目录，不影响显隐表达式。
    if (curType === 'input-formula' && properties.default) {
      properties.default = {
        ...properties.default,
        variables: targetJsonSchema.variables,
      };
    }
    if (curType === 'input-table') {
      const { columns, options, multiple } = targetJsonSchema;
      properties.default = {
        ...properties.default,
        columns,
        options,
        multiple,
      };
    }
    const propsSchema = { ...definition, properties, propertyOrder };
    // 旧 Schema 允许 onShow: false。公式控件编辑文本，因此仅在表单视图中转成字符串，
    // 防止已有的「始终隐藏」被显示为空白；没有改动该公式时仍保留原始布尔类型。
    const jsonData =
      typeof targetJsonSchema.onShow === 'boolean'
        ? { ...targetJsonSchema, onShow: String(targetJsonSchema.onShow) }
        : targetJsonSchema;

    return (
      <div className="advance-config-model">
        <JSONEditor
          editorKey={instanceKey}
          options={{ formulaVariables }}
          wideScreen={true}
          schemaData={propsSchema}
          jsonData={jsonData}
          onChange={(newData: any) => {
            // 保留未修改的布尔显隐值，切换表格单选和多选时同步调整默认值的形状。
            if (newData && editSchemaData) {
              // 过滤掉 lastUpdateTime 等内部字段，只保留 propsSchema 中定义的字段
              const filteredData: Record<string, any> = {};
              Object.keys(propsSchema.properties || {}).forEach((key) => {
                if (newData[key] !== undefined) {
                  filteredData[key] =
                    key === 'onShow' &&
                    typeof targetJsonSchema.onShow === 'boolean' &&
                    newData[key] === String(targetJsonSchema.onShow)
                      ? targetJsonSchema.onShow
                      : newData[key];
                }
              });
              if (
                curType === 'input-table' &&
                filteredData.default !== undefined &&
                Boolean(filteredData.multiple) !==
                  Boolean(targetJsonSchema.multiple)
              ) {
                filteredData.default = inputTableValue(
                  filteredData,
                  filteredData.default,
                );
              }
              editSchemaData(indexRoute, jsonKey, filteredData);
            }
          }}
        />
      </div>
    );
  }
}

export default inject((stores: any) => ({
  schemaStore: stores.schemaStore,
}))(observer(AdvanceConfig));
