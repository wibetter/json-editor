import * as React from 'react';
import { ColorPicker, Input, Radio, Select } from 'antd';
import { registerRenderer } from '$core/factory';
import { BaseRendererProps } from '$types/index';
import type { ReportStyleField } from '@wibetter/json-utils';
import { Field, useField, withProperty } from '$components/Field';
import { StyleFields } from './StyleFields';
import { CustomCss } from './CssEditor';
import { formatCustomCss } from './customCss';

import './BackgroundShadow.scss';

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

/** 与 amis 的 shadow 工具类使用相同的 CSS 值。直接保存 box-shadow，宿主无需加载工具类。 */
const shadows = [
  { label: '无阴影', value: 'none' },
  { label: '阴影sm', value: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' },
  {
    label: '阴影',
    value: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  },
  {
    label: '阴影md',
    value:
      '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  },
  {
    label: '阴影lg',
    value:
      '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  },
  {
    label: '阴影xl',
    value:
      '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  },
  { label: '阴影2xl', value: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' },
];

/**
 * styleMode 对应三种保存结构。chart 编辑图表对象上的颜色和阴影偏移，custom-css 编辑
 * wrapperCustomStyle 的 CSS 对象，theme 按容器类名及交互状态维护背景和阴影。
 */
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
    // 用外部已保存的 CSS 初始化草稿。宿主切换对象且内容改变时，key 会让编辑器载入新文本。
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
  // 主题协议把交互状态作为属性名后缀，切换选项卡仅读取对应状态，不会写入默认样式。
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
  /** 按当前类名和状态合并一次修改。清空属性后若该类名下已无样式，同时移除空对象。 */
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
  const shadow = styles[shadowKey];
  // 旧报表可能保存任意 CSS 阴影。切换状态时原样回显，直到用户主动选择其他预设。
  const customShadow =
    !!shadow && !shadows.some((option) => option.value === shadow);
  return (
    <Field {...props}>
      <div className="je-background-panel">
        <Radio.Group
          aria-label="容器状态"
          value={state}
          onChange={(e) => setState(e.target.value)}
        >
          <Radio.Button value="default">默认</Radio.Button>
          <Radio.Button value="hover">悬停</Radio.Button>
          <Radio.Button value="active">激活</Radio.Button>
        </Radio.Group>
        <div className="je-background-row">
          <span>背景</span>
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
          {kind === 'color' && (
            <div className="je-background-color">
              <ColorPicker
                aria-label="选择背景颜色"
                disabled={readOnly}
                value={bg}
                onChangeComplete={(c) => change(bgKey, c.toRgbString())}
              />
              <Input
                aria-label="背景颜色"
                disabled={readOnly}
                value={bg}
                onChange={(e) => change(bgKey, e.target.value)}
              />
            </div>
          )}
          {(kind === 'gradient' || kind === 'image') && (
            <Input
              key={state + bg}
              disabled={readOnly}
              aria-label={kind === 'image' ? '背景图片' : '渐变'}
              placeholder={kind === 'image' ? '输入图片 URL' : '输入 CSS 渐变'}
              defaultValue={kind === 'image' && plainImage ? plainImage[1] : bg}
              onPressEnter={(e) => e.currentTarget.blur()}
              onBlur={(e) => {
                const source = e.target.value;
                if (kind === 'gradient') {
                  if (source !== bg) change(bgKey, source);
                } else {
                  // 普通图片地址包装成 url()；已有的位置、尺寸与其他复合背景内容按原文保存。
                  const src = source.trim();
                  if (src !== (plainImage?.[1] ?? bg))
                    change(
                      bgKey,
                      !src || /^url\(/i.test(src)
                        ? src
                        : 'url(' + JSON.stringify(src) + ')',
                    );
                }
              }}
            />
          )}
        </div>
        <div className="je-shadow-row">
          <span>阴影</span>
          <span className="je-shadow-preview" aria-hidden="true">
            {shadow && shadow !== 'none' && <i style={{ boxShadow: shadow }} />}
          </span>
          <Select
            aria-label="阴影"
            disabled={readOnly}
            allowClear
            placeholder="无阴影"
            value={shadow || undefined}
            options={
              customShadow
                ? [...shadows, { label: '自定义阴影', value: shadow }]
                : shadows
            }
            onChange={(next) => change(shadowKey, next)}
          />
        </div>
        {customShadow && (
          <Input
            key={state + shadow}
            aria-label="自定义阴影"
            defaultValue={shadow}
            disabled={readOnly}
            onPressEnter={(e) => e.currentTarget.blur()}
            onBlur={(e) => {
              if (e.target.value !== shadow) change(shadowKey, e.target.value);
            }}
          />
        )}
      </div>
    </Field>
  );
}
registerRenderer({ type: 'background-shadow', component: BackgroundShadow });
