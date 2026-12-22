/*
 * 编辑单个业务事件的防抖等待时间和埋点信息。
 * 确认时只校验已启用的设置，移除已关闭的配置块并保留现有动作队列。
 */

import * as React from 'react';
import { Input, InputNumber, Modal, Switch } from 'antd';
import type { EventRule } from './types';

interface Props {
  label: string;
  rule: EventRule;
  /** 将防抖和埋点配置合并到原规则后提交。 */
  onSave: (rule: EventRule) => void;
  /** 关闭设置弹窗，保留原事件规则。 */
  onCancel: () => void;
}

interface SettingsState {
  debounce: boolean;
  wait: number | null;
  tracking: boolean;
  id: string;
  name: string;
  error: string;
}

/** 防抖和埋点按事件配置。开关与内容分开保存，临时关闭再开启不会丢失输入。 */
export default class EventSettings extends React.PureComponent<
  Props,
  SettingsState
> {
  state: SettingsState = {
    debounce: !!this.props.rule.debounce,
    wait: this.props.rule.debounce?.wait ?? 300,
    tracking: !!this.props.rule.track,
    id: this.props.rule.track?.id ?? '',
    name: this.props.rule.track?.name ?? '',
    error: '',
  };

  /** 仅校验启用的设置。删除关闭项的整个配置块，保留动作顺序和宿主扩展属性。 */
  private confirm = () => {
    const { debounce, wait, tracking, id, name } = this.state;
    const { rule, onSave } = this.props;
    if (tracking && (!id.trim() || !name.trim()))
      return this.setState({ error: '请填写埋点 ID 和名称' });
    const next = { ...rule };
    if (debounce) {
      if (wait === null || !Number.isInteger(wait) || wait < 0 || wait > 10000)
        return this.setState({ error: '防抖时间须为 0 到 10000 之间的整数' });
      next.debounce = { wait };
    } else delete next.debounce;
    if (tracking) next.track = { id: id.trim(), name: name.trim() };
    else delete next.track;
    onSave(next);
  };

  /** 只渲染当前开启的设置项，取消时随弹窗卸载丢弃修改。 */
  render() {
    const { label, onCancel } = this.props;
    const { debounce, wait, tracking, id, name, error } = this.state;
    return (
      <Modal
        open
        centered
        title={label + ' · 事件设置'}
        okText="确认"
        cancelText="取消"
        onOk={this.confirm}
        onCancel={onCancel}
      >
        <div className="je-action-line">
          <span>事件防抖</span>
          <Switch
            aria-label="事件防抖"
            checked={debounce}
            onChange={(debounce) => this.setState({ debounce, error: '' })}
          />
        </div>
        {debounce && (
          <div className="je-action-line">
            <span>等待时间</span>
            <div>
              <InputNumber<number>
                aria-label="等待时间"
                min={0}
                max={10000}
                addonAfter="ms"
                value={wait}
                onChange={(wait) => this.setState({ wait, error: '' })}
              />
              <p>等待时间为 0 到 10000 之间的整数，单位为毫秒。</p>
            </div>
          </div>
        )}
        <div className="je-action-line">
          <span>事件埋点</span>
          <Switch
            aria-label="事件埋点"
            checked={tracking}
            onChange={(tracking) => this.setState({ tracking, error: '' })}
          />
        </div>
        {tracking && (
          <>
            <div className="je-action-line">
              <span>埋点 ID</span>
              <Input
                aria-label="埋点 ID"
                value={id}
                onChange={(e) =>
                  this.setState({ id: e.target.value, error: '' })
                }
              />
            </div>
            <div className="je-action-line">
              <span>埋点名称</span>
              <Input
                aria-label="埋点名称"
                value={name}
                onChange={(e) =>
                  this.setState({ name: e.target.value, error: '' })
                }
              />
            </div>
          </>
        )}
        {error && (
          <div role="alert" className="je-event-error">
            {error}
          </div>
        )}
      </Modal>
    );
  }
}
