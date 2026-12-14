export const jsonSchemaData = {
  type: 'object',
  title: 'empty object',
  properties: {
    func: {
      type: 'object',
      format: 'func',
      description: '功能设置',
      readOnly: true,
      properties: {
        message: {
          type: 'string',
          format: 'input',
          description: '设置提示内容',
        },
        linkText: {
          type: 'string',
          format: 'input',
          description: '设置跳转链接文字',
        },
        msgType: {
          type: 'string',
          format: 'radio',
          enum: ['succ', 'warn', 'error'],
          enumextra: ['成功', '提醒', '错误'],
          description: '提示类型',
        },
        field_1: {
          type: 'string',
          description: '单文本框',
          format: 'input',
        },
        field_2: {
          type: 'string',
          format: 'date',
          description: 'Date',
        },
        field_3: {
          type: 'boolean',
          description: '布尔值',
          format: 'boolean',
        },
        field_4: {
          type: 'string',
          format: 'date-time',
          description: 'Datetime',
        },
        field_5: {
          type: 'string',
          format: 'time',
          description: 'Time',
        },
        field_6: {
          type: 'string',
          format: 'url',
          description: 'Url',
        },
        field_7: {
          type: 'string',
          format: 'textarea',
          description: '多行文本框',
        },
        field_8: {
          type: 'number',
          default: '50',
          minimum: 0,
          maximum: 100,
          description: 'Number',
        },
        field_9: {
          type: 'string',
          format: 'radio',
          enum: ['a', 'b'],
          enumextra: ['选项a', '选项b'],
          description: '单选',
        },
        field_10: {
          type: 'array',
          format: 'checkboxes',
          items: {
            type: 'string',
            enum: ['a', 'b', 'c'],
            enumextra: ['选项a', '选项b', '选项c'],
          },
          uniqueItems: true,
          description: '多选',
        },
        field_11: {
          type: 'array',
          format: 'array',
          items: {
            type: 'object',
            properties: {
              name: {
                type: 'string',
                format: 'input',
                description: '名字',
              },
              field_12: {
                type: 'string',
                description: '单文本框',
                format: 'input',
              },
            },
            description: '数组项',
            required: ['field_12'],
          },
          description: '数组',
          required: ['type'],
        },
        field_13: {
          type: 'object',
          format: 'object',
          properties: {
            a: {
              type: 'string',
              description: '单文本框',
              format: 'input',
            },
            field_14: {
              type: 'string',
              description: '单文本框',
              format: 'input',
            },
          },
          description: '普通对象',
          required: ['a', 'field_14'],
        },
      },
      required: [
        'message',
        'linkText',
        'msgType',
        'field_1',
        'field_2',
        'field_3',
        'field_4',
        'field_5',
        'field_6',
        'field_7',
        'field_8',
        'field_9',
        'field_10',
        'field_11',
        'field_13',
      ],
    },
    style: {
      type: 'object',
      format: 'style',
      description: '样式设置',
      readOnly: true,
      properties: {
        isShowLink: {
          type: 'boolean',
          description: '是否显示跳转链接',
          format: 'boolean',
        },
        backColor: {
          type: 'string',
          format: 'color',
          description: '背景色',
        },
        field_15: {
          type: 'string',
          description: '单文本框',
          format: 'input',
        },
        field_16: {
          type: 'boolean',
          description: '布尔值',
          format: 'boolean',
        },
        field_17: {
          type: 'object',
          format: 'quantity',
          properties: {
            unit: {
              type: 'number',
              description: '单位数值',
            },
            quantity: {
              type: 'string',
              default: 'px',
              format: 'quantitySelect',
              enum: ['px', 'rem', 'em', 'percent'],
              enumextra: ['px', 'rem', 'em', 'percent'],
              description: '单位',
            },
          },
          description: '单位计量输入',
          required: ['unit', 'quantity'],
        },
        field_18: {
          type: 'array',
          format: 'array',
          items: {
            type: 'object',
            properties: {
              name: {
                type: 'string',
                format: 'input',
                description: '名字',
              },
              field_19: {
                type: 'string',
                description: '单文本框',
                format: 'input',
              },
            },
            description: '数组项',
            required: ['field_19'],
          },
          description: '数组',
          required: ['type'],
        },
        field_22: {
          type: 'string',
          format: 'color',
          description: 'Color',
        },
        field_20: {
          type: 'object',
          format: 'object',
          properties: {
            a: {
              type: 'string',
              description: '单文本框',
              format: 'input',
            },
            field_21: {
              type: 'string',
              description: '单文本框',
              format: 'input',
            },
          },
          description: '普通对象',
          required: ['a', 'field_21'],
        },
      },
      required: [
        'backColor',
        'isShowLink',
        'field_15',
        'field_16',
        'field_17',
        'field_18',
        'field_20',
        'field_22',
      ],
    },
    data: {
      type: 'object',
      format: 'data',
      description: '数据设置',
      readOnly: true,
      properties: {
        linkHref: {
          type: 'string',
          description: '设置跳转链接地址',
          format: 'input',
        },
        field_23: {
          type: 'string',
          format: 'json',
          description: 'JSON',
        },
        field_26: {
          type: 'object',
          format: 'object',
          properties: {
            a: {
              type: 'string',
              description: '单文本框',
              format: 'input',
            },
            field_27: {
              type: 'string',
              description: '单文本框',
              format: 'input',
            },
          },
          description: '普通对象',
          required: ['a', 'field_27'],
        },
        field_123: {
          type: 'string',
          title: '函数类型',
          format: 'codearea',
          default: '() => {}', // 默认值
          description: '用于定义函数方法体', // 字段项的说明和描述
          isRequired: false,
          readOnly: false,
        },
        field_456: {
          type: 'string',
          title: '富文本类型',
          format: 'htmlarea',
          default: '<p>hello,world!</p>', // 默认值
          description: '用于放置html代码片段', // 字段项的说明和描述
          isRequired: false,
          readOnly: false,
        },
      },
      required: ['a a', 'jsonItem', 'linkHref', 'field_23', 'field_26'],
    },
  },
  required: ['func', 'style', 'data'],
  propertyOrder: ['func', 'style', 'data'],
};
