/*
 * 管理当前编辑器的表单数据、实例选项和变更回调。
 * 提供按路径读取与更新、字段缓存及数组增删排序操作，向宿主提交可独立使用的数据快照。
 */

import { lockedPath } from '../utils/readOnly';
import {
  invalidateArrayCache,
  remapArrayCollapse,
  saveJSONEditorCache,
} from '../utils/webCache';
import { rowIds, insertRowId } from '../utils/listPage';
import {
  observable,
  computed,
  action,
  actionBound,
  toJS,
  makeObservable,
} from 'mobx';
import { message } from 'antd';
import type { EditorMessage } from '../../../../shared/EditorTheme';
import {
  schema2json,
  getJsonDataByKeyRoute,
  getSchemaByKeyRoute,
  fieldPath,
  isEmptySchema,
} from '@wibetter/json-utils';
import isEqual from 'lodash/isEqual';
import { mergeRootValue } from '$utils/index';

let anonymousId = 0;
interface RootJSONStore {
  JSONSchemaStore?: {
    jsonSchema?: any;
    dataSchema?: any;
  };
}

interface StoreState {
  rootJSONStore: RootJSONStore;
}

/**
 * 用于管控JSON数据内容的全局store
 * */

export default class JSONEditorStore {
  messageApi: EditorMessage = message;

  state: StoreState;

  /** 保存根 Store 引用，使数据初始化能读取当前 Schema，并启用 MobX 状态管理。 */
  constructor(rootJSONStore: RootJSONStore) {
    this.state = {
      rootJSONStore: rootJSONStore, // 初始化一份rootJSONStore
    };
    makeObservable(this, {
      rootJSONStore: observable,
      triggerChange: observable,
      lastUpdateTime: observable,
      jsonData: observable,
      options: observable,
      onChange: observable,
      JSONEditorObj: computed,
      initEditorKey: actionBound,
      updateLastTime: actionBound,
      triggerChangeAction: actionBound,
      initJSONData: actionBound,
      initOnChange: actionBound,
      setOptions: actionBound,
      jsonDataChange: actionBound,
      jsonChange: actionBound,
      updateFormValueData: actionBound,
      deleteArrayIndex: actionBound,
      addArrayItem: actionBound,
      moveArrayItem: actionBound,
      sortArrayItem: actionBound,
    });
  }
  /**
   * rootJSONStore: store根数据对象
   */
  rootJSONStore: RootJSONStore = {};

  /** 当前实例在 sessionStorage 中使用的键。 */
  editorKey: string = 'json-editor';

  /**
   * triggerChange: 用于强制触发更新事件
   */
  triggerChange = false;

  /**
   * 记录当前JSONEditor的更新时间
   */
  lastUpdateTime = 0; // new Date().getTime();

  /**
   * jsonData: jsonData数据对象
   * 备注：没有多余数据的jsonData
   */
  jsonData: any = null;

  /**
   * 存放当前配置类对象数据
   */
  options: Record<string, any> = {};

  /**
   * onChange: jsonData数据变动触发的onChange
   */
  onChange: (data: any) => void = () => {}; // 函数类型

  /** 直接使用宿主传入的键，未指定时为当前实例生成唯一键。 */
  initEditorKey(key?: string) {
    this.editorKey =
      key || 'json-editor-anonymous:' + Date.now() + ':' + ++anonymousId;
  }

  /**
   * 更新lastUpdateTime
   */
  updateLastTime(currentTimestamp?: number) {
    this.lastUpdateTime = currentTimestamp || new Date().getTime();
  }

  /**
   * triggerChangeAction: 用于主动触发更新事件
   */
  triggerChangeAction() {
    this.triggerChange = !this.triggerChange;
  }

  /** 外部数据变化时按 Schema 补齐字段并保留宿主附加的根属性。 */
  initJSONData(jsonData: any) {
    // 跳过宿主对同一份表单数据的回显。
    const schemaStore = this.state.rootJSONStore.JSONSchemaStore;
    const jsonSchema = schemaStore?.dataSchema ?? schemaStore?.jsonSchema ?? {};
    // 过滤jsonData内部数据变动时触发initJSONData的事件
    if (!isEqual(jsonData, this.jsonData)) {
      // 根据jsonSchema生成一份对应的jsonData
      if (jsonSchema && !isEmptySchema(jsonSchema)) {
        // 只有根对象需要用空对象展开子字段。自定义根字段须区分缺省值和实际传入的对象。
        const newJsonData = schema2json(
          jsonSchema,
          jsonSchema.type === 'object' ? (jsonData ?? {}) : jsonData,
        );
        this.jsonData = mergeRootValue(jsonData, newJsonData, jsonSchema.type);
      }
    }
  }

  /** 更新接收表单快照的回调，宿主移除回调时恢复为空函数。 */
  initOnChange(newOnChangeFunc: ((data: any) => void) | null | undefined) {
    this.onChange =
      typeof newOnChangeFunc === 'function' ? newOnChangeFunc : () => {};
  }

  /** 替换当前实例的配置，未传选项时清除之前的设置。 */
  setOptions(optionsData: Record<string, any> | null | undefined) {
    this.options = optionsData || {};
    if (Number.isFinite(optionsData?.documentVersion))
      this.lastUpdateTime = optionsData!.documentVersion;
  }

  /** 将可观察的表单数据转换为普通数据快照，供源码视图和变更回调使用。 */
  get JSONEditorObj() {
    return toJS(this.jsonData);
  }

  /** 缓存时间戳由 Store 维护，交给宿主的快照只包含业务数据。 */
  jsonDataChange() {
    this.updateLastTime();
    this.onChange(this.JSONEditorObj);
  }

  /** 用提交的完整 JSON 替换根数据，再统一触发变更通知。 */
  jsonChange(newJsonData: any) {
    if (lockedPath(this.state.rootJSONStore.JSONSchemaStore?.dataSchema, []))
      return;
    this.jsonData = newJsonData;
    this.jsonDataChange();
  }

  /**
   * 按 keyRoute 读取 Store 中的原值，空路径读取根数据。
   * 供内置渲染器只读使用。返回对象可能是可观察数据，直接修改会影响 Store。
   */
  readField = (keyRoute: string) =>
    getJsonDataByKeyRoute(keyRoute, this.jsonData);

  /**
   * 先从指定 JSON 数据或当前 Store 定位 keyRoute，再复制命中的值。
   * 空路径创建整个根数据的快照。找不到字段时返回 undefined。普通对象和数组的快照可独立使用。
   */
  getJSONDataByKeyRoute = (keyRoute: string, jsonDataParam?: any) => {
    const curJsonData = jsonDataParam || this.jsonData;
    return getJsonDataByKeyRoute(keyRoute, curJsonData, true);
  };

  /**
   * 按键路径写入新值，缺少父节点时逐级补齐对象，空路径直接替换根数据。
   * 恢复草稿时保留上次编辑的时间和顺序。ignoreChange 仅控制是否通知宿主。
   */
  updateFormValueData(
    keyRoute: string,
    newVal: any,
    ignoreChange?: boolean,
    source: 'input' | 'cache' = 'input',
  ) {
    const keys = fieldPath(keyRoute);
    if (lockedPath(this.state.rootJSONStore.JSONSchemaStore?.dataSchema, keys))
      return;
    if (keys.some((key) => !key.trim() || key === '__proto__')) return;
    if (source !== 'cache' && this.options.cache !== false && keyRoute !== '') {
      const type = getSchemaByKeyRoute(
        keyRoute,
        this.state.rootJSONStore.JSONSchemaStore?.dataSchema,
      )?.type;
      if (type) {
        saveJSONEditorCache(
          this,
          'formData',
          `${keyRoute}-${type}`,
          newVal == null ? undefined : { value: newVal, timestamp: Date.now() },
        );
      }
    }

    if (keyRoute !== '') {
      let parent = this.jsonData;
      if (!parent || typeof parent !== 'object') return;
      const last = keys.pop()!;
      for (const key of keys) {
        if (
          !Object.prototype.hasOwnProperty.call(parent, key) ||
          parent[key] == null
        )
          parent[key] = {};
        parent = parent[key];
        if (typeof parent !== 'object') return;
      }
      parent[last] = newVal;
    } else {
      // 空路径对应整份表单数据。
      this.jsonData = newVal;
    }

    if (!ignoreChange) {
      // 4. 触发onChange事件
      this.jsonDataChange();
    }
  }

  /**
   * 所有结构操作都在写入时复查路径权限。只读父对象会锁住整棵子树，
   * 单个只读子字段仍按原规则由其自身和源码视图保护。
   */
  private writableRows(keyRoute: string) {
    const schema = this.state.rootJSONStore.JSONSchemaStore?.dataSchema;
    if (lockedPath(schema, fieldPath(keyRoute), true)) return;
    const rows = this.readField(keyRoute);
    if (Array.isArray(rows)) return rows;
    this.messageApi.warning('数据操作异常：当前元素不是数组类型。');
    return undefined;
  }

  /** 对齐数据、行 ID 和下标缓存后只发送一次快照，宿主不会看到排序中间态。 */
  private arrayChanged() {
    this.triggerChangeAction();
    this.jsonDataChange();
  }

  /**
   * 普通新增、复制和撤销共用插入逻辑。撤销时恢复原行 ID 和嵌套引用，
   * 其余情况分配新 ID，即使两个基础值相等也能独立编辑。
   */
  private insertRow(
    keyRoute: string,
    rows: any[],
    index: number,
    value: any,
    id?: number,
  ) {
    const schema = getSchemaByKeyRoute(
      keyRoute,
      this.state.rootJSONStore.JSONSchemaStore?.dataSchema,
    );
    const max = schema?.['maximum-child'];
    if (max != null && max !== '' && rows.length >= max) return;
    invalidateArrayCache(this, keyRoute, index);
    remapArrayCollapse(this, keyRoute, (old) => (old < index ? old : old + 1));
    if (id === undefined) insertRowId(rows, index);
    else rowIds(rows).splice(index, 0, id);
    rows.splice(index, 0, value);
    this.arrayChanged();
    return index;
  }

  /**
   * 删除只保存被移除的记录，不回滚其他字段。返回的一次性撤销函数绑定原数组实例，
   * 外部替换数据或将路径切换到只读后，即使旧按钮仍在也不能向新文档写入。
   */
  deleteArrayIndex(keyRoute: string, index: number) {
    const rows = this.writableRows(keyRoute);
    if (!rows || !Number.isInteger(index) || index < 0 || index >= rows.length)
      return;
    const schema = getSchemaByKeyRoute(
      keyRoute,
      this.state.rootJSONStore.JSONSchemaStore?.dataSchema,
    );
    if (rows.length <= schema?.['minimum-child']) return;
    invalidateArrayCache(this, keyRoute, index);
    remapArrayCollapse(this, keyRoute, (old) =>
      old === index ? undefined : old > index ? old - 1 : old,
    );
    const [id] = rowIds(rows).splice(index, 1);
    const [value] = rows.splice(index, 1);
    this.arrayChanged();

    // 使用相邻记录的标识找回插入位置，避免其他行继续编辑或移动后覆盖已有值。
    const nextId = rowIds(rows)[index];
    let restored = false;
    return action(() => {
      if (restored || this.writableRows(keyRoute) !== rows) return;
      const next = rowIds(rows).indexOf(nextId);
      const position = next >= 0 ? next : Math.min(index, rows.length);
      const result = this.insertRow(keyRoute, rows, position, value, id);
      restored = result !== undefined;
      return result;
    });
  }

  /** 省略下标时使用 items 创建新行，指定下标时复制对应行。 */
  addArrayItem(keyRoute: string, curArrIndex?: number) {
    const rows = this.writableRows(keyRoute);
    if (!rows) return;
    if (curArrIndex != null) {
      // 复制独立快照，后续编辑副本中的子数组不会改动原记录。
      if (
        !Number.isInteger(curArrIndex) ||
        curArrIndex < 0 ||
        curArrIndex >= rows.length
      )
        return;
      return this.insertRow(
        keyRoute,
        rows,
        curArrIndex + 1,
        toJS(rows[curArrIndex]),
      );
    }
    // 空数组同样以 Schema 为模板，保留数字的 0 和布尔字段的 false。
    const schema = getSchemaByKeyRoute(
      keyRoute,
      this.state.rootJSONStore.JSONSchemaStore?.dataSchema,
    );
    const item = schema?.items ?? { type: 'object' };
    let value = schema2json(item);
    if (value === undefined) value = item.type === 'number' ? 0 : '';
    return this.insertRow(keyRoute, rows, rows.length, value);
  }

  /**
   * 把 from 移到最终下标 to。只平移两者之间的元素，保留行对象、子数组和各自行标识。
   * 拖动与键盘移动共用此入口，越界、同位置或无权限均不触发 onChange。
   */
  moveArrayItem(keyRoute: string, from: number, to: number): boolean {
    const rows = this.writableRows(keyRoute);
    if (
      !rows ||
      from === to ||
      ![from, to].every((i) => Number.isInteger(i) && i >= 0 && i < rows.length)
    )
      return false;
    const start = Math.min(from, to);
    const end = Math.max(from, to);
    invalidateArrayCache(this, keyRoute, start);
    remapArrayCollapse(this, keyRoute, (old) => {
      if (old === from) return to;
      if (old < start || old > end) return old;
      return old + (from < to ? -1 : 1);
    });
    const ids = rowIds(rows);
    ids.splice(to, 0, ids.splice(from, 1)[0]);
    rows.splice(to, 0, rows.splice(from, 1)[0]);
    this.arrayChanged();
    return true;
  }

  /** 保留已有上下移接口、边界提示及默认向下行为，实际移位统一交给 moveArrayItem。 */
  sortArrayItem(keyRoute: string, curArrIndex: number, sortAction?: string) {
    const rows = this.writableRows(keyRoute);
    if (
      !rows ||
      !Number.isInteger(curArrIndex) ||
      curArrIndex < 0 ||
      curArrIndex >= rows.length
    )
      return;
    if (sortAction && sortAction !== 'up' && sortAction !== 'down') return;
    const target = curArrIndex + (sortAction === 'up' ? -1 : 1);
    if (target < 0 || target >= rows.length) {
      this.messageApi.warning(
        target < 0
          ? '数据操作异常：当前数组项已经是第一个元素了。'
          : '数据操作异常：当前数组项已经是最后一个元素了。',
      );
      return;
    }
    if (this.moveArrayItem(keyRoute, curArrIndex, target)) {
      this.messageApi.success(
        `原有数据项${curArrIndex + 1}对应的数据内容已${sortAction === 'up' ? '向上' : '向下'}移动一级`,
        5,
      );
    }
  }
}
