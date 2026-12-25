/*
 * 根据当前字段类型生成高级配置表单，按结构锁筛选可编辑项，并将修改写回对应的 Schema 节点。
 */

import * as React from 'react';
import { toJS } from 'mobx';
import { observer } from 'mobx-react';
import JSONEditor, { type JSONEditorProps } from '@wibetter/json-editor';
import { AppearanceContext } from '../../../../../shared/EditorTheme';
import isEqual from 'lodash/isEqual';
import { getSchemaByIndexRoute, schema2json } from '@wibetter/json-utils';
import { schemaRegistry } from '$core/index';
import { preserveStyleNumbers } from '$core/schema';
import type { BaseRendererProps } from '$types/index';
import { getVisibilityVariables } from '$utils/visibilityVariables';

/** 内嵌表单与设计器可能来自两个独立的包，显式传递外观选项。 */
function AdvancedEditor({ options, ...props }: JSONEditorProps) {
  const appearance = React.useContext(AppearanceContext);
  return <JSONEditor {...props} options={{ ...options, ...appearance }} />;
}

/**
 * 高级配置面板
 * 根据元素描述文件中的 propsSchema，由 JSONEditor 动态渲染配置表单
 */

type AdvanceConfigProps = Pick<
  BaseRendererProps,
  'jsonKey' | 'indexRoute' | 'schemaStore'
>;

class AdvanceConfig extends React.PureComponent<AdvanceConfigProps> {
  /** 按当前类型构建配置表单，注入公式变量与表格选项，保存时只提交面板中定义的属性。 */
  render() {
    const { indexRoute, jsonKey, schemaStore } = this.props;
    const { jsonSchema, editSchemaData } = schemaStore;
    // 写入会替换整个节点。面板可能先于树节点更新，必须从同一棵树读取当前字段和变量，
    // 避免把上一轮的节点快照回填给正在输入的编辑器。跨包仍只传普通数据。
    const targetJsonSchema = toJS(
      getSchemaByIndexRoute(indexRoute, jsonSchema),
    );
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
    // 不调用已声明为 action 的 Store 快照方法，避免在 observer 渲染时丢失读取追踪。
    const variables = getVisibilityVariables(jsonSchema, indexRoute);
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
    const baseline = schema2json(propsSchema, targetJsonSchema) as Record<
      string,
      unknown
    >;
    return (
      <div className="advance-config-model">
        <AdvancedEditor
          editorKey={instanceKey}
          options={{ formulaVariables, cache: false, wideScreen: true }}
          schemaData={propsSchema}
          jsonData={targetJsonSchema}
          onChange={(newData: any) => {
            if (newData && editSchemaData) {
              // 过滤掉 lastUpdateTime 等内部字段，只保留 propsSchema 中定义的字段
              const filteredData: Record<string, any> = {};
              Object.keys(propsSchema.properties || {}).forEach((key) => {
                const value = preserveStyleNumbers(
                  key,
                  baseline[key],
                  newData[key],
                );
                if (!isEqual(value, baseline[key])) filteredData[key] = value;
              });
              if (
                curType === 'input-table' &&
                'multiple' in filteredData &&
                newData.default !== undefined
              ) {
                // 仅在用户切换模式时调整已选默认行，日常读取严格按当前模式解析。
                const selected = newData.default;
                filteredData.default = newData.multiple
                  ? selected === ''
                    ? []
                    : [selected]
                  : (selected[0] ?? '');
              }
              if (!Object.keys(filteredData).length) return;
              editSchemaData(indexRoute, jsonKey, filteredData);
            }
          }}
        />
      </div>
    );
  }
}

export default observer(AdvanceConfig);
