/*
 * 以带预览、颜色值和下拉箭头的输入框展示独立颜色字段，复用公共取色面板。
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
      fieldClassName={
        compact ? 'je-color-field two-col-element-warp' : 'je-color-field'
      }
    >
      <div className="form-item-box">
        <ThemeColorPicker
          className="color-btn"
          showValue
          label={title || '颜色'}
          value={value}
          disabled={readOnly}
          onChange={(next) => save(next ?? 'initial')}
        />
      </div>
    </Field>
  );
}
