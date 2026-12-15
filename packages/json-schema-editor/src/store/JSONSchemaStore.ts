import { observable, computed, action, toJS, makeObservable } from 'mobx'; // mobx 6.x 写法
import { message } from 'antd';
import { omit, pick } from 'lodash';
import isEqual from 'lodash/isEqual';
import { objClone } from '$utils/index';
import {
  getParentIndexRoute,
  getParentIndexRoute_CurIndex,
  getSchemaByIndexRoute,
  getSchemaByKeyRoute,
  indexRoute2keyRoute,
  keyRoute2indexRoute,
  KeyWordList,
  TypeDataList,
} from '@wibetter/json-utils';
import { schemaRegistry } from '$core/index';
import { OPTION_NODE_TYPES } from '$core/schema';

const initJSONSchemaData = TypeDataList.jsonschema;

/** 获取新增字段时的初始 schema（优先从插件注册表获取，兜底使用 TypeDataList） */
function getInitInputData(): any {
  return schemaRegistry.getDefaultSchema('input');
}

export default class JSONSchemaStore {
  /** 主要用于自动生成jsonKey中的index */
  curJsonKeyIndex = 1; // 非响应式

  // 构造函数
  constructor() {
    // MobX 6.x 要求：使用装饰器时需要在构造函数中调用 makeObservable
    makeObservable(this);
  }

  /**
   * triggerChange: 用于强制触发更新事件
   */
  @observable triggerChange = false;

  /**
   * jsonSchema: JSONSchema数据对象
   */
  @observable jsonSchema: any = {};

  /** 每个编辑器独立保存结构锁，避免把编辑权限写入 Schema 或共享的类型注册表。 */
  @observable lockStatus = false;

  /**
   * 同步宿主的结构锁。移除属性等同于解锁，切换模式不修改数据和更新时间。
   * 结构操作在写入前再次检查此值，覆盖已打开的控件及延迟执行的回调。
   */
  @action.bound
  setLockStatus(locked = false) {
    this.lockStatus = locked;
  }

  /**
   * 为高级面板和属性写入提供同一套过滤规则，防止自定义类型暴露修改结构的入口。
   * 仅过滤节点第一层，保留 default、样式、事件等业务数据内部的同名字段。
   * 锁定时返回新对象，避免改写插件的共享定义或调用者传入的属性。
   */
  getEditableProperties(type: string, properties: Record<string, any>) {
    if (!this.lockStatus) return properties;
    // 字段名由父节点的 properties 和 propertyOrder 共同确定，数组元素由 items 定义。
    const blocked = [
      'type',
      'properties',
      'propertyOrder',
      'items',
      'enum',
      'enumextra',
    ];
    // 树中的选项通过专用方法逐行增删，避免高级面板保存旧快照时覆盖刚编辑的列表。
    if (OPTION_NODE_TYPES.has(type)) blocked.push('options');
    return omit(properties, blocked);
  }

  /**
   * 可以添加的子项类型: SchemaTypeList（已废弃，保留仅用于向后兼容）
   * v7.0.0 起不再使用，插件注册表 schemaRegistry 取代此功能
   */
  @observable SchemaTypeList: any = {};

  /**
   * onChange: jsonSchema数据变动触发的onChange
   */
  @observable onChange = (data?: any) => {}; // 函数类型

  /**
   * triggerChangeAction: 用于主动触发更新事件
   */
  @action.bound
  triggerChangeAction() {
    this.triggerChange = !this.triggerChange;
  }

  /**
   * 初始化 TypeList（已废弃，v7.0.0 起此方法为空操作）
   * 类型管理改由 schemaRegistry 负责
   */
  @action.bound
  initSchemaTypeList(_typeListOption?: any) {
    // no-op: 由 schemaRegistry 管理，此方法保留仅用于向后兼容
  }

  /** 根据索引路径获取对应的json数据[非联动式数据获取]  */
  @action.bound
  initJSONSchemaData(jsonSchemaData: any) {
    if (!jsonSchemaData || JSON.stringify(jsonSchemaData) === '{}') {
      // 使用默认的jsonschema数据进行初始化
      this.jsonSchema = objClone(initJSONSchemaData);
    } else if (!isEqual(jsonSchemaData, this.jsonSchema)) {
      this.jsonSchema = jsonSchemaData;
    }
  }

  @computed get JSONSchemaObj() {
    return toJS(this.jsonSchema);
  }

  /** 初始化jsonData  */
  @action.bound
  initOnChange(newOnChangeFunc: any) {
    this.onChange =
      typeof newOnChangeFunc === 'function' ? newOnChangeFunc : () => {};
  }

  @action.bound
  schemaChange(newSchemaData: any) {
    // 这里只处理编辑器的整份源码提交。宿主仍可通过 initJSONSchemaData 切换已发布的版本。
    if (this.lockStatus) return;
    this.jsonSchema = newSchemaData;
    this.jsonSchemaChange(false);
  }

  /** 触发onChange  */
  @action.bound
  jsonSchemaChange(ignore?: boolean) {
    // 更新jsonSchema数据的更新时间
    this.jsonSchema.lastUpdateTime = new Date().getTime();
    // 如果ignore为true则跳过，避免重复触发onChange
    if (!ignore) {
      this.onChange(this.JSONSchemaObj);
    }
  }

  /** 根据索引路径获取对应的key值路径 */
  @action.bound
  indexRoute2keyRoute(indexRoute: string) {
    return indexRoute2keyRoute(indexRoute, this.jsonSchema);
  }

  /** 根据key值路径获取对应的index索引路径 */
  @action.bound
  keyRoute2indexRoute(keyRoute: string) {
    return keyRoute2indexRoute(keyRoute, this.jsonSchema);
  }

  /** 根据索引路径获取对应的schema数据[非联动式数据获取]  */
  @action.bound
  getSchemaByIndexRoute(indexRoute: string) {
    return getSchemaByIndexRoute(indexRoute, this.jsonSchema, true); // useObjClone: true 避免后续产生数据联动
  }

  /** 根据key值路径获取对应的schema数据[非联动式数据获取]  */
  @action.bound
  getSchemaByKeyRoute(keyRoute: string) {
    return getSchemaByKeyRoute(keyRoute, this.jsonSchema, true); // useObjClone: true 避免后续产生数据联动
  }

  /** 根据parentJSONObj自动生成jsonKey */
  @action.bound
  getNewJsonKeyIndex(parentJSONObj: any, prefix?: string): string {
    let newJsonKeyIndex = `${prefix || 'field'}_${this.curJsonKeyIndex}`;
    if (parentJSONObj.propertyOrder.indexOf(newJsonKeyIndex) >= 0) {
      // 表示存在相同的jsonKey
      this.curJsonKeyIndex += 1;
      newJsonKeyIndex = this.getNewJsonKeyIndex(parentJSONObj, prefix);
    }
    this.curJsonKeyIndex += 1;
    return newJsonKeyIndex;
  }

  /** 判断是否有重名key值 */
  @action.bound
  isExitJsonKey(indexRoute: string, jsonKey: string) {
    const parentIndexRoute = getParentIndexRoute(indexRoute);
    const parentJSONObj = this.getSchemaByIndexRoute(parentIndexRoute);
    if (
      parentJSONObj.propertyOrder &&
      parentJSONObj.propertyOrder.indexOf(jsonKey) >= 0
    ) {
      // 表示存在相同的jsonKey
      return true;
    }
    if (KeyWordList && KeyWordList.indexOf(jsonKey) >= 0) {
      // 表示当前jsonKey是JSONSchema的关键字
      message.warning(
        `${jsonKey}是JSONSchema的关键字，建议您换一个，避免后续出现数据异常。`,
      );
    }
    if (jsonKey && jsonKey.indexOf('-') > -1) {
      message.warning(
        `${jsonKey}含特殊字符（‘-’），会影响后续数据获取和更新，建议您换一个数值。`,
      );
    }
    return false;
  }

  /** 根据索引路径值(indexRoute)插入新的子元素-json数据对象(childJson)
   *  备注：关键字(childKey)自动生成，json数据对象(childJson)默认使用initInputData
   */
  @action.bound
  addChildJson(curIndexRoute: string, ignoreOnChange?: boolean) {
    // 在生成字段名之前拦截，避免消耗下次新增所用的序号。
    if (this.lockStatus) return;
    const curSchema = getSchemaByIndexRoute(
      curIndexRoute,
      this.jsonSchema,
      false,
    );
    const curType = curSchema?.type;
    // 从 schemaRegistry 获取当前类型的描述
    const descriptor = curType ? schemaRegistry.get(curType) : undefined;
    if (descriptor?.isContainer) {
      const childKey = this.getNewJsonKeyIndex(curSchema);
      curSchema.propertyOrder.push(childKey);
      curSchema.properties[childKey] = getInitInputData();
      // 触发onChange事件
      this.jsonSchemaChange(ignoreOnChange);
    } else {
      // 注：非数组和对象类型字段不允许插入子元素
      message.warning('非对象类型字段不允许插入子元素');
    }
  }

  /** 根据索引路径值(indexRoute)更新对应的json数据对象
   *  备注：主要用于变更对应的type属性值
   * */
  @action.bound
  changeType(
    curIndexRoute: string,
    jsonKey: string,
    newSchemaData: any,
    targetJsonSchema: any,
    ignoreOnChange?: boolean,
  ) {
    // 切换类型会用新类型的默认模板覆盖节点，可能连带移除原来的子树。
    if (this.lockStatus) return;
    const parentIndexRoute = getParentIndexRoute(curIndexRoute);
    const parentSchemaData = getSchemaByIndexRoute(
      parentIndexRoute,
      this.jsonSchema,
      false,
    );
    // 保留已有的配置数据（）
    const curNewSchemaData = Object.assign(
      {},
      newSchemaData,
      pick(targetJsonSchema, [
        'title',
        'description',
        'showKey',
        'showCodeViewBtn',
        'onShow',
      ]),
    );
    if (curIndexRoute === '' && !jsonKey) {
      this.jsonSchema = objClone(curNewSchemaData);
    } else if (
      parentSchemaData.properties &&
      parentSchemaData.properties[jsonKey]
    ) {
      parentSchemaData.properties[jsonKey] = objClone(curNewSchemaData);
    } else if (parentSchemaData[jsonKey]) {
      // 支持Array/items 类型切换
      parentSchemaData[jsonKey] = objClone(curNewSchemaData);
    }

    // 触发onChange事件
    this.jsonSchemaChange(ignoreOnChange);
  }

  /** 根据索引路径值(indexRoute)编辑对应的json数据对象
   *  备注：用于覆盖整个json对象
   * */
  @action.bound
  updateSchemaData(
    curIndexRoute: string,
    newSchemaData: any,
    ignoreOnChange?: boolean,
  ) {
    const curJSONObj = getSchemaByIndexRoute(
      curIndexRoute,
      this.jsonSchema,
      false,
    );
    // 根节点和直接按路径更新的节点都只能接收属性补丁，纯结构修改无需通知宿主。
    if (this.lockStatus && !curJSONObj) return;
    const patch = this.getEditableProperties(curJSONObj.type, newSchemaData);
    if (this.lockStatus && !Object.keys(patch).length) return;
    Object.assign(curJSONObj, objClone(patch));
    // 触发onChange事件
    this.jsonSchemaChange(ignoreOnChange);
  }

  /** 根据索引路径值(indexRoute)编辑对应的json数据对象
   *  备注：用于编辑对应的属性值（type、title、description、placeholder、isRequired、default、readOnly）
   * */
  @action.bound
  editSchemaData(
    curIndexRoute: string,
    jsonKey: string,
    newSchemaData: any,
    ignoreOnChange?: boolean,
  ) {
    // 单独编辑一个根字段时没有父容器，直接复用根 Schema 的更新入口。
    if (curIndexRoute === '' && !jsonKey)
      return this.updateSchemaData(
        curIndexRoute,
        newSchemaData,
        ignoreOnChange,
      );
    const parentIndexRoute = getParentIndexRoute(curIndexRoute);
    const parentSchemaObj = getSchemaByIndexRoute(
      parentIndexRoute,
      this.jsonSchema,
      false,
    );
    // 数组的元素配置位于 items，其余字段位于 properties。
    const owner =
      parentSchemaObj?.type === 'array' && jsonKey === 'items'
        ? parentSchemaObj
        : parentSchemaObj?.properties;
    // 旧面板回调中的 key 可能已随外部数据切换而失效，不能借属性回写创建新节点。
    if (
      this.lockStatus &&
      !Object.prototype.hasOwnProperty.call(owner || {}, jsonKey)
    )
      return;
    const patch = this.getEditableProperties(
      owner[jsonKey]?.type,
      newSchemaData,
    );
    if (this.lockStatus && !Object.keys(patch).length) return;
    owner[jsonKey] = {
      ...objClone(owner[jsonKey]),
      ...patch,
    };
    // 触发onChange事件
    this.jsonSchemaChange(ignoreOnChange);
  }
  /** 根据索引路径值(indexRoute)编辑对应的jsonKey
   *  备注：仅用于修改jsonKey值
   * */
  @action.bound
  editJsonKey(
    curIndexRoute: string,
    newJsonKey: string,
    ignoreOnChange?: boolean,
  ) {
    // 改名由插入和删除两步组成，整次拒绝，避免发出无变化的 onChange。
    if (this.lockStatus) return;
    const curJSONObj = getSchemaByIndexRoute(
      curIndexRoute,
      this.jsonSchema,
      true,
    ); // 最后参数true用于避免数据关联
    // 先插入对象值
    this.insertJsonData(curIndexRoute, newJsonKey, curJSONObj, '', true);
    // 再删除原有的json数据对象
    this.deleteJsonByIndex(curIndexRoute, true);
    // 触发onChange事件
    this.jsonSchemaChange(ignoreOnChange);
  }

  /** 根据索引路径值(indexRoute)插入新的兄弟节点元素-json数据对象
   *  备注：关键字(childKey)自动生成，json数据对象默认使用initInputData
   * */
  @action.bound
  addNextJsonData(curIndexRoute: string) {
    if (this.lockStatus) return;
    // 1.获取当前元素的父元素路径值和最后一个路径值，以便定位插入的位置
    const parentIndexRoute = getParentIndexRoute(curIndexRoute);
    // 2.生成新的jsonKey值
    const parentJSONObj = getSchemaByIndexRoute(
      parentIndexRoute,
      this.jsonSchema,
      false,
    );
    /** 如果没有设置jsonKey，则自动生成一个新的jsonKey */
    const newJsonKey = this.getNewJsonKeyIndex(parentJSONObj);
    this.insertJsonData(
      curIndexRoute,
      newJsonKey,
      getInitInputData(),
      '',
      false,
    ); // 默认新增input类型字段
  }

  /** 根据索引路径值(indexRoute)插入指定的json数据对象（jsonKey、curJSONObj）
   * position（非必填）: after（表示插入到指定位置后面，默认值）、before（表示插入到指定位置前面）
   * */
  @action.bound
  insertJsonData(
    curIndexRoute: string,
    jsonKey: string,
    curJSONObj: any,
    position?: string,
    ignoreOnChange?: boolean,
  ) {
    // 新增、复制和手动插入最终都可能进入此方法。
    if (this.lockStatus) return;
    // 1.获取当前元素的父元素路径值和最后一个路径值，以便定位插入的位置
    const parentIndexRoute_CurIndex =
      getParentIndexRoute_CurIndex(curIndexRoute);
    const parentIndexRoute = parentIndexRoute_CurIndex[0] || '';
    const curIndex = parentIndexRoute_CurIndex[1];
    // 2.获取父级元素
    const parentJSONObj = getSchemaByIndexRoute(
      parentIndexRoute,
      this.jsonSchema,
      false,
    );
    // 3.插入新增的对象数据
    parentJSONObj.properties[jsonKey] = curJSONObj;
    // 4.在propertyOrder的对应位置插入newJsonKey【有序插入newJsonKey】
    const currentPropertyOrder = parentJSONObj.propertyOrder;
    // 5.获取插入位置
    const positionIndex =
      position === 'before' ? Number(curIndex) : Number(curIndex) + 1;
    const startArr = currentPropertyOrder.slice(0, positionIndex);
    const endArr = currentPropertyOrder.slice(positionIndex);
    parentJSONObj.propertyOrder = [...startArr, jsonKey, ...endArr];
    // 触发onChange事件
    this.jsonSchemaChange(ignoreOnChange);
  }

  /**
   * 按以连字符分隔的索引路径，将源字段移动到目标字段所在容器。before 控制插入到目标之前还是之后。
   * 先校验两条路径、固定字段与目标重名，再更新属性表及顺序。成功时保留节点引用，只通知一次变更。
   * 返回 true 表示完成移动，返回 false 表示拒绝本次操作。
   */
  @action.bound
  moveField(sourceRoute: string, targetRoute: string, before: boolean) {
    // 拖拽过程中也可能切换锁定状态，返回 false 让上层跳过跨层缓存迁移。
    if (this.lockStatus) return false;
    // 在修改 Schema 前校验索引路径，并拒绝拖到源字段自身或其后代的操作。
    if (
      !/^\d+(?:-\d+)*$/.test(sourceRoute) ||
      !/^\d+(?:-\d+)*$/.test(targetRoute) ||
      sourceRoute === targetRoute ||
      targetRoute.startsWith(sourceRoute + '-')
    )
      return false;
    /**
     * 路径末段是字段在 propertyOrder 中的下标，前面的索引用来定位父容器。
     * 经过数组或选项容器时，索引 0 用于进入 options 或 items。
     * 路径未命中字段时返回 undefined。
     */
    const locate = (route: string) => {
      const indexes = route.split('-').map(Number);
      const index = indexes.pop()!;
      let parent = this.jsonSchema;
      for (const position of indexes) {
        if (
          position === 0 &&
          ['array', 'select', 'radio', 'checkboxes'].includes(parent?.type)
        ) {
          parent = parent.options || parent.items;
        } else {
          parent = parent?.properties?.[parent.propertyOrder?.[position]];
        }
      }
      const key = parent?.propertyOrder?.[index];
      return key != null && parent?.properties?.[key]
        ? { parent, index, key }
        : undefined;
    };
    const from = locate(sourceRoute);
    const to = locate(targetRoute);
    if (!from || !to) return false;
    // 固定字段禁止移动。跨父级时先检查重名，避免覆盖目标容器里的字段。
    const value = from.parent.properties[from.key];
    if (schemaRegistry.get(value.type)?.isFixed) return false;
    const crossParent = from.parent !== to.parent;
    if (
      crossParent &&
      Object.prototype.hasOwnProperty.call(to.parent.properties, from.key)
    ) {
      message.warning('目标位置中有重名的元素');
      return false;
    }
    // 同一容器只调整顺序。跨容器时把原字段对象移入目标属性表。
    if (crossParent) {
      delete from.parent.properties[from.key];
      to.parent.properties[from.key] = value;
    }
    // 先移除源键，再按目标键重新定位，避免同容器移动时使用偏移前的索引。
    from.parent.propertyOrder.splice(from.index, 1);
    const targetIndex = to.parent.propertyOrder.indexOf(to.key);
    to.parent.propertyOrder.splice(targetIndex + (before ? 0 : 1), 0, from.key);
    // 字段和顺序都就位后，统一更新时间并发出一次变更通知。
    this.jsonSchemaChange();
    return true;
  }

  /** 根据索引路径值(indexRoute)和关键字(childKey)删除对应的json数据对象 */
  @action.bound
  deleteJsonByIndex_CurKey(
    indexRoute: string,
    curKey: string,
    ignoreOnChange?: boolean,
  ) {
    if (this.lockStatus) return;
    // 1.获取当前元素的父元素路径值
    const parentIndexRoute = getParentIndexRoute(indexRoute);
    const parentJsonObj = getSchemaByIndexRoute(
      parentIndexRoute,
      this.jsonSchema,
      false,
    );
    // 2.根据curKey删除在properties中删除对应的字段对象
    delete parentJsonObj.properties[curKey];
    // 3.删除propertyOrder中对应的curKey
    const deleteIndex = parentJsonObj.propertyOrder.indexOf(curKey);
    parentJsonObj.propertyOrder.splice(deleteIndex, 1);
    // 触发onChange事件
    this.jsonSchemaChange(ignoreOnChange);
  }

  /** 根据索引路径值(indexRoute)删除对应的json数据对象 */
  @action.bound
  deleteJsonByIndex(indexRoute: string, ignoreOnChange?: boolean) {
    if (this.lockStatus) return;
    // 1.获取当前元素的父元素路径值和最后一个路径值，以便定位插入的位置
    const parentIndexRoute_CurIndex = getParentIndexRoute_CurIndex(indexRoute);
    const parentIndexRoute = parentIndexRoute_CurIndex[0] || '';
    const curIndex: string = parentIndexRoute_CurIndex[1];
    const parentJsonObj = getSchemaByIndexRoute(
      parentIndexRoute,
      this.jsonSchema,
      false,
    );
    const curKey = parentJsonObj.propertyOrder[curIndex];
    // 2.根据curKey删除在properties中删除对应的字段对象
    delete parentJsonObj.properties[curKey];
    // 3.删除propertyOrder中对应的curKey
    const deleteIndex = parentJsonObj.propertyOrder.indexOf(curKey);
    parentJsonObj.propertyOrder.splice(deleteIndex, 1);
    // 触发onChange事件
    this.jsonSchemaChange(ignoreOnChange);
  }

  /**
   * 枚举值与文本分别存放在 enum 和 enumextra 中。锁定时通过专用方法同步增删，
   * 单列编辑仅能写入已有下标，避免越界赋值导致两列错位。
   */
  private canEditEnumIndex(list: unknown[], index: number) {
    return (
      !this.lockStatus ||
      (Number.isInteger(index) && index >= 0 && index < list?.length)
    );
  }

  /** 根据索引路径值(indexRoute)和枚举值所在位置(enumIndex)更新对应的enum枚举元素
   * */
  @action.bound
  updateEnumItem(
    indexRoute: string,
    enumIndex: number,
    newEnumKey: string,
    newEnumText: string,
    ignoreOnChange?: boolean,
  ) {
    // 1.获取当前元素的父元素
    const itemJSONObj = getSchemaByIndexRoute(
      indexRoute,
      this.jsonSchema,
      false,
    );
    // 两列都允许写入后再一起更新，避免只改动一列。
    if (
      !this.canEditEnumIndex(itemJSONObj.enum, enumIndex) ||
      !this.canEditEnumIndex(itemJSONObj.enumextra, enumIndex)
    )
      return;
    if (itemJSONObj.enum && itemJSONObj.enumextra) {
      itemJSONObj.enum[enumIndex] = newEnumKey;
      itemJSONObj.enumextra[enumIndex] = newEnumText;
    }
    // 触发onChange事件
    this.jsonSchemaChange(ignoreOnChange);
  }

  /** 根据索引路径值(indexRoute)和枚举值所在位置(enumIndex)判断是否存在对应的key值
   * */
  @action.bound
  isExitEnumKey(indexRoute: string, enumIndex: number, newEnumKey: string) {
    let isExit = false;
    // 1.获取当前元素的父元素
    const itemJSONObj = getSchemaByIndexRoute(
      indexRoute,
      this.jsonSchema,
      false,
    );
    if (itemJSONObj.enum) {
      // 2.获取对应的key清单
      const enumKeys = objClone(itemJSONObj.enum);
      if (enumIndex >= 0) {
        // 3.剔除原有位置的key值
        enumKeys.splice(enumIndex, 1);
      }
      // 4.判断其他位置是否有重复的key值
      if (enumKeys.indexOf(newEnumKey) >= 0) {
        isExit = true;
      }
    }
    if (KeyWordList && KeyWordList.indexOf(newEnumKey) >= 0) {
      // 表示当前jsonKey是JSONSchema的关键字
      message.warning(
        `${newEnumKey}是JSONSchema的关键字，建议您换一个，避免后续出现数据异常。`,
      );
    }
    return isExit;
  }

  /** 根据索引路径值(indexRoute)和枚举值所在位置(enumIndex)更新对应的enum枚举元素的key值
   * */
  @action.bound
  updateEnumKey(
    indexRoute: string,
    enumIndex: number,
    newEnumKey: string,
    ignoreOnChange?: boolean,
  ) {
    // 1.获取当前元素的父元素
    const itemJSONObj = getSchemaByIndexRoute(
      indexRoute,
      this.jsonSchema,
      false,
    );
    if (!this.canEditEnumIndex(itemJSONObj.enum, enumIndex)) return;
    if (itemJSONObj.enum) {
      // 2.更新对应的key
      itemJSONObj.enum[enumIndex] = newEnumKey;
    }
    // 触发onChange事件
    this.jsonSchemaChange(ignoreOnChange);
  }

  /** 根据索引路径值(indexRoute)和枚举值所在位置(enumIndex)更新对应的enum枚举元素的text值
   * */
  @action.bound
  updateEnumText(
    indexRoute: string,
    enumIndex: number,
    newEnumText: string,
    ignoreOnChange?: boolean,
  ) {
    // 1.获取当前元素的父元素
    const itemJSONObj = getSchemaByIndexRoute(
      indexRoute,
      this.jsonSchema,
      false,
    );
    if (!this.canEditEnumIndex(itemJSONObj.enumextra, enumIndex)) return;
    if (itemJSONObj.enumextra) {
      // 2.更新对应的text
      itemJSONObj.enumextra[enumIndex] = newEnumText;
    }
    // 触发onChange事件
    this.jsonSchemaChange(ignoreOnChange);
  }

  /** 根据索引路径值(indexRoute)和枚举值所在位置(enumIndex)删除对应的enum枚举元素
   * */
  @action.bound
  deleteEnumItem(
    indexRoute: string,
    enumIndex: number,
    ignoreOnChange?: boolean,
  ) {
    // 删除的是选项数据，字段自身及其在父容器中的位置保持不变。
    const itemJSONObj = getSchemaByIndexRoute(
      indexRoute,
      this.jsonSchema,
      false,
    );
    if (itemJSONObj.enum && itemJSONObj.enumextra) {
      itemJSONObj.enum.splice(enumIndex, 1);
      itemJSONObj.enumextra.splice(enumIndex, 1);
    }
    // 触发onChange事件
    this.jsonSchemaChange(ignoreOnChange);
  }

  /** 根据索引路径值(indexRoute)和枚举值所在位置(enumIndex)插入对应的enum枚举元素
   * position: 设置插入指定位置的前面还是后面，默认插入指定位置的后面
   * */
  @action.bound
  insertEnumItem(
    indexRoute: string,
    enumIndex: number,
    newEnumKey: string,
    newEnumText: string,
    position?: string,
    ignoreOnChange?: boolean,
  ) {
    // 与新增入口保持一致，锁定时也允许在同一位置插入枚举值和文案。
    const itemJSONObj = getSchemaByIndexRoute(
      indexRoute,
      this.jsonSchema,
      false,
    );
    if (itemJSONObj.enum && itemJSONObj.enumextra) {
      const positionIndex =
        position === 'before' ? Number(enumIndex) : Number(enumIndex) + 1;
      // 在enum中的指定位置插入新的key值（newEnumKey）
      const startKeys = itemJSONObj.enum.slice(0, positionIndex);
      const endKeys = itemJSONObj.enum.slice(positionIndex);
      itemJSONObj.enum = [...startKeys, newEnumKey, ...endKeys];
      // 在enum中的指定位置插入newEnumText
      const startTexts = itemJSONObj.enumextra.slice(0, positionIndex);
      const endTexts = itemJSONObj.enumextra.slice(positionIndex);
      itemJSONObj.enumextra = [...startTexts, newEnumText, ...endTexts];
    }
    // 触发onChange事件
    this.jsonSchemaChange(ignoreOnChange);
  }

  @action.bound
  getNewEnumIndex(enumKeys: string[], prefix?: string): string {
    let newEnumKey = `${prefix || 'enum'}_${this.curJsonKeyIndex}`;
    if (enumKeys.indexOf(newEnumKey) >= 0) {
      // 表示存在相同的jsonKey
      this.curJsonKeyIndex += 1;
      newEnumKey = this.getNewEnumIndex(enumKeys, prefix);
    }
    this.curJsonKeyIndex += 1;
    return newEnumKey;
  }

  /** 根据索引路径值(indexRoute)和枚举值所在位置(enumIndex)新增enum枚举值
   * */
  @action.bound
  addEnumItem(indexRoute: string, enumIndex: number) {
    const itemJSONObj = getSchemaByIndexRoute(
      indexRoute,
      this.jsonSchema,
      false,
    );
    if (itemJSONObj.enum) {
      const newEnumKey = this.getNewEnumIndex(itemJSONObj.enum);
      const newEnumText = `选项${this.curJsonKeyIndex - 1}`;
      this.insertEnumItem(
        indexRoute,
        enumIndex,
        newEnumKey,
        newEnumText,
        '',
        false,
      ); // 插入新的元素
    }
  }

  /** 根据索引路径值(indexRoute)和枚举值所在位置(enumIndex)复制对应的enum枚举值
   * */
  @action.bound
  copyEnumItem(indexRoute: string, enumIndex: number) {
    if (this.lockStatus) return;
    const itemJSONObj = getSchemaByIndexRoute(
      indexRoute,
      this.jsonSchema,
      false,
    );
    if (itemJSONObj.enum) {
      const curEnumKey = itemJSONObj.enum[enumIndex];
      const curEnumText = itemJSONObj.enumextra[enumIndex];
      const newEnumKey = this.getNewEnumIndex(itemJSONObj.enum, curEnumKey);
      const newEnumText = `${curEnumText}_${this.curJsonKeyIndex - 1}`;
      this.insertEnumItem(
        indexRoute,
        enumIndex,
        newEnumKey,
        newEnumText,
        '',
        false,
      ); // 插入copy的枚举元素
    }
  }

  // 更新选项
  @action.bound
  updateOptionItem(
    indexRoute: string,
    optionIndex: number,
    optionLabel: string,
    optionValue: string,
    ignoreOnChange?: boolean,
  ) {
    const itemJSONObj = getSchemaByIndexRoute(
      indexRoute,
      this.jsonSchema,
      false,
    );
    if (itemJSONObj.options && itemJSONObj.options[optionIndex]) {
      itemJSONObj.options[optionIndex].label = optionLabel;
      itemJSONObj.options[optionIndex].value = optionValue;
    }
    // 触发onChange事件
    this.jsonSchemaChange(ignoreOnChange);
  }

  // 判断是否存在重复Label
  @action.bound
  isExitOptionLabel(indexRoute: string, optionLabel: string) {
    let isExit = false;
    const itemJSONObj = getSchemaByIndexRoute(
      indexRoute,
      this.jsonSchema,
      false,
    );
    if (itemJSONObj.options) {
      if (
        itemJSONObj.options.find(
          (item: any) => item.label === optionLabel, //  || item.name === optionLabel
        )
      ) {
        isExit = true;
      }
    }
    if (KeyWordList && KeyWordList.indexOf(optionLabel) >= 0) {
      // 表示当前jsonKey是JSONSchema的关键字
      message.warning(
        `${optionLabel}是JSONSchema的保留关键字，建议您换一个名称。`,
      );
    }
    return isExit;
  }

  // 更新选项Label
  @action.bound
  updateOptionLabel(
    indexRoute: string,
    optionIndex: number,
    optionLabel: string,
    ignoreOnChange?: boolean,
  ) {
    const itemJSONObj = getSchemaByIndexRoute(
      indexRoute,
      this.jsonSchema,
      false,
    );
    if (itemJSONObj.options && itemJSONObj.options[optionIndex]) {
      itemJSONObj.options[optionIndex].label = optionLabel;
    }
    this.jsonSchemaChange(ignoreOnChange);
  }

  // 更新选项数值
  @action.bound
  updateOptionValue(
    indexRoute: string,
    optionIndex: number,
    optionValue: string,
    ignoreOnChange?: boolean,
  ) {
    const itemJSONObj = getSchemaByIndexRoute(
      indexRoute,
      this.jsonSchema,
      false,
    );
    if (itemJSONObj.options && itemJSONObj.options[optionIndex]) {
      itemJSONObj.options[optionIndex].value = optionValue;
    }
    this.jsonSchemaChange(ignoreOnChange);
  }

  /** 锁定时也可删除选项，失效的行下标不产生变更通知。 */
  @action.bound
  deleteOptionItem(
    indexRoute: string,
    optionIndex: number,
    ignoreOnChange?: boolean,
  ) {
    const itemJSONObj = getSchemaByIndexRoute(
      indexRoute,
      this.jsonSchema,
      false,
    );
    if (
      !Array.isArray(itemJSONObj?.options) ||
      !itemJSONObj.options[optionIndex]
    )
      return;
    itemJSONObj.options.splice(optionIndex, 1);
    this.jsonSchemaChange(ignoreOnChange);
  }

  /** 仅更新当前字段的 options，新增首项时允许列表尚未初始化。 */
  @action.bound
  insertOption(
    indexRoute: string,
    optionIndex: number,
    newOptionLabel: string,
    newOptionValue: string,
    position?: string,
    ignoreOnChange?: boolean,
  ) {
    const curJSONObj = getSchemaByIndexRoute(
      indexRoute,
      this.jsonSchema,
      false,
    );
    // 只为树形选择控件补齐缺省列表，避免意外覆盖自定义类型的动态选项数据。
    if (
      curJSONObj?.options == null &&
      OPTION_NODE_TYPES.has(curJSONObj?.type)
    ) {
      curJSONObj.options = [];
    }
    if (!Array.isArray(curJSONObj?.options)) return;
    const positionIndex =
      position === 'before' ? Number(optionIndex) : Number(optionIndex) + 1;
    curJSONObj.options.splice(positionIndex, 0, {
      label: newOptionLabel,
      value: newOptionValue,
    });
    this.jsonSchemaChange(ignoreOnChange);
  }

  /** 沿用末项值加序号的命名方式，跳过插入和删除交替操作后仍在使用的值。 */
  @action.bound
  getNewOptionValue(options: any[]) {
    if (!options?.length) return 'value1';
    const prefix = options[options.length - 1].value;
    const values = new Set(options.map((item) => item.value));
    let index = options.length + 1;
    while (values.has(`${prefix}_${index}`)) index++;
    return `${prefix}_${index}`;
  }

  /** 在当前行之后新增选项。空列表没有当前行，默认从下标 0 开始插入。 */
  @action.bound
  addOptionItem(indexRoute: string, optionIndex = -1) {
    const itemJSONObj = getSchemaByIndexRoute(
      indexRoute,
      this.jsonSchema,
      false,
    );
    const options = itemJSONObj?.options ?? [];
    if (!Array.isArray(options)) return;
    // 选项文案参与树节点 key 的生成，删除中间行后再次新增时不能重用已有文案。
    const labels = new Set(options.map((item: any) => item.label || item.name));
    let index = options.length + 1;
    while (labels.has(`选项${index}`)) index++;
    this.insertOption(
      indexRoute,
      optionIndex,
      `选项${index}`,
      this.getNewOptionValue(options),
    );
  }

  // 复制选项
  @action.bound
  copyOptionItem(indexRoute: string, optionIndex: number) {
    if (this.lockStatus) return;
    const itemJSONObj = getSchemaByIndexRoute(
      indexRoute,
      this.jsonSchema,
      false,
    );
    if (itemJSONObj.options) {
      const curOption = itemJSONObj.options[optionIndex];
      const optionValue = this.getNewOptionValue(itemJSONObj.options);
      const optionLabel = `${curOption.label || curOption.name}_copy`;
      this.insertOption(
        indexRoute,
        optionIndex,
        optionLabel,
        optionValue,
        '',
        false,
      );
    }
  }

  /** 数据项排序功能 */
  @action.bound
  childElemSort = (indexRoute: string) => {
    // 自动排序同样会重排 propertyOrder，须与手动拖拽遵守相同的锁定规则。
    if (this.lockStatus) return;
    const itemJSONObj = getSchemaByIndexRoute(
      indexRoute,
      this.jsonSchema,
      false,
    );
    const curPropertyOrder = itemJSONObj.propertyOrder; // 待排序的key值数组
    const baseElemArr = []; // 基础类型：input、url
    const numberElemArr = []; // 数字类型：quantity、number、slider
    const selectElemArr = []; // 选择类型：radio、select、color、boolean
    const timeElemArr = []; // 时间类型：date、date-range、date-time、time
    const areaElemArr = []; // 长文本类型：textarea、codearea、htmlarea、json
    const imageElemArr = []; // 图片类型
    const objectElemArr = []; // object、array类型
    const otherElemArr = []; // 其他类型

    for (let index = 0, size = curPropertyOrder.length; index < size; index++) {
      const curKey = curPropertyOrder[index];
      const curItem = itemJSONObj.properties[curKey];
      const curType = curItem.type;
      switch (curType) {
        case 'input':
        case 'url':
          baseElemArr.push(curKey);
          break;
        case 'number':
        case 'slider':
        case 'quantity':
          numberElemArr.push(curKey);
          break;
        case 'radio':
        case 'input-table':
        case 'checkboxes':
        case 'boolean':
        case 'color':
          selectElemArr.push(curKey);
          break;
        case 'date':
        case 'date-range':
        case 'date-time':
        case 'time':
          timeElemArr.push(curKey);
          break;
        case 'textarea':
        case 'json':
        case 'codearea':
        case 'htmlarea':
          areaElemArr.push(curKey);
          break;
        case 'image':
          imageElemArr.push(curKey);
          break;
        case 'object':
        case 'array':
          objectElemArr.push(curKey);
          break;
        default:
          otherElemArr.push(curKey);
          break;
      }
    }

    // 获取最新的key值顺序数组
    itemJSONObj.propertyOrder = [
      ...baseElemArr,
      ...numberElemArr,
      ...selectElemArr,
      ...timeElemArr,
      ...imageElemArr,
      ...areaElemArr,
      ...objectElemArr,
      ...otherElemArr,
    ];
    // 触发onChange事件
    this.jsonSchemaChange(false);
  };
}
