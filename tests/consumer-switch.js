import React from 'react';
import ReactDOM from 'react-dom';
import css from '@wibetter/json-editor/lib/index.css';

// 两个入口各自挂载相同的布尔字段，分别检查组件基础样式和编辑器覆盖样式。
export function checkSwitch(Editor) {
  const style = document.head.appendChild(document.createElement('style'));
  style.textContent = css;
  const root = document.getElementById('root');
  const schemaData = {
    type: 'object',
    propertyOrder: ['enabled', 'locked'],
    properties: {
      enabled: { type: 'boolean' },
      locked: { type: 'boolean', readOnly: true },
    },
  };
  const changes = [];
  ReactDOM.render(
    React.createElement(Editor, {
      schemaData,
      jsonData: { enabled: false, locked: true },
      options: { cache: false },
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
  style.remove();
}
