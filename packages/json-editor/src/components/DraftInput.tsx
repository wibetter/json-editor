import * as React from 'react';
import { Input } from 'antd';
import { EditorStoreContext } from '$store/context';
import { nameToKeyRoute } from '@wibetter/json-utils';

/** 外部值变化时舍弃旧草稿。回车与失焦共享一次提交，输入法选词时不提交。 */
export default function DraftInput({
  value,
  isDataPath,
  multiline,
  commit,
  ...props
}: any) {
  const store = React.useContext(EditorStoreContext);
  const [draft, setDraft] = React.useState(String(value ?? ''));
  const baseline = React.useRef(draft);
  React.useLayoutEffect(() => {
    baseline.current = String(value ?? '');
    setDraft(baseline.current);
  }, [value]);
  const submit = (event: any) => {
    const next = event.target.value;
    if (
      event.nativeEvent.isComposing ||
      event.keyCode === 229 ||
      next === baseline.current
    )
      return;
    if (isDataPath && next && !nameToKeyRoute(next)) {
      setDraft(baseline.current);
      store?.JSONEditorStore.messageApi.warning(
        'name 请使用 xx.xx.xx 格式，不能包含连字符（-）或空路径段',
      );
      return;
    }
    baseline.current = next;
    commit(event);
  };
  const Control = multiline ? Input.TextArea : Input;
  return (
    <Control
      {...props}
      value={draft}
      onChange={(event) => setDraft(event.target.value)}
      onPressEnter={submit}
      onBlur={submit}
    />
  );
}
