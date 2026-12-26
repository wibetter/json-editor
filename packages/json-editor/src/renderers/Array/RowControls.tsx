/**
 * 数组行的指针、键盘和按钮入口。拖动只在手柄上开始，手指在标题和表单上滑动仍可滚动。
 * 操作期间只画插入线，放手时才提交一次最终位置，避免经过多行时反复触发宿主回调。
 */
import * as React from 'react';
import {
  ArrowDownOutlined,
  ArrowUpOutlined,
  CopyOutlined,
  DeleteOutlined,
  EllipsisOutlined,
  HolderOutlined,
} from '@ant-design/icons';
import { Dropdown, Popconfirm } from 'antd';

interface RowControlsProps {
  /** 下标是整个数组里的位置，跨页操作也不需要转换为页内偏移量。 */
  index: number;
  total: number;
  label: string;
  move: (to: number) => void;
  copy: () => void;
  remove: () => void;
}

/** 只接受上下方向键，其余按键继续由浏览器处理。标题使用 Alt 组合键，手柄可直接按方向键。 */
export function moveByKey(
  event: React.KeyboardEvent,
  index: number,
  move: RowControlsProps['move'],
) {
  if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
  event.preventDefault();
  event.stopPropagation();
  move(index + (event.key === 'ArrowUp' ? -1 : 1));
}

/** 在当前数组的直接子行之间命中目标，嵌套数组的行不能成为父级的落点。 */
export function DragHandle({
  index,
  move,
}: Pick<RowControlsProps, 'index' | 'move'>) {
  const drag = React.useRef<{
    pointer: number;
    row: HTMLElement;
    target?: HTMLElement;
    startY: number;
  }>();

  /** 松手、取消、失去捕获及组件卸载都清除临时样式。只有正常松手才提交排序。 */
  function finish(commit = false) {
    const state = drag.current;
    if (!state) return;
    drag.current = undefined;
    state.row.classList.remove('is-dragging');
    const target = state.target;
    if (!target) return;
    target.removeAttribute('data-insert');
    if (
      commit &&
      target.isConnected &&
      target.parentElement === state.row.parentElement
    ) {
      move(Number(target.dataset.index));
    }
  }

  // 手柄可能随分页、只读切换或外部数据替换卸载，清理函数不能提交旧数组的位置。
  React.useEffect(() => () => finish(), []);

  /** 仅主指针左键可以取得捕获。离开图标后仍能收到移动和松手事件，避免依赖全局监听。 */
  function start(event: React.PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0 || !event.isPrimary) return;
    const row = event.currentTarget.closest<HTMLElement>('.array-item');
    if (!row) return;
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { pointer: event.pointerId, row, startY: event.clientY };
  }

  /**
   * 以整行实际高度命中，展开表单占用的空间也属于本行。
   * 向上插在目标之前，向下插在目标之后，对应的最终下标始终是目标下标。
   */
  function preview(event: React.PointerEvent<HTMLButtonElement>) {
    const state = drag.current;
    if (!state || event.pointerId !== state.pointer) return;
    const { row, startY } = state;
    if (!state.target && Math.abs(event.clientY - startY) < 4) return;
    row.classList.add('is-dragging');
    const candidates = row.parentElement?.querySelectorAll<HTMLElement>(
      ':scope > .array-item',
    );
    const target =
      candidates &&
      Array.from(candidates).find((item) => {
        const rect = item.getBoundingClientRect();
        return (
          event.clientY >= rect.top &&
          event.clientY < rect.bottom &&
          event.clientX >= rect.left &&
          event.clientX <= rect.right
        );
      });
    if (target === state.target) return;
    state.target?.removeAttribute('data-insert');
    state.target = target;
    if (target && target !== row) {
      target.dataset.insert =
        Number(target.dataset.index) < index ? 'before' : 'after';
    }
  }

  return (
    <button
      type="button"
      className="je-action je-drag-handle"
      aria-label={`拖动第${index + 1}行排序，也可按上下方向键移动`}
      title="拖动排序，或按 ↑ ↓ 移动"
      onClick={(event) => event.stopPropagation()}
      onPointerDown={start}
      onPointerMove={preview}
      onPointerUp={(event) => {
        if (drag.current?.pointer === event.pointerId) finish(true);
      }}
      onLostPointerCapture={() => finish()}
      onPointerCancel={() => finish()}
      onKeyDown={(event) => {
        // 拖动尚未提交时允许 Escape 放弃排序，不触发行标题的展开逻辑。
        if (event.key === 'Escape') finish();
        else if (!drag.current) moveByKey(event, index, move);
      }}
    >
      <HolderOutlined aria-hidden="true" />
    </button>
  );
}

/**
 * 更多菜单和删除确认框共用行末的锚点。菜单收起后确认框仍有挂载位置，
 * 因而不会随着菜单项卸载而丢失，也不会把弹层的点击传给折叠标题。
 */
export function RowControls({
  index,
  total,
  label,
  move,
  copy,
  remove,
}: RowControlsProps) {
  const [open, setOpen] = React.useState(false);
  // 鼠标打开时不抢占首项焦点。键盘打开时交给菜单接管方向键与回车。
  const [keyboard, setKeyboard] = React.useState(false);
  const [confirm, setConfirm] = React.useState(false);
  const trigger = React.useRef<HTMLButtonElement>(null);
  const line = `第${index + 1}行`;

  /** 确认删除前不改动数据。上下移的边界使用绝对下标，分页首尾仍可跨页操作。 */
  function choose(key: string) {
    setOpen(false);
    if (key === 'copy') copy();
    if (key === 'up') move(index - 1);
    if (key === 'down') move(index + 1);
    if (key === 'delete') setConfirm(true);
  }

  /** 键盘退出菜单或取消删除时回到原行的触发按钮，避免焦点留在隐藏的弹层内。 */
  function dismiss() {
    setOpen(false);
    setConfirm(false);
    trigger.current?.focus();
  }

  return (
    <div
      className="array-operate-box"
      onClick={(event) => event.stopPropagation()}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && (open || confirm)) dismiss();
      }}
    >
      {/* 独立的确认步骤延续既有删除逻辑，点其他区域时允许关闭，普通点击只打开菜单。 */}
      <Popconfirm
        placement="topRight"
        open={confirm}
        title={`确定要删除${label}（${line}）吗？`}
        okButtonProps={{ autoFocus: true, danger: true }}
        okText="确定"
        cancelText="取消"
        onOpenChange={(visible) => {
          if (!visible) setConfirm(false);
        }}
        onConfirm={() => {
          setConfirm(false);
          remove();
        }}
        onCancel={dismiss}
      >
        <span>
          {/* 弹层由实例的 ConfigProvider 挂载，自动适配主题和视口边界。禁用项保留位置以便识别。 */}
          <Dropdown
            trigger={['click']}
            placement="topRight"
            arrow={{ pointAtCenter: true }}
            classNames={{ root: 'je-array-menu' }}
            open={open}
            autoFocus={keyboard}
            onOpenChange={(visible) => setOpen(visible && !confirm)}
            menu={{
              'aria-label': line + '操作',
              items: [
                { key: 'copy', label: '复制', icon: <CopyOutlined /> },
                {
                  key: 'up',
                  label: '上移',
                  icon: <ArrowUpOutlined />,
                  disabled: index === 0,
                },
                {
                  key: 'down',
                  label: '下移',
                  icon: <ArrowDownOutlined />,
                  disabled: index === total - 1,
                },
                {
                  key: 'delete',
                  label: '删除',
                  icon: <DeleteOutlined />,
                  danger: true,
                },
              ],
              onClick: ({ key }) => choose(key),
            }}
          >
            <button
              type="button"
              ref={trigger}
              className="je-action je-row-more"
              title="更多操作"
              aria-label={line + '更多操作'}
              aria-haspopup="menu"
              aria-expanded={open}
              onPointerDown={() => setKeyboard(false)}
              onKeyDown={(event) => {
                // 方向键可直接打开并聚焦菜单。Enter 和空格沿用原生按钮的点击事件。
                if (['Enter', ' ', 'ArrowDown'].includes(event.key))
                  setKeyboard(true);
                if (event.key === 'ArrowDown') {
                  event.preventDefault();
                  setOpen(true);
                }
              }}
            >
              <EllipsisOutlined aria-hidden="true" />
            </button>
          </Dropdown>
        </span>
      </Popconfirm>
    </div>
  );
}
