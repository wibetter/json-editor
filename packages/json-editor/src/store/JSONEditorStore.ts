/*
 * 管理当前编辑器的表单数据、初始化快照、实例选项和变更回调。
 * 提供按路径读取与更新、字段缓存及数组增删排序操作，向宿主提交可独立使用的数据快照。
 */

import { rowIds, insertRowId } from '../utils/listPage';
import { observable, computed, action, toJS, makeObservable } from 'mobx';
import { message } from 'antd';
import {
  schema2json,
  getJsonDataByKeyRoute,
  getParentKeyRoute_CurKey,
  isEmptySchema,
} from '@wibetter/json-utils';
import isEqual from 'lodash/isEqual';
import { mergeRootValue, objClone, saveWebCacheData } from '$utils/index';
import { isArray, isFunction, isObject } from '$utils/typeof';

interface RootJSONStore {
  JSONSchemaStore?: {
    jsonSchema?: any;
    getSchemaByKeyRoute?: (keyRoute: string) => any;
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

  // 构造函数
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

  /**
   * editorKey: 当前 JSONEditor 实例的缓存命名空间标识
   * 默认值为 'json-editor'，设置后为 'json-editor-${key}'
   */
  editorKey: string = 'json-editor';

  /**
   * triggerChange: 用于强制触发更新事件
   */
  @observable triggerChange = false;

  /**
   * 记录当前JSONEditor的更新时间
   */
  @observable lastUpdateTime = new Date().getTime();

  /**
   * jsonData: jsonData数据对象
   * 备注：没有多余数据的jsonData
   */
  @observable jsonData: any = null;

  /**
   * initJsonData: jsonData的初始数据对象
   * 备注：用于记录schema结构变动前的数据内容
   */
  @observable initJsonData: Record<string, any> = {};

  /**
   * 存放当前配置类对象数据
   */
  @observable options: Record<string, any> = {};

  /**
   * onChange: jsonData数据变动触发的onChange
   */
  @observable onChange: (data: any) => void = () => {}; // 函数类型

  /**
   * 初始化 editorKey
   * 未传 key 时使用默认值 'json-editor'，传入 key 时使用 'json-editor-${key}'
   */
  @action.bound
  initEditorKey(key?: string) {
    this.editorKey = key ? `json-editor-${key}` : 'json-editor';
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

  /** 初始化jsonData  */
  @action.bound
  initJSONData(jsonData: any) {
    // 避免相同的数据重复渲染(备注：自身数据的变动也会触发componentWillReceiveProps)
    const jsonSchema =
      this.state.rootJSONStore.JSONSchemaStore?.jsonSchema || {};
    // 过滤jsonData内部数据变动时触发initJSONData的事件
    if (!isEqual(jsonData, this.jsonData)) {
      // 根据jsonSchema生成一份对应的jsonData
      if (jsonSchema && !isEmptySchema(jsonSchema)) {
        this.initJsonData = objClone(this.jsonData); // 备份过滤前的数据对象
        // 只有根对象需要用空对象展开子字段。自定义根字段须区分缺省值和实际传入的对象。
        const newJsonData = schema2json(
          jsonSchema,
          jsonSchema.type === 'object' ? (jsonData ?? {}) : jsonData,
        );
        this.jsonData = mergeRootValue(jsonData, newJsonData, jsonSchema.type);
        // 记录当前初始化的时间
        this.updateLastTime(this.jsonData?.lastUpdateTime);
      }
    }
    // console.info('[json-editor]initJSONData:', toJS(this.jsonData));
  }

  /** 初始化jsonData  */
  @action.bound
  initOnChange(newOnChangeFunc: ((data: any) => void) | null | undefined) {
    this.onChange =
      typeof newOnChangeFunc === 'function' ? newOnChangeFunc : () => {};
  }

  @action.bound
  setOptions(optionsData: Record<string, any> | null | undefined) {
    this.options = optionsData || {};
  }

  @computed get JSONEditorObj() {
    return toJS(this.jsonData);
  }

  /** 触发onChange  */
  @action.bound
  jsonDataChange() {
    const rootType = this.state.rootJSONStore.JSONSchemaStore?.jsonSchema?.type;
    if (
      this.jsonData &&
      typeof this.jsonData === 'object' &&
      rootType !== 'input-table' &&
      rootType !== 'event-action' // 根事件表的每个键都表示事件，不能混入缓存时间戳。
    ) {
      this.jsonData.lastUpdateTime = new Date().getTime(); // 记录当前更新时间戳
    }
    this.onChange(this.JSONEditorObj);
  }

  @action.bound
  jsonChange(newJsonData: any) {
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

  /** 根据key索引路径获取对应的json数据[非联动式数据获取]
   * 备注：从initJsonData获取数据
   * */
  @action.bound
  getInitJsonDataByKeyRoute(keyRoute: string, jsonDataParam?: any) {
    const curJsonData = jsonDataParam || this.initJsonData;
    return getJsonDataByKeyRoute(keyRoute, curJsonData, true);
  }

  /** 根据key路径更新对应的json数据
   * 备注：从jsonData中获取数据，需要先获取父级对象（以便产生数据联动），
   * 再根据最近的key值对当前数据进行编辑
   * */
  @action.bound
  updateFormValueData(keyRoute: string, newVal: any, ignoreChange?: boolean) {
    let curElemSchema = null;
    if (this.state.rootJSONStore.JSONSchemaStore?.getSchemaByKeyRoute) {
      curElemSchema =
        this.state.rootJSONStore.JSONSchemaStore.getSchemaByKeyRoute(keyRoute);
    }
    // 保存缓存：将当前数值连同时间戳一起存入缓存，用于后续与 jsonData 时间戳对比
    if (
      this.options.cache !== false &&
      keyRoute !== '' &&
      newVal !== undefined &&
      curElemSchema
    ) {
      if (curElemSchema && curElemSchema.type) {
        // 缓存结构：{ value, timestamp }，通过 editorKey 隔离不同实例的缓存
        saveWebCacheData(
          `${this.editorKey}-${keyRoute}-${curElemSchema.type}`,
          {
            value: newVal,
            timestamp: Date.now(),
          },
        );
      }
    }

    if (keyRoute !== '') {
      // 1. 获取父级key路径和最近的有一个key
      const parentKeyRoute_CurKey = getParentKeyRoute_CurKey(keyRoute);
      const parentKeyRoute: string = parentKeyRoute_CurKey[0];
      const curKey = parentKeyRoute_CurKey[1];
      // 2. 获取父级数据对象
      const parentJsonDataObj = getJsonDataByKeyRoute(
        parentKeyRoute,
        this.jsonData,
      );
      // 3. 数值更新
      if (parentJsonDataObj) {
        parentJsonDataObj[curKey] = newVal;
      } else {
        this.updateFormValueData(parentKeyRoute, { [curKey]: newVal }, true);
      }
    } else {
      // 当keyRoute为空时直接修改当前schemaData
      this.jsonData = newVal;
    }

    if (!ignoreChange) {
      // 4. 触发onChange事件
      this.jsonDataChange();
    }
  }

  /**
   * 根据key索引路径值(keyRoute)和数组值所在位置(arrayIndex)删除对应的数组元素
   * */
  @action.bound
  deleteArrayIndex(keyRoute: string, arrayIndex: number) {
    // 1. 获取数组数据对象
    const arrJsonData = getJsonDataByKeyRoute(keyRoute, this.jsonData);
    if (isArray(arrJsonData)) {
      if (arrJsonData.length > 0) {
        // 2. 删除对应的数据项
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

  /**
   * 根据key索引路径值(keyRoute)在数组中新增数据项
   * */
  @action.bound
  addArrayItem(keyRoute: string, curArrIndex?: number) {
    // 1. 获取数组数据对象
    let arrJsonData = getJsonDataByKeyRoute(keyRoute, this.jsonData);
    /*
    if (!isArray(arrJsonData)) {
      arrJsonData = [];
    }
    */
    // const _arrJsonData = toJS(arrJsonData);
    if (isArray(arrJsonData)) {
      // 2. 获取数组的第一个数据项
      let newArrItem = arrJsonData[curArrIndex || 0]; // 复制一个数组项
      if (isObject(newArrItem)) {
        newArrItem = Object.assign({}, newArrItem);
      }
      const index =
        curArrIndex == null
          ? arrJsonData.length
          : Math.min(curArrIndex + 1, arrJsonData.length);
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
   * 移动指定数据项顺序
   * keyRoute：根据key索引路径值(keyRoute)查找当前数组元素
   * curArrIndex：当前需要移动位置的数组项位置
   * sortAction：
   * */
  @action.bound
  sortArrayItem(keyRoute: string, curArrIndex: number, sortAction?: string) {
    // 1. 获取数组数据对象
    const arrJsonData = getJsonDataByKeyRoute(keyRoute, this.jsonData);
    // const _arrJsonData = toJS(arrJsonData);
    if (isArray(arrJsonData)) {
      const curArrItem = objClone(arrJsonData[curArrIndex || 0]); // 2. 获取当前数组项
      let exchangeArrIndex = curArrIndex;
      if (sortAction === 'up' && exchangeArrIndex > 0) {
        // 向上移动
        exchangeArrIndex -= 1;
      } else if (sortAction === 'up' && exchangeArrIndex === 0) {
        message.warning('数据操作异常：当前数组项已经是第一个元素了。');
        return;
      } else if (sortAction === 'down' || !sortAction) {
        // 默认向下移动
        exchangeArrIndex += 1;
        if (
          sortAction === 'down' &&
          exchangeArrIndex > arrJsonData.length - 1
        ) {
          message.warning('数据操作异常：当前数组项已经是最后一个元素了。');
          return;
        }
      }
      const exchangeArrItem = objClone(arrJsonData[exchangeArrIndex]); // 3. 获取互换数组项
      // 2. 获取数组的第一个数据项

      if (curArrItem !== undefined && exchangeArrItem !== undefined) {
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
        // 更新LastInitTime
        this.updateLastTime();
        this.triggerChangeAction(); // 用于主动触发组件更新
        // 4. 触发onChange事件
        this.jsonDataChange();
      }
    } else {
      message.warning('数据操作异常：当前元素不是数组类型。');
    }
  }
}
