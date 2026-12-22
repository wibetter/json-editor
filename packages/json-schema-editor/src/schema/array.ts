/*
 * 注册数组类型，提供含名称字段的初始数组项，并配置分页、源码入口和元素数量限制。
 */

import { SchemaDescriptor } from '$core/types';
import { schemaRegistry } from '$core/registry';
import { buildPropsSchema } from '$core/schema';
import ArraySchema from '$schemaRenderer/ArraySchema/index';

/**
 * array 元素描述文件
 * 数组类型（容器）
 */
const arrayDescriptor: SchemaDescriptor = {
  type: 'array',
  label: '数组(Array)',
  isContainer: false,

  defaultSchema: {
    type: 'array',
    title: '数组Array',
    description: '',
    items: {
      type: 'object',
      title: '数组项',
      description: '',
      properties: {
        name: {
          type: 'input',
          title: '名字',
          default: '',
          description: '',
          placeholder: '',
        },
      },
      propertyOrder: ['name'],
    },
  },

  propsSchema: buildPropsSchema({
    enablePagination: {
      type: 'boolean',
      title: '开启分页',
      default: true,
    },
    pageSize: {
      type: 'number',
      title: '每页条数',
      default: 5,
      minimum: 1,
      onShow: 'enablePagination',
    },
    showCodeViewBtn: {
      type: 'boolean',
      title: '源码模式',
      default: true,
      description: '用于控制是否显示源码模式切换按钮，默认显示',
    },
    'minimum-child': {
      type: 'number',
      title: '最小数据项',
      description: '用于限制数据项最小个数',
    },
    'maximum-child': {
      type: 'number',
      title: '最多数据项',
      description: '用于限制数据项最多个数',
    },
  }),

  renderer: ArraySchema,
};

schemaRegistry.register(arrayDescriptor);

export default arrayDescriptor;
