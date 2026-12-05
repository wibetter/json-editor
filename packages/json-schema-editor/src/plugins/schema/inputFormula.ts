import { TypeDataList } from '@wibetter/json-utils';
import { schemaRegistry } from '$core/registry';
import { buildPropsSchema, EDITABLE_PROPS } from '$core/schema';
import GeneralSchema from '$schemaRenderer/GeneralSchema/index';

/**
 * 登记后，类型下拉框与新增/切换字段使用同一份初始 Schema。variables 是递归的
 * 配置数据，用 JSON 控件编辑可保留任意层级；default 则用实际公式控件编辑和校验。
 */
schemaRegistry.register({
  type: 'input-formula',
  label: '公式编辑器',
  isContainer: false,
  defaultSchema: TypeDataList['input-formula'],
  renderer: GeneralSchema,
  propsSchema: buildPropsSchema({
    readOnly: EDITABLE_PROPS.readOnly,
    isRequired: EDITABLE_PROPS.isRequired,
    variables: {
      type: 'json',
      title: '上下文变量',
      description:
        '填写变量数组，例如 [{"label":"售价","value":"price","tag":"数字"}]。使用 children 分组，value 填写完整路径。',
      default: [],
    },
    default: { type: 'input-formula', title: '默认公式' },
    placeholder: { type: 'input', title: '输入提示' },
  }),
});
