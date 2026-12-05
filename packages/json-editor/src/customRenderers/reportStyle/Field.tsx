import * as React from 'react';
import { Tooltip } from 'antd';
import { catchJsonDataByWebCache } from '$mixins/index';
import { BaseRendererProps } from '$types/index';
import { buildStyle } from '$utils/index';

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

export function useField(props: BaseRendererProps) {
  const { keyRoute, jsonStore, targetJsonSchema: schema } = props;
  React.useEffect(() => {
    if (keyRoute) catchJsonDataByWebCache.call({ props }, keyRoute);
  }, [jsonStore, keyRoute, schema.type]);
  const read = jsonStore.readField || jsonStore.getJSONDataByKeyRoute;
  const value = read(keyRoute) ?? schema.default;
  function save(next: any) {
    if (schema.readOnly) return;
    if (props.onChange) props.onChange(next);
    else jsonStore.updateFormValueData(keyRoute, next);
  }
  // 重新读取当前对象，连续修改不同子项时保留此前的写入。
  function update(edit: (current: Record<string, any>) => Record<string, any>) {
    save(edit(read(keyRoute) ?? schema.default ?? {}));
  }
  function patch(key: string, next: unknown) {
    update((current) => withProperty(current, key, next));
  }
  return { value, save, update, patch };
}

export function Field({
  children,
  ...props
}: React.PropsWithChildren<BaseRendererProps>) {
  const { targetJsonSchema: schema, schemaStore, nodeKey, jsonKey } = props;
  return (
    <div
      id={nodeKey}
      style={buildStyle(schema.style)}
      className={
        schemaStore.pageScreen === 'wideScreen'
          ? 'wide-screen-element-warp'
          : 'mobile-screen-element-warp'
      }
    >
      <div className="element-title" style={buildStyle(schema.titleStyle)}>
        <Tooltip title={schema.description}>
          <span className="title-text">
            {schema.title}
            {schema.showKey && '（' + jsonKey + '）'}
          </span>
        </Tooltip>
      </div>
      <div className="content-item" style={buildStyle(schema.contentStyle)}>
        {children}
      </div>
    </div>
  );
}
