/*
 * 将 event-action 字段绑定到当前数据路径，读取事件表并组装可用动作目录。
 * 处理事件增删和规则写回，将可序列化的规则表保存到当前字段。
 */

import * as React from 'react';
import { Button, Dropdown } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { Field, withProperty } from '$components/Field';
import { catchJsonDataByWebCache } from '$mixins/index';
import type { BaseRendererProps } from '$types/index';
import type { ComponentAction, ComponentEvents, EventRule } from './types';
import { ActionCatalog } from './catalog';
import RulePanel from './RulePanel';
import './index.scss';

/** 按当前字段路径编辑事件表，候选动作和组件目录不随业务数据写回。 */
export default class EventAction extends React.PureComponent<BaseRendererProps> {
  /** 非根字段沿用表单的缓存恢复机制，使用编辑器实例、字段路径与类型隔离存储。 */
  componentDidMount() {
    if (!this.props.targetJsonSchema.readOnly && this.props.keyRoute)
      catchJsonDataByWebCache.call(this, this.props.keyRoute);
  }

  /** 数组行移动或切换编辑器实例后重新按路径定位缓存，避免把旧行草稿带入新行。 */
  componentDidUpdate(previous: BaseRendererProps) {
    const { keyRoute, jsonStore } = this.props;
    if (
      !this.props.targetJsonSchema.readOnly &&
      keyRoute &&
      (keyRoute !== previous.keyRoute || jsonStore !== previous.jsonStore)
    ) {
      catchJsonDataByWebCache.call(this, keyRoute);
    }
  }

  /** 在渲染期间订阅当前字段。提交前再次读取，保证连续修改不同事件时保留最新数据。 */
  private readRules(): ComponentEvents {
    const { jsonStore, keyRoute } = this.props;
    const read = jsonStore.readField || jsonStore.getJSONDataByKeyRoute;
    return read(keyRoute) ?? {};
  }

  /** 只替换或删除一个事件的规则。通过不可变更新保留其他事件及其动作顺序。 */
  private patch(name: string, rule?: EventRule) {
    const { keyRoute, jsonStore, onChange } = this.props;
    if (this.props.targetJsonSchema.readOnly) return;
    const next = withProperty(this.readRules(), name, rule);
    if (onChange) onChange(next);
    else jsonStore.updateFormValueData(keyRoute, next);
  }

  /** 目录可由用户以 JSON 编辑。遇到非法配置时原地提示并保留原值，避免写入空表。 */
  render() {
    const { targetJsonSchema: schema, jsonStore, keyRoute } = this.props;
    // 实例选项提供候选目录，已配置的事件及动作由当前字段的数据决定。
    const options = jsonStore.options || {};
    const rules = this.readRules();
    let catalog: ActionCatalog;
    try {
      catalog = new ActionCatalog({
        ...options,
        includeDefaultActions:
          options.includeDefaultActions ?? schema.includeDefaultActions,
      });
      if (typeof rules !== 'object' || Array.isArray(rules))
        throw Error('事件配置须为对象');
      // 仅校验目录声明的动作区域，其他宿主字段保持原样。
      function checkList(actions: ComponentAction[], path: string) {
        if (!Array.isArray(actions)) throw Error(path + ' 须为动作数组');
        actions.forEach((action, i) => {
          const at = path + '[' + i + ']';
          if (typeof action?.actionType !== 'string')
            throw Error(at + '.actionType 无效');
          const flow = catalog.actions.get(action.actionType)?.flow;
          if (flow === 'loop' && action.actions !== undefined)
            checkList(action.actions, at + '.actions');
          if (
            (flow === 'condition' || flow === 'parallel') &&
            action.branches !== undefined
          ) {
            if (!Array.isArray(action.branches))
              throw Error(at + '.branches 须为分支数组');
            action.branches.forEach((branch, j) =>
              checkList(branch?.actions, at + '.branches[' + j + '].actions'),
            );
          }
        });
      }
      for (const [name, rule] of Object.entries(rules))
        checkList(rule?.actions, name + '.actions');
    } catch (cause) {
      return (
        <Field {...this.props}>
          <div className="je-event-error" role="alert">
            {(cause as Error).message}
          </div>
        </Field>
      );
    }
    const items = catalog.events.map((item) => ({
      key: item.eventName,
      label: item.eventLabel,
      title: item.description ?? item.eventName,
      disabled: Object.prototype.hasOwnProperty.call(rules, item.eventName),
    }));
    return (
      <Field {...this.props} fieldClassName="je-event-field">
        <div className="je-event-panel">
          <Dropdown
            trigger={['click']}
            disabled={schema.readOnly || !items.length}
            menu={{
              items,
              /** 仅为尚未配置的事件创建空动作列表，保留已有规则。 */
              onClick: ({ key }) => {
                if (!Object.prototype.hasOwnProperty.call(rules, key))
                  this.patch(key, { actions: [] });
              },
            }}
          >
            <Button
              block
              disabled={schema.readOnly || !items.length}
              icon={<PlusOutlined />}
            >
              添加事件
            </Button>
          </Dropdown>
          {/* 路径或外部事件数据变化时卸载旧草稿，防止确认时覆盖另一行或新规则。 */}
          {Object.entries(rules).map(([name, rule]) => (
            <RulePanel
              key={JSON.stringify([keyRoute, name, rule, schema.readOnly])}
              readOnly={schema.readOnly}
              name={name}
              rule={rule}
              catalog={catalog}
              onChange={(next) => this.patch(name, next)}
            />
          ))}
        </div>
      </Field>
    );
  }
}
