/**
 * oldSchemaToNewSchema：旧版jsonSchema转新版jsonSchema
 * 新版新增propertyOrder属性（排序展示需要），因此旧版的required需要根据properties生成对应的propertyOrder属性
 * 备注：新版的title需要从description中获取值（旧版的title值使用的是description字段的值）
 * */
import { objClone, hasProperties } from '$utils/index';
import clone from 'lodash/clone';
import isPlainObject from 'lodash/isPlainObject';
import { isObject } from '$utils/typeof';
import {
  DataSourceTypeList,
  EventTypeDataList,
  TypeDataList,
} from '$data/TypeDataList';

/**
 * 在迁移边界生成独立副本。普通对象与数组通过显式栈逐层复制，避免深层 JSON 消耗调用栈。
 * 保留已复制对象的映射用于共享引用，其他对象类型沿用 objClone。
 */
function cloneSchema(source: any) {
  const copies = new WeakMap<object, any>();
  const pending: any[] = [];
  /**
   * 返回原始值或已有副本。遇到新的普通对象或数组时先建立浅副本，再加入待处理列表。
   */
  function copy(value: any): any {
    if (!value || typeof value !== 'object') return value;
    if (copies.has(value)) return copies.get(value);
    if (!Array.isArray(value) && !isPlainObject(value)) return objClone(value);
    const result = clone(value);
    copies.set(value, result);
    pending.push(value);
    return result;
  }
  const root = copy(source);
  while (pending.length) {
    const value = pending.pop();
    const result = copies.get(value);
    for (const key of Reflect.ownKeys(result)) {
      const item = result[key];
      if (item && typeof item === 'object') result[key] = copy(item);
    }
  }
  return root;
}

// 2020-07-29
/**
 * 将早期 Schema 根节点的标题、类型和特殊控件结构迁移为新版。
 * 子节点采用新版迁移规则。返回迁移后的独立数据。
 */
export function oldSchemaToNewSchemaV1(oldSchema: any) {
  let newJSONSchema = cloneSchema(oldSchema);
  // 1.根据原有的description值生成title值
  if (!newJSONSchema.title && newJSONSchema.description) {
    newJSONSchema.title = newJSONSchema.description;
  }
  // 2.当format为空时重新进行赋值
  if (!newJSONSchema.type) {
    newJSONSchema.type = newJSONSchema.format;
  }
  // 3.不需要default属性的类型自动删除
  if (
    (newJSONSchema.type === 'quantity' ||
      newJSONSchema.type === 'array' ||
      newJSONSchema.type === 'datasource' ||
      newJSONSchema.type === 'event' ||
      newJSONSchema.type === 'object') &&
    hasProperties(newJSONSchema.default)
  ) {
    delete newJSONSchema.default; // 单位计量输入类型的默认值改放unit属性中
  }
  // 转换旧版的radio类型的数据结构
  if (newJSONSchema.type === 'radio') {
    newJSONSchema.type = 'string';
    if (newJSONSchema.enum && newJSONSchema.enumextra) {
      // 统一转换至items
      newJSONSchema.items = {
        type: 'string',
        enum: objClone(newJSONSchema.enum),
        enumextra: objClone(newJSONSchema.enumextra),
      };
      // 删除此前的enum、enumextra
      delete newJSONSchema.enum;
      delete newJSONSchema.enumextra;
    }
  }
  // 转换旧版的quantity类型的数据结构
  if (newJSONSchema.type === 'quantity') {
    const curProperties = newJSONSchema.properties;
    const newQuantitySchema = objClone(TypeDataList.quantity); // 新版quantity的schema数据对象
    if (
      curProperties.quantity &&
      isObject(curProperties.quantity) &&
      curProperties.quantity.default
    ) {
      const oldDefault = curProperties.quantity.default;
      // percent 自动转换成 %
      newQuantitySchema.properties.quantity.default =
        oldDefault === 'percent' ? '%' : oldDefault;
    }
    // 融合新版schema数据
    newJSONSchema = newQuantitySchema;
  }
  // 转换旧版的datasource类型的数据结构
  if (newJSONSchema.type === 'datasource') {
    const curProperties = newJSONSchema.properties;
    // 先获取旧版的关键数据
    const typeProp = curProperties.type && curProperties.type.default;
    const dataProp = curProperties.data && curProperties.data.default;
    const filterProp = curProperties.filter && curProperties.filter.default;
    if (typeProp === 'local') {
      newJSONSchema = objClone(DataSourceTypeList.local);
      newJSONSchema.properties.data.default = dataProp
        ? objClone(dataProp)
        : '{}';
    } else {
      newJSONSchema = objClone(DataSourceTypeList.remote);
      newJSONSchema.properties.data.default = dataProp
        ? objClone(dataProp)
        : 'http://xxx';
    }
    newJSONSchema.properties.filter.default = filterProp
      ? objClone(filterProp)
      : '() => {}';
  }
  // 转换旧版的event类型的数据结构
  if (newJSONSchema.type === 'event') {
    const curProperties = newJSONSchema.properties;
    // 先获取旧版的关键数据
    const eventType = curProperties.type && curProperties.type.default;
    // 重构Event的数据结构
    if (eventType === 'in' || eventType === 'on') {
      // 兼容旧版的'in'和新版的'on'
      // 注册类事件: 新版type改成'on'
      const eventFunc =
        (curProperties.filter && curProperties.filter.default) || '() => {}';
      newJSONSchema = objClone(EventTypeDataList.on);
      if (curProperties.actionFunc && isObject(curProperties.actionFunc)) {
        newJSONSchema.properties.actionFunc.default =
          curProperties.actionFunc.default || objClone(eventFunc);
      }
    } else {
      // 其他，则默认为触发事件
      // 注册类事件: 新版type改成'emit'
      const eventFunc =
        (curProperties.filter && curProperties.filter.default) || '{}';
      newJSONSchema = objClone(EventTypeDataList.emit);
      if (curProperties.eventData && isObject(curProperties.eventData)) {
        newJSONSchema.properties.eventData.default =
          curProperties.eventData.default || objClone(eventFunc);
      }
    }
  }
  // V1 applies the legacy rules to the root and the newer rules to children.
  migrateChildren(newJSONSchema, true);
  return newJSONSchema;
}

/**
 * 复制传入的旧 Schema，并返回转换后的数据。原有属性顺序会被保留，缺失顺序时从 properties 补齐。
 */
export function oldSchemaToNewSchema(oldSchema: any) {
  const root = cloneSchema(oldSchema);
  migrateChildren(root, false);
  return root;
}

/**
 * 迭代处理副本中的 properties 与适用的 items，共享节点只处理一次。
 * v1Root 为 true 时，根节点已应用 V1 规则，这里只处理它的排序数据和子节点。
 */
function migrateChildren(root: any, v1Root: boolean) {
  const pending = [root];
  const seen = new Set<any>();
  while (pending.length) {
    const node = pending.pop();
    if (seen.has(node)) continue;
    seen.add(node);
    const legacy = v1Root && node === root;
    if (!legacy) migrateNode(node);
    if (node.properties) {
      if (!node.propertyOrder)
        node.propertyOrder = Object.keys(node.properties);
      for (const key of node.propertyOrder) pending.push(node.properties[key]);
    }
    if ((legacy || node.type === 'array') && node.items)
      pending.push(node.items);
  }
}

/**
 * 就地调整单个节点，清理容器默认值，并将旧版选择控件的枚举数组转换为 options。
 */
function migrateNode(newJSONSchema: any) {
  // 删除不需要的属性
  if (!newJSONSchema.required) {
    delete newJSONSchema.required;
  }
  // 不需要default属性的类型自动删除
  if (
    (newJSONSchema.type === 'quantity' ||
      newJSONSchema.type === 'array' ||
      newJSONSchema.type === 'datasource' ||
      newJSONSchema.type === 'event' ||
      newJSONSchema.type === 'object') &&
    hasProperties(newJSONSchema.default)
  ) {
    delete newJSONSchema.default; // 单位计量输入类型的默认值改放unit属性中
  }
  // 转换旧版的选择类型的数据结构
  if (
    newJSONSchema.type === 'radio' ||
    newJSONSchema.type === 'checkboxes' ||
    newJSONSchema.type === 'select'
  ) {
    if (
      newJSONSchema.items &&
      newJSONSchema.items.enum &&
      newJSONSchema.items.enumextra
    ) {
      newJSONSchema.options = [];
      newJSONSchema.items.enum.forEach((option: any, optionIndex: number) => {
        newJSONSchema.options.push({
          label: newJSONSchema.items.enumextra[optionIndex] || option,
          value: option,
        });
      });
      // 删除此前的items
      delete newJSONSchema.items;
    }
  }
}
