/*
 * 展示一个事件的动作队列，管理折叠、事件设置和动作编辑弹窗。
 * 支持追加、修改、删除动作及拖动或按钮排序，按当前顺序回传整条事件规则。
 */

import * as React from 'react';
import { Button, Popconfirm } from 'antd';
import {
  ArrowDownOutlined,
  ArrowUpOutlined,
  DeleteOutlined,
  DownOutlined,
  HolderOutlined,
  PlusOutlined,
  RightOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import type { ComponentAction, EventRule } from './types';
import { validateSequence } from './flow';
import { fieldsFor } from './parameters';
import ActionDialog from './ActionDialog';
import EventSettings from './EventSettings';
import type { ActionCatalog } from './catalog';

interface RuleProps {
  name: string;
  readOnly?: boolean;
  catalog: ActionCatalog;
  rule: EventRule;
  /** 提交完整事件规则，省略参数时删除该事件。 */
  onChange: (rule?: EventRule) => void;
}

interface RuleState {
  collapsed: boolean;
  error?: string;
  dialog?: 'settings' | number;
}

/** 每个事件单独管理折叠、弹窗和拖动起点，动作顺序始终来自已提交的配置。 */
export default class RulePanel extends React.PureComponent<
  RuleProps,
  RuleState
> {
  state: RuleState = { collapsed: false };
  private drag?: number;

  /** 关闭任一弹窗，只卸载草稿，不修改事件表。 */
  private close = () => this.setState({ dialog: undefined });

  /** 新动作插入队尾，编辑只替换当前行。确认时保留同一事件的防抖与埋点设置。 */
  private saveAction(index: number, action: ComponentAction) {
    const { rule, onChange } = this.props;
    const next = rule.actions.slice();
    next[index] = action;
    validateSequence(next, this.props.catalog, { original: rule.actions });
    this.setState({ collapsed: false, dialog: undefined, error: undefined });
    onChange({ ...rule, actions: next });
  }

  /** 按钮和拖动共享同一移动逻辑。起点只存于本面板，避免把动作移到其他事件中。 */
  private move(from: number | undefined, to: number) {
    const { rule } = this.props;
    if (
      this.props.readOnly ||
      from == null ||
      from === to ||
      to < 0 ||
      to >= rule.actions.length
    )
      return;
    const next = rule.actions.slice();
    next.splice(to, 0, next.splice(from, 1)[0]);
    this.commitOrder(next);
  }

  private commitOrder(actions: ComponentAction[]) {
    const { rule, catalog, onChange } = this.props;
    try {
      validateSequence(actions, catalog, {
        original: rule.actions,
        removing: actions.length < rule.actions.length,
      });
    } catch (error) {
      this.setState({ error: (error as Error).message });
      return;
    }
    onChange({ ...rule, actions });
  }

  /** 优先展示目标组件或首个配置参数。目录裁剪后保留原有动作，允许排序或删除。 */
  private renderAction = (action: ComponentAction, index: number) => {
    const { catalog, rule } = this.props;
    const { actions } = rule;
    const option = catalog.actions.get(action.actionType);
    const target = catalog.components.find(
      (item) => item.id === action.componentId,
    );
    const error = option
      ? catalog.targetError(option, action.componentId, action.targetRows)
      : 'actionType 动作未登记';
    const summaryKey = option && fieldsFor(option)[0]?.name;
    const summary =
      target?.label ||
      action.componentId ||
      (summaryKey && action.args?.[summaryKey]);
    const summaryText =
      summary && typeof summary === 'object' ? (summary as any).url : summary;
    const title = option?.label ?? action.actionType;
    return (
      <div
        className="je-event-action"
        key={index}
        onDragOver={(e) => {
          if (this.drag != null) e.preventDefault();
        }}
        onDrop={(e) => {
          e.preventDefault();
          this.move(this.drag, index);
          this.drag = undefined;
        }}
      >
        <span
          className="je-event-grip"
          draggable={!this.props.readOnly}
          title="拖动排序"
          onDragStart={(e) => {
            this.drag = index;
            e.dataTransfer.setData('text/plain', String(index));
            e.dataTransfer.effectAllowed = 'move';
          }}
          onDragEnd={() => {
            this.drag = undefined;
          }}
        >
          <HolderOutlined />
        </span>
        <button
          type="button"
          disabled={this.props.readOnly || !option}
          className="je-event-summary"
          title={!option ? '动作未登记，保留原配置' : title}
          aria-label={'编辑动作：' + title}
          onClick={() => this.setState({ dialog: index })}
        >
          <span>
            {index + 1}. {title}
          </span>
          {summaryText != null && <small>{String(summaryText)}</small>}
          {action.targetRows && (
            <small>{JSON.stringify(action.targetRows)}</small>
          )}
          {error && (
            <div className="je-event-error">
              {this.props.name}.actions[{index}].{error}
            </div>
          )}
        </button>
        <Button
          type="text"
          size="small"
          title="上移"
          aria-label="上移"
          icon={<ArrowUpOutlined />}
          disabled={this.props.readOnly || !index}
          onClick={() => this.move(index, index - 1)}
        />
        <Button
          type="text"
          size="small"
          title="下移"
          aria-label="下移"
          icon={<ArrowDownOutlined />}
          disabled={this.props.readOnly || index === actions.length - 1}
          onClick={() => this.move(index, index + 1)}
        />
        <Popconfirm
          disabled={this.props.readOnly}
          title="删除此动作？"
          okText="删除"
          cancelText="取消"
          onConfirm={() =>
            this.commitOrder(actions.filter((_, i) => i !== index))
          }
        >
          <Button
            type="text"
            size="small"
            disabled={this.props.readOnly}
            title="删除动作"
            aria-label="删除动作"
            icon={<DeleteOutlined />}
          />
        </Popconfirm>
      </div>
    );
  };

  /** 渲染当前事件和唯一的活动弹窗。目标变化时保留草稿，提交前复核目录。 */
  render() {
    const { name, catalog, rule, onChange } = this.props;
    const { collapsed, dialog } = this.state;
    const event = catalog.events.find((item) => item.eventName === name);
    const label = event?.eventLabel ?? name;
    const available = catalog.actions.size > 0 && (!catalog.strict || !!event);
    const { actions } = rule;
    return (
      <section className="je-event-rule">
        <div className="je-event-header">
          <button
            type="button"
            aria-expanded={!collapsed}
            title={event?.description || name}
            onClick={() => this.setState({ collapsed: !collapsed })}
          >
            {collapsed ? <RightOutlined /> : <DownOutlined />}
            <strong>{label}</strong>
            <small>{actions.length}</small>
          </button>
          <Button
            type="text"
            size="small"
            title={catalog.actions.size ? '添加动作' : '暂无可用动作'}
            disabled={this.props.readOnly || !available}
            aria-label={'添加动作：' + label}
            icon={<PlusOutlined />}
            onClick={() => this.setState({ dialog: actions.length })}
          />
          <Popconfirm
            disabled={this.props.readOnly}
            title={'删除「' + label + '」及全部动作？'}
            okText="删除"
            cancelText="取消"
            onConfirm={() => onChange()}
          >
            <Button
              type="text"
              size="small"
              disabled={this.props.readOnly}
              title="删除事件"
              aria-label={'删除事件：' + label}
              icon={<DeleteOutlined />}
            />
          </Popconfirm>
          <Button
            type="text"
            size="small"
            disabled={this.props.readOnly}
            title="事件设置"
            aria-label={'事件设置：' + label}
            icon={<SettingOutlined />}
            onClick={() => this.setState({ dialog: 'settings' })}
          />
        </div>
        {this.state.error && (
          <div className="je-event-error" role="alert">
            {this.state.error}
          </div>
        )}
        {!event && catalog.strict && (
          <div className="je-event-error">事件已失效：{name}</div>
        )}
        {!collapsed && (
          <>
            {rule.debounce && (
              <div className="je-event-note">防抖 {rule.debounce.wait} ms</div>
            )}
            {!actions.length && (
              <div className="je-event-note">
                {catalog.actions.size
                  ? '点击上方 + 添加动作'
                  : '暂无可用动作，请先配置动作列表'}
              </div>
            )}
            {actions.map(this.renderAction)}
          </>
        )}
        {dialog === 'settings' && (
          <EventSettings
            label={label}
            rule={rule}
            onCancel={this.close}
            onSave={(next) => {
              this.close();
              onChange(next);
            }}
          />
        )}
        {typeof dialog === 'number' &&
          catalog.actions.size > 0 &&
          (!actions[dialog] ||
            catalog.actions.has(actions[dialog].actionType)) && (
            <ActionDialog
              key={dialog}
              catalog={catalog}
              event={event}
              eventName={name}
              previous={actions.slice(0, dialog)}
              initial={actions[dialog]}
              onCancel={this.close}
              onSave={(action) => this.saveAction(dialog, action)}
            />
          )}
      </section>
    );
  }
}
