import * as React from 'react';
import { Input, Radio, Select } from 'antd';
import { registerRenderer } from '$core/factory';
import { BaseRendererProps } from '$types/index';
import type { ReportStyleField } from '@wibetter/json-utils';
import { Field, useField, withProperty } from './Field';
import { StyleFields } from './StyleFields';
import { CustomCss } from './CssEditor';
import { formatCustomCss } from './customCss';

const chartFields: ReportStyleField[] = [
  { key: 'backgroundColor', label: '背景颜色', kind: 'color' },
  { key: 'shadowColor', label: '阴影颜色', kind: 'color' },
  { key: 'shadowBlur', label: '模糊半径', kind: 'number', min: 0 },
  { key: 'shadowOffsetX', label: '水平偏移', kind: 'number' },
  { key: 'shadowOffsetY', label: '垂直偏移', kind: 'number' },
];
const backgrounds = [
  { label: '无', value: 'none', initial: '' },
  { label: '纯色', value: 'color', initial: '#ffffff' },
  {
    label: '渐变',
    value: 'gradient',
    initial: 'linear-gradient(90deg, #ffffff, #000000)',
  },
  { label: '图片', value: 'image', initial: 'url("")' },
];

function BackgroundShadow(props: BaseRendererProps) {
  const { value, save, update, patch } = useField(props);
  const {
    styleMode,
    readOnly,
    themeClass = 'baseControlClassName',
  } = props.targetJsonSchema;
  const [state, setState] = React.useState('default');
  if (styleMode === 'chart')
    return (
      <Field {...props}>
        <StyleFields
          fields={chartFields}
          value={value}
          readOnly={readOnly}
          onEdit={patch}
        />
      </Field>
    );
  if (styleMode === 'custom-css') {
    const source = formatCustomCss(value);
    return (
      <Field {...props}>
        <CustomCss
          key={source}
          source={source}
          readOnly={readOnly}
          onSave={save}
        />
      </Field>
    );
  }
  const styles = value?.[themeClass] ?? {};
  const bgKey = 'background:' + state;
  const shadowKey = 'boxShadow:' + state;
  const bg = styles[bgKey] || '';
  const kind = !bg
    ? 'none'
    : /^url\(/i.test(bg)
      ? 'image'
      : /gradient\(/i.test(bg)
        ? 'gradient'
        : 'color';
  function change(key: string, next: unknown) {
    update((current) => {
      const group = withProperty(current[themeClass], key, next || undefined);
      return withProperty(
        current,
        themeClass,
        Object.keys(group).length ? group : undefined,
      );
    });
  }
  // 简单图片背景展示 URL，带位置、尺寸或颜色的完整 CSS 背景保留原文。
  const plainImage = /^url\("([^"\\]*)"\)$/.exec(bg);
  return (
    <Field {...props}>
      <Radio.Group
        aria-label="容器状态"
        value={state}
        onChange={(e) => setState(e.target.value)}
      >
        <Radio.Button value="default">默认</Radio.Button>
        <Radio.Button value="hover">悬停</Radio.Button>
        <Radio.Button value="active">激活</Radio.Button>
      </Radio.Group>
      <div className="je-report-style-fields">
        <div className="je-report-style-row">
          <span>背景类型</span>
          <Select
            aria-label="背景类型"
            disabled={readOnly}
            value={kind}
            options={backgrounds}
            onChange={(next) =>
              change(
                bgKey,
                backgrounds.find((item) => item.value === next)?.initial,
              )
            }
          />
        </div>
        {kind === 'color' && (
          <StyleFields
            fields={[{ key: bgKey, label: '背景颜色', kind: 'color' }]}
            value={styles}
            readOnly={readOnly}
            onEdit={change}
          />
        )}
        {kind === 'gradient' && (
          <div className="je-report-style-row">
            <span>渐变</span>
            <Input
              key={state + bg}
              aria-label="渐变"
              disabled={readOnly}
              defaultValue={bg}
              onPressEnter={(e) => e.currentTarget.blur()}
              onBlur={(e) => {
                if (bg !== e.target.value) change(bgKey, e.target.value);
              }}
            />
          </div>
        )}
        {kind === 'image' && (
          <div className="je-report-style-row">
            <span>背景图片</span>
            <Input
              key={state + bg}
              aria-label="背景图片"
              disabled={readOnly}
              defaultValue={plainImage ? plainImage[1] : bg}
              placeholder="输入图片 URL 或完整的 url(...) 背景"
              onPressEnter={(e) => e.currentTarget.blur()}
              onBlur={(e) => {
                const src = e.target.value.trim();
                const next =
                  !src || /^url\(/i.test(src)
                    ? src
                    : 'url(' + JSON.stringify(src) + ')';
                if (next !== bg && (plainImage?.[1] ?? bg) !== src)
                  change(bgKey, next);
              }}
            />
          </div>
        )}
        <StyleFields
          fields={[
            {
              key: shadowKey,
              label: '阴影',
              kind: 'text',
              placeholder: '例如 0 2px 8px #999',
            },
          ]}
          value={styles}
          readOnly={readOnly}
          onEdit={change}
        />
      </div>
    </Field>
  );
}
registerRenderer({ type: 'background-shadow', component: BackgroundShadow });
