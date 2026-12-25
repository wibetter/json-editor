/*
 * 封装表单字段的公共外框和读写逻辑，统一展示标题、说明与内容布局。
 * 按字段路径或父级路径恢复缓存和提交修改，支持只读检查及对象属性的局部更新。
 */

import * as React from 'react';
import { Tooltip } from 'antd';
import { observer } from 'mobx-react';
import { editsParentStyle, getParentKeyRoute } from '@wibetter/json-utils';
import { catchJsonDataByWebCache } from '$mixins/index';
import { BaseRendererProps } from '$types/index';
import { buildStyle } from '$utils/index';
import FieldRoot from '$components/FieldRoot';

/** 复制当前对象并修改一个自有属性。undefined 表示清除覆盖值，0 和空字符串由各控件按自己的协议处理。 */
export function withProperty(
  value: Record<string, any>,
  key: string,
  next: unknown,
) {
  const result = { ...value };
  if (next === undefined) delete result[key];
  else result[key] = next;
  return result;
}

/**
 * 让表单回显和编辑使用同一个数据路径。普通字段绑定自身，开启同层写入的配置组绑定父对象。
 * 日期范围可以一次更新两个端点，边框和阴影可以共用同一个报表对象。
 */
export function useField(props: BaseRendererProps) {
  const { keyRoute, jsonStore, targetJsonSchema: schema } = props;
  const read = jsonStore.readField || jsonStore.getJSONDataByKeyRoute;
  const parent = getParentKeyRoute(keyRoute);
  // 根字段直接绑定根数据。数组项也绑定自身，避免用对象补丁替换整行所在的数组。
  const bindParent =
    !!keyRoute && editsParentStyle(schema) && !Array.isArray(read(parent));
  const target = bindParent ? parent : keyRoute;
  React.useEffect(() => {
    // 虚拟配置组没有独立的存储值，按面板键恢复缓存会额外创建同名属性。
    if (!bindParent && keyRoute)
      catchJsonDataByWebCache.call({ props }, keyRoute);
  }, [jsonStore, keyRoute, schema.type, bindParent]);
  const value = read(target) ?? schema.default;
  /** 所有提交在此检查只读状态。宿主提供回调时由宿主接收新值，否则交给 Store 通知数据变更。 */
  function save(next: any) {
    if (schema.readOnly) return;
    if (props.onChange) props.onChange(next);
    else jsonStore.updateFormValueData(target, next);
  }
  /** 在事件发生时读取最新对象。一次渲染后连续编辑多个子项，每次合并都包含前一次写入。 */
  function update(edit: (current: Record<string, any>) => Record<string, any>) {
    save(edit(read(target) ?? schema.default ?? {}));
  }
  /** 单属性编辑沿用多属性更新的路径和通知逻辑，避免修改共享的 MobX 对象。 */
  function patch(key: string, next: unknown) {
    update((current) => withProperty(current, key, next));
  }
  return { value, save, update, patch };
}

/** 标准控件和自定义控件共用字段外框，按屏幕模式应用布局，并响应 Schema 对标题、说明和内容样式的修改。 */
export const Field = observer(function Field({
  children,
  titleAction,
  fieldClassName,
  ...props
}: React.PropsWithChildren<
  BaseRendererProps & { titleAction?: React.ReactNode; fieldClassName?: string }
>) {
  const { targetJsonSchema: schema, schemaStore, nodeKey, jsonKey } = props;
  const layout =
    schemaStore.pageScreen === 'wideScreen'
      ? 'wide-screen-element-warp'
      : 'mobile-screen-element-warp';
  return (
    <FieldRoot
      id={nodeKey}
      schema={schema}
      className={fieldClassName ? `${layout} ${fieldClassName}` : layout}
    >
      <div
        className={
          titleAction ? 'element-title je-field-title-action' : 'element-title'
        }
        style={buildStyle(schema.titleStyle)}
      >
        <Tooltip title={schema.description}>
          <span className="title-text">
            {schema.title}
            {schema.showKey && '（' + jsonKey + '）'}
          </span>
        </Tooltip>
        {titleAction}
      </div>
      <div className="content-item" style={buildStyle(schema.contentStyle)}>
        {children}
      </div>
    </FieldRoot>
  );
});
