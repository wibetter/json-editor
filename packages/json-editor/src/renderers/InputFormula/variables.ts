/*
 * 定义公式变量树及其在侧栏中的行结构。
 * 按原顺序展开嵌套分组，生成缩进层级、可读路径与搜索文本，保留插入公式所需的原始路径。
 */

/**
 * 变量目录采用 amis 的树形结构。value 填写可插入的完整表达式路径，例如 user.id。
 * 未配置 value 的节点用于分组。带 value 的对象节点可以直接插入，并通过 children 列出其成员。
 * tag 用于侧栏展示类型提示，例如「数字」，求值时以实际上下文中的值为准。
 */
export interface FormulaVariable {
  label: string;
  value?: string;
  tag?: string;
  children?: FormulaVariable[];
}

export interface VariableRow {
  label: string;
  value?: string;
  tag?: string;
  /** 节点在目录中的层级，用于计算侧栏缩进。 */
  depth: number;
  /** 预览使用的标签路径，例如「人员对象.ID」。 */
  displayPath: string;
  /** 搜索匹配使用的目录名称，包含节点自身与各级祖先的名称。 */
  searchPath: string;
}

/**
 * 按原顺序将变量树展平成侧栏行，同时生成预览标题和搜索文本。
 * 展示路径只拼接带 value 的祖先名称，搜索路径还包含无 value 的分组名。
 * 例如「表单字段」组下的「人员对象.ID」以「人员对象.ID」预览，搜索「表单字段」也能找到它。
 * 遇到非数组子节点或缺少有效标签的节点时跳过对应分支。
 */
export function variableRows(variables: unknown): VariableRow[] {
  const rows: VariableRow[] = [];
  /** 深度优先遍历变量目录，分别累积预览所需的属性路径和包含分组的搜索路径。 */
  function visit(
    nodes: unknown,
    depth: number,
    parentLabel: string,
    group: string,
  ) {
    if (!Array.isArray(nodes)) return;
    for (const node of nodes) {
      if (typeof node?.label !== 'string') continue;
      const value = typeof node.value === 'string' ? node.value : undefined;
      const tag = typeof node.tag === 'string' ? node.tag : undefined;
      const displayPath = parentLabel
        ? parentLabel + '.' + node.label
        : node.label;
      const searchPath = group + ' ' + node.label;
      rows.push({
        label: node.label,
        value,
        tag,
        depth,
        displayPath,
        searchPath,
      });
      visit(
        node.children,
        depth + 1,
        value ? displayPath : parentLabel,
        searchPath,
      );
    }
  }
  visit(variables, 0, '', '');
  return rows;
}
