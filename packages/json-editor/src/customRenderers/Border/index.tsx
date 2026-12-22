/*
 * 为 border 和 border-style 两种字段提供线宽、线型和颜色编辑。
 * 根据 borderMode 读写图表描边或容器边框，支持一次修改单边或全部四边。
 */

import * as React from 'react';
import ThemeColorPicker from '$components/ThemeColorPicker';
import { InputNumber, Select } from 'antd';
import { readThemeBorder, themeBorderValue } from '@wibetter/json-utils';
import { registerRenderer } from '$core/factory';
import { BaseRendererProps } from '$types/index';
import { Field, useField } from '$components/Field';
import { StyleLengthInput } from '$components/StyleFields';
import './index.scss';

const labels = {
  top: '上边',
  left: '左边',
  all: '全部',
  right: '右边',
  bottom: '下边',
};
type Side = keyof typeof labels;
const chartKeys = {
  width: 'borderWidth',
  style: 'borderType',
  color: 'borderColor',
} as const;
type Attribute = keyof typeof chartKeys;
const lines = [
  { label: '实线', value: 'solid' },
  { label: '虚线', value: 'dashed' },
  { label: '点线', value: 'dotted' },
];
const themeLines = [
  ...lines,
  { label: '双线', value: 'double' },
  { label: '无', value: 'none' },
];

/** 左侧方向盘只改变编辑范围；右侧控件根据报表描边或容器四边的存储格式读写。 */
function Border(props: BaseRendererProps) {
  const { value, update, patch } = useField(props);
  const theme = props.targetJsonSchema.borderMode === 'theme';
  const disabled = !!props.targetJsonSchema.readOnly;
  const [side, setSide] = React.useState<Side>('all');
  const border = theme ? readThemeBorder(value, side) : null;
  /** 按当前模式读取选中方向的边框属性，或映射到图表的描边字段。 */
  function read(key: Attribute) {
    return border ? border[key] : value?.[chartKeys[key]];
  }
  /** 清空仅删除选中的属性；批量设置四边使用一次更新，保留未编辑的颜色、线型等属性。 */
  function change(key: Attribute, next: string | number | null | undefined) {
    const edit = next === '' || next == null ? undefined : next;
    if (!theme) return patch(chartKeys[key], edit);
    update((current) => themeBorderValue(current, { side, key, value: edit }));
  }
  const color = read('color');
  return (
    <Field {...props}>
      <div className="je-border-panel">
        <div
          className="je-border-directions"
          role="group"
          aria-label="边框方向"
        >
          {(Object.keys(labels) as Side[]).map((dir) => (
            <button
              type="button"
              key={dir}
              data-side={dir}
              title={
                !theme && dir !== 'all' ? '报表描边统一设置四边' : labels[dir]
              }
              aria-label={labels[dir]}
              aria-pressed={(theme ? side : 'all') === dir}
              disabled={!theme && dir !== 'all'}
              onClick={() => setSide(dir)}
            >
              <span aria-hidden="true" />
            </button>
          ))}
        </div>
        {theme ? (
          <StyleLengthInput
            key={side}
            aria-label="边框粗细"
            placeholder="边框粗细"
            disabled={disabled}
            value={read('width')}
            onCommit={(width) => change('width', width)}
          />
        ) : (
          <InputNumber
            aria-label="边框粗细"
            placeholder="边框粗细"
            min={0}
            disabled={disabled}
            value={read('width') ?? null}
            onChange={(n) => change('width', n)}
          />
        )}
        <div className="je-border-line">
          <Select
            aria-label="边框样式"
            placeholder="边框样式"
            allowClear
            disabled={disabled}
            value={read('style')}
            options={theme ? themeLines : lines}
            onChange={(v) => change('style', v)}
          />
          <ThemeColorPicker
            label="边框颜色"
            inputLabel="边框颜色值"
            key={side}
            disabled={disabled}
            value={color}
            onChange={(next) => change('color', next)}
          />
        </div>
      </div>
    </Field>
  );
}
// 兼容 border-style 写法，使用同一套分边和报表描边逻辑。
registerRenderer({ type: 'border', component: Border });
registerRenderer({ type: 'border-style', component: Border });
