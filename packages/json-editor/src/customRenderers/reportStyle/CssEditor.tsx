import * as React from 'react';
import { Button, Input } from 'antd';
import { CssObject, parseCustomCss } from './customCss';

export function CustomCss({
  source,
  readOnly,
  onSave,
}: {
  source: string;
  readOnly?: boolean;
  onSave: (value: CssObject) => void;
}) {
  const [draft, setDraft] = React.useState(source);
  const [error, setError] = React.useState('');
  function apply() {
    let value: CssObject;
    try {
      value = parseCustomCss(draft);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'CSS 格式错误');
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
