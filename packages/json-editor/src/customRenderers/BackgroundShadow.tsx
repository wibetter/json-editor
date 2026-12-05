import * as React from 'react';
import { ColorPicker, Input, Select } from 'antd';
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
 * wrapperCustomStyle 的 CSS 对象，容器模式直接维护 background 和 boxShadow。
 */
function BackgroundShadow(props: BaseRendererProps) {
  const { value, save, update, patch } = useField(props);
  const {
    styleMode,
    readOnly,
    themeClass = 'baseControlClassName',
  } = props.targetJsonSchema;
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
  // 旧版按类名分组，新旧字段并存时优先使用扁平值。仅回显默认态，加载时不修改数据。
  const legacy = value?.[themeClass];
  const bg = value?.background ?? legacy?.['background:default'] ?? '';
  const shadow = value?.boxShadow ?? legacy?.['boxShadow:default'];
  const kind = !bg
    ? 'none'
    : /^url\(/i.test(bg)
      ? 'image'
      : /gradient\(/i.test(bg)
        ? 'gradient'
        : 'color';
  /** 首次编辑旧数据时一次迁移两个默认值，去掉已取消的状态键；保留同组及同层的其他属性。 */
  function change(key: 'background' | 'boxShadow', next?: string) {
    update((current) => {
      const result = { ...current };
      const group = current[themeClass];
      if (group && typeof group === 'object' && !Array.isArray(group)) {
        const rest = { ...group };
        for (const property of ['background', 'boxShadow']) {
          if (result[property] == null && group[property + ':default'] != null)
            result[property] = group[property + ':default'];
          for (const state of ['default', 'hover', 'active'])
            delete rest[property + ':' + state];
        }
        if (Object.keys(rest).length) result[themeClass] = rest;
        else delete result[themeClass];
      }
      return withProperty(result, key, next || undefined);
    });
  }
  // 简单图片背景展示 URL，带位置、尺寸或颜色的完整 CSS 背景保留原文。
  const plainImage = /^url\("([^"\\]*)"\)$/.exec(bg);
  // 旧报表可能保存任意 CSS 阴影。原样回显，直到用户主动选择其他预设。
  const customShadow =
    !!shadow && !shadows.some((option) => option.value === shadow);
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
          {kind === 'color' && (
            <div className="je-background-color">
              <ColorPicker
                aria-label="选择背景颜色"
                disabled={readOnly}
                value={bg}
                onChangeComplete={(c) => change('background', c.toRgbString())}
              />
              <Input
                aria-label="背景颜色"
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
            options={
              customShadow
                ? [...shadows, { label: '自定义阴影', value: shadow }]
                : shadows
            }
            onChange={(next) => change('boxShadow', next)}
          />
        </div>
        {customShadow && (
          <Input
            key={shadow}
            aria-label="自定义阴影"
            defaultValue={shadow}
            disabled={readOnly}
            onPressEnter={(e) => e.currentTarget.blur()}
            onBlur={(e) => {
              if (e.target.value !== shadow)
                change('boxShadow', e.target.value);
            }}
          />
        )}
      </div>
    </Field>
  );
}
registerRenderer({ type: 'background-shadow', component: BackgroundShadow });
