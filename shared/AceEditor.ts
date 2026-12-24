import Ace from 'react-ace';

/**
 * react-ace 在不同宿主下可能解析为组件或包含 default 的 CommonJS 对象。
 * 仅在编辑器异步模块内部引用此适配层，保留实例类型和 Ace 的按需加载边界。
 */
const imported = Ace as typeof Ace & {
  __esModule?: boolean;
  default?: typeof Ace;
};
const AceEditor =
  imported.__esModule && imported.default ? imported.default : Ace;
type AceEditor = Ace;
export default AceEditor;
