/**
 * 面板摘要只读取当前表单的可见短值。这里不展开嵌套对象、不执行自定义渲染器，
 * 也不把整行 JSON 放进 title 或无障碍名称，避免隐藏字段随预览一起暴露。
 */
import { evalExpression, expressionScope } from '../formula';
import {
  getJsonDataByKeyRoute,
  getParentKeyRoute,
  nameToKeyRoute,
} from '@wibetter/json-utils';

// 限定能直接转成文本的控件。源码、富文本、图片和动态类型始终交给原控件展示。
const shortTypes = new Set([
  'input',
  'number',
  'boolean',
  'slider',
  'input-rate',
  'quantity',
  'date',
  'time',
  'date-time',
  'radio',
  'select',
  'checkboxes',
  'button-group-select',
  'cascader',
]);
const privateName =
  /password|passwd|secret|token|api.?key|authorization|credential|private.?key|密码|密钥|口令/i;

/**
 * 字段自身的 onShow 与 MappingRender 使用同样的根数据和直接父级数据。
 * 数组项的直接父级是数组，行内属性的直接父级才是该行对象。
 */
function canPreview(field: any, key: string, root: any, parent: any) {
  if (
    !field ||
    field.typeOn ||
    field.hidden ||
    field.sensitive ||
    field.inputType === 'password' ||
    privateName.test([key, field.name, field.title].join(' '))
  )
    return false;
  if (!field.onShow) return true;
  const route = nameToKeyRoute(field.name);
  const scope = route
    ? getJsonDataByKeyRoute(getParentKeyRoute(route), root)
    : parent;
  return (
    typeof field.onShow === 'string' &&
    !!evalExpression(field.onShow, expressionScope(root, scope))
  );
}

/** 仅接收能直接阅读的值。保留数字 0 与布尔 false，避免把空对象显示成 [object Object]。 */
function text(value: unknown): string {
  if (typeof value === 'boolean') return value ? '开启' : '关闭';
  if (typeof value === 'number') return String(value);
  return typeof value === 'string' ? value.trim() : '';
}

/** 优先使用最新的选项名称。失效的 withLabel 选项仍能使用存入 JSON 的原名称。 */
function describe(field: any, value: any): string {
  const option = (list: any, key: unknown) =>
    Array.isArray(list) ? list.find((item) => item?.value === key) : undefined;

  /** 级联每一层使用上一级的 children，其余选择器只需查一次选项表。 */
  function single(item: any): string {
    if (field.type === 'cascader' && Array.isArray(item)) {
      let options = field.options;
      return item
        .map((segment) => {
          const match = option(options, segment);
          options = match?.children;
          return text(match?.label ?? segment);
        })
        .filter(Boolean)
        .join(' / ');
    }
    const raw = field.withLabel ? (item?.value ?? item) : item;
    return text(
      option(field.options, raw)?.label ??
        (field.withLabel ? item?.label : undefined) ??
        raw,
    );
  }

  // 多选中的每一项可以是值、带标签对象或级联路径。空选项沿用控件的占位说明。
  if (Array.isArray(value) && (field.multiple || field.type === 'checkboxes')) {
    return value.length
      ? value.map(single).filter(Boolean).join('、')
      : text(field.placeholder);
  }
  return single(value);
}

/**
 * 按显式配置顺序读对象的直接子字段。自动模式只取前两个可读值，数组默认只找一个名称。
 * 仅访问 Schema 声明且在表单顺序中的键，配置不存在或不可见时不回退到任意 JSON 属性。
 */
function fieldsOf(
  schema: any,
  value: any,
  root: any,
  keys: string[],
  limit: number,
  withTitle: boolean,
) {
  const result: string[] = [];
  for (const key of keys) {
    if (
      typeof key !== 'string' ||
      !Object.prototype.hasOwnProperty.call(schema.properties ?? {}, key) ||
      (schema.propertyOrder && !schema.propertyOrder.includes(key))
    )
      continue;
    const field = schema.properties[key];
    if (!shortTypes.has(field?.type) || !canPreview(field, key, root, value))
      continue;
    const route = nameToKeyRoute(field.name);
    const part = describe(
      field,
      route ? getJsonDataByKeyRoute(route, root) : value?.[key],
    );
    if (!part) continue;
    result.push(withTitle ? (field.title || key) + ' · ' + part : part);
    if (result.length >= limit) break;
  }
  return result;
}

/** 对象只在折叠时调用。空列表或 false 表示不显示摘要，不影响实际字段和分页。 */
export function objectSummary(schema: any, value: any, root: any): string[] {
  const keys = schema.summaryFields;
  if (keys === false || schema.sensitive) return [];
  const custom = Array.isArray(keys);
  return fieldsOf(
    schema,
    value,
    root,
    custom ? keys : (schema.propertyOrder ?? []),
    custom ? keys.length : 2,
    true,
  );
}

/**
 * 数组行可以组合多个预览字段。整个面板折叠时每行仅取 summaryField 指定的一项，
 * 未指定时取行预览的首项。基础值直接使用 items 的选项和格式，不要求包装成对象。
 */
export function rowSummary(
  schema: any,
  rows: any[],
  index: number,
  root: any,
  collapsed = false,
): string {
  const { items, summaryField, summaryFields } = schema;
  if (
    schema.sensitive ||
    summaryFields === false ||
    (collapsed && summaryField === false) ||
    !canPreview(items, '', root, rows)
  )
    return '';
  const route = nameToKeyRoute(items.name);
  const row = route ? getJsonDataByKeyRoute(route, root) : rows[index];
  if (items.type !== 'object')
    return shortTypes.has(items.type) ? describe(items, row) : '';
  const single = typeof summaryField === 'string';
  const custom = Array.isArray(summaryFields);
  const keys =
    single && (collapsed || !custom)
      ? [summaryField]
      : custom
        ? summaryFields
        : ['name', 'title', 'label'];
  return fieldsOf(
    items,
    row,
    root,
    keys,
    collapsed || !custom ? 1 : keys.length,
    false,
  ).join(' · ');
}
