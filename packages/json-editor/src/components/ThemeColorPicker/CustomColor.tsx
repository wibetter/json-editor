import * as React from 'react';
// @ts-ignore react-color 没有附带类型声明
import { SketchPicker } from 'react-color';

interface Props {
  color?: string;
  onChange: (value: string) => void;
  onComplete: (value: string) => void;
}

interface Selection {
  rgb: { r: number; g: number; b: number; a: number };
}

function rgba({ rgb }: Selection) {
  return `rgba(${rgb.r},${rgb.g},${rgb.b},${rgb.a})`;
}

/** 拖动时实时预览，停止拖动后才将最终颜色加入常用颜色。 */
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
