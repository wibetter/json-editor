/*
 * 管理单个设计器的 Schema、结构锁和变更通知，按路径维护字段和选项。
 * 增删、移动或重命名节点时同步维护属性表与展示顺序。
 */

import { normalizeSchema, schemaError } from '@wibetter/json-utils';
import { observable, computed, actionBound, toJS, makeObservable } from 'mobx';
import { message } from 'antd';
import type { EditorMessage } from '../../../../shared/EditorTheme';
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
  nameToKeyRoute,
  KeyWordList,
  TypeDataList,
} from '@wibetter/json-utils';
import { schemaRegistry } from '$core/index';
import { OPTION_NODE_TYPES } from '$core/schema';

const initJSONSchemaData = TypeDataList.jsonschema;

/** 从注册表读取新增文本字段的模板，使新增操作沿用当前注册的默认配置。 */
function getInitInputData(): any {
  return schemaRegistry.getDefaultSchema('input');
}

export default class JSONSchemaStore {
  messageApi: EditorMessage = message;

  /** 主要用于自动生成jsonKey中的index */
  curJsonKeyIndex = 1; // 非响应式

  /** 显式声明可观察状态和计算属性，确保解构调用操作时仍绑定到当前设计器。 */
  constructor() {
    makeObservable(this, {
      triggerChange: observable,
      jsonSchema: observable,
      lockStatus: observable,
      onChange: observable,
      JSONSchemaObj: computed,
      setLockStatus: actionBound,
      triggerChangeAction: actionBound,
      initJSONSchemaData: actionBound,
      initOnChange: actionBound,
      schemaChange: actionBound,
      jsonSchemaChange: actionBound,
      indexRoute2keyRoute: actionBound,
      keyRoute2indexRoute: actionBound,
      getSchemaByIndexRoute: actionBound,
      getSchemaByKeyRoute: actionBound,
      getNewJsonKeyIndex: actionBound,
      isExitJsonKey: actionBound,
      addChildJson: actionBound,
      changeType: actionBound,
      updateSchemaData: actionBound,
      editSchemaData: actionBound,
      editJsonKey: actionBound,
      addNextJsonData: actionBound,
      insertJsonData: actionBound,
      moveField: actionBound,
      deleteJsonByIndex_CurKey: actionBound,
      deleteJsonByIndex: actionBound,
      updateOptionItem: actionBound,
      isExitOptionLabel: actionBound,
      updateOptionLabel: actionBound,
      updateOptionValue: actionBound,
      deleteOptionItem: actionBound,
      insertOption: actionBound,
      getNewOptionValue: actionBound,
      addOptionItem: actionBound,
      copyOptionItem: actionBound,
      childElemSort: actionBound,
    });
  }

  /**
   * triggerChange: 用于强制触发更新事件
   */
  triggerChange = false;

  /**
   * jsonSchema: JSONSchema数据对象
   */
  jsonSchema: any = {};

  /** 每个编辑器独立保存结构锁，避免把编辑权限写入 Schema 或共享的类型注册表。 */
  lockStatus = false;

  /**
   * 同步宿主的结构锁。移除属性等同于解锁，切换模式不修改数据和更新时间。
   * 结构操作在写入前再次检查此值，覆盖已打开的控件及延迟执行的回调。
   */
  setLockStatus(locked = false) {
    this.lockStatus = locked;
  }

  /**
   * 为高级面板和属性写入提供同一套过滤规则，防止自定义类型暴露修改结构的入口。
   * 仅过滤节点第一层，保留 default、样式、事件等业务数据内部的同名字段。
   * 锁定时返回新对象，避免改写插件的共享定义或调用者传入的属性。
   */
  getEditableProperties(type: string, properties: Record<string, any>) {
    // 面板定义里的 name 是输入框描述，实际提交的 name 才是路径字符串。
    const { name } = properties;
    if (typeof name === 'string' && name && !nameToKeyRoute(name))
      properties = omit(properties, 'name');
    if (!this.lockStatus) return properties;
    // 字段名由父节点的 properties 和 propertyOrder 共同确定，数组元素由 items 定义。
    const blocked = ['type', 'properties', 'propertyOrder', 'items'];
    // 树中的选项通过专用方法逐行增删，避免高级面板保存旧快照时覆盖刚编辑的列表。
    if (OPTION_NODE_TYPES.has(type)) blocked.push('options');
    return omit(properties, blocked);
  }

  /**
   * onChange: jsonSchema数据变动触发的onChange
   */
  onChange = (data?: any) => {}; // 函数类型

  /**
   * triggerChangeAction: 用于主动触发更新事件
   */
  triggerChangeAction() {
    this.triggerChange = !this.triggerChange;
  }

  /** 空输入使用默认模板的副本，外部传入的结构有变化时才替换当前 Schema。 */
  initJSONSchemaData(jsonSchemaData: any) {
    if (!jsonSchemaData || Object.keys(jsonSchemaData).length === 0) {
      // 使用默认的jsonschema数据进行初始化
      this.jsonSchema = objClone(initJSONSchemaData);
    } else if (!isEqual(jsonSchemaData, this.jsonSchema)) {
      this.jsonSchema = normalizeSchema(jsonSchemaData);
    }
  }

  /** 将可观察的 Schema 转为普通数据，供源码视图和宿主回调使用。 */
  get JSONSchemaObj() {
    return toJS(this.jsonSchema);
  }

  /** 保存宿主的变更回调，移除回调时恢复为空函数。 */
  initOnChange(newOnChangeFunc: any) {
    this.onChange =
      typeof newOnChangeFunc === 'function' ? newOnChangeFunc : () => {};
  }

  /** 接收整份源码提交，结构未锁定时替换 Schema 并通知宿主。 */
  schemaChange(newSchemaData: any) {
    // 这里只处理编辑器的整份源码提交。宿主仍可通过 initJSONSchemaData 切换已发布的版本。
    if (this.lockStatus) return;
    if (schemaError(newSchemaData)) return;
    this.jsonSchema = normalizeSchema(newSchemaData);
    this.jsonSchemaChange(false);
  }

  /** 刷新最后修改时间，批量操作可通过 ignore 跳过本次回调。 */
  jsonSchemaChange(ignore?: boolean) {
    // 更新jsonSchema数据的更新时间
    this.jsonSchema.lastUpdateTime = new Date().getTime();
    // 如果ignore为true则跳过，避免重复触发onChange
    if (!ignore) {
      this.onChange(this.JSONSchemaObj);
    }
  }

  /** 根据索引路径获取对应的key值路径 */
  indexRoute2keyRoute(indexRoute: string) {
    return indexRoute2keyRoute(indexRoute, this.jsonSchema);
  }

  /** 根据key值路径获取对应的index索引路径 */
  keyRoute2indexRoute(keyRoute: string) {
    return keyRoute2indexRoute(keyRoute, this.jsonSchema);
  }

  /** 根据索引路径获取对应的schema数据[非联动式数据获取]  */
  getSchemaByIndexRoute(indexRoute: string) {
    return getSchemaByIndexRoute(indexRoute, this.jsonSchema, true); // useObjClone: true 避免后续产生数据联动
  }

  /** 根据key值路径获取对应的schema数据[非联动式数据获取]  */
  getSchemaByKeyRoute(keyRoute: string) {
    return getSchemaByKeyRoute(keyRoute, this.jsonSchema, true); // useObjClone: true 避免后续产生数据联动
  }

  /** 使用前缀与递增编号生成字段名，跳过父节点排序表中已有的键。 */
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

  /** 同级键重复时返回 true，遇到关键字或路径分隔符时另行提示。 */
  isExitJsonKey(indexRoute: string, jsonKey: string) {
    const parentIndexRoute = getParentIndexRoute(indexRoute);
    const parentJSONObj = getSchemaByIndexRoute(
      parentIndexRoute,
      this.jsonSchema,
    );
    if (
      parentJSONObj.propertyOrder &&
      parentJSONObj.propertyOrder.indexOf(jsonKey) >= 0
    ) {
      // 表示存在相同的jsonKey
      return true;
    }
    if (KeyWordList && KeyWordList.indexOf(jsonKey) >= 0) {
      // 表示当前jsonKey是JSONSchema的关键字
      this.messageApi.warning(
        `${jsonKey}是JSONSchema的关键字，建议您换一个，避免后续出现数据异常。`,
      );
    }
    return false;
  }

  /** 确认注册类型允许包含子字段后，生成唯一键，将默认文本字段追加到属性表和排序表。 */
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
      this.messageApi.warning('非对象类型字段不允许插入子元素');
    }
  }

  /** 用新类型模板替换根节点、对象属性或数组的 items，沿用已有标题、描述和显示配置。 */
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
    // 切换类型后保留可跨类型复用的展示配置。
    const curNewSchemaData = Object.assign(
      {},
      newSchemaData,
      pick(targetJsonSchema, [
        'title',
        'name',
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

  /** 按索引找到节点，将通过结构锁筛选的属性副本合并到原节点，保留未传入的配置。 */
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
    if (!Object.keys(patch).length) return;
    Object.assign(curJSONObj, objClone(patch));
    // 触发onChange事件
    this.jsonSchemaChange(ignoreOnChange);
  }

  /** 分别定位根字段、数组 items 和对象属性，过滤锁定的结构键后合并面板提交的修改。 */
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
    if (!Object.keys(patch).length) return;
    owner[jsonKey] = {
      ...owner[jsonKey],
      ...objClone(patch),
    };
    // 触发onChange事件
    this.jsonSchemaChange(ignoreOnChange);
  }
  /** 字段改名只替换键和顺序表中的名称，保留原字段及其子节点的引用。 */
  editJsonKey(
    curIndexRoute: string,
    newJsonKey: string,
    ignoreOnChange?: boolean,
  ) {
    if (!newJsonKey?.trim()) return;
    if (this.lockStatus) return;
    const [parentRoute, index] = getParentIndexRoute_CurIndex(curIndexRoute);
    const parent = getSchemaByIndexRoute(parentRoute, this.jsonSchema);
    const key = parent?.propertyOrder?.[Number(index)];
    if (
      !index ||
      !key ||
      Object.prototype.hasOwnProperty.call(parent.properties, newJsonKey)
    )
      return;
    parent.properties[newJsonKey] = parent.properties[key];
    delete parent.properties[key];
    parent.propertyOrder[Number(index)] = newJsonKey;
    // 触发onChange事件
    this.jsonSchemaChange(ignoreOnChange);
  }

  /** 在当前节点之后新增同级文本字段，使用父节点的排序表检查新键是否重名。 */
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

  /** 将字段写入父节点的属性表并同步更新顺序。position 为 before 时插在目标前，默认插在目标后。 */
  insertJsonData(
    curIndexRoute: string,
    jsonKey: string,
    curJSONObj: any,
    position?: string,
    ignoreOnChange?: boolean,
  ) {
    if (!jsonKey?.trim()) return;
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
    currentPropertyOrder.splice(positionIndex, 0, jsonKey);
    // 触发onChange事件
    this.jsonSchemaChange(ignoreOnChange);
  }

  /**
   * 按以连字符分隔的索引路径，将源字段移动到目标字段所在容器。before 控制插入到目标之前还是之后。
   * 先校验两条路径、固定字段与目标重名，再更新属性表及顺序。成功时保留节点引用，只通知一次变更。
   * 返回 true 表示完成移动，返回 false 表示拒绝本次操作。
   */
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
      this.messageApi.warning('目标位置中有重名的元素');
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

  /** 沿索引路径定位父节点，按指定键名同步移除属性和排序项。 */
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

  /** 用路径末段的下标从父节点排序表查出键名，再删除对应属性和排序项。 */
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

  /** 按字段路径和选项下标同时写入标签与值，允许调用方合并变更通知。 */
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
    const option = itemJSONObj?.options?.[optionIndex];
    if (!option) return;
    option.label = optionLabel;
    option.value = optionValue;
    // 触发onChange事件
    this.jsonSchemaChange(ignoreOnChange);
  }

  /** 返回当前选项列表中是否存在同名标签，遇到保留关键字时另行提示。 */
  isExitOptionLabel(indexRoute: string, optionLabel: string) {
    let isExit = false;
    const itemJSONObj = getSchemaByIndexRoute(
      indexRoute,
      this.jsonSchema,
      false,
    );
    if (itemJSONObj.options) {
      if (itemJSONObj.options.find((item: any) => item.label === optionLabel)) {
        isExit = true;
      }
    }
    if (KeyWordList && KeyWordList.indexOf(optionLabel) >= 0) {
      // 表示当前jsonKey是JSONSchema的关键字
      this.messageApi.warning(
        `${optionLabel}是JSONSchema的保留关键字，建议您换一个名称。`,
      );
    }
    return isExit;
  }

  /** 只修改指定选项的显示标签，保留其业务值。 */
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

  /** 更新指定选项的业务值，保留显示标签和其他属性。 */
  updateOptionValue(
    indexRoute: string,
    optionIndex: number,
    optionValue: unknown,
    ignoreOnChange?: boolean,
  ) {
    const itemJSONObj = getSchemaByIndexRoute(
      indexRoute,
      this.jsonSchema,
      false,
    );
    if (itemJSONObj.options && itemJSONObj.options[optionIndex]) {
      if (isEqual(itemJSONObj.options[optionIndex].value, optionValue)) return;
      itemJSONObj.options[optionIndex].value = optionValue;
    }
    this.jsonSchemaChange(ignoreOnChange);
  }

  /** 锁定时也可删除选项，失效的行下标不产生变更通知。 */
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
  getNewOptionValue(options: any[]) {
    if (!options?.length) return 'value1';
    const prefix = options[options.length - 1].value;
    const values = new Set(options.map((item) => item.value));
    let index = options.length + 1;
    while (values.has(`${prefix}_${index}`)) index++;
    return `${prefix}_${index}`;
  }

  /** 在当前行之后新增选项。空列表没有当前行，默认从下标 0 开始插入。 */
  addOptionItem(indexRoute: string, optionIndex = -1) {
    const itemJSONObj = getSchemaByIndexRoute(
      indexRoute,
      this.jsonSchema,
      false,
    );
    const options = itemJSONObj?.options ?? [];
    if (!Array.isArray(options)) return;
    // 选项文案参与树节点 key 的生成，删除中间行后再次新增时不能重用已有文案。
    const labels = new Set(options.map((item: any) => item.label));
    let index = options.length + 1;
    while (labels.has(`选项${index}`)) index++;
    this.insertOption(
      indexRoute,
      optionIndex,
      `选项${index}`,
      this.getNewOptionValue(options),
    );
  }

  /** 结构未锁定时复制当前选项，使用带 _copy 后缀的标签插入副本。 */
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
      const optionLabel = `${curOption.label}_copy`;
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

  /** 按字段类型分组重排 propertyOrder，保持各组内原有顺序，锁定时跳过。 */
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
