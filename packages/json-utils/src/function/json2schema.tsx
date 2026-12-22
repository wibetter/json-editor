/*
 * 根据 JSON 样本推断字段类型，复制相应模板并递归生成对象属性和数组元素的 Schema。
 */

import { objClone } from '$utils/index';
import { TypeDataList } from '$data/TypeDataList';
import {
  isURL,
  isColor,
  isNumber,
  isBoolean,
  isQuantity,
  isDateStr,
  isDateTimeStr,
  isTimeStr,
  isArray,
  isSelect,
  isObject,
} from '$utils/typeof';

/**
 * 基础类型的jsonData转schema
 * 备注：目前可转换Boolean、Number、URL、Date、DateTime、Time、color、json类型
 * 无法识别的长文本使用 textarea，其余普通文本和数字字符串使用 input。
 * */
function baseJson2Schema(jsonData: any) {
  let curJsonSchema = '';
  if (isBoolean(jsonData)) {
    // 1、Boolean类型
    curJsonSchema = objClone(TypeDataList.boolean);
  } else if (isNumber(jsonData)) {
    // 2、Number类型
    curJsonSchema = objClone(TypeDataList.number);
  } else if (isURL(jsonData)) {
    // 3、URL类型
    curJsonSchema = objClone(TypeDataList.url);
  } else if (isDateStr(jsonData)) {
    // 4、Date类型
    curJsonSchema = objClone(TypeDataList.date);
  } else if (isDateTimeStr(jsonData)) {
    // 5、DateTime类型
    curJsonSchema = objClone(TypeDataList['date-time']);
  } else if (isTimeStr(jsonData)) {
    // 6、Time类型
    curJsonSchema = objClone(TypeDataList.time);
  } else if (isColor(jsonData)) {
    // 7、Color类型
    curJsonSchema = objClone(TypeDataList.color);
  } else {
    try {
      // json数据类型：进行格式化（检查是否是合格的json字符串数据）
      const jsonDataObj = JSON.parse(jsonData);
      if (isNumber(jsonDataObj)) {
        // 简单数字字符串类型数值统一认为是字符串类型
        curJsonSchema = objClone(TypeDataList.input);
      } else {
        // 排除简单数字字符串类型数值
        curJsonSchema = objClone(TypeDataList.json);
      }
    } catch (err) {
      // textarea类型
      if (jsonData && jsonData.length > 30) {
        // 超过 30 个字符的普通文本使用多行输入框。
        curJsonSchema = objClone(TypeDataList.textarea);
      } else {
        // 其他类型(input、radio、codearea、htmlarea)
        curJsonSchema = objClone(TypeDataList.input);
      }
    }
  }
  return curJsonSchema;
}

/**
 * Object类型的jsonData转schema
 * 识别带单位的数值，其余对象按字段递归转换。
 * */
function objectJson2Schema(jsonData: any) {
  let curJsonSchema: any = {};
  if (isObject(jsonData)) {
    const properties = Object.keys(jsonData);
    if (
      jsonData.quantity &&
      isQuantity(jsonData.quantity) &&
      properties.length === 2
    ) {
      // 计量单位类型（固定格式的Object类型）
      curJsonSchema = objClone(TypeDataList.quantity);
    } else {
      // 其他非固定格式的Object类型
      curJsonSchema = objClone(TypeDataList['empty-object']);
      // 遍历子数据项目
      Object.keys(jsonData).map((jsonKey) => {
        const curJsonItem = jsonData[jsonKey];
        curJsonSchema.properties[jsonKey] = json2schema(curJsonItem);
      });
    }
  }
  return curJsonSchema;
}

/**
 * Array类型的jsonData转schema
 * 非空字符串数组去重后生成多选项，其他非空数组用首个元素推断 items。
 * */
function arrayJson2Schema(jsonData: any) {
  if (jsonData.length && isSelect(jsonData)) {
    const schema = objClone(TypeDataList.select);
    schema.multiple = true;
    schema.options = Array.from(new Set<string>(jsonData), (value) => ({
      label: value,
      value,
    }));
    return schema;
  }
  const schema = objClone(TypeDataList['empty-array']);
  if (jsonData.length) {
    const item: any = json2schema(jsonData[0]);
    if (item.type === 'object') {
      schema.items.properties = item.properties;
    } else {
      schema.items = item;
    }
  }
  return schema;
}

/**
 * 根据jsonData生成一份对应的jsonSchema
 * */
export function json2schema(jsonData: any) {
  let curJsonSchema = {};
  if (jsonData && isObject(jsonData)) {
    curJsonSchema = objectJson2Schema(jsonData);
  } else if (jsonData && isArray(jsonData)) {
    curJsonSchema = arrayJson2Schema(jsonData);
  } else {
    curJsonSchema = baseJson2Schema(jsonData);
  }
  return curJsonSchema;
}
