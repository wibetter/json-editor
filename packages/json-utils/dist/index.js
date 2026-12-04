/*! For license information please see index.js.LICENSE.txt */
!(function (e, t) {
  'object' == typeof exports && 'object' == typeof module
    ? (module.exports = t())
    : 'function' == typeof define && define.amd
      ? define([], t)
      : 'object' == typeof exports
        ? (exports.JSONUtils = t())
        : (e.JSONUtils = t());
})(this, function () {
  return (
    (e = {
      n: function (t) {
        var r =
          t && t.__esModule
            ? function () {
                return t.default;
              }
            : function () {
                return t;
              };
        return (e.d(r, { a: r }), r);
      },
      d: function (t, r) {
        for (var n in r)
          e.o(r, n) &&
            !e.o(t, n) &&
            Object.defineProperty(t, n, { enumerable: !0, get: r[n] });
      },
      o: function (e, t) {
        return Object.prototype.hasOwnProperty.call(e, t);
      },
      r: function (e) {
        ('undefined' != typeof Symbol &&
          Symbol.toStringTag &&
          Object.defineProperty(e, Symbol.toStringTag, { value: 'Module' }),
          Object.defineProperty(e, '__esModule', { value: !0 }));
      },
    }),
    (t = {}),
    (function () {
      'use strict';
      (e.r(t),
        e.d(t, {
          DataSourceTypeList: function () {
            return s;
          },
          EventTypeDataList: function () {
            return p;
          },
          KeyWordList: function () {
            return De;
          },
          TypeDataList: function () {
            return l;
          },
          dataRoute2dataPath: function () {
            return Te;
          },
          evalExpression: function () {
            return F;
          },
          getCurPosition: function () {
            return fe;
          },
          getDefaultOptionVal: function () {
            return he;
          },
          getExpectType: function () {
            return W;
          },
          getJsonDataByKeyRoute: function () {
            return M;
          },
          getNextIndexRoute: function () {
            return me;
          },
          getParentIndexRoute: function () {
            return ye;
          },
          getParentIndexRoute_CurIndex: function () {
            return ve;
          },
          getParentKeyRoute: function () {
            return we;
          },
          getParentKeyRoute_CurKey: function () {
            return Ee;
          },
          getSchemaByIndexRoute: function () {
            return _;
          },
          getSchemaByKeyRoute: function () {
            return $;
          },
          hasProperties: function () {
            return L;
          },
          indexRoute2keyRoute: function () {
            return B;
          },
          isArray: function () {
            return g;
          },
          isBoolean: function () {
            return y;
          },
          isColor: function () {
            return x;
          },
          isContainerSchema: function () {
            return se;
          },
          isDateStr: function () {
            return m;
          },
          isDateTimeStr: function () {
            return v;
          },
          isEmptySchema: function () {
            return le;
          },
          isEqual: function () {
            return A;
          },
          isEqualByIdT: function () {
            return I;
          },
          isFunction: function () {
            return S;
          },
          isNewSchemaData: function () {
            return pe;
          },
          isNumber: function () {
            return f;
          },
          isObject: function () {
            return j;
          },
          isQuantity: function () {
            return O;
          },
          isSameParent: function () {
            return de;
          },
          isSelect: function () {
            return h;
          },
          isString: function () {
            return d;
          },
          isStructuredSchema: function () {
            return ce;
          },
          isTimeStr: function () {
            return b;
          },
          isURL: function () {
            return c;
          },
          json2schema: function () {
            return z;
          },
          json2treeData: function () {
            return ke;
          },
          keyRoute2indexRoute: function () {
            return K;
          },
          metaElemAnalyzer: function () {
            return G;
          },
          moveBackward: function () {
            return ge;
          },
          moveForward: function () {
            return be;
          },
          objClone: function () {
            return C;
          },
          oldSchemaToNewSchema: function () {
            return ae;
          },
          oldSchemaToNewSchemaV1: function () {
            return ie;
          },
          registerExpectType: function () {
            return V;
          },
          schema2json: function () {
            return Se;
          },
          schemaMetaList: function () {
            return qe;
          },
          truncate: function () {
            return J;
          },
          urlParse: function () {
            return U;
          },
          urlStringify: function () {
            return P;
          },
        }));
      var r = require('lodash'),
        n = require('qs'),
        i = e.n(n),
        a = {
          type: 'local',
          config: {
            url: '',
            method: 'get',
            headers: {},
            data: {},
            dataType: 'json',
          },
          data: '{}',
          localFilter: 'return data;',
        },
        o = {
          type: 'datasource',
          title: '数据源',
          isContainer: !1,
          properties: {
            type: {
              default: 'local',
              type: 'select',
              options: [
                { label: '本地数据', value: 'local' },
                { label: '接口数据', value: 'remote' },
              ],
              title: '数据源类型',
            },
            data: {
              title: '本地json数据',
              placeholder: '请输入静态json数据',
              type: 'json',
              default: '{}',
              description: '用于设置本地的静态json数据',
              isRequired: !0,
            },
            filter: {
              title: '过滤器',
              type: 'codearea',
              default: '() => {}',
              description: '用于定义过滤当前数据的函数',
              isRequired: !0,
            },
          },
          propertyOrder: ['type', 'data', 'filter'],
        },
        u = {
          type: 'event',
          title: '事件',
          isContainer: !1,
          properties: {
            type: {
              default: 'emit',
              type: 'select',
              options: [
                { label: 'on', value: 'on' },
                { label: 'emit', value: 'emit' },
              ],
              title: '事件类型',
            },
            trigger: {
              type: 'input',
              default: 'eventName',
              title: '触发事件',
              description: '用于输入触发事件的名称',
              placeholder: '请输入触发事件的名称',
            },
            eventData: {
              title: '事件数据',
              type: 'json',
              default: '{}',
              description: '传递给触发事件的数据对象',
            },
          },
          propertyOrder: ['type', 'trigger', 'eventData'],
        },
        l = {
          jsonschema: {
            type: 'object',
            title: 'jsonSchemaObject',
            properties: {
              func: {
                type: 'object',
                title: '功能设置',
                properties: {
                  a: {
                    title: '单文本框',
                    type: 'input',
                    default: '',
                    description: '',
                    placeholder: '',
                    isRequired: !1,
                  },
                },
                propertyOrder: ['a'],
              },
              style: {
                type: 'object',
                title: '样式设置',
                properties: {
                  b: {
                    title: '单文本框',
                    type: 'input',
                    default: '',
                    description: '',
                    placeholder: '',
                  },
                },
                propertyOrder: ['b'],
              },
              data: {
                type: 'data',
                title: '数据设置',
                properties: {
                  c: {
                    title: '单文本框',
                    type: 'input',
                    default: '',
                    description: '',
                    placeholder: '',
                    isRequired: !1,
                  },
                },
                propertyOrder: ['c'],
              },
            },
            propertyOrder: ['func', 'style', 'data'],
          },
          input: {
            title: '单文本框',
            type: 'input',
            default: '',
            description: '',
            placeholder: '',
          },
          boolean: {
            type: 'boolean',
            title: '布尔值',
            default: !1,
            description: '',
          },
          object: {
            type: 'object',
            title: '对象Object',
            description: '',
            properties: {
              a: {
                type: 'input',
                title: '单文本框',
                default: '',
                description: '',
                placeholder: '',
              },
            },
            propertyOrder: ['a'],
          },
          array: {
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
          'empty-array': {
            type: 'array',
            title: '数组Array',
            description: '',
            default: [],
            items: {
              type: 'object',
              title: '数组项',
              description: '',
              properties: {},
            },
          },
          'empty-object': {
            type: 'object',
            title: '对象Object',
            description: '',
            properties: {},
          },
          url: {
            type: 'url',
            title: '链接地址url',
            default: '',
            description: '',
            placeholder: '',
          },
          textarea: {
            type: 'textarea',
            title: '多行文本框',
            default: '',
            description: '',
            placeholder: '',
          },
          color: {
            type: 'color',
            title: '颜色color',
            default: '#ffffff',
            description: '',
          },
          image: {
            title: '图片',
            type: 'image',
            default: '',
            description: '上传图片',
            imgWidth: 200,
            imgHeight: 200,
            imgRatioReadOnly: !0,
          },
          number: {
            type: 'number',
            title: '数量number',
            default: 1,
            minimum: 0,
            maximum: 1e3,
            description: '',
          },
          'input-image': {
            title: '图片地址',
            type: 'input-image',
            description: '',
            accept: '.jpeg,.jpg,.png',
            multiple: !0,
          },
          json: {
            title: 'json数据',
            type: 'json',
            default: '{}',
            description: '',
          },
          codearea: {
            type: 'codearea',
            title: '函数类型',
            placeholder: '请输入函数方法',
            default: 'function func() { console.log("hello, world!"); }',
            description: '用于定义函数方法',
          },
          htmlarea: {
            title: '富文本',
            type: 'htmlarea',
            placeholder: '请输入html代码片段',
            default: '<p>hello,world!</p>',
            description: '用于放置html代码片段',
          },
          'text-editor': {
            type: 'text-editor',
            title: '富文本',
            default: '',
            description: '',
            placeholder: '',
          },
          date: {
            type: 'date',
            title: '日期Date',
            default: '',
            description: '',
            placeholder: '',
          },
          'date-time': {
            type: 'date-time',
            title: '日期时间',
            default: '',
            description: '',
            placeholder: '',
          },
          time: {
            type: 'time',
            title: '时间Time',
            default: '',
            description: '',
            placeholder: '',
          },
          quantity: {
            type: 'quantity',
            title: '单位计量',
            isContainer: !1,
            properties: {
              unit: {
                type: 'number',
                title: '单位数值',
                default: 50,
                minimum: 0,
                maximum: 1e3,
                description: '',
              },
              quantity: {
                type: 'select',
                default: 'px',
                options: [
                  { label: 'px', value: 'px' },
                  { label: 'rem', value: 'rem' },
                  { label: 'em', value: 'em' },
                  { label: '%', value: '%' },
                ],
                title: '单位类型',
              },
            },
            propertyOrder: ['unit', 'quantity'],
          },
          'box-style': {
            type: 'box-style',
            title: '盒子模型',
            isContainer: !1,
            properties: {
              unit: {
                title: '单位数值',
                type: 'input',
                default: '0',
                description: '',
              },
              quantity: {
                type: 'select',
                default: 'px',
                options: [
                  { label: 'px', value: 'px' },
                  { label: 'rem', value: 'rem' },
                  { label: 'em', value: 'em' },
                  { label: '%', value: '%' },
                ],
                title: '单位类型',
              },
            },
            propertyOrder: ['unit', 'quantity'],
          },
          'padding-margin': {
            type: 'padding-margin',
            title: '边距设置',
            isContainer: !1,
            properties: {
              margin: {
                title: '外边距',
                type: 'input',
                default: '0',
                description: '',
              },
              padding: {
                title: '内边距',
                type: 'input',
                default: '0',
                description: '',
              },
              quantity: {
                type: 'select',
                default: 'px',
                options: [
                  { label: 'px', value: 'px' },
                  { label: 'rem', value: 'rem' },
                  { label: 'em', value: 'em' },
                  { label: '%', value: '%' },
                ],
                title: '单位类型',
              },
            },
            propertyOrder: ['margin', 'padding', 'quantity'],
          },
          radio: {
            type: 'radio',
            title: '单选',
            options: [
              { label: '选项a', value: 'a' },
              { label: '选项b', value: 'b' },
              { label: '选项c', value: 'c' },
            ],
            description: '',
          },
          select: {
            type: 'select',
            title: '下拉选择',
            options: [
              { label: '选项a', value: 'a' },
              { label: '选项b', value: 'b' },
              { label: '选项c', value: 'c' },
            ],
            description: '',
          },
          cascader: {
            type: 'cascader',
            title: '级联选择',
            options: [
              {
                value: 'zhejiang',
                label: 'Zhejiang',
                children: [
                  {
                    value: 'hangzhou',
                    label: 'Hangzhou',
                    children: [{ value: 'xihu', label: 'West Lake' }],
                  },
                ],
              },
              {
                value: 'jiangsu',
                label: 'Jiangsu',
                children: [
                  {
                    value: 'nanjing',
                    label: 'Nanjing',
                    children: [
                      { value: 'zhonghuamen', label: 'Zhong Hua Men' },
                    ],
                  },
                ],
              },
            ],
            default: 'a',
            description: '',
            showSearch: !0,
            allowClear: !0,
          },
          checkboxes: {
            type: 'checkboxes',
            title: '多选',
            options: [
              { label: '选项a', value: 'a' },
              { label: '选项b', value: 'b' },
              { label: '选项c', value: 'c' },
            ],
            default: ['a'],
            description: '',
          },
          'dynamic-data': {
            type: 'dynamic-data',
            title: '动态数据源',
            isContainer: !1,
            properties: {
              type: {
                default: 'local',
                type: 'select',
                options: [
                  { label: '本地数据', value: 'local' },
                  { label: '接口数据', value: 'remote' },
                ],
                title: '数据类型',
              },
              config: {
                title: '接口配置',
                type: 'api',
                description: '用于存放接口的配置数据(url、请求参数等)',
                isRequired: !0,
                properties: {
                  url: {
                    type: 'url',
                    title: '请求地址',
                    default: '',
                    description: 'API 的 URL',
                    isRequired: !0,
                  },
                  method: {
                    type: 'select',
                    title: '请求方式',
                    default: 'get',
                    options: [
                      { label: 'GET', value: 'get' },
                      { label: 'POST', value: 'post' },
                      { label: 'PUT', value: 'put' },
                      { label: 'PATCH', value: 'patch' },
                      { label: 'DELETE', value: 'delete' },
                    ],
                    isRequired: !0,
                  },
                  headers: {
                    type: 'json',
                    title: '请求头',
                    default: '{}',
                    description: '请求头对象',
                  },
                  data: {
                    type: 'json',
                    title: '请求参数',
                    default: '{}',
                    description: '请求体或查询参数',
                  },
                  dataType: {
                    type: 'select',
                    title: '数据格式',
                    default: 'json',
                    options: [
                      { label: 'JSON', value: 'json' },
                      { label: 'FormData', value: 'form-data' },
                      { label: 'Form', value: 'form' },
                    ],
                  },
                  cache: {
                    type: 'number',
                    title: '缓存时间',
                    default: void 0,
                    description: '缓存时间（ms），不设置则不缓存',
                  },
                },
                propertyOrder: [
                  'url',
                  'method',
                  'headers',
                  'data',
                  'dataType',
                  'cache',
                ],
              },
              data: {
                title: '数据内容',
                type: 'json',
                default: '{}',
                description: '用于存放DynamicData的数据内容',
                isRequired: !0,
              },
              localFilter: {
                title: '过滤器',
                type: 'codearea',
                default: 'return data;',
                description: '用于定义过滤本地数据',
                isRequired: !0,
              },
            },
            propertyOrder: ['type', 'config', 'data', 'localFilter'],
          },
          datasource: o,
          event: u,
          api: {
            type: 'api',
            title: 'API 配置',
            isContainer: !1,
            properties: {
              url: {
                type: 'url',
                title: '请求地址',
                default: '',
                description: 'API 的 URL',
                isRequired: !0,
              },
              method: {
                type: 'select',
                title: '请求方式',
                default: 'get',
                options: [
                  { label: 'GET', value: 'get' },
                  { label: 'POST', value: 'post' },
                  { label: 'PUT', value: 'put' },
                  { label: 'DELETE', value: 'delete' },
                ],
                isRequired: !0,
              },
              headers: {
                type: 'json',
                title: '请求头',
                default: '{}',
                description: '请求头对象',
              },
              data: {
                type: 'json',
                title: '请求参数',
                default: '{}',
                description: '请求体或查询参数',
              },
            },
            propertyOrder: ['url', 'method', 'headers', 'data'],
          },
        },
        p = {
          on: {
            type: 'event',
            title: '事件',
            isContainer: !1,
            properties: {
              type: {
                default: 'on',
                type: 'select',
                options: [
                  { label: 'on', value: 'on' },
                  { label: 'emit', value: 'emit' },
                ],
                title: '事件类型',
              },
              register: {
                type: 'input',
                default: 'eventName',
                title: '注册事件',
                description: '用于输入注册事件的名称',
                placeholder: '请输入注册事件的名称',
              },
              actionFunc: {
                title: '执行函数',
                type: 'codearea',
                default: '() => {}',
                description: '',
              },
            },
            propertyOrder: ['type', 'register', 'actionFunc'],
          },
          emit: u,
        },
        s = {
          local: o,
          remote: {
            type: 'datasource',
            title: '数据源',
            isContainer: !1,
            properties: {
              type: {
                type: 'select',
                default: 'remote',
                options: [
                  { label: '本地数据', value: 'local' },
                  { label: '接口数据', value: 'remote' },
                ],
                title: '数据源类型',
              },
              data: {
                type: 'url',
                title: '远程json数据',
                placeholder: '请输入远程json数据源地址',
                default: 'http://xxx',
                isRequired: !0,
                description: '用于设置获取元素数据的请求地址',
              },
              filter: {
                type: 'codearea',
                title: '过滤器',
                default: '() => {}',
                description: '用于定义过滤当前数据的函数',
                isRequired: !0,
              },
            },
            propertyOrder: ['type', 'data', 'filter'],
          },
        };
      function c(e) {
        return /^http[s]?:\/\/.*/.test(e);
      }
      function d(e) {
        return 'String' === Object.prototype.toString.call(e).slice(8, -1);
      }
      function f(e) {
        return (
          'number' == typeof e ||
          '[object Number]' === Object.prototype.toString.call(e)
        );
      }
      function y(e) {
        return 'Boolean' === Object.prototype.toString.call(e).slice(8, -1);
      }
      function m(e) {
        return /^\d{4}-\d{2}-\d{2}$/.test(e);
      }
      function v(e) {
        return (
          /^\d{4}-\d{2}-\d{2}\s\d{2}:\d{2}$/.test(e) ||
          /^\d{4}-\d{2}-\d{2}\s\d{2}:\d{2}:\d{2}$/.test(e)
        );
      }
      function b(e) {
        return /^\d{2}:\d{2}:\d{2}$/.test(e) || /^\d{2}:\d{2}$/.test(e);
      }
      function g(e) {
        var t = !1;
        return (
          'Array' === Object.prototype.toString.call(e).slice(8, -1) &&
            (t = !0),
          t
        );
      }
      function h(e) {
        if (!g(e)) return !1;
        for (var t = 0, r = e.length; t < r; t++) if (!d(e[t])) return !1;
        return !0;
      }
      function j(e) {
        var t = !1;
        return (
          'Object' === Object.prototype.toString.call(e).slice(8, -1) &&
            (t = !0),
          t
        );
      }
      function O(e) {
        var t,
          r = !1;
        return (
          (
            (null === (t = l.quantity.properties.quantity) || void 0 === t
              ? void 0
              : t.enum) || []
          ).indexOf(e) >= 0 && (r = !0),
          r
        );
      }
      function x(e) {
        return /^#[0-9a-f]{6}$/.test(e) || /^#[0-9a-f]{3}$/.test(e);
      }
      function S(e) {
        var t = !1;
        return (
          'Function' === Object.prototype.toString.call(e).slice(8, -1) &&
            (t = !0),
          t
        );
      }
      var q = require('acorn'),
        T = new Map(),
        k = function () {
          return '';
        },
        w = new Set(['__proto__', 'prototype', 'constructor']);
      function E(e, t) {
        if ('string' != typeof t && 'number' != typeof t) throw Error('field');
        if (
          w.has(String(t)) ||
          null == e ||
          !Object.prototype.hasOwnProperty.call(e, t)
        )
          throw Error('field');
        var r = e[t];
        if ('function' == typeof r) throw Error('field');
        return r;
      }
      function D(e) {
        if (null !== e && 'object' == typeof e) throw Error('operand');
        return e;
      }
      var R = new Map([
        [
          '===',
          function (e, t) {
            return e === t;
          },
        ],
        [
          '!==',
          function (e, t) {
            return e !== t;
          },
        ],
        [
          '==',
          function (e, t) {
            return D(e) == D(t);
          },
        ],
        [
          '!=',
          function (e, t) {
            return D(e) != D(t);
          },
        ],
        [
          '<',
          function (e, t) {
            return D(e) < D(t);
          },
        ],
        [
          '<=',
          function (e, t) {
            return D(e) <= D(t);
          },
        ],
        [
          '>',
          function (e, t) {
            return D(e) > D(t);
          },
        ],
        [
          '>=',
          function (e, t) {
            return D(e) >= D(t);
          },
        ],
        [
          '+',
          function (e, t) {
            return D(e) + D(t);
          },
        ],
        [
          '-',
          function (e, t) {
            return D(e) - D(t);
          },
        ],
        [
          '*',
          function (e, t) {
            return D(e) * D(t);
          },
        ],
        [
          '/',
          function (e, t) {
            return D(e) / D(t);
          },
        ],
        [
          '%',
          function (e, t) {
            return D(e) % D(t);
          },
        ],
      ]);
      function N(e, t) {
        if ((void 0 === t && (t = 0), t > 64)) throw Error('depth');
        var r = function (e) {
          return N(e, t + 1);
        };
        switch (e.type) {
          case 'Literal':
            if (
              null !== e.value &&
              !['string', 'boolean', 'number'].includes(typeof e.value)
            )
              break;
            return function () {
              return e.value;
            };
          case 'Identifier':
            return function (t) {
              return 'undefined' === e.name ? void 0 : E(t, e.name);
            };
          case 'MemberExpression':
            var n = r(e.object),
              i = e.property,
              a =
                e.computed || 'Identifier' !== i.type
                  ? r(i)
                  : function () {
                      return i.name;
                    };
            return function (e) {
              return E(n(e), a(e));
            };
          case 'UnaryExpression':
            var o = r(e.argument);
            if ('!' === e.operator)
              return function (e) {
                return !o(e);
              };
            if ('-' === e.operator)
              return function (e) {
                return -D(o(e));
              };
            if ('+' === e.operator)
              return function (e) {
                return +D(o(e));
              };
            break;
          case 'BinaryExpression':
            var u = R.get(e.operator);
            if (!u) break;
            var l = r(e.left),
              p = r(e.right);
            return function (e) {
              return u(l(e), p(e));
            };
          case 'LogicalExpression':
            var s = r(e.left),
              c = r(e.right);
            if ('&&' === e.operator)
              return function (e) {
                return s(e) && c(e);
              };
            if ('||' === e.operator)
              return function (e) {
                return s(e) || c(e);
              };
            if ('??' === e.operator)
              return function (e) {
                var t;
                return null !== (t = s(e)) && void 0 !== t ? t : c(e);
              };
            break;
          case 'ConditionalExpression':
            var d = r(e.test),
              f = r(e.consequent),
              y = r(e.alternate);
            return function (e) {
              return d(e) ? f(e) : y(e);
            };
        }
        throw Error('syntax');
      }
      function F(e, t) {
        if (!e) return !1;
        if ('string' != typeof e || e.length > 4096) return '';
        var r = T.get(e);
        if (!r) {
          try {
            var n = (0, q.parse)('(' + e + '\n)', { ecmaVersion: 2020 }),
              i = n.body[0];
            if (1 !== n.body.length || 'ExpressionStatement' !== i.type)
              throw Error('expression');
            r = N(i.expression);
          } catch (e) {
            r = k;
          }
          (T.size >= 256 && T.delete(T.keys().next().value), T.set(e, r));
        }
        try {
          return r(t);
        } catch (e) {
          return '';
        }
      }
      function U() {
        var e = {};
        return (
          location.search && (e = i().parse(location.search.substring(1))),
          e
        );
      }
      function P(e) {
        var t = '';
        return (e && (t = i().stringify(e)), t);
      }
      function C(e) {
        return (0, r.cloneDeep)(e);
      }
      function A(e, t) {
        if ((L(e) && !L(t)) || (!L(e) && L(t)) || typeof e != typeof t)
          return !1;
        if (j(e) && (e.id !== t.id || e.lastUpdateTime !== t.lastUpdateTime))
          return !1;
        var n = new Date().getTime();
        return (
          !!(
            j(e) &&
            e.lastUpdateTime &&
            e.lastUpdateTime === t.lastUpdateTime &&
            n - e.lastUpdateTime < 500
          ) || (0, r.isEqual)(e, t)
        );
      }
      function I(e, t) {
        if ((L(e) && !L(t)) || (!L(e) && L(t)) || typeof e != typeof t)
          return !1;
        if (j(e) && (e.id !== t.id || e.lastUpdateTime !== t.lastUpdateTime))
          return !1;
        var n = new Date().getTime();
        return (
          !!(
            j(e) &&
            e.lastUpdateTime &&
            e.lastUpdateTime === t.lastUpdateTime &&
            n - e.lastUpdateTime < 500
          ) ||
          !(
            !j(e) ||
            !(
              (L(e.id) && e.id === t.id) ||
              (L(e.lastUpdateTime) && e.lastUpdateTime === t.lastUpdateTime)
            )
          ) ||
          (0, r.isEqual)(e, t)
        );
      }
      function L(e) {
        var t = !1;
        return (null != e && (t = !0), t);
      }
      function J(e, t) {
        return (0, r.truncate)(e, t);
      }
      function M(e, t, r) {
        var n = t;
        if (e)
          for (var i = e.split('-'), a = 0, o = i.length; a < o; a++) {
            var u = i[a];
            u && (n = n && n[u]);
          }
        return r
          ? e
            ? null !== n && 'object' == typeof n
              ? C([n])[0]
              : n
            : C(n)
          : n;
      }
      function _(e, t, r) {
        var n = t;
        if ((r && (n = C(t)), e))
          for (
            var i = 'string' == typeof e ? e.split('-') : [e.toString()],
              a = 0,
              o = i.length;
            a < o;
            a++
          ) {
            var u = i[a];
            if (
              '0' !== u ||
              ('array' !== n.type &&
                'radio' !== n.type &&
                'select' !== n.type &&
                'checkboxes' !== n.type) ||
              (!n.options && !n.items)
            ) {
              if (u) {
                var l = '0';
                (n.propertyOrder
                  ? (l = n.propertyOrder[u])
                  : n.properties && (l = Object.keys(n.properties)[Number(u)]),
                  (n = n.properties[l]));
              }
            } else n = n.options || n.items;
          }
        return n;
      }
      function $(e, t, r) {
        var n = t;
        if ((r && (n = C(t)), e && n))
          for (var i = e.split('-'), a = 0, o = i.length; a < o; a++) {
            var u = i[a];
            u && n.properties && (n = n.properties[u]);
          }
        return n;
      }
      function B(e, t) {
        for (
          var r = t,
            n = '',
            i = 'string' == typeof e ? e.split('-') : [e.toString()],
            a = 0,
            o = i.length;
          a < o;
          a++
        ) {
          var u = i[a];
          if ('0' === u && r.items)
            ((r = r.items), (n = n ? n + '-items' : 'items'));
          else if ('0' === u && r.options)
            ((r = r.options), (n = n ? n + '-options' : 'options'));
          else if (u) {
            var l = '0';
            (r.propertyOrder
              ? (l = r.propertyOrder[u])
              : r.properties && (l = Object.keys(r.properties)[Number(u)]),
              (r = r.properties[l]),
              (n = n ? n + '-' + l : l));
          }
        }
        return n;
      }
      function K(e, t) {
        for (
          var r = t, n = '', i = e.split('-'), a = 0, o = i.length;
          a < o;
          a++
        ) {
          var u = i[a];
          if (u) {
            var l = -1;
            (r.propertyOrder
              ? ((l = r.propertyOrder.indexOf(u)), (r = r.properties[u]))
              : r.properties
                ? ((l = Object.keys(r.properties).indexOf(u)),
                  (r = r.properties[u]))
                : r.items
                  ? ((l = 0), (r = r.items))
                  : r.options && ((l = 0), (r = r.options)),
              (n = n ? n + '-' + l : l.toString()));
          }
        }
        return n;
      }
      function z(e) {
        var t;
        return (
          (t =
            e && j(e)
              ? (function (e) {
                  var t = {};
                  if (j(e)) {
                    var r = Object.keys(e);
                    e.data && e.filter && 2 === r.length
                      ? (t = g(e.data) || j(e.data) ? C(s.local) : C(s.remote))
                      : e.trigger && e.eventData && 2 === r.length
                        ? (t = C(p.emit))
                        : e.register && e.actionFunc && 2 === r.length
                          ? (t = C(p.on))
                          : e.quantity && O(e.quantity) && 2 === r.length
                            ? (t = C(l.quantity))
                            : ((t = C(l['empty-object'])),
                              Object.keys(e).map(function (r) {
                                var n = e[r];
                                t.properties[r] = z(n);
                              }));
                  }
                  return t;
                })(e)
              : e && g(e)
                ? (function (e) {
                    if (e.length && h(e)) {
                      var t = C(l.select);
                      return (
                        (t.multiple = !0),
                        (t.options = Array.from(new Set(e), function (e) {
                          return { label: e, value: e };
                        })),
                        t
                      );
                    }
                    var r = C(l['empty-array']);
                    if (e.length) {
                      var n = z(e[0]);
                      'object' === n.type
                        ? (r.items.properties = n.properties)
                        : (r.items = n);
                    }
                    return r;
                  })(e)
                : (function (e) {
                    var t = '';
                    if (y(e)) t = C(l.boolean);
                    else if (f(e)) t = C(l.number);
                    else if (c(e)) t = C(l.url);
                    else if (m(e)) t = C(l.date);
                    else if (v(e)) t = C(l['date-time']);
                    else if (b(e)) t = C(l.time);
                    else if (x(e)) t = C(l.color);
                    else
                      try {
                        t = f(JSON.parse(e)) ? C(l.input) : C(l.json);
                      } catch (r) {
                        t = e && e.length > 30 ? C(l.textarea) : C(l.input);
                      }
                    return t;
                  })(e)),
          t
        );
      }
      var H = {
        array: 'array',
        boolean: 'boolean',
        'padding-margin': 'object',
        codearea: 'string',
        color: 'string',
        date: 'string',
        'date-time': 'string',
        'func-body': 'string',
        htmlarea: 'string',
        image: 'string',
        input: 'string',
        json: 'string',
        number: 'number',
        'input-image': 'string',
        object: 'object',
        quantity: 'string',
        radio: 'string',
        select: 'string',
        textarea: 'string',
        'text-editor': 'string',
        time: 'string',
        url: 'string',
        'box-style': 'object',
        datasource: 'object',
        'dynamic-data': 'object',
        event: 'object',
      };
      function W(e) {
        return H[e] || e;
      }
      function V(e, t) {
        H[e]
          ? console.warn(
              '当前已经存在' + e + '(' + H[e] + ')，暂时不支持覆盖。',
            )
          : (H[e] = t);
      }
      function Z(e, t) {
        var r = t || {};
        return (
          j(e) &&
            'object' === W(e.type) &&
            e.properties &&
            (e.propertyOrder ? e.propertyOrder : Object.keys(e.properties)).map(
              function (t) {
                var n = e.properties[t];
                r = G(n, r);
              },
            ),
          r
        );
      }
      function G(e, t) {
        var r = !t,
          n = t || {};
        if (e && '{}' !== JSON.stringify(e)) {
          var i = e.type;
          'object' === i || 'func' === i || 'style' === i || 'data' === i
            ? (!r && n.object ? (n.object += 1) : r || (n.object = 1),
              (n = Z(e, n)))
            : 'array' === i
              ? (!r && n.array ? (n.array += 1) : r || (n.array = 1),
                (n = Z((e = e.items), n)))
              : !r && n[i]
                ? (n[i] += 1)
                : r || (n[i] = 1);
        }
        return n;
      }
      var Q = require('lodash/clone'),
        X = e.n(Q),
        Y = require('lodash/isPlainObject'),
        ee = e.n(Y);
      function te(e, t) {
        var r =
          ('undefined' != typeof Symbol && e[Symbol.iterator]) ||
          e['@@iterator'];
        if (r) return (r = r.call(e)).next.bind(r);
        if (
          Array.isArray(e) ||
          (r = (function (e, t) {
            if (e) {
              if ('string' == typeof e) return re(e, t);
              var r = {}.toString.call(e).slice(8, -1);
              return (
                'Object' === r && e.constructor && (r = e.constructor.name),
                'Map' === r || 'Set' === r
                  ? Array.from(e)
                  : 'Arguments' === r ||
                      /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
                    ? re(e, t)
                    : void 0
              );
            }
          })(e)) ||
          (t && e && 'number' == typeof e.length)
        ) {
          r && (e = r);
          var n = 0;
          return function () {
            return n >= e.length ? { done: !0 } : { done: !1, value: e[n++] };
          };
        }
        throw new TypeError(
          'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
        );
      }
      function re(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
        return n;
      }
      function ne(e) {
        var t = new WeakMap(),
          r = [];
        function n(e) {
          if (!e || 'object' != typeof e) return e;
          if (t.has(e)) return t.get(e);
          if (!Array.isArray(e) && !ee()(e)) return C(e);
          var n = X()(e);
          return (t.set(e, n), r.push(e), n);
        }
        for (var i = n(e); r.length;)
          for (
            var a, o = r.pop(), u = t.get(o), l = te(Reflect.ownKeys(u));
            !(a = l()).done;
          ) {
            var p = a.value,
              s = u[p];
            s && 'object' == typeof s && (u[p] = n(s));
          }
        return i;
      }
      function ie(e) {
        var t = ne(e);
        if (
          (!t.title && t.description && (t.title = t.description),
          t.type || (t.type = t.format),
          ('quantity' !== t.type &&
            'array' !== t.type &&
            'datasource' !== t.type &&
            'event' !== t.type &&
            'object' !== t.type) ||
            !L(t.default) ||
            delete t.default,
          'radio' === t.type &&
            ((t.type = 'string'),
            t.enum &&
              t.enumextra &&
              ((t.items = {
                type: 'string',
                enum: C(t.enum),
                enumextra: C(t.enumextra),
              }),
              delete t.enum,
              delete t.enumextra)),
          'quantity' === t.type)
        ) {
          var r = t.properties,
            n = C(l.quantity);
          if (r.quantity && j(r.quantity) && r.quantity.default) {
            var i = r.quantity.default;
            n.properties.quantity.default = 'percent' === i ? '%' : i;
          }
          t = n;
        }
        if ('datasource' === t.type) {
          var a = t.properties,
            o = a.type && a.type.default,
            u = a.data && a.data.default,
            c = a.filter && a.filter.default;
          ('local' === o
            ? ((t = C(s.local)).properties.data.default = u ? C(u) : '{}')
            : ((t = C(s.remote)).properties.data.default = u
                ? C(u)
                : 'http://xxx'),
            (t.properties.filter.default = c ? C(c) : '() => {}'));
        }
        if ('event' === t.type) {
          var d = t.properties,
            f = d.type && d.type.default;
          if ('in' === f || 'on' === f) {
            var y = (d.filter && d.filter.default) || '() => {}';
            ((t = C(p.on)),
              d.actionFunc &&
                j(d.actionFunc) &&
                (t.properties.actionFunc.default =
                  d.actionFunc.default || C(y)));
          } else {
            var m = (d.filter && d.filter.default) || '{}';
            ((t = C(p.emit)),
              d.eventData &&
                j(d.eventData) &&
                (t.properties.eventData.default = d.eventData.default || C(m)));
          }
        }
        return (oe(t, !0), t);
      }
      function ae(e) {
        var t = ne(e);
        return (oe(t, !1), t);
      }
      function oe(e, t) {
        for (var r = [e], n = new Set(); r.length;) {
          var i = r.pop();
          if (!n.has(i)) {
            n.add(i);
            var a = t && i === e;
            if ((a || ue(i), i.properties)) {
              i.propertyOrder || (i.propertyOrder = Object.keys(i.properties));
              for (var o, u = te(i.propertyOrder); !(o = u()).done;) {
                var l = o.value;
                r.push(i.properties[l]);
              }
            }
            (a || 'array' === i.type) && i.items && r.push(i.items);
          }
        }
      }
      function ue(e) {
        (e.required || delete e.required,
          ('quantity' !== e.type &&
            'array' !== e.type &&
            'datasource' !== e.type &&
            'event' !== e.type &&
            'object' !== e.type) ||
            !L(e.default) ||
            delete e.default,
          ('radio' !== e.type &&
            'checkboxes' !== e.type &&
            'select' !== e.type) ||
            (e.items &&
              e.items.enum &&
              e.items.enumextra &&
              ((e.options = []),
              e.items.enum.forEach(function (t, r) {
                e.options.push({ label: e.items.enumextra[r] || t, value: t });
              }),
              delete e.items)));
      }
      function le(e) {
        var t = !0;
        if (!e) return t;
        var r = e.type;
        return (
          (('object' === r &&
            e.properties &&
            e.propertyOrder &&
            e.propertyOrder.length > 0) ||
            ('array' === r &&
              e.items &&
              e.items.properties &&
              e.items.propertyOrder &&
              e.items.propertyOrder.length > 0) ||
            (e.type && 'array' !== e.type && 'object' !== e.type) ||
            e.type) &&
            (t = !1),
          t
        );
      }
      function pe(e) {
        var t = !1,
          r = e.lastUpdateTime,
          n = new Date('2024-10-05T00:01:00.691Z').getTime();
        return (r && new Date(r).getTime() >= n && (t = !0), t);
      }
      function se(e) {
        var t = !1,
          r = W(e.type),
          n = void 0 === e.isContainer || e.isContainer;
        return ('object' === r && n && (t = !0), t);
      }
      function ce(e) {
        var t = !0;
        return (
          'object' === e.type && e.propertyOrder && e.properties
            ? e.propertyOrder.map(function (r) {
                var n = e.properties[r];
                ('object' === e.type && n.propertyOrder && n.properties) ||
                  (t = !1);
              })
            : (t = !1),
          t
        );
      }
      function de(e, t) {
        var r = e.split('-'),
          n = t.split('-');
        return (r.pop(), n.pop(), r.join('-') === n.join('-'));
      }
      function fe(e, t) {
        for (
          var r = e.split('-'),
            n = t.split('-'),
            i = 'before',
            a = 0,
            o = (r.length > n.length ? n : r).length;
          a < o;
          a += 1
        )
          Number(r[a]) > Number(n[a]) && (i = 'after');
        return i;
      }
      function ye(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()];
        return (t.pop(), t.join('-'));
      }
      function me(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()],
          r = t.pop(),
          n = Number(r) + 1;
        return (t.push('' + n), t.join('-'));
      }
      function ve(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()],
          r = t.pop() || '';
        return [t.join('-'), r];
      }
      function be(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()],
          r = t.pop();
        return (t.push(Number(r) - 1), t.join('-'));
      }
      function ge(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()],
          r = t.pop();
        return (t.push(Number(r) + 1), t.join('-'));
      }
      function he(e, t) {
        var r = '',
          n = !1;
        if (!1 !== e.defaultActiveFirstOption && e.defaultActiveFirstOption)
          return (
            e.options && e.options[0] && ((r = e.options[0].value), (n = !0)),
            (t || e.multiple) && (r = n ? [r] : []),
            r
          );
      }
      function je(e, t) {
        var r,
          n,
          i,
          a,
          o,
          u = void 0,
          l = t;
        L(l) &&
          L(e.default) &&
          (typeof l != typeof e.default ||
            ((a = l),
            (o = e.default),
            j(a) + '-' + g(a) != j(o) + '-' + g(o))) &&
          (l = void 0);
        var p = L(l) ? l : e.default;
        switch (e.type) {
          case 'select':
          case 'radio':
            u = null != p ? p : he(e);
            break;
          case 'checkboxes':
            u = null != p ? p : he(e, !0);
            break;
          case 'color':
            (('#fff' !== p && '#FFF' !== p) || (p = '#ffffff'),
              (u = L(p) ? p : '#ffffff'));
            break;
          case 'boolean':
            u = !!L(p) && p;
            break;
          case 'number':
            u = L(p) ? p : void 0;
            break;
          case 'quantity':
            var s =
                (null === (r = e.properties) ||
                void 0 === r ||
                null === (r = r.quantity) ||
                void 0 === r
                  ? void 0
                  : r.default) || 'px',
              c =
                null !==
                  (n =
                    null === (i = e.properties) ||
                    void 0 === i ||
                    null === (i = i.unit) ||
                    void 0 === i
                      ? void 0
                      : i.default) && void 0 !== n
                  ? n
                  : '';
            u = L(p) ? p : '' + c + s;
            break;
          case 'json':
            var d = '';
            if (j(p) || g(p)) d = p;
            else if (S(p) || '' === p) d = {};
            else
              try {
                d = JSON.parse(p);
              } catch (e) {
                d = {};
              }
            u = d;
            break;
          default:
            u =
              'input' === e.type && '0' === e.default
                ? p || e.default
                : L(p)
                  ? p
                  : void 0;
        }
        return u;
      }
      function Oe(e, t) {
        var r = {},
          n = e.type;
        if (j(e) && 'object' === W(e.type)) {
          var i = e,
            o = t;
          L(o) &&
            ((L(i.default) && typeof o != typeof e.default) || !j(o)) &&
            (o = void 0);
          var u = L(o) ? o : i.default;
          'dynamic-data' === n
            ? ((r = C(a)),
              u &&
                j(u) &&
                '{}' !== JSON.stringify(u) &&
                (r = Object.assign(r, u)))
            : 'datasource' === n
              ? i.properties &&
                i.properties.type &&
                i.properties.type.default &&
                'local' === i.properties.type.default
                ? ((r = { data: '{}', filter: '() => {}' }),
                  u && u.data && (r.data = u.data),
                  u && u.filter && (r.filter = u.filter),
                  'http://xxx' === r.data && (r.data = '{}'))
                : ((r = { data: 'http://xxx', filter: '() => {}' }),
                  u && u.data && (r.data = u.data),
                  u && u.filter && (r.filter = u.filter),
                  '{}' === r.data && (r.data = 'http://xxx'))
              : 'event' === n
                ? i.properties &&
                  i.properties.type &&
                  i.properties.type.default &&
                  'emit' === i.properties.type.default
                  ? u && 'out' === u.type
                    ? (r = {
                        trigger: (u && u.filter) || 'eventName',
                        eventData: '{}',
                      })
                    : ((r = { trigger: 'eventName', eventData: '{}' }),
                      u && u.trigger && (r.trigger = u.trigger),
                      u && u.eventData && (r.eventData = u.eventData))
                  : u && 'in' === u.type
                    ? (r = {
                        register: 'eventName',
                        actionFunc: (u && u.filter) || '() => {}',
                      })
                    : ((r = { register: 'eventName', actionFunc: '() => {}' }),
                      u && u.register && (r.register = u.register),
                      u && u.actionFunc && (r.actionFunc = u.actionFunc))
                : !1 === e.isContainer &&
                    u &&
                    j(u) &&
                    '{}' !== JSON.stringify(u)
                  ? (r = Object.assign(r, u))
                  : void 0 === o && i.default && j(i.default)
                    ? (r = i.default)
                    : e.properties &&
                      (e.propertyOrder
                        ? e.propertyOrder
                        : Object.keys(e.properties)
                      ).map(function (n) {
                        var i = e.properties[n],
                          a = t && t[n];
                        switch (W(i.type)) {
                          case 'array':
                            r[n] = xe(i, a);
                            break;
                          case 'object':
                            r[n] = Oe(i, a);
                            break;
                          default:
                            r[n] = je(i, a);
                        }
                      });
        }
        return r;
      }
      function xe(e, t) {
        var r = [];
        if (e && 'array' === W(e.type)) {
          var n = t;
          L(n) &&
            ((L(e.default) && typeof n != typeof e.default) || !g(n)) &&
            (n = void 0);
          var i = L(n) ? n : e.default;
          if ('array' === W(e.type))
            if (g(i))
              i.map(function (t) {
                r.push(Se(e.items || { type: 'object' }, t));
              });
            else if (i) r = i;
            else {
              var a = Se(e.items || { type: 'object' }, i);
              r.push(a);
            }
          else r = L(i) ? i : [];
        }
        return r;
      }
      function Se(e, t) {
        return 'object' === W(e.type)
          ? Oe(e, t)
          : 'array' === W(e.type)
            ? xe(e, t)
            : je(e, t);
      }
      var qe = l;
      function Te(e, t) {
        var r = t || 'data';
        return (
          e.split('-').map(function (e) {
            r = /^\d+$/.test(e) ? r + '[' + e + ']' : r + '.' + e;
          }),
          r
        );
      }
      function ke(e, t) {
        var r = [];
        return (
          j(e)
            ? Object.keys(e).map(function (n) {
                var i = e[n],
                  a = t ? t + '-' + n : n;
                j(i) || g(i)
                  ? r.push({ title: n, value: a, key: a, children: ke(i, a) })
                  : r.push({ title: n, value: a, key: a });
              })
            : g(e) &&
              e.map(function (e, n) {
                var i = n.toString(),
                  a = t ? t + '-' + n : i;
                j(e) || g(e)
                  ? r.push({ title: i, value: a, key: a, children: ke(e, a) })
                  : r.push({ title: i, value: a, key: a });
              }),
          r
        );
      }
      function we(e) {
        var t = e.split('-');
        return (t.pop(), t.join('-'));
      }
      function Ee(e) {
        var t = e.split('-'),
          r = t.pop() || '';
        return [t.join('-'), r];
      }
      var De = [
        'key',
        'enum',
        'enumextra',
        'items',
        'input',
        'boolean',
        'number',
        'color',
        'url',
        'textarea',
        'text-editor',
        'radio',
        'select',
        'checkboxes',
        'date',
        'date-time',
        'time',
        'json',
        'codearea',
        'htmlarea',
        'quantity',
        'box-style',
        'dynamic-data',
        'datasource',
        'event',
        'array',
        'object',
      ];
    })(),
    t
  );
  var e, t;
});
