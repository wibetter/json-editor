/*
 * 注册网址字段，配置默认地址、输入提示、只读和必填属性。
 */

import { SchemaDescriptor } from '$core/types';
import { schemaRegistry } from '$core/registry';
import { buildPropsSchema, EDITABLE_PROPS } from '$core/schema';
import GeneralSchema from '$schemaRenderer/GeneralSchema/index';

/**
 * url 元素描述文件
 * URL 链接类型
 */
const urlDescriptor: SchemaDescriptor = {
  type: 'url',
  label: 'URL数值',
  isContainer: false,

  defaultSchema: {
    type: 'url',
    title: '链接地址url',
    default: '',
    description: '',
    placeholder: '',
  },

  renderer: GeneralSchema,

  propsSchema: buildPropsSchema({
    readOnly: EDITABLE_PROPS.readOnly,
    isRequired: EDITABLE_PROPS.isRequired,
    default: {
      type: 'input',
      title: '默认值',
      placeholder: '请输入默认 URL',
    },
    placeholder: {
      type: 'input',
      title: '输入提示',
      placeholder: '请输入输入提示',
    },
  }),
};

schemaRegistry.register(urlDescriptor);

export default urlDescriptor;
