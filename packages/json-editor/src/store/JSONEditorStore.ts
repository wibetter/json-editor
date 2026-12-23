/*
 * 管理当前编辑器的表单数据、实例选项和变更回调。
 * 提供按路径读取与更新、字段缓存及数组增删排序操作，向宿主提交可独立使用的数据快照。
 */

import { lockedPath } from '../utils/readOnly';
import { invalidateArrayCache, saveJSONEditorCache } from '../utils/webCache';
import { rowIds, insertRowId } from '../utils/listPage';
import { observable, computed, action, toJS, makeObservable } from 'mobx';
import { message } from 'antd';
import {
  schema2json,
  getJsonDataByKeyRoute,
  getSchemaByKeyRoute,
  fieldPath,
  isEmptySchema,
  isArray,
} from '@wibetter/json-utils';
import isEqual from 'lodash/isEqual';
import { mergeRootValue } from '$utils/index';

let anonymousId = 0;
interface RootJSONStore {
  JSONSchemaStore?: {
    jsonSchema?: any;
  };
}

interface StoreState {
  rootJSONStore: RootJSONStore;
}

/**
 * 用于管控JSON数据内容的全局store
 * */

export default class JSONEditorStore {
  state: StoreState;

  /** 保存根 Store 引用，使数据初始化能读取当前 Schema，并启用 MobX 状态管理。 */
  constructor(rootJSONStore: RootJSONStore) {
    this.state = {
      rootJSONStore: rootJSONStore, // 初始化一份rootJSONStore
    };
    // MobX 6.x 要求：使用装饰器时需要在构造函数中调用 makeObservable
    makeObservable(this);
  }
  /**
   * rootJSONStore: store根数据对象
   */
  @observable rootJSONStore: RootJSONStore = {};

  /** 当前实例在 sessionStorage 中使用的键。 */
  editorKey: string = 'json-editor';

  /**
   * triggerChange: 用于强制触发更新事件
   */
  @observable triggerChange = false;

  /**
   * 记录当前JSONEditor的更新时间
   */
  @observable lastUpdateTime = 0; // new Date().getTime();

  /**
   * jsonData: jsonData数据对象
   * 备注：没有多余数据的jsonData
   */
  @observable jsonData: any = null;

  /**
   * 存放当前配置类对象数据
   */
  @observable options: Record<string, any> = {};

  /**
   * onChange: jsonData数据变动触发的onChange
   */
  @observable onChange: (data: any) => void = () => {}; // 函数类型

  /** 直接使用宿主传入的键，未指定时为当前实例生成唯一键。 */
  @action.bound
  initEditorKey(key?: string) {
    this.editorKey =
      key || 'json-editor-anonymous:' + Date.now() + ':' + ++anonymousId;
  }

  /**
   * 更新lastUpdateTime
   */
  @action.bound
  updateLastTime(currentTimestamp?: number) {
    this.lastUpdateTime = currentTimestamp || new Date().getTime();
  }

  /**
   * triggerChangeAction: 用于主动触发更新事件
   */
  @action.bound
  triggerChangeAction() {
    this.triggerChange = !this.triggerChange;
  }

  /** 外部数据变化时按 Schema 补齐字段并保留宿主附加的根属性。 */
  @action.bound
  initJSONData(jsonData: any) {
    // 避免相同的数据重复渲染(备注：自身数据的变动也会触发componentWillReceiveProps)
    const jsonSchema =
      this.state.rootJSONStore.JSONSchemaStore?.jsonSchema || {};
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
  @action.bound
  initOnChange(newOnChangeFunc: ((data: any) => void) | null | undefined) {
    this.onChange =
      typeof newOnChangeFunc === 'function' ? newOnChangeFunc : () => {};
  }

  /** 替换当前实例的配置，未传选项时清除之前的设置。 */
  @action.bound
  setOptions(optionsData: Record<string, any> | null | undefined) {
    this.options = optionsData || {};
    if (Number.isFinite(optionsData?.documentVersion))
      this.lastUpdateTime = optionsData!.documentVersion;
  }

  /** 将可观察的表单数据转换为普通数据快照，供源码视图和变更回调使用。 */
  @computed get JSONEditorObj() {
    return toJS(this.jsonData);
  }

  /** 缓存时间戳由 Store 维护，交给宿主的快照只包含业务数据。 */
  @action.bound
  jsonDataChange() {
    this.updateLastTime();
    this.onChange(this.JSONEditorObj);
  }

  /** 用提交的完整 JSON 替换根数据，再统一触发变更通知。 */
  @action.bound
  jsonChange(newJsonData: any) {
    if (lockedPath(this.state.rootJSONStore.JSONSchemaStore?.jsonSchema, []))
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
  @action.bound
  updateFormValueData(
    keyRoute: string,
    newVal: any,
    ignoreChange?: boolean,
    source: 'input' | 'cache' = 'input',
  ) {
    const keys = fieldPath(keyRoute);
    if (lockedPath(this.state.rootJSONStore.JSONSchemaStore?.jsonSchema, keys))
      return;
    if (keys.some((key) => !key.trim() || key === '__proto__')) return;
    if (source !== 'cache' && this.options.cache !== false && keyRoute !== '') {
      const type = getSchemaByKeyRoute(
        keyRoute,
        this.state.rootJSONStore.JSONSchemaStore?.jsonSchema,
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

  /** 按下标同步删除数组元素及其行标识，通知依赖行顺序的视图和宿主。 */
  @action.bound
  deleteArrayIndex(keyRoute: string, arrayIndex: number) {
    // 1. 获取数组数据对象
    if (
      lockedPath(
        this.state.rootJSONStore.JSONSchemaStore?.jsonSchema,
        fieldPath(keyRoute),
        true,
      )
    )
      return;
    const arrJsonData = getJsonDataByKeyRoute(keyRoute, this.jsonData);
    if (isArray(arrJsonData)) {
      if (arrJsonData.length > 0) {
        // 2. 删除对应的数据项
        invalidateArrayCache(this, keyRoute, arrayIndex);
        rowIds(arrJsonData).splice(arrayIndex, 1);
        arrJsonData.splice(arrayIndex, 1);
        this.triggerChangeAction(); // 用于主动触发组件更新
        // 3. 触发onChange事件
        this.jsonDataChange();
      } else {
        message.warning('删除失败，空数组对象暂无可删除子项。');
      }
    }
  }

  /** 省略下标时使用 items 创建新行，指定下标时复制对应行。 */
  @action.bound
  addArrayItem(keyRoute: string, curArrIndex?: number) {
    if (
      lockedPath(
        this.state.rootJSONStore.JSONSchemaStore?.jsonSchema,
        fieldPath(keyRoute),
        true,
      )
    )
      return;
    const arrJsonData = getJsonDataByKeyRoute(keyRoute, this.jsonData);
    if (isArray(arrJsonData)) {
      const schema = getSchemaByKeyRoute(
        keyRoute,
        this.state.rootJSONStore.JSONSchemaStore?.jsonSchema,
      );
      const max = schema?.['maximum-child'];
      if (max != null && max !== '' && arrJsonData.length >= max) return;
      let newArrItem;
      if (curArrIndex == null) {
        const item = schema?.items ?? { type: 'object' };
        newArrItem = schema2json(item);
        if (newArrItem === undefined)
          newArrItem = item.type === 'number' ? 0 : '';
      } else {
        if (
          !Number.isInteger(curArrIndex) ||
          curArrIndex < 0 ||
          curArrIndex >= arrJsonData.length
        )
          return;
        newArrItem = toJS(arrJsonData[curArrIndex]);
      }
      const index =
        curArrIndex == null
          ? arrJsonData.length
          : Math.min(curArrIndex + 1, arrJsonData.length);
      invalidateArrayCache(this, keyRoute, index);
      insertRowId(arrJsonData, index);
      arrJsonData.splice(index, 0, newArrItem);
      this.triggerChangeAction(); // 用于主动触发组件更新
      // 3. 触发onChange事件
      this.jsonDataChange();
    } else {
      message.warning('数据操作异常：当前元素不是数组类型。');
    }
  }

  /**
   * 按 sortAction 与相邻行交换数据和行标识，up 向上移动，默认向下移动。
   * 成功后刷新缓存比较所用的时间戳，并通知视图和宿主。
   */
  @action.bound
  sortArrayItem(keyRoute: string, curArrIndex: number, sortAction?: string) {
    // 1. 获取数组数据对象
    if (
      lockedPath(
        this.state.rootJSONStore.JSONSchemaStore?.jsonSchema,
        fieldPath(keyRoute),
        true,
      )
    )
      return;
    const arrJsonData = getJsonDataByKeyRoute(keyRoute, this.jsonData);
    if (isArray(arrJsonData)) {
      if (
        !Number.isInteger(curArrIndex) ||
        curArrIndex < 0 ||
        curArrIndex >= arrJsonData.length
      )
        return;
      if (sortAction && sortAction !== 'up' && sortAction !== 'down') return;
      const exchangeArrIndex = curArrIndex + (sortAction === 'up' ? -1 : 1);
      if (exchangeArrIndex < 0 || exchangeArrIndex >= arrJsonData.length) {
        message.warning(
          exchangeArrIndex < 0
            ? '数据操作异常：当前数组项已经是第一个元素了。'
            : '数据操作异常：当前数组项已经是最后一个元素了。',
        );
        return;
      }
      // 排序只是位置变化。行对象和行 ID 一同移动，保留嵌套数组及其标识。
      const curArrItem = arrJsonData[curArrIndex];
      const exchangeArrItem = arrJsonData[exchangeArrIndex];
      invalidateArrayCache(
        this,
        keyRoute,
        Math.min(curArrIndex, exchangeArrIndex),
      );
      const ids = rowIds(arrJsonData);
      [ids[curArrIndex], ids[exchangeArrIndex]] = [
        ids[exchangeArrIndex],
        ids[curArrIndex],
      ];
      arrJsonData[curArrIndex] = exchangeArrItem;
      arrJsonData[exchangeArrIndex] = curArrItem;
      message.success(
        `原有数据项${curArrIndex + 1}对应的数据内容已${
          sortAction === 'up' ? '向上' : '向下'
        }移动一级`,
        5,
      );
      this.triggerChangeAction(); // 用于主动触发组件更新
      // 4. 触发onChange事件
      this.jsonDataChange();
    } else {
      message.warning('数据操作异常：当前元素不是数组类型。');
    }
  }
}
