/*
 * 将 event-action 字段绑定到当前数据路径，读取事件表并组装可用动作目录。
 * 处理事件增删、只读检查和规则写回，将可序列化的规则表保存到当前字段。
 */

import * as React from 'react';
import { Button, Dropdown } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { Field, withProperty } from '$components/Field';
import { catchJsonDataByWebCache } from '$mixins/index';
import type { BaseRendererProps } from '$types/index';
import type { ComponentEvents, EventRule } from './types';
import { ActionCatalog } from './catalog';
import RulePanel from './RulePanel';
import './index.scss';

/** 按当前字段路径编辑事件表，候选动作和组件目录不随业务数据写回。 */
export default class EventAction extends React.PureComponent<BaseRendererProps> {
  /** 非根字段沿用表单的缓存恢复机制，使用编辑器实例、字段路径与类型隔离存储。 */
  componentDidMount() {
    // 只读时跳过缓存恢复，防止旧缓存覆盖宿主正在展示的规则。
    if (this.props.keyRoute && !this.props.jsonStore.options?.readOnly)
      catchJsonDataByWebCache.call(this, this.props.keyRoute);
  }

  /** 数组行移动或切换编辑器实例后重新按路径定位缓存，避免把旧行草稿带入新行。 */
  componentDidUpdate(previous: BaseRendererProps) {
    const { keyRoute, jsonStore } = this.props;
    if (
      keyRoute &&
      !jsonStore.options?.readOnly &&
      (keyRoute !== previous.keyRoute || jsonStore !== previous.jsonStore)
    ) {
      catchJsonDataByWebCache.call(this, keyRoute);
    }
  }

  /** 在渲染期间订阅当前字段。提交前再次读取，保证连续修改不同事件时保留最新数据。 */
  private readRules(): ComponentEvents {
    const { jsonStore, keyRoute } = this.props;
    const read = jsonStore.readField || jsonStore.getJSONDataByKeyRoute;
    return read(keyRoute) ?? jsonStore.options?.default ?? {};
  }

  /** 只替换或删除一个事件的规则。独立回调与表单 Store 共享只读检查和不可变更新逻辑。 */
  private patch(name: string, rule?: EventRule) {
    const { keyRoute, jsonStore, onChange } = this.props;
    // 回调执行时再读取实例权限，覆盖切换为只读前已打开的弹窗和确认框。
    if (jsonStore.options?.readOnly) return;
    const next = withProperty(this.readRules(), name, rule);
    if (onChange) onChange(next);
    else jsonStore.updateFormValueData(keyRoute, next);
  }

  /** 目录可由用户以 JSON 编辑。遇到非法配置时原地提示并保留原值，避免写入空表。 */
  render() {
    const { targetJsonSchema: schema, jsonStore, keyRoute } = this.props;
    // 目录和权限只来自当前实例，避免同一份 Schema 把其他画布的目标组件带入面板。
    const options = jsonStore.options || {};
    const readOnly = Boolean(options.readOnly);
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
      for (const [name, rule] of Object.entries(rules)) {
        if (
          !Array.isArray(rule?.actions) ||
          rule.actions.some((action) => typeof action?.actionType !== 'string')
        )
          throw Error('请检查事件的 actions 列表：' + name);
      }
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
            disabled={readOnly || !items.length}
            menu={{
              items,
              onClick: ({ key }) => {
                // 菜单中的禁用状态和提交检查配合，避免重复添加覆盖已经配置好的动作。
                if (!Object.prototype.hasOwnProperty.call(rules, key))
                  this.patch(key, { actions: [] });
              },
            }}
          >
            <Button
              block
              disabled={readOnly || !items.length}
              icon={<PlusOutlined />}
            >
              添加事件
            </Button>
          </Dropdown>
          {/* 路径、只读权限或外部事件数据变化时卸载旧草稿，防止确认时覆盖另一行或新规则。 */}
          {Object.entries(rules).map(([name, rule]) => (
            <RulePanel
              key={JSON.stringify([keyRoute, name, readOnly, rule])}
              name={name}
              rule={rule}
              catalog={catalog}
              readOnly={readOnly}
              onChange={(next) => this.patch(name, next)}
            />
          ))}
        </div>
      </Field>
    );
  }
}
