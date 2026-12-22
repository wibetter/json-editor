/*
 * 注册数字输入字段，定义初始值、占位提示以及步长、精度和数值范围的配置。
 */

import { SchemaDescriptor } from '$core/types';
import { schemaRegistry } from '$core/registry';
import { buildPropsSchema, EDITABLE_PROPS } from '$core/schema';
import GeneralSchema from '$schemaRenderer/GeneralSchema/index';

/**
 * number 元素描述文件
 * 数值类型
 */
const numberDescriptor: SchemaDescriptor = {
  type: 'number',
  label: 'Number数值',
  isContainer: false,

  defaultSchema: {
    type: 'number',
    title: '数量number',
    default: 1,
    description: '',
    placeholder: '',
  },

  renderer: GeneralSchema,

  propsSchema: buildPropsSchema({
    readOnly: EDITABLE_PROPS.readOnly,
    isRequired: EDITABLE_PROPS.isRequired,
    default: {
      type: 'number',
      title: '默认值',
      minimum: -Number.MAX_SAFE_INTEGER,
      maximum: Number.MAX_SAFE_INTEGER,
      placeholder: '请输入默认数值',
    },
    placeholder: {
      type: 'input',
      title: '输入提示',
      placeholder: '请输入输入提示',
    },
    // step 控制输入框和加减按钮的增量，precision 独立指定结果保留的小数位数。
    step: {
      type: 'number',
      title: '步长',
      description: '每次增减的数值，支持小数',
    },
    precision: {
      type: 'number',
      title: '小数位数',
      minimum: 0,
      maximum: 20,
      precision: 0,
    },
    minimum: {
      type: 'number',
      title: '最小值',
      minimum: -Number.MAX_SAFE_INTEGER,
      maximum: Number.MAX_SAFE_INTEGER,
      description: '设置最小值后，用户输入的数值必须大于当前最小值',
    },
    maximum: {
      type: 'number',
      title: '最大值',
      minimum: -Number.MAX_SAFE_INTEGER,
      maximum: Number.MAX_SAFE_INTEGER,
      description: '设置最大值后，用户输入的数值必须小于当前最大值',
    },
  }),
};

schemaRegistry.register(numberDescriptor);

export default numberDescriptor;
