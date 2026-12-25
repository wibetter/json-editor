/**
 * 圆环图的预览入口。Demo 将两侧编辑器当前的配置值和 Schema 传给这个组件。
 * chartModel 根据这些输入汇总数据，图表、图例、明细和对比指标读取同一份结果。
 * 组件只管理视图切换和分组高亮，不向配置中写入临时交互状态。
 */
import * as React from 'react';
import { Tooltip } from 'antd';
import {
  CalendarOutlined,
  DollarOutlined,
  EyeOutlined,
  PieChartOutlined,
  ShoppingCartOutlined,
  TableOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { chartModel, format } from './chartModel';
import './chart.scss';

// 键名对应 schemaData 中的指标 value。新增可选对比指标时，在此补充卡片图标。
const metricIcons = {
  pv: EyeOutlined,
  uv: TeamOutlined,
  orders: ShoppingCartOutlined,
  total: DollarOutlined,
};
const colors = [
  '#449cff',
  '#23c5ad',
  '#ffb449',
  '#f57b9e',
  '#a478f5',
  '#58c9ef',
];

// 源码模式允许替换整个配置。仅使用可渲染的文本、数字和带单位的 CSS 长度。
const text = (value) => (typeof value === 'string' ? value : '');
const length = (value) =>
  typeof value === 'number' ? value : text(value) || undefined;

/**
 * 将外观面板中的复合字段转换为卡片样式，只映射预览用到的属性。
 * 边框可统一设置，也可让某一条边覆盖统一值。四角独立时按 CSS 规定的
 * 左上、右上、右下、左下顺序拼接，数字需要显式补上 px。
 * 主题变量定义在卡片本身，切换编辑器主题时，引用该变量的颜色会一起更新。
 */
function cardStyle(style, theme) {
  const { border, backgroundStyle, borderRadius: radius } = style;
  return {
    '--brand-color': theme,
    '--brand-color-tint': 'color-mix(in srgb, ' + theme + ' 9%, white)',
    color: text(style.wrapperCustomStyle?.root?.color),
    background: text(backgroundStyle?.background) || '#fff',
    boxShadow: text(backgroundStyle?.boxShadow),
    borderTop: text(border?.borderTop ?? border?.border),
    borderRight: text(border?.borderRight ?? border?.border),
    borderBottom: text(border?.borderBottom ?? border?.border),
    borderLeft: text(border?.borderLeft ?? border?.border),
    borderRadius:
      typeof radius === 'object' && radius
        ? ['top-left', 'top-right', 'bottom-right', 'bottom-left']
            .map((key) => {
              const n = length(radius[key + '-border-radius']);
              return typeof n === 'number' ? n + 'px' : n || '0';
            })
            .join(' ')
        : length(radius),
  };
}

// SVG 原点位于圆心，零弧度指向正上方。屏幕上的 y 轴向下，因此角度沿顺时针增加。
const turn = 2 * Math.PI;
const point = (angle, radius) =>
  [radius * Math.sin(angle), -radius * Math.cos(angle)].join(' ');

/**
 * 根据起始角、扇区弧度和内半径生成 SVG 路径。外半径固定为 140，
 * 在半宽 148 的视图内为描边和高亮放大留出空间。
 * 沿外弧顺时针绘制后，沿内弧逆时针返回。内半径为零时直接连回圆心。
 */
function arc(start, sweep, inner) {
  // 间隙从两端各扣一次，限制其占比可以防止小扇区被间隙完全吞掉。
  const gap = Math.min(0.035, sweep / 6);
  const a = start + gap;
  const b = start + sweep - gap;
  const large = b - a > Math.PI ? 1 : 0; // 超过半圆时让 SVG 选择长弧。
  const outerArc =
    'M' + point(a, 140) + 'A140 140 0 ' + large + ' 1 ' + point(b, 140);
  return (
    outerArc +
    (inner
      ? 'L' +
        point(b, inner) +
        'A' +
        inner +
        ' ' +
        inner +
        ' 0 ' +
        large +
        ' 0 ' +
        point(a, inner) +
        'Z'
      : 'L0 0Z')
  );
}

/**
 * 每个分组的圆心角取决于未舍入的占比。值为零的分组留在图例和明细中，
 * 绘图时跳过它们，避免生成没有面积却可以聚焦的路径。
 */
function Donut({ model, style, props, active, setActive }) {
  const { total, slices, metric } = model;
  const inner =
    140 * Math.max(0, Math.min(0.9, Number(style.innerRadius ?? 0.69) || 0));
  const fields = Array.isArray(props.tooltipFields)
    ? props.tooltipFields
    : ['name', 'percent'];
  const selected = slices.find((item) => item.name === active);
  const visible = slices.filter((slice) => slice.value > 0);
  let angle = 0;
  return (
    <div
      className="chart-plot"
      style={{
        flexDirection: text(style.flexStyle?.flexDirection),
        alignItems: text(style.flexStyle?.alignItems),
        justifyContent: text(style.flexStyle?.justifyContent),
        margin: length(style.paddingMargin?.margin),
        padding: length(style.paddingMargin?.padding),
      }}
    >
      <svg
        viewBox="-148 -148 296 296"
        className="chart-donut"
        style={{ width: length(style.width), height: length(style.height) }}
        role="group"
        aria-label={model.title + '，合计 ' + format(total) + metric.unit}
      >
        {visible.map((slice) => {
          // 前一个扇区的终点即下一个扇区的起点，排序后按新的顺序累加角度。
          const start = angle;
          const sweep = turn * slice.ratio;
          angle += sweep;
          const labels = {
            name: slice.name,
            value: slice.formatted + metric.unit,
            percent: slice.percent,
          };
          // 按配置数组的顺序生成提示，全部取消时给 Tooltip 传入空标题。
          const tip = fields
            .map((field) => labels[field])
            .filter((v) => typeof v === 'string')
            .join(' · ');
          // 鼠标悬停和键盘聚焦共用分组名，使图例高亮与圆心读数保持同步。
          const events = {
            tabIndex: 0,
            role: 'img',
            'aria-label':
              slice.name +
              ' ' +
              format(slice.value) +
              metric.unit +
              ' ' +
              slice.percent,
            className:
              'chart-slice' + (active === slice.name ? ' is-active' : ''),
            style: { color: slice.color },
            onMouseEnter: () => setActive(slice.name),
            onMouseLeave: () => setActive(null),
            onFocus: () => setActive(slice.name),
            onBlur: () => setActive(null),
          };
          // 整圆的起点与终点重合，单条 SVG 圆弧无法表示它。改用圆的描边覆盖整个环带。
          return (
            <Tooltip
              key={slice.name}
              title={tip || null}
              trigger={['hover', 'focus']}
              mouseEnterDelay={0.08}
            >
              {visible.length === 1 ? (
                <circle
                  {...events}
                  r={(140 + inner) / 2}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={140 - inner}
                />
              ) : (
                <path
                  {...events}
                  d={arc(start, sweep, inner)}
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth={Math.min(4, sweep * 35)}
                  strokeLinejoin="round"
                />
              )}
            </Tooltip>
          );
        })}
        {/* 内圈较小时缩放文字，过小时隐藏。文字不接收指针事件，以免打断高亮。 */}
        {inner >= 58 && (
          <g
            textAnchor="middle"
            pointerEvents="none"
            transform={'scale(' + Math.min(1, inner / 90) + ')'}
          >
            <text y="-14" className="chart-donut__caption">
              {selected
                ? selected.name.slice(0, 10)
                : '总' +
                  metric.label +
                  (metric.unit ? ' (' + metric.unit + ')' : '')}
            </text>
            <text
              y="28"
              className="chart-donut__total"
              style={{
                fontSize: Math.min(
                  37,
                  238 / format(selected?.value ?? total).length,
                ),
              }}
            >
              {selected
                ? props.labelMode === 'value'
                  ? selected.formatted
                  : selected.percent
                : format(total)}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

/**
 * 数值模式按配置的小数位数显示，百分比模式额外列出原始汇总值。
 * 自定义图例文字可能重复，因此始终用分组名关联扇区和图例行。
 */
function Legend({ model, props, active, setActive }) {
  const percent = props.labelMode !== 'value';
  return (
    <div className={'chart-legend' + (percent ? '' : ' chart-legend--values')}>
      <div className="chart-legend__row chart-legend__heading">
        <span>{model.dimensionLabel}</span>
        <span>{model.metric.label}</span>
        {percent && <span>占比</span>}
      </div>
      {model.slices.map((slice) => (
        <div
          key={slice.name}
          className={
            'chart-legend__row' + (active === slice.name ? ' is-active' : '')
          }
          onMouseEnter={() => setActive(slice.name)}
          onMouseLeave={() => setActive(null)}
        >
          <span title={slice.label}>
            <i style={{ backgroundColor: slice.color }} />
            {slice.label}
          </span>
          <span>{percent ? format(slice.value) : slice.formatted}</span>
          {percent && <span>{slice.percent}</span>}
        </div>
      ))}
    </div>
  );
}

/** 明细表沿用扇区顺序，第一列指标为主指标，其余为对比指标。占比只针对主指标。 */
function Details({ model }) {
  return (
    <div className="chart-details">
      <table>
        <thead>
          <tr>
            <th>{model.dimensionLabel}</th>
            {model.columns.map((metric) => (
              <th key={metric.value}>
                {metric.label} ({metric.unit})
              </th>
            ))}
            <th>占比</th>
          </tr>
        </thead>
        <tbody>
          {model.slices.map((slice) => (
            <tr key={slice.name}>
              <th>{slice.name}</th>
              {model.columns.map(({ value }) => (
                <td key={value}>{format(slice.sums.get(value))}</td>
              ))}
              <td>{slice.percent}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th>合计</th>
            {model.columns.map(({ value }) => (
              <td key={value}>{format(model.totals.get(value))}</td>
            ))}
            <td>{model.total ? '100%' : '—'}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

/**
 * data 是 JSONEditor 输出的整份 JSON，schema 提供当前选项和字段定义。
 * theme 控制主题色，expanded 让移动端全屏预览使用完整图例。
 * 统计周期只在标题下展示，样例行已经是汇总数据，没有逐日记录可供筛选。
 */
export default function ChartPreview({ data, schema, theme, expanded }) {
  const [table, setTable] = React.useState(false);
  const [active, setActive] = React.useState(null);
  const style = data?.style ?? {};
  const props = data?.props ?? {};
  const period = props.schedule?.period;
  const dates = [text(period?.rangeStart), text(period?.rangeEnd)].filter(
    Boolean,
  );
  const title = style.textStyle ?? {};
  // 仅在配置值或 Schema 改变时重新汇总。悬停、切换明细和画布缩放都复用当前结果。
  const model = React.useMemo(() => {
    const result = chartModel(data, schema);
    const primary = text(data?.style?.chartColor) || 'var(--brand-color)';
    // index 是排序前的分组序号，所以切换排序不会换色。预设色用完后按黄金角扩展色相。
    result.slices.forEach((slice) => {
      slice.color =
        slice.index === 0
          ? primary
          : colors[slice.index - 1] ||
            'hsl(' + ((slice.index * 137.5) % 360) + ', 70%, 58%)';
    });
    return result;
  }, [data, schema]);
  // 筛选或切换明细可能直接卸载当前扇区，浏览器不会再触发移出事件。
  React.useEffect(() => setActive(null), [model, table]);
  const position = ['top', 'left', 'bottom', 'right'].includes(
    props.legendAlign,
  )
    ? props.legendAlign
    : 'right';
  const interaction = { model, props, active, setActive };
  return (
    <article
      className={expanded ? 'chart-card chart-card--expanded' : 'chart-card'}
      style={cardStyle(style, theme)}
    >
      <div className="chart-head">
        <div>
          <h1
            style={{
              fontSize: length(title.fontSize),
              color: text(title.color),
              fontWeight: length(title.fontWeight),
              fontFamily: text(title.fontFamily),
              fontStyle: text(title.fontStyle),
              textAlign: text(title.textAlign),
              textDecoration: text(title.textDecoration),
            }}
          >
            {model.title}
          </h1>
          {dates.length > 0 && (
            <div
              className="chart-period"
              style={{
                color: text(style.wrapperCustomStyle?.['.chart-period']?.color),
              }}
            >
              <CalendarOutlined />
              {dates.join('  –  ')}
            </div>
          )}
        </div>
        <div className="chart-switch" role="group" aria-label="预览方式">
          <button
            type="button"
            aria-label="图表"
            aria-pressed={!table}
            onClick={() => setTable(false)}
          >
            <PieChartOutlined />
            <span>图表</span>
          </button>
          <button
            type="button"
            aria-label="明细"
            aria-pressed={table}
            onClick={() => setTable(true)}
          >
            <TableOutlined />
            <span>明细</span>
          </button>
        </div>
      </div>
      {/* 主指标为零时仍可查看明细中的其他指标，圆环视图则给出具体的空状态原因。 */}
      {table && model.slices.length > 0 ? (
        <Details model={model} />
      ) : !model.total ? (
        <div className="chart-empty">
          <PieChartOutlined />
          <strong>
            {model.slices.length ? '当前指标合计为零' : '暂无匹配的数据'}
          </strong>
          <span>请调整数据筛选条件或编辑样例数据。</span>
        </div>
      ) : (
        <div className={'chart-main chart-main--' + position}>
          <Donut {...interaction} style={style} />
          {props.showLegend !== false && <Legend {...interaction} />}
        </div>
      )}
      {model.comparison.length > 0 && (
        <footer className="chart-metrics">
          {model.comparison.map(({ label, value, unit }) => {
            const Icon = metricIcons[value];
            return (
              <div
                key={value}
                className={'chart-metric chart-metric--' + value}
              >
                <span className="chart-metric__icon">
                  <Icon />
                </span>
                <div>
                  <span>{label}</span>
                  <strong>
                    {format(model.totals.get(value))}
                    <small>{unit}</small>
                  </strong>
                </div>
              </div>
            );
          })}
        </footer>
      )}
    </article>
  );
}
