/*
 * 为自定义背景样式提供 CSS 草稿编辑区。
 * 点击应用时解析文本并提交样式对象，格式错误时保留未保存的输入供修正。
 */

import * as React from 'react';
import { Button, Input } from 'antd';
import type { CssObject } from '@wibetter/json-utils';
import { cssErrorMessage, parseCustomCss } from '$utils/customCss';

/** 在本地编辑 CSS 草稿，只有点击“应用 CSS”并成功解析后，才用生成的对象替换已保存的样式。 */
export function CustomCss({
  source,
  readOnly,
  onSave,
}: {
  source: string;
  readOnly?: boolean;
  /** 点击应用且解析成功时，提交包含嵌套规则的样式对象。 */
  onSave: (value: CssObject) => void;
}) {
  const [draft, setDraft] = React.useState(source);
  const [error, setError] = React.useState('');
  /** 解析错误保留草稿供修正，并在输入框旁展示原因。提前返回可保证宿主仍持有上次有效值。 */
  function apply() {
    let value: CssObject;
    try {
      value = parseCustomCss(draft);
    } catch (e) {
      setError(cssErrorMessage(e));
      return;
    }
    onSave(value);
    setError('');
  }
  return (
    <>
      <Input.TextArea
        aria-label="自定义 CSS"
        value={draft}
        readOnly={readOnly}
        autoSize={{ minRows: 4, maxRows: 16 }}
        onChange={(e) => {
          setDraft(e.target.value);
          setError('');
        }}
      />
      {error && <div role="alert">{error}</div>}
      <Button disabled={readOnly || draft === source} onClick={apply}>
        应用 CSS
      </Button>
    </>
  );
}
