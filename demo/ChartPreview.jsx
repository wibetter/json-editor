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

const metricIcons = {
  pv: EyeOutlined,
  uv: TeamOutlined,
  orders: ShoppingCartOutlined,
  total: DollarOutlined,
};
const colors = ['#449cff', '#23c5ad', '#ffb449', '#f57b9e', '#a478f5', '#58c9ef'];
const text = (value) => (typeof value === 'string' ? value : '');
const length = (value) => (typeof value === 'number' ? value : text(value) || undefined);

// 只映射示例允许用户修改的样式，避免把任意 JSON 属性透传到 DOM。
function cardStyle(style, theme) {
  const { border, backgroundStyle, borderRadius: radius } = style;
  return {
    '--brand-color': theme,
    '--brand-color-tint': 'color-mix(in srgb, ' + theme + ' 9%, white)',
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

// 两段同心圆弧围成扇区。小扇区按比例缩小间隙，只有一组时直接画完整的圆环。
const turn = 2 * Math.PI;
const point = (angle, radius) => [radius * Math.sin(angle), -radius * Math.cos(angle)].join(' ');
function arc(start, sweep, inner) {
  const gap = Math.min(0.035, sweep / 6);
  const a = start + gap;
  const b = start + sweep - gap;
  const large = b - a > Math.PI ? 1 : 0;
  const outerArc = 'M' + point(a, 140) + 'A140 140 0 ' + large + ' 1 ' + point(b, 140);
  return (
    outerArc +
    (inner
      ? 'L' + point(b, inner) + 'A' + inner + ' ' + inner + ' 0 ' + large + ' 0 ' + point(a, inner) + 'Z'
      : 'L0 0Z')
  );
}

function Donut({ model, style, props, active, setActive }) {
  const { total, slices, metric } = model;
  const inner = 140 * Math.max(0, Math.min(0.9, Number(style.innerRadius ?? 0.69) || 0));
  const fields = Array.isArray(props.tooltipFields) ? props.tooltipFields : ['name', 'percent'];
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
          const start = angle;
          const sweep = turn * slice.ratio;
          angle += sweep;
          const labels = { name: slice.name, value: slice.formatted + metric.unit, percent: slice.percent };
          const tip = fields
            .map((field) => labels[field])
            .filter((v) => typeof v === 'string')
            .join(' · ');
          const events = {
            tabIndex: 0,
            role: 'img',
            'aria-label': slice.name + ' ' + format(slice.value) + metric.unit + ' ' + slice.percent,
            className: 'chart-slice' + (active === slice.name ? ' is-active' : ''),
            style: { color: slice.color },
            onMouseEnter: () => setActive(slice.name),
            onMouseLeave: () => setActive(null),
            onFocus: () => setActive(slice.name),
            onBlur: () => setActive(null),
          };
          return (
            <Tooltip key={slice.name} title={tip || null} trigger={['hover', 'focus']} mouseEnterDelay={0.08}>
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
        {inner >= 58 && (
          <g textAnchor="middle" pointerEvents="none" transform={'scale(' + Math.min(1, inner / 90) + ')'}>
            <text y="-14" className="chart-donut__caption">
              {selected
                ? selected.name.slice(0, 10)
                : '总' + metric.label + (metric.unit ? ' (' + metric.unit + ')' : '')}
            </text>
            <text
              y="28"
              className="chart-donut__total"
              style={{ fontSize: Math.min(37, 238 / format(selected?.value ?? total).length) }}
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
          className={'chart-legend__row' + (active === slice.name ? ' is-active' : '')}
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

export default function ChartPreview({ data, schema, theme }) {
  const [table, setTable] = React.useState(false);
  const [active, setActive] = React.useState(null);
  const style = data?.style ?? {};
  const props = data?.props ?? {};
  const period = data?.schedule?.period;
  const dates = [text(period?.rangeStart), text(period?.rangeEnd)].filter(Boolean);
  const title = style.textStyle ?? {};
  const model = React.useMemo(() => {
    const result = chartModel(data, schema);
    const primary = text(data?.style?.chartColor) || 'var(--brand-color)';
    result.slices.forEach((slice) => {
      slice.color =
        slice.index === 0
          ? primary
          : colors[slice.index - 1] || 'hsl(' + ((slice.index * 137.5) % 360) + ', 70%, 58%)';
    });
    return result;
  }, [data, schema]);
  // 筛选或切换明细可能直接卸载当前扇区，浏览器不会再触发移出事件。
  React.useEffect(() => setActive(null), [model, table]);
  const position = ['top', 'left', 'bottom', 'right'].includes(props.legendAlign)
    ? props.legendAlign
    : 'right';
  const interaction = { model, props, active, setActive };
  return (
    <article className="chart-card" style={cardStyle(style, theme)}>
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
            <div className="chart-period">
              <CalendarOutlined />
              {dates.join('  –  ')}
            </div>
          )}
        </div>
        <div className="chart-switch" role="group" aria-label="预览方式">
          <button type="button" aria-label="图表" aria-pressed={!table} onClick={() => setTable(false)}>
            <PieChartOutlined />
            <span>图表</span>
          </button>
          <button type="button" aria-label="明细" aria-pressed={table} onClick={() => setTable(true)}>
            <TableOutlined />
            <span>明细</span>
          </button>
        </div>
      </div>
      {table && model.slices.length > 0 ? (
        <Details model={model} />
      ) : !model.total ? (
        <div className="chart-empty">
          <PieChartOutlined />
          <strong>{model.slices.length ? '当前指标合计为零' : '暂无匹配的数据'}</strong>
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
              <div key={value} className={'chart-metric chart-metric--' + value}>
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
