/*
 * 提供内置动作、自定义动作和组件特性动作的搜索、分组选择和参数配置弹窗。
 * 按动作定义生成目标组件、参数和执行条件表单，校验通过后向事件面板提交单个动作。
 */

import isEqual from 'lodash/isEqual';
import * as React from 'react';
import { Button, Input, Modal, Select, Switch } from 'antd';
import {
  CheckOutlined,
  DeleteOutlined,
  PlusOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import type { ComponentAction } from './types';
import { variableRows, VariableRow } from '$renderers/InputFormula/variables';
import type { ActionCatalog, EventActionOption, EventOption } from './catalog';
import { ActionDraft, DraftData, ValueDraft } from './draft';
import FlowEditor from './FlowEditor';
import ValueInput from './ValueInput';
import { fieldsFor } from './parameters';
import { ParameterFields } from './ParameterFields';

interface DialogProps {
  catalog: ActionCatalog;
  event?: EventOption;
  eventName: string;
  previous: ComponentAction[];
  rootActions?: ComponentAction[];
  path?: string;
  initial?: ComponentAction;
  locals?: string[];
  inLoop?: boolean;
  /** 提交校验通过的动作，由外层决定追加或替换。 */
  onSave: (action: ComponentAction) => void;
  /** 放弃当前动作草稿并关闭弹窗。 */
  onCancel: () => void;
}

interface DialogState {
  search: string;
  option: EventActionOption;
  draft: DraftData;
  error: string;
}

/** 动作定义决定目标、固定输入和附加参数的组合。弹窗只在确认时向外提交。 */
export default class ActionDialog extends React.PureComponent<
  DialogProps,
  DialogState
> {
  /** 编辑时定位原动作。新增时选择目录的第一项，空目录由事件面板禁用入口。 */
  constructor(props: DialogProps) {
    super(props);
    const { catalog, initial } = props;
    const option =
      catalog.actions.get(initial?.actionType ?? '') ??
      Array.from(catalog.actions.values())[0];
    this.state = {
      search: '',
      option,
      draft: ActionDraft.open(option, initial),
      error: '',
    };
  }

  /** 切换类型后重建草稿。切回初始类型时还原已保存的数据，避免串用其他动作的参数。 */
  private selectAction(option: EventActionOption) {
    if (isEqual(option, this.state.option)) return;
    const { initial } = this.props;
    const draft = ActionDraft.open(
      option,
      initial?.actionType === option.type ? initial : undefined,
    );
    this.setState({ option, draft, error: '' });
  }

  /** 上下文变量对当前实例的所有事件可见，事件变量和前序输出仍限定在各自的规则中。 */
  private variables() {
    const { catalog, event, previous } = this.props;
    return variableRows([
      { label: '事件名称', value: 'event.type' },
      {
        label: '事件数据',
        value: 'event.data',
        children: event?.variables,
      },
      // 沿用公式变量的完整路径和层级，避免给上下文变量自动拼接 event.data 前缀。
      ...catalog.variables,
      ...(catalog.formula?.variables ?? []),
      ...(this.props.locals ?? []).map((value) => ({
        value,
        label: value,
        tag: '循环变量',
      })),
      ...previous
        .filter((item) => item.outputVar)
        .map((item) => ({
          label: item.outputVar,
          value: 'event.data.' + item.outputVar,
          tag: '动作结果',
        })),
    ]);
  }

  /** 保留草稿中其余输入，在下一次修改时清除先前的校验提示。 */
  private edit(change: Partial<DraftData>) {
    this.setState(({ draft }) => ({
      draft: { ...draft, ...change },
      error: '',
    }));
  }

  /** 固定输入以参数名定位。文本和开关统一转为 ValueDraft，提交时恢复各自的类型。 */
  private editValue(name: string, value: ValueDraft) {
    this.edit({ values: { ...this.state.draft.values, [name]: value } });
  }

  /** 参数行允许尚未完成的键名，保存时统一校验重名、特殊键与 JSON 格式。 */
  private editRow(index: number, change: Partial<DraftData['rows'][number]>) {
    this.edit({
      rows: this.state.draft.rows.map((row, i) =>
        i === index ? { ...row, ...change } : row,
      ),
    });
  }

  /** 只在校验成功后通知父面板。失败时保持弹窗和用户输入，方便直接修正。 */
  private confirm = () => {
    const { draft, option } = this.state;
    const { catalog, initial, onSave } = this.props;
    let action: ComponentAction;
    try {
      if (!isEqual(catalog.actions.get(option.type), option))
        throw Error('actionType 动作目录已更新，请重新选择动作');
      if (catalog.strict && !this.props.event)
        throw Error('事件已失效：' + this.props.eventName);
      action = ActionDraft.submit(draft, option, catalog, initial, {
        rootActions: this.props.rootActions,
        path: this.props.path,
        previous: this.props.previous,
        locals: this.props.locals,
        inLoop: this.props.inLoop,
      });
    } catch (cause) {
      this.setState({ error: (cause as Error).message });
      return;
    }
    onSave(action);
  };

  /** 按动作能力过滤目标列表。宿主未提供目录时允许填写业务组件 ID。 */
  private renderTarget() {
    const { catalog } = this.props;
    const { draft, option } = this.state;
    if (!option.target) return null;
    const targets = catalog.components.filter((item) =>
      catalog.supports(item, option),
    );
    const paths = targets.find(
      (item) => item.id === draft.componentId,
    )?.targetRows;
    const current = catalog.currentRows;
    const sameRow =
      current &&
      paths?.some((path) => JSON.stringify(path) === JSON.stringify(current));
    const error =
      draft.componentId &&
      catalog.targetError(option, draft.componentId, draft.targetRows);
    return (
      <>
        <div className="je-action-line">
          <span className="is-required">目标组件</span>
          {!catalog.manualTarget ? (
            <Select
              showSearch
              optionFilterProp="label"
              aria-label="目标组件"
              value={draft.componentId || undefined}
              placeholder="请选择目标组件"
              notFoundContent="没有支持此动作的组件"
              options={targets.map((item) => ({
                value: item.id,
                label: item.label + ' · ' + item.id,
              }))}
              onChange={(componentId) =>
                this.edit({ componentId, targetRows: undefined })
              }
            />
          ) : (
            <Input
              aria-label="目标组件"
              placeholder="请输入业务组件 ID"
              value={draft.componentId}
              onChange={(e) => this.edit({ componentId: e.target.value })}
            />
          )}
        </div>
        {paths && (
          <div className="je-action-line">
            <span className="is-required">目标行</span>
            <Select
              aria-label="目标行"
              placeholder="请选择完整行键路径"
              value={
                draft.targetRows
                  ? JSON.stringify(draft.targetRows)
                  : sameRow
                    ? 'current'
                    : undefined
              }
              options={[
                ...(sameRow
                  ? [
                      {
                        value: 'current',
                        label: '跟随当前行 · ' + JSON.stringify(current),
                      },
                    ]
                  : []),
                ...paths.map((path) => ({
                  value: JSON.stringify(path),
                  label: JSON.stringify(path),
                })),
              ]}
              onChange={(key) =>
                this.edit({
                  targetRows: key === 'current' ? undefined : JSON.parse(key),
                })
              }
            />
          </div>
        )}
        {error && <div className="je-event-error">{error}</div>}
      </>
    );
  }

  /** 附加参数按录入顺序展示。删除时只从本地草稿中移除，取消编辑不会影响原配置。 */
  private renderParams(variables: VariableRow[]) {
    const { draft, option } = this.state;
    if (!option.params) return null;
    return (
      <div className="je-action-line">
        <span>{option.paramsLabel ?? '动作参数'}</span>
        <div>
          {draft.rows.map((row, index) => (
            <div className="je-action-row" key={index}>
              <Input
                aria-label="参数名"
                placeholder="参数名"
                value={row.name}
                onChange={(e) => this.editRow(index, { name: e.target.value })}
              />
              <ValueInput
                formulaOptions={this.props.catalog.formula}
                variables={variables}
                eventName={this.props.eventName}
                typed
                label="参数值"
                value={row}
                onChange={(value) => this.editRow(index, value)}
              />
              <Button
                type="text"
                aria-label="删除参数"
                icon={<DeleteOutlined />}
                onClick={() =>
                  this.edit({ rows: draft.rows.filter((_, i) => i !== index) })
                }
              />
            </div>
          ))}
          <Button
            icon={<PlusOutlined />}
            onClick={() =>
              this.edit({
                rows: [...draft.rows, { name: '', ...ActionDraft.value() }],
              })
            }
          >
            新增参数
          </Button>
        </div>
      </div>
    );
  }

  /** 搜索只过滤左侧目录，隐藏选中项不会清空右侧草稿。高级设置适用于所有类型。 */
  render() {
    const { catalog, eventName, onCancel } = this.props;
    const { search, draft, option, error } = this.state;
    const groups = catalog.groups(search);
    const variables = this.variables();
    return (
      <Modal
        open
        centered
        title="动作配置"
        width={850}
        okText="确认"
        cancelText="取消"
        className="je-action-modal"
        onCancel={onCancel}
        onOk={this.confirm}
      >
        <div className="je-action-dialog">
          <aside>
            <h3>执行动作</h3>
            <Input
              aria-label="搜索执行动作"
              placeholder="搜索动作"
              suffix={<SearchOutlined />}
              allowClear
              value={search}
              onChange={(e) => this.setState({ search: e.target.value })}
            />
            <div className="je-action-groups">
              {Array.from(groups, ([group, items]) => (
                <details key={group + Boolean(search)} open>
                  <summary>{group}</summary>
                  {items.map((item) => (
                    <button
                      type="button"
                      key={item.type}
                      aria-pressed={option.type === item.type}
                      onClick={() => this.selectAction(item)}
                    >
                      {item.label}
                      {option.type === item.type && <CheckOutlined />}
                    </button>
                  ))}
                </details>
              ))}
              {!groups.size && <p>没有匹配的动作</p>}
            </div>
          </aside>
          <section key={option.type}>
            <h3>动作说明</h3>
            <p>{option.description || option.label}</p>
            <h3>基础设置</h3>
            {this.renderTarget()}
            {this.props.initial &&
              this.props.initial.actionType !== option.type && (
                <p>
                  确认更换动作将清除原动作的参数、目标和高级设置。取消可保留原配置。
                </p>
              )}
            <ParameterFields
              formulaOptions={catalog.formula}
              fields={fieldsFor(option)}
              values={draft.values}
              variables={variables}
              eventName={eventName}
              onChange={(name, value) => this.editValue(name, value)}
            />
            {this.renderParams(variables)}
            {(option.flow === 'loop' ||
              option.flow === 'parallel' ||
              option.flow === 'condition') && (
              <FlowEditor
                Dialog={ActionDialog}
                catalog={catalog}
                flow={option.flow}
                path={
                  this.props.path ??
                  'actions[' + this.props.previous.length + ']'
                }
                variables={variables}
                draft={draft}
                event={this.props.event}
                eventName={eventName}
                previous={this.props.previous}
                locals={this.props.locals}
                inLoop={this.props.inLoop}
                onChange={(change) => this.edit(change)}
              />
            )}
            {!option.flow &&
              !fieldsFor(option).length &&
              !option.target &&
              !option.params && <p>此动作无需参数</p>}
            <h3>高级设置</h3>
            <div className="je-action-line">
              <span>输出变量</span>
              <Input
                aria-label="输出变量"
                value={draft.outputVar}
                placeholder="后续动作可用 event.data.变量名 读取"
                onChange={(e) => this.edit({ outputVar: e.target.value })}
              />
            </div>
            {(['expression', 'stopPropagation', 'preventDefault'] as const).map(
              (key) => {
                const label = {
                  expression: '执行条件',
                  stopPropagation: '阻断条件',
                  preventDefault: '阻止默认行为',
                }[key];
                return (
                  <div className="je-action-line" key={key}>
                    <span>{label}</span>
                    <ValueInput
                      formulaOptions={this.props.catalog.formula}
                      variables={variables}
                      eventName={eventName}
                      formula
                      label={label}
                      value={ActionDraft.value(draft[key])}
                      placeholder={
                        key === 'expression'
                          ? '留空时总是执行'
                          : '输入 true 或条件公式，留空时不阻止'
                      }
                      onChange={(value) => this.edit({ [key]: value.source })}
                    />
                  </div>
                );
              },
            )}
            <div className="je-action-line">
              <span>忽略错误</span>
              <div>
                <Switch
                  aria-label="忽略错误"
                  checked={draft.ignoreError ?? false}
                  onChange={(ignoreError) => this.edit({ ignoreError })}
                />
                {draft.ignoreError !== undefined && (
                  <Button
                    size="small"
                    type="link"
                    onClick={() => this.edit({ ignoreError: undefined })}
                  >
                    删除设置
                  </Button>
                )}
              </div>
            </div>
          </section>
        </div>
        {error && (
          <div className="je-event-error" role="alert">
            {error}
          </div>
        )}
      </Modal>
    );
  }
}
