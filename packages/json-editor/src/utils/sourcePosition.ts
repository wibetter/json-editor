/** 偏移与 JS 字符串、textarea 选区同为 UTF-16。只接受运行时明确给出的位置，不猜测出错字符。 */
export function jsonOffset(error: Error, text: string) {
  const position = /\bposition (\d+)\b/i.exec(error.message);
  if (position && +position[1] <= text.length) return +position[1];
  const loc = /\bline (\d+) column (\d+)/i.exec(error.message);
  if (loc) {
    const lines = text.split('\n');
    const row = +loc[1] - 1,
      col = +loc[2] - 1;
    if (
      row >= 0 &&
      lines[row] !== undefined &&
      col >= 0 &&
      col <= lines[row].length
    )
      return (
        lines.slice(0, row).reduce((sum, line) => sum + line.length + 1, 0) +
        col
      );
  }
  if (/unexpected end of JSON input/i.test(error.message)) return text.length;
  return undefined;
}

/** 编辑器使用从零开始的坐标，显示给用户时再将行列加一。 */
export function sourcePosition(text: string, offset: number) {
  const lines = text.slice(0, offset).split('\n');
  const row = lines.length - 1,
    column = lines[row].length;
  return {
    row,
    column,
    label: '第 ' + (row + 1) + ' 行，第 ' + (column + 1) + ' 列',
  };
}
