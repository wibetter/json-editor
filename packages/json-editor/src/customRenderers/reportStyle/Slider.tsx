import * as React from 'react';
import { Slider as AntSlider } from 'antd';
import { registerRenderer } from '$core/factory';
import { BaseRendererProps } from '$types/index';
import { Field, useField } from './Field';

function Slider(props: BaseRendererProps) {
  const { value, save } = useField(props);
  const {
    minimum = 0,
    maximum = 100,
    step = 1,
    title,
    readOnly,
  } = props.targetJsonSchema;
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
