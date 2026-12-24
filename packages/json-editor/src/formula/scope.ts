/*
 * 为字段条件和公式试算组合根数据与直接父级数据，同名字段优先取父级。
 * 支持 Proxy 时按访问路径复制所需的顶层字段，避免提前读取无关数据。
 */

import { getParentKeyRoute, objClone } from '@wibetter/json-utils';
import type { JSONStore } from '$types/index';

/**
 * 按字段路径从 Store 取得根数据和直接父级数据，供字段联动与公式试算共用。
 * 优先使用 readField 保留 MobX 的读取追踪，也兼容只提供快照接口的 Store。
 * 例如 rows-0-total 的直接父级是 rows-0，公式可以直接引用同一行的兄弟字段。
 */
function fieldData(store: JSONStore, keyRoute: string) {
  const read = store?.readField;
  const parentRoute = keyRoute && getParentKeyRoute(keyRoute);
  const root = read ? read('') : store?.JSONEditorObj;
  const parent = parentRoute
    ? (read || store?.getJSONDataByKeyRoute)?.(parentRoute)
    : undefined;
  return { root, parent, parentRoute };
}

/** 普通联动仍然按需读取，不为每一次字段判断构造完整试算数据。 */
export function fieldExpressionScope(store: JSONStore, keyRoute: string) {
  const { root, parent } = fieldData(store, keyRoute);
  return expressionScope(root, parent);
}

/** 同一次读取确定试算值与来源，避免打开弹窗后表单变化造成两者错位。 */
export function trialSnapshot(store: JSONStore, keyRoute: string) {
  const { root, parent, parentRoute } = fieldData(store, keyRoute);
  const data = keyRoute ? expressionScope(root, parent) : {};
  const sources = Object.fromEntries(
    Object.keys(data).map((key) => [
      key,
      own(parent, key)
        ? /(?:^|-)\d+$/.test(parentRoute)
          ? '当前行'
          : '父级'
        : '根数据',
    ]),
  );
  return { text: JSON.stringify(data, null, 2), sources };
}

/**
 * 检查 key 是否为数据自身的可枚举属性，用于确定表达式能访问的字段。
 */
const own = (value: any, key: PropertyKey) =>
  value != null && Object.prototype.propertyIsEnumerable.call(value, key);

/**
 * 为公式组合根数据和直接父级数据。同名字段优先取父级值，父级缺少该字段时取根数据。
 * 支持 Proxy 时，只在首次访问某个顶层字段时深拷贝其值，后续读取复用该作用域内的副本。
 * 无 Proxy 时，先合并同名键再复制可见数据。
 */
export function expressionScope(root: any, parent: any) {
  if (typeof Proxy === 'undefined') return objClone({ ...root, ...parent });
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
