import * as React from 'react';
import { Button } from 'antd';
import cloneDeep from 'lodash/cloneDeep';
import type { VariableRow } from '$renderers/InputFormula/variables';
import type { ActionBranch, ComponentAction } from './types';
import type { ActionCatalog, EventOption } from './catalog';
import type { DraftData } from './draft';
import { loopNames } from './flow';
import ValueInput from './ValueInput';
import { valueDraft } from './parameters';
import type ActionDialog from './ActionDialog';

interface FlowProps {
  Dialog: typeof ActionDialog;
  path: string;
  catalog: ActionCatalog;
  event?: EventOption;
  eventName: string;
  previous: ComponentAction[];
  variables: VariableRow[];
  locals?: string[];
  inLoop?: boolean;
  flow: 'loop' | 'condition' | 'parallel';
  draft: DraftData;
  onChange: (next: Partial<DraftData>) => void;
}

/** 分支与动作使用相同的不可变列表操作。复制整棵子树，编辑副本不会改动原分支。 */
function controls<T>(
  label: string,
  list: T[],
  index: number,
  update: (next: T[]) => void,
) {
  function move(by: number) {
    const next = list.slice();
    next.splice(index + by, 0, next.splice(index, 1)[0]);
    update(next);
  }
  return (
    <div className="je-flow-controls">
      <Button
        size="small"
        disabled={!index}
        aria-label={'上移' + label}
        onClick={() => move(-1)}
      >
        上移
      </Button>
      <Button
        size="small"
        disabled={index === list.length - 1}
        aria-label={'下移' + label}
        onClick={() => move(1)}
      >
        下移
      </Button>
      <Button
        size="small"
        aria-label={'复制' + label}
        onClick={() => {
          const next = list.slice();
          next.splice(index + 1, 0, cloneDeep(list[index]));
          update(next);
        }}
      >
        复制
      </Button>
      <Button
        size="small"
        danger
        aria-label={'删除' + label}
        onClick={() => update(list.filter((_, i) => i !== index))}
      >
        删除
      </Button>
    </div>
  );
}

export default function FlowEditor({
  Dialog,
  path,
  catalog,
  flow,
  draft,
  event,
  eventName,
  previous,
  variables,
  locals = [],
  inLoop,
  onChange,
}: FlowProps) {
  const [editing, setEditing] = React.useState<{
    branch: number;
    index: number;
  }>();
  const loop = flow === 'loop';
  const branches: ActionBranch[] = loop
    ? [{ actions: draft.actions ?? [] }]
    : (draft.branches ?? []);
  const update = (branches: ActionBranch[]) => onChange({ branches });
  const patch = (i: number, change: Partial<ActionBranch>) => {
    if (loop) onChange({ actions: change.actions });
    else
      update(
        branches.map((item, j) => (i === j ? { ...item, ...change } : item)),
      );
  };
  const active = editing && branches[editing.branch]?.actions;
  return (
    <div className="je-flow">
      {branches.map((branch, i) => {
        const actions = branch.actions;
        const label = loop ? '循环体' : '分支 ' + (i + 1);
        return (
          <div className="je-flow-branch" key={i}>
            <div className="je-flow-line">
              <strong>{label}</strong>
              {!loop && controls(label, branches, i, update)}
            </div>
            {flow === 'condition' && (
              <ValueInput
                formulaOptions={catalog.formula}
                label={label + ' 条件'}
                formula
                eventName={eventName}
                variables={variables}
                placeholder={
                  i === branches.length - 1
                    ? '输入条件，留空作为兜底'
                    : '输入分支条件'
                }
                value={valueDraft(String(branch.expression ?? ''))}
                onChange={(next) => {
                  const changed = { ...branch };
                  if (next.source.trim()) changed.expression = next.source;
                  else delete changed.expression;
                  update(branches.map((old, j) => (i === j ? changed : old)));
                }}
              />
            )}
            {actions.map((action, j) => {
              const option = catalog.actions.get(action.actionType);
              return (
                <div className="je-flow-line" key={j}>
                  <Button
                    type="link"
                    disabled={!option}
                    aria-label={'编辑' + label + ' 动作 ' + (j + 1)}
                    onClick={() => setEditing({ branch: i, index: j })}
                  >
                    {j + 1}. {option?.label ?? action.actionType}{' '}
                    {action.outputVar && ' → ' + action.outputVar}
                  </Button>
                  {controls(label + ' 动作 ' + (j + 1), actions, j, (actions) =>
                    patch(i, { actions }),
                  )}
                </div>
              );
            })}
            <Button
              size="small"
              aria-label={'添加' + label + '动作'}
              onClick={() => setEditing({ branch: i, index: actions.length })}
            >
              添加动作
            </Button>
          </div>
        );
      })}
      {!loop && (
        <Button onClick={() => update([...branches, { actions: [] }])}>
          添加分支
        </Button>
      )}
      {editing && active && (
        <Dialog
          path={
            path +
            (loop ? '' : '.branches[' + editing.branch + ']') +
            '.actions[' +
            editing.index +
            ']'
          }
          catalog={catalog}
          event={event}
          eventName={eventName}
          previous={[...previous, ...active.slice(0, editing.index)]}
          inLoop={loop || (flow === 'condition' && inLoop)}
          locals={
            loop
              ? [
                  ...locals,
                  ...loopNames({
                    itemVar: draft.values.itemVar?.source,
                    indexVar: draft.values.indexVar?.source,
                  }),
                ]
              : locals
          }
          initial={active[editing.index]}
          onCancel={() => setEditing(undefined)}
          onSave={(action: ComponentAction) => {
            const actions = active.slice();
            actions[editing.index] = action;
            patch(editing.branch, { actions });
            setEditing(undefined);
          }}
        />
      )}
    </div>
  );
}
