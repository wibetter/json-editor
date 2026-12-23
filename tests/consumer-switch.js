import React from 'react';
import ReactDOM from 'react-dom';
import css from '@wibetter/json-editor/lib/index.css';

// 两个入口各自挂载相同的布尔字段，分别检查组件基础样式和编辑器覆盖样式。
export function checkSwitch(Editor) {
  const style = document.head.appendChild(document.createElement('style'));
  style.textContent = css;
  const root = document.getElementById('root');
  const initialWidth = root.style.width;
  for (const wideScreen of [false, true]) {
    checkSwitchFields(Editor, root, wideScreen);
  }
  root.style.width = initialWidth;
  style.remove();
}

function checkSwitchFields(Editor, root, wideScreen) {
  const schemaData = {
    type: 'object',
    propertyOrder: ['enabled', 'locked'],
    properties: {
      enabled: { type: 'boolean', title: '显示标题' },
      locked: { type: 'boolean', title: '只读开关', readOnly: true },
    },
  };
  const changes = [];
  ReactDOM.render(
    React.createElement(Editor, {
      schemaData,
      jsonData: { enabled: false, locked: true },
      options: { cache: false, wideScreen },
      onChange: (data) => changes.push(data.enabled),
    }),
    root,
  );

  const [toggle, locked] = root.querySelectorAll(
    '.boolean-form-item [role=switch]',
  );
  const { height, width } = getComputedStyle(toggle);
  if (height !== '22px' || width !== '60px')
    throw Error(`开关样式异常 ${width} × ${height}`);
  for (const size of [640, 320]) {
    root.style.width = size + 'px';
    for (const control of [toggle, locked]) {
      const column = control.closest('.content-item');
      const right = control.getBoundingClientRect().right;
      const gap = column.getBoundingClientRect().right - right;
      if (Math.abs(gap) > 1 || right > root.getBoundingClientRect().right)
        throw Error(`开关未在 ${size}px 容器内靠右对齐`);
    }
  }
  if (toggle.getAttribute('aria-checked') !== 'false' || !locked.disabled)
    throw Error('开关初始状态异常');
  toggle.click();
  locked.click();
  if (
    toggle.getAttribute('aria-checked') !== 'true' ||
    changes.length !== 1 ||
    changes[0] !== true
  ) {
    throw Error('开关未正确回传布尔值或只读字段触发了更新');
  }
  ReactDOM.unmountComponentAtNode(root);
}
