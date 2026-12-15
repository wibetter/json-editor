/*
 * 按布局操作名称导出方向、分布和对齐图标，供弹性布局按钮按当前轴向选用和旋转。
 */

import * as React from 'react';

/*! Flex icon artwork adapted from amis-editor, Copyright 2023 Baidu (Apache-2.0).
 * Retains only SVG geometry and opacity. See AMIS-ICONS-LICENSE.txt. */
export const icons = {
  row: (
    <svg viewBox="0 0 19 9" aria-hidden="true" focusable="false">
      <path d="M16 4h-4v1h4v2l3-2.5L16 2v2zM6 0h5v9H6z" />
      <path opacity=".4" d="M1 1h3v7H1z" />
      <path d="M1 1v7h3V1H1zM0 0h5v9H0V0z" />
    </svg>
  ),
  column: (
    <svg viewBox="0 0 9 18" aria-hidden="true" focusable="false">
      <path d="M0 6h9v5H0zm5 9v-3H4v3H2l2.5 3L7 15H5z" />
      <path opacity=".4" d="M1 1h7v3H1z" />
      <path d="M1 1v3h7V1H1zM0 0h9v5H0V0z" />
    </svg>
  ),
  justifyStart: (
    <svg viewBox="0 0 24 17" aria-hidden="true" focusable="false">
      <path opacity=".5" d="M0 0h1v17H0z" />
      <path d="M8 4h5v9H8z" />
      <path opacity=".4" d="M3 5h3v7H3z" />
      <path d="M3 5v7h3V5H3zM2 4h5v9H2V4z" />
    </svg>
  ),
  justifyCenter: (
    <svg viewBox="0 0 13 17" aria-hidden="true" focusable="false">
      <path opacity=".5" d="M6 0h1v17H6z" />
      <path d="M8 4h5v9H8z" />
      <path opacity=".4" d="M1 5h3v7H1z" />
      <path d="M1 5v7h3V5H1zM0 4h5v9H0V4z" />
    </svg>
  ),
  justifyEnd: (
    <svg viewBox="0 0 24 17" aria-hidden="true" focusable="false">
      <path opacity=".5" d="M23 0h1v17h-1z" />
      <path d="M17 4h5v9h-5z" />
      <path opacity=".4" d="M12 5h3v7h-3z" />
      <path d="M12 5v7h3V5h-3zm-1-1h5v9h-5V4z" />
    </svg>
  ),
  between: (
    <svg viewBox="0 0 24 17" aria-hidden="true" focusable="false">
      <path opacity=".5" d="M0 0h1v17H0zm23 0h1v17h-1z" />
      <path d="M17 4h5v9h-5z" />
      <path opacity=".4" d="M3 5h3v7H3z" />
      <path d="M3 5v7h3V5H3zM2 4h5v9H2V4z" />
    </svg>
  ),
  around: (
    <svg viewBox="0 0 16 17" aria-hidden="true" focusable="false">
      <path
        opacity=".5"
        d="M2 0h1v17H2V0zm0 3.5h1v10H2v-10zM13 0h1v17h-1V0zm0 3.5h1v10h-1v-10z"
      />
      <path d="M11 4h5v9h-5z" />
      <path opacity=".4" d="M1 5h3v7H1z" />
      <path d="M1 5v7h3V5H1zM0 4h5v9H0V4z" />
    </svg>
  ),
  alignStart: (
    <svg viewBox="0 0 21 18" aria-hidden="true" focusable="false">
      <path opacity=".5" d="M0 0h21v1H0z" />
      <path d="M11 2h5v9h-5z" />
      <path opacity=".4" d="M6 3h3v7H6z" />
      <path d="M6 3v7h3V3H6zM5 2h5v9H5V2z" />
    </svg>
  ),
  alignCenter: (
    <svg viewBox="0 0 21 9" aria-hidden="true" focusable="false">
      <path opacity=".5" d="M0 4h21v1H0V4zm4.5 0h6v1h-6V4zm6 0h6v1h-6V4z" />
      <path d="M11 0h5v9h-5z" />
      <path opacity=".4" d="M6 1h3v7H6z" />
      <path d="M6 1v7h3V1H6zM5 0h5v9H5V0z" />
    </svg>
  ),
  alignEnd: (
    <svg viewBox="0 0 21 18" aria-hidden="true" focusable="false">
      <path opacity=".5" d="M0 17h21v1H0z" />
      <path d="M11 7h5v9h-5z" />
      <path opacity=".4" d="M6 8h3v7H6z" />
      <path d="M6 8v7h3V8H6zM5 7h5v9H5V7z" />
    </svg>
  ),
  baseline: (
    <svg viewBox="0 0 21 11" aria-hidden="true" focusable="false">
      <path opacity=".5" d="M0 5h21v1H0V5zm4.5 0h6v1h-6V5zm6 0h6v1h-6V5z" />
      <path d="M11 1h5v9h-5V1zm1 1h3v3h-3V2z" />
      <path opacity=".4" d="M6 5h3v5H6z" />
      <path d="M6 3v7h3V3H6zM5 2h5v9H5V2z" />
    </svg>
  ),
  stretch: (
    <svg viewBox="0 0 21 18" aria-hidden="true" focusable="false">
      <path opacity=".5" d="M0 17h21v1H0zM0 0h21v1H0z" />
      <path d="M11 2h5v14h-5z" />
      <path opacity=".4" d="M6 3h3v12H6z" />
      <path d="M6 3v12h3V3H6zM5 2h5v14H5V2z" />
    </svg>
  ),
};
