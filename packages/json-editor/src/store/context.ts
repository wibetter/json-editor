import { createContext } from 'react';
import type RootJSONStore from './index';

/** 各编辑器实例各自提供根 Store，嵌套表单和 Portal 中的控件读取最近的一层。 */
export const EditorStoreContext = createContext<RootJSONStore | null>(null);
