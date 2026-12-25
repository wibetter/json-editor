/*
 * 按 styleMode 切换图表背景、容器背景或自定义 CSS 的编辑方式。
 * 图表模式编辑颜色和阴影参数，容器模式维护 background 与 boxShadow，自定义模式保存样式对象。
 */

import * as React from 'react';
import ThemeColorPicker from '$components/ThemeColorPicker';
import { Input, Select } from 'antd';
import { registerRenderer } from '$core/factory';
import { BaseRendererProps } from '$types/index';
import type { ReportStyleField } from '@wibetter/json-utils';
import { Field, useField } from '$components/Field';
import { StyleFields } from '$components/StyleFields';
import { CustomCss } from './CssEditor';
import { formatCustomCss } from '$utils/customCss';

import './index.scss';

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
 * wrapperCustomStyle 的 CSS 对象，容器模式直接维护 background 和 boxShadow。
 */
function BackgroundStyle(props: BaseRendererProps) {
  const { value, save, patch } = useField(props);
  const { styleMode, readOnly } = props.targetJsonSchema;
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
  const bg = value?.background ?? '';
  const shadow = value?.boxShadow;
  const kind = !bg
    ? 'none'
    : /^url\(/i.test(bg)
      ? 'image'
      : /gradient\(/i.test(bg)
        ? 'gradient'
        : 'color';
  /** 清空时删除当前属性；共用的字段更新方法会保留样式对象中的其他属性。 */
  function change(key: 'background' | 'boxShadow', next?: string) {
    patch(key, next || undefined);
  }
  // 简单图片背景展示 URL，带位置、尺寸或颜色的完整 CSS 背景保留原文。
  const plainImage = /^url\("([^"\\]*)"\)$/.exec(bg);
  return (
    <Field {...props}>
      <div className="je-background-panel">
        <div className="je-background-row">
          <Select
            aria-label="背景类型"
            disabled={readOnly}
            value={kind}
            options={backgrounds}
            onChange={(next) =>
              change(
                'background',
                backgrounds.find((item) => item.value === next)?.initial,
              )
            }
          />
          {/* 无背景时保留空色板和输入框；选色或输入颜色后由保存值推导为纯色模式。 */}
          {(kind === 'none' || kind === 'color') && (
            <div className="je-background-color">
              <ThemeColorPicker
                label="选择背景颜色"
                disabled={readOnly}
                value={bg}
                onChange={(next) => change('background', next)}
              />
              <Input
                aria-label="背景颜色"
                placeholder="输入颜色"
                disabled={readOnly}
                value={bg}
                onChange={(e) => change('background', e.target.value)}
              />
            </div>
          )}
          {(kind === 'gradient' || kind === 'image') && (
            <Input
              key={bg}
              disabled={readOnly}
              aria-label={kind === 'image' ? '背景图片' : '渐变'}
              placeholder={kind === 'image' ? '输入图片 URL' : '输入 CSS 渐变'}
              defaultValue={kind === 'image' && plainImage ? plainImage[1] : bg}
              onPressEnter={(e) => e.currentTarget.blur()}
              onBlur={(e) => {
                const source = e.target.value;
                if (kind === 'gradient') {
                  if (source !== bg) change('background', source);
                } else {
                  // 普通图片地址包装成 url()；已有的位置、尺寸与其他复合背景内容按原文保存。
                  const src = source.trim();
                  if (src !== (plainImage?.[1] ?? bg))
                    change(
                      'background',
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
          <span className="je-shadow-preview" aria-hidden="true">
            {shadow && shadow !== 'none' && <i style={{ boxShadow: shadow }} />}
          </span>
          <Select
            aria-label="阴影"
            disabled={readOnly}
            allowClear
            placeholder="无阴影"
            value={shadow || undefined}
            options={shadows}
            onChange={(next) => change('boxShadow', next)}
          />
        </div>
      </div>
    </Field>
  );
}
registerRenderer({ type: 'background-style', component: BackgroundStyle });
