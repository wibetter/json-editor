/*
 * 维护编辑器的 Schema 与宽窄屏展示模式，提供字段键路径和索引路径的转换与查询。
 * 结构变化时按新 Schema 生成表单数据，根据传入数据和重置选项决定保留哪些值。
 */

import { normalizeSchema } from '@wibetter/json-utils';
import { observable, computed, actionBound, toJS, makeObservable } from 'mobx';
import {
  schema2json,
  indexRoute2keyRoute,
  keyRoute2indexRoute,
  getSchemaByIndexRoute,
  getSchemaByKeyRoute,
  objClone,
  TypeDataList,
} from '@wibetter/json-utils';
import isEqual from 'lodash/isEqual';
import { mergeRootValue } from '$utils/index';
import { JSONSchema } from '$types/index';

const initJSONSchemaData = TypeDataList.jsonschema;

// RootJSONStore 接口定义
interface RootJSONStore {
  JSONSchemaStore?: any; // 使用 any 避免循环引用，实际类型为 JSONSchemaStore
  JSONEditorStore?: {
    jsonData?: any;
  };
}

// StoreState 接口定义
interface StoreState {
  rootJSONStore: RootJSONStore;
}

/**
 * 页面屏幕类型
 */
type PageScreenType = 'wideScreen' | 'mobileScreen';

/**
 * 用于管控JsonSchema的全局store
 * */

export default class JSONSchemaStore {
  state: StoreState;

  /** 保存根 Store 引用并启用 MobX 对 Schema 和屏幕模式的观察。 */
  constructor(rootJSONStore: RootJSONStore) {
    this.state = {
      rootJSONStore: rootJSONStore, // 初始化一份rootJSONStore
    };
    makeObservable(this, {
      pageScreen: observable,
      jsonSchema: observable,
      JSONSchemaObj: computed,
      lastUpdateTime: computed,
      setPageScreen: actionBound,
      initJSONSchemaData: actionBound,
      JSONSchemaChange: actionBound,
      indexRoute2keyRoute: actionBound,
      keyRoute2indexRoute: actionBound,
      getSchemaByIndexRoute: actionBound,
      getSchemaByKeyRoute: actionBound,
    });
  }

  /**
   * 宽屏（wideScreen） or 小屏（mobileScreen）
   */
  pageScreen: PageScreenType = 'mobileScreen'; // 默认小屏，宽屏: wideScreen，小屏：mobileScreen

  /**
   * jsonSchema: JSONSchema数据对象
   */
  jsonSchema: JSONSchema = {} as JSONSchema;

  /**
   * 设置当前屏幕模式：大屏 or 小屏
   */
  setPageScreen(pageScreen: PageScreenType | boolean | any): void {
    if (pageScreen === 'wideScreen' || pageScreen) {
      this.pageScreen = 'wideScreen';
    } else {
      this.pageScreen = 'mobileScreen'; // 未启用宽屏时使用移动端布局
    }
  }

  /** 空配置使用内置模板的副本，传入结构与当前值不同时才替换 Schema。 */
  initJSONSchemaData(jsonSchemaData?: JSONSchema | Record<string, any>): void {
    if (!jsonSchemaData || Object.keys(jsonSchemaData).length === 0) {
      // 使用默认的jsonschema数据进行初始化
      this.jsonSchema = objClone(initJSONSchemaData);
    } else if (!isEqual(jsonSchemaData, this.jsonSchema)) {
      this.jsonSchema = normalizeSchema(jsonSchemaData) as JSONSchema;
    }
  }

  /**
   * 更新 Schema 并按新结构重新生成关联的 JSON 数据。
   * 显式传入第二个参数时使用新一轮受控数据作为合并依据，否则读取当前 Store。
   */
  JSONSchemaChange(
    jsonSchemaData?: JSONSchema | Record<string, any>,
    incomingData?: any,
  ): void {
    const previous = this.jsonSchema;
    if (!jsonSchemaData || Object.keys(jsonSchemaData).length === 0) {
      // 使用默认的jsonschema数据进行初始化
      this.jsonSchema = objClone(initJSONSchemaData);
    } else {
      this.jsonSchema = normalizeSchema(jsonSchemaData) as JSONSchema;
    }
    const JSONEditorStore = this.state.rootJSONStore.JSONEditorStore;
    const hasIncomingData = arguments.length > 1;
    // 转换器会隔离保留的字段，读取当前值即可，避免先为整份表单生成快照。
    const curJsonData = hasIncomingData
      ? incomingData
      : JSONEditorStore?.jsonData;
    const newJsonData = schema2json(
      this.jsonSchema,
      this.jsonSchema.reset && !hasIncomingData ? {} : curJsonData,
    );
    if (JSONEditorStore) {
      if (
        this.jsonSchema.type === 'object' &&
        !this.jsonSchema.reset &&
        !hasIncomingData
      ) {
        const extra = { ...curJsonData };
        for (const key of Object.keys(previous?.properties ?? {}))
          delete extra[key];
        JSONEditorStore.jsonData = mergeRootValue(extra, newJsonData, 'object');
      } else {
        JSONEditorStore.jsonData = hasIncomingData
          ? mergeRootValue(incomingData, newJsonData, this.jsonSchema.type)
          : newJsonData;
      }
    }
  }

  /** 导出当前 Schema 的普通数据快照，供调用方在观察范围外使用。 */
  get JSONSchemaObj(): JSONSchema {
    return toJS(this.jsonSchema);
  }

  /** 获取当前jsonSchema的最新编辑时间的对应时间戳 */
  get lastUpdateTime(): number {
    let curLastUpdateTime = this.jsonSchema.lastUpdateTime;
    curLastUpdateTime = curLastUpdateTime
      ? new Date(curLastUpdateTime).getTime()
      : new Date().getTime();
    return curLastUpdateTime;
  }

  /** 根据索引路径获取对应的key值路径 */
  indexRoute2keyRoute(indexRoute: string | number): string {
    return indexRoute2keyRoute(indexRoute, this.jsonSchema);
  }

  /** 根据key值路径获取对应的index索引路径 */
  keyRoute2indexRoute(keyRoute: string): string | number {
    return keyRoute2indexRoute(keyRoute, this.jsonSchema);
  }

  /** 根据索引路径获取对应的schema数据[非联动式数据获取]  */
  getSchemaByIndexRoute(indexRoute: string | number): JSONSchema | any {
    return getSchemaByIndexRoute(indexRoute, this.jsonSchema, true); // useObjClone: true 避免后续产生数据联动
  }

  /** 根据key值路径获取对应的schema数据[非联动式数据获取]  */
  getSchemaByKeyRoute(keyRoute: string): JSONSchema | any {
    return getSchemaByKeyRoute(keyRoute, this.jsonSchema, true);
  }
}
