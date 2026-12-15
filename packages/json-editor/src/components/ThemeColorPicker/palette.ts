/*
 * 组织取色面板的色板分组、色行和可搜索名称。
 * 将色块关联到主题 CSS 变量，并按统一命名规则生成状态色及其深浅变体。
 */

export interface ColorRow {
  name: string;
  /** 元组依次保存色块的可读名称和 CSS 自定义属性名。 */
  colors: [string, string][];
}

/**
 * 按辅助色命名规则生成一行色块，保证各状态的排列顺序和搜索标签一致。
 * 例如 success 对应 --color-bg-success 及其 -shade、-tint 变体。
 *
 * @param name 面板中的行标题，同时参与搜索和无障碍标签拼接。
 * @param status 状态标识，应与 theme.scss 中声明的辅助色后缀一致。
 * @returns 依次包含常规、加深和浅色的配置行，具体色值在面板挂载后解析。
 */
function statusRow(name: string, status: string): ColorRow {
  const base = '--color-bg-' + status;
  return {
    name,
    colors: [
      ['常规', base],
      ['加深', base + '-shade'],
      ['浅色', base + '-tint'],
    ],
  };
}

// 只存变量名，展示色值由当前实例的 CSS 决定。
export const palette: { name: string; rows: ColorRow[] }[] = [
  {
    name: '品牌色',
    rows: [
      {
        name: '品牌色',
        colors: [
          ['主色', '--brand-color'],
          ['按下', '--brand-color-shade'],
          ['悬停', '--brand-color-hover'],
          ['背景', '--brand-color-tint'],
          ['浅色背景', '--brand-color-tint-light'],
          ['禁用', '--brand-color-disabled'],
        ],
      },
    ],
  },
  {
    name: '中性色',
    rows: [
      {
        name: '文字',
        colors: [
          ['标题', '--color-text-title'],
          ['正文', '--color-text-primary'],
          ['辅助', '--color-text-secondary'],
          ['禁用', '--color-text-aid'],
          ['反白', '--color-text-inverse'],
        ],
      },
      {
        name: '填充',
        colors: [
          ['白色', '--color-bg-white'],
          ['浅色', '--color-bg-light'],
          ['默认', '--color-bg-default'],
          ['深色', '--color-bg-shade'],
        ],
      },
      {
        name: '线条',
        colors: [
          ['禁用', '--color-border-disabled'],
          ['浅色', '--color-border-light'],
          ['默认', '--color-border-default'],
          ['深色', '--color-border-dark'],
        ],
      },
    ],
  },
  {
    name: '辅助色',
    rows: [
      statusRow('成功', 'success'),
      statusRow('警告', 'warning'),
      statusRow('错误', 'error'),
    ],
  },
];
