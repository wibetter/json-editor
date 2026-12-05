import * as React from 'react';
import { ColorPicker, Input, InputNumber, Select } from 'antd';
import { registerRenderer } from '$core/factory';
import { BaseRendererProps } from '$types/index';
import { Field, useField, withProperty } from '$components/Field';
import './Border.scss';

const sides = ['top', 'left', 'right', 'bottom'] as const;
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
  const selected: readonly Side[] = side === 'all' ? sides : [side];
  /** 全部模式仅回显各边共有的值，避免把某一边的设置误当成四边的共同设置。 */
  function read(key: Attribute) {
    if (!theme) return value?.[chartKeys[key]];
    const values = selected.map((dir) => value?.[dir + '-border-' + key]);
    return values.every((v) => v === values[0]) ? values[0] : undefined;
  }
  /** 清空仅删除选中的属性；批量设置四边使用一次更新，保留未编辑的颜色、线型等属性。 */
  function change(key: Attribute, next: string | number | null | undefined) {
    const edit = next === '' || next == null ? undefined : next;
    if (!theme) return patch(chartKeys[key], edit);
    update((current) =>
      selected.reduce(
        (obj, dir) => withProperty(obj, dir + '-border-' + key, edit),
        current,
      ),
    );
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
          <Input
            aria-label="边框粗细"
            placeholder="边框粗细"
            disabled={disabled}
            value={read('width') ?? ''}
            onChange={(e) => change('width', e.target.value)}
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
          <ColorPicker
            value={color || null}
            disabled={disabled}
            onChangeComplete={(v) => change('color', v.toRgbString())}
            panelRender={(panel) => (
              <>
                {panel}
                <Input
                  aria-label="边框颜色值"
                  placeholder="CSS 颜色"
                  value={color ?? ''}
                  onChange={(e) => change('color', e.target.value)}
                />
              </>
            )}
          >
            <button
              type="button"
              aria-label="边框颜色"
              title={color || '边框颜色'}
              className="je-border-color"
              disabled={disabled}
            >
              <span style={{ backgroundColor: color }} />
            </button>
          </ColorPicker>
        </div>
      </div>
    </Field>
  );
}
registerRenderer({ type: 'border', component: Border });
