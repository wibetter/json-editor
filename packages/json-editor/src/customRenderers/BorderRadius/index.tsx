/*
 * 在统一圆角值和四角独立配置之间切换，支持数字及带单位的长度。
 * 展开时将原值分配给四角，合并时采用左上角的值，缺失时回退到零。
 */

import * as React from 'react';
import { registerRenderer } from '$core/factory';
import { BaseRendererProps } from '$types/index';
import { Field, useField } from '$components/Field';
import { StyleLengthInput } from '$components/StyleFields';
import './index.scss';

// 与面板的视觉顺序一致。用位置生成存储键，避免左下和右下因数组下标互换。
const corners = [
  ['top-left', '左上'],
  ['top-right', '右上'],
  ['bottom-left', '左下'],
  ['bottom-right', '右下'],
] as const;

/** 从存储值判断模式：数字或带单位的字符串对应统一圆角，部分或完整四角对象对应分角编辑。 */
function BorderRadius(props: BaseRendererProps) {
  const { value, save, patch } = useField(props);
  const separate =
    value != null && typeof value === 'object' && !Array.isArray(value);
  const readOnly = props.targetJsonSchema.readOnly;
  /** 展开时沿用原值及单位；切回统一时取左上值，缺失时回退为 0。重复点击当前模式保留原值。 */
  function switchMode(next: boolean) {
    if (next === separate) return;
    if (next) {
      const expanded: Record<string, string | number> = {};
      for (const [position] of corners)
        expanded[position + '-border-radius'] = value ?? 0;
      save(expanded);
    } else {
      save(value['top-left-border-radius'] ?? 0);
    }
  }
  return (
    <Field {...props}>
      <div className="je-radius-panel">
        <div className="je-radius-header">
          <div
            className="je-radius-modes"
            role="group"
            aria-label="圆角设置方式"
          >
            {(['统一圆角', '独立四角'] as const).map((label, index) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                title={label}
                disabled={readOnly}
                aria-pressed={separate === (index === 1)}
                onClick={() => switchMode(index === 1)}
              >
                <span
                  className={index === 1 ? 'je-radius-split' : undefined}
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
          <StyleLengthInput
            aria-label="圆角"
            placeholder="圆角"
            disabled={readOnly || separate}
            value={separate ? undefined : value}
            onCommit={save}
          />
        </div>
        {separate && (
          <div className="je-radius-corners">
            {corners.map(([position, label]) => {
              const key = position + '-border-radius';
              return (
                <label key={key} title={label}>
                  <StyleLengthInput
                    aria-label={label}
                    disabled={readOnly}
                    value={value[key]}
                    onCommit={(next) =>
                      patch(key, next === '' ? undefined : next)
                    }
                  />
                  <span aria-hidden="true" data-corner={position} />
                </label>
              );
            })}
          </div>
        )}
      </div>
    </Field>
  );
}
registerRenderer({ type: 'border-radius', component: BorderRadius });
