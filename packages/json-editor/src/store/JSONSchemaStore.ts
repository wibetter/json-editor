/*
 * 维护编辑器的 Schema 与宽窄屏展示模式，提供字段键路径和索引路径的转换与查询。
 * 结构变化时按新 Schema 生成表单数据，根据传入数据和重置选项决定保留哪些值。
 */

import { normalizeSchema } from '@wibetter/json-utils';
import { observable, computed, action, toJS, makeObservable } from 'mobx';
import {
  schema2json,
  indexRoute2keyRoute,
  keyRoute2indexRoute,
  getSchemaByIndexRoute,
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
    initJsonData?: Record<string, any>;
    JSONEditorObj?: any;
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
    // MobX 6.x 要求：使用装饰器时需要在构造函数中调用 makeObservable
    makeObservable(this);
  }

  /**
   * 宽屏（wideScreen） or 小屏（mobileScreen）
   */
  @observable pageScreen: PageScreenType = 'mobileScreen'; // 默认小屏，宽屏: wideScreen，小屏：mobileScreen

  /**
   * jsonSchema: JSONSchema数据对象
   */
  @observable jsonSchema: JSONSchema = {} as JSONSchema;

  /**
   * 设置当前屏幕模式：大屏 or 小屏
   */
  @action.bound
  setPageScreen(pageScreen: PageScreenType | boolean | any): void {
    if (pageScreen === 'wideScreen' || pageScreen) {
      this.pageScreen = 'wideScreen';
    } else {
      this.pageScreen = 'mobileScreen'; // 未启用宽屏时使用移动端布局
    }
  }

  /** 空配置使用内置模板的副本，传入结构与当前值不同时才替换 Schema。 */
  @action.bound
  initJSONSchemaData(jsonSchemaData?: JSONSchema | Record<string, any>): void {
    if (!jsonSchemaData || JSON.stringify(jsonSchemaData) === '{}') {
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
  @action.bound
  JSONSchemaChange(
    jsonSchemaData?: JSONSchema | Record<string, any>,
    incomingData?: any,
  ): void {
    const previous = this.jsonSchema;
    if (!jsonSchemaData || JSON.stringify(jsonSchemaData) === '{}') {
      // 使用默认的jsonschema数据进行初始化
      this.jsonSchema = objClone(initJSONSchemaData);
    } else {
      this.jsonSchema = normalizeSchema(jsonSchemaData) as JSONSchema;
    }
    const JSONEditorStore = this.state.rootJSONStore.JSONEditorStore;
    const hasIncomingData = arguments.length > 1;
    const curJsonData = hasIncomingData
      ? incomingData
      : JSONEditorStore?.JSONEditorObj;
    let newJsonData: Record<string, any> = {};
    /** 根据jsonSchema生成对应的最新jsonData */
    if (this.jsonSchema.reset && !hasIncomingData) {
      // schema 变动不保留旧版 jsonData 数据
      newJsonData = schema2json(this.jsonSchema, {});
    } else {
      // 默认保留旧版jsonData数据
      newJsonData = schema2json(this.jsonSchema, curJsonData);
    }
    /** 更新当前的jsonData */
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
      JSONEditorStore.initJsonData = objClone(curJsonData); // 备份此前的数据对象
    }
  }

  /** 导出当前 Schema 的普通数据快照，供调用方在观察范围外使用。 */
  @computed get JSONSchemaObj(): JSONSchema {
    return toJS(this.jsonSchema);
  }

  /** 获取当前jsonSchema的最新编辑时间的对应时间戳 */
  @computed get lastUpdateTime(): number {
    let curLastUpdateTime = this.jsonSchema.lastUpdateTime;
    curLastUpdateTime = curLastUpdateTime
      ? new Date(curLastUpdateTime).getTime()
      : new Date().getTime();
    return curLastUpdateTime;
  }

  /** 根据索引路径获取对应的key值路径 */
  @action.bound
  indexRoute2keyRoute(indexRoute: string | number): string {
    return indexRoute2keyRoute(indexRoute, this.jsonSchema);
  }

  /** 根据key值路径获取对应的index索引路径 */
  @action.bound
  keyRoute2indexRoute(keyRoute: string): string | number {
    return keyRoute2indexRoute(keyRoute, this.jsonSchema);
  }

  /** 根据索引路径获取对应的schema数据[非联动式数据获取]  */
  @action.bound
  getSchemaByIndexRoute(indexRoute: string | number): JSONSchema | any {
    return getSchemaByIndexRoute(indexRoute, this.jsonSchema, true); // useObjClone: true 避免后续产生数据联动
  }

  /** 根据key值路径获取对应的schema数据[非联动式数据获取]  */
  @action.bound
  getSchemaByKeyRoute(keyRoute: string): JSONSchema | any {
    const indexRoute = this.keyRoute2indexRoute(keyRoute);
    if (indexRoute === '-1') return undefined;
    return getSchemaByIndexRoute(indexRoute, this.jsonSchema, true);
  }
}
