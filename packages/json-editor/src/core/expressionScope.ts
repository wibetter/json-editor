import { objClone } from '@wibetter/json-utils';

/**
 * 检查 key 是否为数据自身的可枚举属性，用于确定表达式能访问的字段。
 */
const own = (value: any, key: PropertyKey) =>
  value != null && Object.prototype.propertyIsEnumerable.call(value, key);

/**
 * 为表达式组合根数据和当前字段的父级数据，父级同名字段优先。
 * Proxy 可用时按首次读取的字段单独复制并缓存。无 Proxy 的环境使用两个数据对象的快照。
 */
export function expressionScope(root: any, parent: any) {
  if (typeof Proxy === 'undefined')
    return Object.assign({}, objClone(root), objClone(parent));
  const local: Record<PropertyKey, any> = {};
  /**
   * 选出 key 的来源。父级没有这个自有可枚举字段时，使用根数据。
   */
  const source = (key: PropertyKey) => (own(parent, key) ? parent : root);
  /**
   * 首次访问 key 时把对应字段复制到本地对象，后续读取复用本地副本。
   */
  const read = (key: PropertyKey) => {
    if (!own(local, key) && own(source(key), key)) {
      Object.defineProperty(local, key, {
        configurable: true,
        enumerable: true,
        writable: true,
        value: objClone(source(key)[key]),
      });
    }
    return Reflect.get(local, key);
  };
  return new Proxy(local, {
    /**
     * 直接访问字段时使用惰性读取，只为命中的字段创建副本。
     */
    get: (_, key) => read(key),
    /**
     * 检查本地副本、父级和根数据是否能提供该属性。
     */
    has: (_, key) =>
      Reflect.has(local, key) || own(parent, key) || own(root, key),
    /**
     * 合并根数据、父级数据和本地副本的键名，避免返回重复键。
     */
    ownKeys: () =>
      Array.from(
        new Set([
          ...Object.keys(root || {}),
          ...Object.keys(parent || {}),
          ...Reflect.ownKeys(local),
        ]),
      ),
    /**
     * 查询属性描述符时也先读取对应字段，使枚举得到的属性与直接访问一致。
     */
    getOwnPropertyDescriptor: (_, key) => {
      read(key);
      return Reflect.getOwnPropertyDescriptor(local, key);
    },
  });
}
