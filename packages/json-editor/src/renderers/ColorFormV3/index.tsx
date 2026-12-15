/*
 * 将独立颜色字段接入公共取色面板，按屏幕模式选择字段布局。
 * 保留 CSS 颜色值和主题变量引用，清除时写入约定的 initial 值。
 */

import * as React from 'react';
import { Field, useField } from '$components/Field';
import ThemeColorPicker from '$components/ThemeColorPicker';
import type { BaseRendererProps } from '$types/index';
import { isNeedTwoColWarpStyle } from '$utils/index';

/** 独立颜色字段的清除值沿用 initial，保证已有 JSON 的语义不变。 */
export default function ColorForm(props: BaseRendererProps) {
  const { value, save } = useField(props);
  const { title, type, readOnly } = props.targetJsonSchema;
  const compact =
    props.schemaStore.pageScreen !== 'wideScreen' &&
    isNeedTwoColWarpStyle(type);
  return (
    <Field
      {...props}
      fieldClassName={compact ? 'two-col-element-warp' : undefined}
    >
      <div className="form-item-box">
        <ThemeColorPicker
          className="color-btn"
          label={title || '颜色'}
          value={value}
          disabled={readOnly}
          onChange={(next) => save(next ?? 'initial')}
        />
      </div>
    </Field>
  );
}
