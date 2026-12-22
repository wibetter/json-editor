/*
 * 批量注册日期、日期时间和时间字段，复用高级配置结构并为各自的默认值匹配选择器。
 */

import { SchemaDescriptor } from '$core/types';
import { schemaRegistry } from '$core/registry';
import { buildPropsSchema, EDITABLE_PROPS } from '$core/schema';
import GeneralSchema from '$schemaRenderer/GeneralSchema/index';

/** 用指定的日期或时间类型编辑默认值，再补入共用的输入提示和编辑权限设置。 */
const datePropsSchema = (defaultSchemaType: string = 'date') =>
  buildPropsSchema({
    readOnly: EDITABLE_PROPS.readOnly,
    isRequired: EDITABLE_PROPS.isRequired,
    default: {
      type: defaultSchemaType,
      title: '默认值',
      placeholder: '请输入默认日期值',
    },
    placeholder: {
      type: 'input',
      title: '输入提示',
      placeholder: '请输入输入提示',
    },
  });

/**
 * date 元素描述文件
 */
export const dateDescriptor: SchemaDescriptor = {
  type: 'date',
  label: '日期',
  isContainer: false,

  defaultSchema: {
    type: 'date',
    title: '日期Date',
    default: '',
    description: '',
    placeholder: '',
  },

  renderer: GeneralSchema,
  propsSchema: datePropsSchema(),
};

/**
 * date-time 元素描述文件
 */
export const dateTimeDescriptor: SchemaDescriptor = {
  type: 'date-time',
  label: '日期时间',
  isContainer: false,

  defaultSchema: {
    type: 'date-time',
    title: '日期时间',
    default: '',
    description: '',
    placeholder: '',
  },

  renderer: GeneralSchema,
  propsSchema: datePropsSchema('date-time'),
};

/**
 * time 元素描述文件
 */
export const timeDescriptor: SchemaDescriptor = {
  type: 'time',
  label: '时间',
  isContainer: false,

  defaultSchema: {
    type: 'time',
    title: '时间Time',
    default: '',
    description: '',
    placeholder: '',
  },

  renderer: GeneralSchema,
  propsSchema: datePropsSchema('time'),
};

schemaRegistry.registerAll([
  dateDescriptor,
  dateTimeDescriptor,
  timeDescriptor,
]);
