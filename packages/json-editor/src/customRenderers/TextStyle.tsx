import * as React from 'react';
import { ColorPicker, Input, Select } from 'antd';
import {
  AlignCenterOutlined,
  AlignLeftOutlined,
  AlignRightOutlined,
  MenuOutlined,
  UnorderedListOutlined,
  ItalicOutlined,
  UnderlineOutlined,
  StrikethroughOutlined,
  VerticalAlignTopOutlined,
  VerticalAlignMiddleOutlined,
  VerticalAlignBottomOutlined,
} from '@ant-design/icons';
import { registerRenderer } from '$core/factory';
import { BaseRendererProps } from '$types/index';
import {
  reportTextFields,
  defaultReportTextFields,
} from '@wibetter/json-utils';
import { Field, useField, withProperty } from '$components/Field';
import './TextStyle.scss';

const horizontal = [
  ['left', '左对齐', AlignLeftOutlined],
  ['center', '居中', AlignCenterOutlined],
  ['right', '右对齐', AlignRightOutlined],
  ['justify', '两端对齐', MenuOutlined],
] as const;
const vertical = [
  ['top', '顶部对齐', VerticalAlignTopOutlined],
  ['middle', '垂直居中', VerticalAlignMiddleOutlined],
  ['bottom', '底部对齐', VerticalAlignBottomOutlined],
] as const;
const weightOptions = reportTextFields.find(
  ({ key }) => key === 'fontWeight',
)?.options;

/** 按 fields 裁剪整行和单个工具。每次只更新所编辑的属性，保留已有报表中的其他样式。 */
function TextStyle(props: BaseRendererProps) {
  const { value, patch, update } = useField(props);
  const { fields, readOnly } = props.targetJsonSchema;
  const visible = Array.isArray(fields) ? fields : defaultReportTextFields;
  const has = (key: string) => visible.includes(key);
  // 展开状态只属于当前面板。折叠以及只读模式下查看工具均不触发样式写回。
  const [expanded, setExpanded] = React.useState(false);
  const hasMore = [
    'fontStyle',
    'textDecoration',
    'textAlign',
    'verticalAlign',
  ].some(has);
  const toggle = hasMore && (
    <button
      type="button"
      className="je-text-toggle"
      aria-label="更多字体样式"
      title={expanded ? '收起更多字体样式' : '展开更多字体样式'}
      aria-expanded={expanded}
      onClick={() => setExpanded((open) => !open)}
    >
      <UnorderedListOutlined />
    </button>
  );
  const family =
    value?.fontFamily == null && value?.['font-family'] != null
      ? 'font-family'
      : 'fontFamily';

  /** 长度允许 CSS 单位。失焦后统一提交，无单位的非负十进制数沿用报表的数值格式。 */
  function lengthInput(key: string, label: string) {
    const current = String(value?.[key] ?? '');
    return (
      <Input
        key={current}
        aria-label={label}
        placeholder={label}
        disabled={readOnly}
        defaultValue={current}
        onPressEnter={(e) => e.currentTarget.blur()}
        onBlur={(e) => {
          const next = e.target.value.trim();
          if (next !== current)
            patch(
              key,
              /^\d+(?:\.\d+)?$/.test(next) ? Number(next) : next || undefined,
            );
        }}
      />
    );
  }
  /** 原生按钮支持键盘操作。再次按下已选工具会清除该覆盖值，让文字继承外层样式。 */
  function tool(
    label: string,
    Icon: typeof AlignLeftOutlined,
    active: boolean,
    toggle: () => void,
  ) {
    return (
      <button
        key={label}
        type="button"
        aria-label={label}
        title={label}
        aria-pressed={active}
        disabled={readOnly}
        onClick={toggle}
      >
        <Icon />
      </button>
    );
  }
  /** 下划线与删除线共享 CSS 属性，基于最新值切换单个词，同时保留其他装饰与颜色。 */
  function decoration(
    token: string,
    label: string,
    Icon: typeof UnderlineOutlined,
  ) {
    return tool(
      label,
      Icon,
      String(value?.textDecoration ?? '')
        .split(/\s+/)
        .includes(token),
      () =>
        update((current) => {
          const tokens = String(current.textDecoration ?? '')
            .split(/\s+/)
            .filter(
              (t) =>
                t &&
                ![
                  'none',
                  'inherit',
                  'initial',
                  'unset',
                  'revert',
                  'revert-layer',
                ].includes(t),
            );
          const next = tokens.includes(token)
            ? tokens.filter((t) => t !== token)
            : [...tokens, token];
          return withProperty(
            current,
            'textDecoration',
            next.join(' ') || undefined,
          );
        }),
    );
  }
  function alignment(
    key: string,
    options: typeof horizontal | typeof vertical,
  ) {
    return (
      <div
        className="je-text-tools"
        role="group"
        aria-label={key === 'textAlign' ? '水平对齐' : '垂直对齐'}
      >
        {options.map(([option, label, Icon]) =>
          tool(label, Icon, value?.[key] === option, () =>
            patch(key, value?.[key] === option ? undefined : option),
          ),
        )}
      </div>
    );
  }
  return (
    <Field {...props} titleAction={toggle}>
      <div className="je-text-style">
        {(has('color') || has('fontSize')) && (
          <div className="je-text-primary">
            {has('color') && (
              <ColorPicker
                disabled={readOnly}
                value={value?.color || null}
                onChangeComplete={(color) =>
                  patch('color', color.toRgbString())
                }
                panelRender={(panel) => (
                  <>
                    {panel}
                    <Input
                      aria-label="颜色值"
                      placeholder="CSS 颜色"
                      value={value?.color ?? ''}
                      onChange={(e) =>
                        patch('color', e.target.value || undefined)
                      }
                    />
                  </>
                )}
              >
                <button
                  type="button"
                  className="je-text-color"
                  aria-label="文字颜色"
                  title={value?.color || '文字颜色'}
                  disabled={readOnly}
                >
                  <span style={{ backgroundColor: value?.color }} />
                </button>
              </ColorPicker>
            )}
            {has('fontSize') && lengthInput('fontSize', '字号')}
          </div>
        )}
        {['fontWeight', 'lineHeight', 'fontFamily'].some(has) && (
          <div className="je-text-metrics">
            {has('fontWeight') && (
              <div>
                <Select
                  aria-label="字重"
                  placeholder="字重"
                  allowClear
                  disabled={readOnly}
                  value={value?.fontWeight}
                  options={weightOptions}
                  onChange={(v) => patch('fontWeight', v)}
                />
                <span>字重</span>
              </div>
            )}
            {has('lineHeight') && (
              <div>
                {lengthInput('lineHeight', '行高')}
                <span>行高</span>
              </div>
            )}
            {has('fontFamily') && (
              <div>
                <Input
                  aria-label="字体族"
                  placeholder="字体"
                  disabled={readOnly}
                  value={value?.[family] ?? ''}
                  onChange={(e) => patch(family, e.target.value || undefined)}
                />
                <span>字体</span>
              </div>
            )}
          </div>
        )}
        {expanded && (has('fontStyle') || has('textDecoration')) && (
          <div className="je-text-tools" role="group" aria-label="文字修饰">
            {has('fontStyle') &&
              tool('斜体', ItalicOutlined, value?.fontStyle === 'italic', () =>
                patch(
                  'fontStyle',
                  value?.fontStyle === 'italic' ? undefined : 'italic',
                ),
              )}
            {has('textDecoration') && (
              <>
                {decoration('underline', '下划线', UnderlineOutlined)}
                {decoration('line-through', '删除线', StrikethroughOutlined)}
              </>
            )}
          </div>
        )}
        {expanded && (has('textAlign') || has('verticalAlign')) && (
          <div className="je-text-alignment">
            {has('textAlign') && alignment('textAlign', horizontal)}
            {has('verticalAlign') && alignment('verticalAlign', vertical)}
          </div>
        )}
      </div>
    </Field>
  );
}
registerRenderer({ type: 'text-style', component: TextStyle });
