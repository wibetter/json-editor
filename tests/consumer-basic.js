import React from 'react';
import ReactDOM from 'react-dom';
import Editor from '@wibetter/json-editor/esm/basic.mjs';
import { schemaRegistry } from '@wibetter/json-schema-editor/esm/basic.mjs';
import { checkSwitch } from './consumer-switch';

checkSwitch(Editor);

const root = document.getElementById('root');
/**
 * 用指定控件类型构造最小 Schema 和初始值。类型组合改变时重新挂载编辑器，隔离两阶段的浏览器检查。
 */
function mount(types) {
  const properties = Object.fromEntries(types.map((type) => [type, { type, title: type }]));
  ReactDOM.render(React.createElement(Editor, {
    key: types.join('-'),
    schemaData: { type: 'object', properties, propertyOrder: types },
    jsonData: Object.fromEntries(types.map(type => [type, type === 'json' ? {} : ''])),
  }), root);
}
// 日期范围和数值滑块应在轻量入口的同步注册阶段可用，然后再验证按需加载的控件。
for (const type of ['date-range', 'slider', 'event-action', 'text-style', 'flex-style', 'border', 'border-radius', 'background-style']) {
  if (schemaRegistry.getDefaultSchema(type)?.type !== type) throw Error('轻量入口缺少 Schema ' + type);
}
// 轻量入口应使用与完整入口相同的事件字段定义。
const eventField = schemaRegistry.get('event-action');
for (const name of ['events', 'variables', 'components', 'actions', 'default', 'readOnly']) {
  if (name in eventField.defaultSchema || name in eventField.propsSchema.properties) throw Error('设计器仍暴露实例配置 ' + name);
}
mount(['input', 'date-range', 'slider', 'flex-style']);
if (root.querySelector('.ant-picker-range') && root.querySelector('[role=slider]') && root.querySelectorAll('.je-flex-style button').length === 14) {
  mount(['json', 'text-editor', 'color', 'input-formula']);
  // 动态模块尚未就绪时，每个字段应有自己的加载状态和激活动画的骨架屏。
  const loading = '[role="status"][aria-busy="true"][aria-label="正在加载控件"]';
  const placeholders = [...root.querySelectorAll(loading)];
  if (placeholders.length !== 4 ||
      placeholders.some((node) => !node.querySelector('.ant-skeleton-active') || node.textContent.trim()) ||
      !root.querySelector(loading + ' .ant-skeleton-input') ||
      !root.querySelector(loading + ' .ant-skeleton-paragraph')) {
    throw Error('按需控件缺少单行或多行动态骨架屏');
  }
  /**
   * 在 DOM 更新后检查 Ace、富文本和取色器。先打开默认折叠的富文本面板，全部挂载后设置验证标记并停止观察。
   */
  const check = () => {
    const richText = root.querySelector('.text-editor-box');
    if (richText?.querySelector('.content-item.closed')) {
      richText.querySelector('.element-title').click();
    }
    if (root.querySelector('.ace_editor') && root.querySelector('.bf-container') && root.querySelector('.color-btn') && root.querySelector('.je-formula-open')) {
      if (root.querySelector(loading)) throw Error('控件加载完成后仍有骨架屏');
      observer.disconnect();
      document.body.dataset.verified = 'lazy-controls';
    }
  };
  const observer = new MutationObserver(check);
  observer.observe(root, { childList: true, subtree: true });
  check();
}
