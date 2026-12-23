/*
 * 用分组按钮配置弹性布局方向、主轴分布和交叉轴对齐。
 * 根据水平、垂直及反向排列调整图标角度和提示文字，只写回发生变化的属性。
 */

import * as React from 'react';
import { Tooltip } from 'antd';
import { TypeDataList } from '@wibetter/json-utils';
import { Field, useField } from '$components/Field';
import { registerRenderer } from '$core/factory';
import { BaseRendererProps } from '$types/index';
import { icons } from './icons';
import './index.scss';

type FlexProperty = 'flexDirection' | 'justifyContent' | 'alignItems';
interface Choice {
  value: string;
  label: string;
  icon: keyof typeof icons;
  rotation?: number;
}

const directions: Choice[] = [
  { value: 'row', label: '水平方向', icon: 'row' },
  { value: 'column', label: '垂直方向', icon: 'column' },
  { value: 'row-reverse', label: '水平反向', icon: 'row', rotation: 180 },
  { value: 'column-reverse', label: '垂直反向', icon: 'column', rotation: 180 },
];

/** 根据排列方向计算主轴和交叉轴的提示与图标方向，组织三组布局控件。 */
function FlexStyle(props: BaseRendererProps) {
  const { value, patch } = useField(props);
  const { readOnly, default: defaults } = props.targetJsonSchema;
  /** 依次从已有样式、字段默认值和内置模板读取单个布局属性。 */
  function selected(field: FlexProperty): string {
    return (
      value?.[field] ??
      defaults?.[field] ??
      TypeDataList['flex-style'].default[field]
    );
  }

  const direction = selected('flexDirection');
  const vertical = direction === 'column' || direction === 'column-reverse';
  const reverse = direction === 'row-reverse' || direction === 'column-reverse';
  const start = vertical ? '顶部对齐' : '左对齐';
  const end = vertical ? '底部对齐' : '右对齐';
  const mainRotation = (vertical ? 90 : 0) + (reverse ? 180 : 0);

  /** 渲染一组互斥的图标按钮，选择变化时仅提交该组对应的属性。 */
  function group(
    field: FlexProperty,
    label: string,
    choices: Choice[],
    rotation = 0,
  ) {
    const current = selected(field);
    return (
      <div className="je-flex-style-group" role="group" aria-label={label}>
        {choices.map((choice) => (
          <Tooltip
            key={choice.value}
            title={
              <span style={{ color: 'var(--je-text, #151b26)' }}>
                {choice.label}
              </span>
            }
            color="var(--je-raised, #fff)"
            trigger={['hover', 'focus']}
          >
            <button
              type="button"
              value={choice.value}
              aria-label={choice.label}
              aria-pressed={current === choice.value}
              disabled={readOnly}
              onClick={() => {
                if (current !== choice.value) patch(field, choice.value);
              }}
            >
              <span
                style={{
                  transform: `rotate(${choice.rotation ?? rotation}deg)`,
                }}
              >
                {icons[choice.icon]}
              </span>
            </button>
          </Tooltip>
        ))}
      </div>
    );
  }

  return (
    <Field {...props}>
      <div className="je-flex-style">
        {group('flexDirection', '排列方向', directions)}
        {group(
          'justifyContent',
          '主轴对齐',
          [
            {
              value: 'flex-start',
              label: reverse ? end : start,
              icon: 'justifyStart',
            },
            {
              value: 'center',
              label: vertical ? '垂直居中' : '水平居中',
              icon: 'justifyCenter',
            },
            {
              value: 'flex-end',
              label: reverse ? start : end,
              icon: 'justifyEnd',
            },
            { value: 'space-between', label: '两端对齐', icon: 'between' },
            { value: 'space-around', label: '间隔分布', icon: 'around' },
          ],
          mainRotation,
        )}
        {group(
          'alignItems',
          '交叉轴对齐',
          [
            {
              value: 'flex-start',
              label: vertical ? '左对齐' : '顶部对齐',
              icon: 'alignStart',
            },
            {
              value: 'center',
              label: vertical ? '水平居中' : '垂直居中',
              icon: 'alignCenter',
            },
            {
              value: 'flex-end',
              label: vertical ? '右对齐' : '底部对齐',
              icon: 'alignEnd',
            },
            { value: 'baseline', label: '基线对齐', icon: 'baseline' },
            {
              value: 'stretch',
              label: vertical ? '水平铺开' : '高度撑满',
              icon: 'stretch',
              rotation: vertical ? 90 : 0,
            },
          ],
          vertical ? -90 : 0,
        )}
      </div>
    </Field>
  );
}

registerRenderer({ type: 'flex-style', component: FlexStyle });
