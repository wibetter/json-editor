/*
 * 适配自定义取色器，将选色结果转换为保留透明度的 RGBA 字符串。
 * 分开发送拖动中的实时变化和选色完成通知，便于外层分别更新预览与常用色。
 */

import * as React from 'react';
// @ts-ignore react-color 没有附带类型声明
import { SketchPicker } from 'react-color';

interface Props {
  color?: string;
  /** 取色过程中实时传回 RGBA 值，用于刷新预览。 */
  onChange: (value: string) => void;
  /** 本次选色结束时传回最终颜色，供外层更新常用色。 */
  onComplete: (value: string) => void;
}

interface Selection {
  rgb: { r: number; g: number; b: number; a: number };
}

/**
 * 把 SketchPicker 的选色结果转换成编辑器使用的 CSS 颜色字符串。
 * 使用 rgb 字段可以保留透明度，包括完全透明时的 0。
 *
 * @param selection 取色器返回的对象，rgb 包含三个整数通道和 0 到 1 的透明度。
 * @returns 可直接传给颜色字段和常用颜色列表的 rgba() 字符串。
 */
function rgba({ rgb }: Selection) {
  return `rgba(${rgb.r},${rgb.g},${rgb.b},${rgb.a})`;
}

/**
 * 将自定义取色器的实时变化和一次选色完成后的操作分开处理。
 * 两个回调使用同一种 RGBA 表示，避免拖动产生的中间颜色占满常用颜色列表。
 *
 * @param props.color 当前实际颜色，由外层面板解析主题变量。缺省时显示白色。
 * @param props.onChange 每次颜色变化时调用，供外层实时更新字段和预览。
 * @param props.onComplete 取色器报告本次操作完成时调用，供外层记录最终颜色。
 * @returns 隐藏内置预设色、保留透明度调节的 SketchPicker。
 */
export default function CustomColor({ color, onChange, onComplete }: Props) {
  return (
    <SketchPicker
      color={color || '#fff'}
      width="100%"
      styles={{ default: { picker: { padding: 0, boxShadow: 'none' } } }}
      presetColors={[]}
      onChange={(selected: Selection) => onChange(rgba(selected))}
      onChangeComplete={(selected: Selection) => onComplete(rgba(selected))}
    />
  );
}
