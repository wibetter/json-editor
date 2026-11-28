import { objClone } from '@wibetter/json-utils';

const own = (value: any, key: PropertyKey) =>
  value != null && Object.prototype.propertyIsEnumerable.call(value, key);

/** Parent fields shadow root fields. Materialize an isolated value only on access. */
export function expressionScope(root: any, parent: any) {
  if (typeof Proxy === 'undefined')
    return Object.assign({}, objClone(root), objClone(parent));
  const local: Record<PropertyKey, any> = {};
  const source = (key: PropertyKey) => (own(parent, key) ? parent : root);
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
    get: (_, key) => read(key),
    has: (_, key) =>
      Reflect.has(local, key) || own(parent, key) || own(root, key),
    ownKeys: () =>
      Array.from(
        new Set([
          ...Object.keys(root || {}),
          ...Object.keys(parent || {}),
          ...Reflect.ownKeys(local),
        ]),
      ),
    getOwnPropertyDescriptor: (_, key) => {
      read(key);
      return Reflect.getOwnPropertyDescriptor(local, key);
    },
  });
}
