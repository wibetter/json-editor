/*
 * 使用同一个数值驱动滑块位置和旁边的读数。
 * 按字段的上下限和步长处理拖动及键盘操作，通过公共字段接口保存数字结果。
 */

import * as React from 'react';
import { Slider as AntSlider } from 'antd';
import { registerRenderer } from '$core/factory';
import { BaseRendererProps } from '$types/index';
import { Field, useField } from '$components/Field';

/**
 * 用同一个 JSON 数值驱动滑块和旁边的读数。拖动与方向键都由 Ant Design 按 step 计算，
 * onChange 将结果直接交给字段提交逻辑，因此小数步长和数值 0 能保持 number 类型。
 */
function Slider(props: BaseRendererProps) {
  const { value, save } = useField(props);
  const {
    minimum = 0,
    maximum = 100,
    step = 1,
    title,
    readOnly,
  } = props.targetJsonSchema;
  // 空区间、非有限边界和非正步长无法映射成有效刻度，向配置者展示原因并暂停数值输入。
  const valid =
    Number.isFinite(minimum) &&
    Number.isFinite(maximum) &&
    maximum > minimum &&
    Number.isFinite(step) &&
    step > 0;
  return (
    <Field {...props}>
      {valid ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <AntSlider
            style={{ flex: 1 }}
            min={minimum}
            max={maximum}
            step={step}
            value={typeof value === 'number' ? value : minimum}
            disabled={readOnly}
            ariaLabelForHandle={title}
            onChange={save}
          />
          <output>{value ?? minimum}</output>
        </div>
      ) : (
        <span role="alert">最大值须大于最小值，步长须为正数。</span>
      )}
    </Field>
  );
}
registerRenderer({ type: 'slider', component: Slider });
