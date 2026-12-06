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
        for (var i in r)
          e.o(r, i) &&
            !e.o(t, i) &&
            Object.defineProperty(t, i, { enumerable: !0, get: r[i] });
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
            return d;
          },
          EventTypeDataList: function () {
            return s;
          },
          KeyWordList: function () {
            return Te;
          },
          TypeDataList: function () {
            return p;
          },
          dataRoute2dataPath: function () {
            return Oe;
          },
          defaultReportTextFields: function () {
            return me;
          },
          editsParentStyle: function () {
            return be;
          },
          getCurPosition: function () {
            return le;
          },
          getDefaultOptionVal: function () {
            return fe;
          },
          getExpectType: function () {
            return J;
          },
          getJsonDataByKeyRoute: function () {
            return P;
          },
          getNextIndexRoute: function () {
            return pe;
          },
          getParentIndexRoute: function () {
            return ue;
          },
          getParentIndexRoute_CurIndex: function () {
            return se;
          },
          getParentKeyRoute: function () {
            return ke;
          },
          getParentKeyRoute_CurKey: function () {
            return qe;
          },
          getSchemaByIndexRoute: function () {
            return U;
          },
          getSchemaByKeyRoute: function () {
            return A;
          },
          hasProperties: function () {
            return N;
          },
          indexRoute2keyRoute: function () {
            return C;
          },
          isArray: function () {
            return h;
          },
          isBoolean: function () {
            return m;
          },
          isColor: function () {
            return S;
          },
          isContainerSchema: function () {
            return ne;
          },
          isDateStr: function () {
            return b;
          },
          isDateTimeStr: function () {
            return v;
          },
          isEmptySchema: function () {
            return re;
          },
          isEqual: function () {
            return R;
          },
          isEqualByIdT: function () {
            return F;
          },
          isFunction: function () {
            return k;
          },
          isNewSchemaData: function () {
            return ie;
          },
          isNumber: function () {
            return y;
          },
          isObject: function () {
            return x;
          },
          isQuantity: function () {
            return O;
          },
          isSameParent: function () {
            return oe;
          },
          isSelect: function () {
            return j;
          },
          isString: function () {
            return f;
          },
          isStructuredSchema: function () {
            return ae;
          },
          isTimeStr: function () {
            return g;
          },
          isURL: function () {
            return c;
          },
          json2schema: function () {
            return I;
          },
          json2treeData: function () {
            return Se;
          },
          keyRoute2indexRoute: function () {
            return E;
          },
          metaElemAnalyzer: function () {
            return $;
          },
          moveBackward: function () {
            return ce;
          },
          moveForward: function () {
            return de;
          },
          objClone: function () {
            return D;
          },
          oldSchemaToNewSchema: function () {
            return Q;
          },
          oldSchemaToNewSchemaV1: function () {
            return V;
          },
          registerExpectType: function () {
            return K;
          },
          reportTextFields: function () {
            return ye;
          },
          schema2json: function () {
            return je;
          },
          schemaMetaList: function () {
            return xe;
          },
          truncate: function () {
            return w;
          },
          urlParse: function () {
            return q;
          },
          urlStringify: function () {
            return T;
          },
        }));
      var r = require('lodash'),
        i = require('qs'),
        n = e.n(i),
        a = {
          type: 'flex-style',
          title: '内部对齐',
          default: {
            flexDirection: 'row',
            justifyContent: 'flex-start',
            alignItems: 'stretch',
          },
        },
        o = {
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
        l = {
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
        p = {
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
          'input-formula': {
            type: 'input-formula',
            title: '公式编辑器',
            default: '',
            description: '',
            placeholder: '请输入公式',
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
          slider: {
            type: 'slider',
            title: '数值滑块',
            minimum: 0,
            maximum: 100,
            step: 1,
            default: 0,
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
          'date-range': {
            type: 'date-range',
            title: '日期范围',
            timeType: 'date',
            startKey: 'rangeStart',
            endKey: 'rangeEnd',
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
          'flex-style': a,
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
          datasource: l,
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
        s = {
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
        d = {
          local: l,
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
      function f(e) {
        return 'String' === Object.prototype.toString.call(e).slice(8, -1);
      }
      function y(e) {
        return (
          'number' == typeof e ||
          '[object Number]' === Object.prototype.toString.call(e)
        );
      }
      function m(e) {
        return 'Boolean' === Object.prototype.toString.call(e).slice(8, -1);
      }
      function b(e) {
        return /^\d{4}-\d{2}-\d{2}$/.test(e);
      }
      function v(e) {
        return (
          /^\d{4}-\d{2}-\d{2}\s\d{2}:\d{2}$/.test(e) ||
          /^\d{4}-\d{2}-\d{2}\s\d{2}:\d{2}:\d{2}$/.test(e)
        );
      }
      function g(e) {
        return /^\d{2}:\d{2}:\d{2}$/.test(e) || /^\d{2}:\d{2}$/.test(e);
      }
      function h(e) {
        var t = !1;
        return (
          'Array' === Object.prototype.toString.call(e).slice(8, -1) &&
            (t = !0),
          t
        );
      }
      function j(e) {
        if (!h(e)) return !1;
        for (var t = 0, r = e.length; t < r; t++) if (!f(e[t])) return !1;
        return !0;
      }
      function x(e) {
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
            (null === (t = p.quantity.properties.quantity) || void 0 === t
              ? void 0
              : t.enum) || []
          ).indexOf(e) >= 0 && (r = !0),
          r
        );
      }
      function S(e) {
        return /^#[0-9a-f]{6}$/.test(e) || /^#[0-9a-f]{3}$/.test(e);
      }
      function k(e) {
        var t = !1;
        return (
          'Function' === Object.prototype.toString.call(e).slice(8, -1) &&
            (t = !0),
          t
        );
      }
      function q() {
        var e = {};
        return (
          location.search && (e = n().parse(location.search.substring(1))),
          e
        );
      }
      function T(e) {
        var t = '';
        return (e && (t = n().stringify(e)), t);
      }
      function D(e) {
        return (0, r.cloneDeep)(e);
      }
      function R(e, t) {
        if ((N(e) && !N(t)) || (!N(e) && N(t)) || typeof e != typeof t)
          return !1;
        if (x(e) && (e.id !== t.id || e.lastUpdateTime !== t.lastUpdateTime))
          return !1;
        var i = new Date().getTime();
        return (
          !!(
            x(e) &&
            e.lastUpdateTime &&
            e.lastUpdateTime === t.lastUpdateTime &&
            i - e.lastUpdateTime < 500
          ) || (0, r.isEqual)(e, t)
        );
      }
      function F(e, t) {
        if ((N(e) && !N(t)) || (!N(e) && N(t)) || typeof e != typeof t)
          return !1;
        if (x(e) && (e.id !== t.id || e.lastUpdateTime !== t.lastUpdateTime))
          return !1;
        var i = new Date().getTime();
        return (
          !!(
            x(e) &&
            e.lastUpdateTime &&
            e.lastUpdateTime === t.lastUpdateTime &&
            i - e.lastUpdateTime < 500
          ) ||
          !(
            !x(e) ||
            !(
              (N(e.id) && e.id === t.id) ||
              (N(e.lastUpdateTime) && e.lastUpdateTime === t.lastUpdateTime)
            )
          ) ||
          (0, r.isEqual)(e, t)
        );
      }
      function N(e) {
        var t = !1;
        return (null != e && (t = !0), t);
      }
      function w(e, t) {
        return (0, r.truncate)(e, t);
      }
      function P(e, t, r) {
        var i = t;
        if (e)
          for (var n = e.split('-'), a = 0, o = n.length; a < o; a++) {
            var l = n[a];
            l && (i = i && i[l]);
          }
        return r
          ? e
            ? null !== i && 'object' == typeof i
              ? D([i])[0]
              : i
            : D(i)
          : i;
      }
      function U(e, t, r) {
        var i = t;
        if ((r && (i = D(t)), e))
          for (
            var n = 'string' == typeof e ? e.split('-') : [e.toString()],
              a = 0,
              o = n.length;
            a < o;
            a++
          ) {
            var l = n[a];
            if (
              '0' !== l ||
              ('array' !== i.type &&
                'radio' !== i.type &&
                'select' !== i.type &&
                'checkboxes' !== i.type) ||
              (!i.options && !i.items)
            ) {
              if (l) {
                var u = '0';
                (i.propertyOrder
                  ? (u = i.propertyOrder[l])
                  : i.properties && (u = Object.keys(i.properties)[Number(l)]),
                  (i = i.properties[u]));
              }
            } else i = i.options || i.items;
          }
        return i;
      }
      function A(e, t, r) {
        var i = t;
        if ((r && (i = D(t)), e && i))
          for (var n = e.split('-'), a = 0, o = n.length; a < o; a++) {
            var l = n[a];
            l && i.properties && (i = i.properties[l]);
          }
        return i;
      }
      function C(e, t) {
        for (
          var r = t,
            i = '',
            n = 'string' == typeof e ? e.split('-') : [e.toString()],
            a = 0,
            o = n.length;
          a < o;
          a++
        ) {
          var l = n[a];
          if ('0' === l && r.items)
            ((r = r.items), (i = i ? i + '-items' : 'items'));
          else if ('0' === l && r.options)
            ((r = r.options), (i = i ? i + '-options' : 'options'));
          else if (l) {
            var u = '0';
            (r.propertyOrder
              ? (u = r.propertyOrder[l])
              : r.properties && (u = Object.keys(r.properties)[Number(l)]),
              (r = r.properties[u]),
              (i = i ? i + '-' + u : u));
          }
        }
        return i;
      }
      function E(e, t) {
        for (
          var r = t, i = '', n = e.split('-'), a = 0, o = n.length;
          a < o;
          a++
        ) {
          var l = n[a];
          if (l) {
            var u = -1;
            (r.propertyOrder
              ? ((u = r.propertyOrder.indexOf(l)), (r = r.properties[l]))
              : r.properties
                ? ((u = Object.keys(r.properties).indexOf(l)),
                  (r = r.properties[l]))
                : r.items
                  ? ((u = 0), (r = r.items))
                  : r.options && ((u = 0), (r = r.options)),
              (i = i ? i + '-' + u : u.toString()));
          }
        }
        return i;
      }
      function I(e) {
        var t;
        return (
          (t =
            e && x(e)
              ? (function (e) {
                  var t = {};
                  if (x(e)) {
                    var r = Object.keys(e);
                    e.data && e.filter && 2 === r.length
                      ? (t = h(e.data) || x(e.data) ? D(d.local) : D(d.remote))
                      : e.trigger && e.eventData && 2 === r.length
                        ? (t = D(s.emit))
                        : e.register && e.actionFunc && 2 === r.length
                          ? (t = D(s.on))
                          : e.quantity && O(e.quantity) && 2 === r.length
                            ? (t = D(p.quantity))
                            : ((t = D(p['empty-object'])),
                              Object.keys(e).map(function (r) {
                                var i = e[r];
                                t.properties[r] = I(i);
                              }));
                  }
                  return t;
                })(e)
              : e && h(e)
                ? (function (e) {
                    if (e.length && j(e)) {
                      var t = D(p.select);
                      return (
                        (t.multiple = !0),
                        (t.options = Array.from(new Set(e), function (e) {
                          return { label: e, value: e };
                        })),
                        t
                      );
                    }
                    var r = D(p['empty-array']);
                    if (e.length) {
                      var i = I(e[0]);
                      'object' === i.type
                        ? (r.items.properties = i.properties)
                        : (r.items = i);
                    }
                    return r;
                  })(e)
                : (function (e) {
                    var t = '';
                    if (m(e)) t = D(p.boolean);
                    else if (y(e)) t = D(p.number);
                    else if (c(e)) t = D(p.url);
                    else if (b(e)) t = D(p.date);
                    else if (v(e)) t = D(p['date-time']);
                    else if (g(e)) t = D(p.time);
                    else if (S(e)) t = D(p.color);
                    else
                      try {
                        t = y(JSON.parse(e)) ? D(p.input) : D(p.json);
                      } catch (r) {
                        t = e && e.length > 30 ? D(p.textarea) : D(p.input);
                      }
                    return t;
                  })(e)),
          t
        );
      }
      var L = {
        array: 'array',
        boolean: 'boolean',
        'padding-margin': 'object',
        codearea: 'string',
        color: 'string',
        date: 'string',
        'date-range': 'object',
        'text-style': 'object',
        'flex-style': 'object',
        border: 'object',
        'background-shadow': 'object',
        'date-time': 'string',
        'func-body': 'string',
        htmlarea: 'string',
        image: 'string',
        input: 'string',
        'input-formula': 'string',
        json: 'string',
        number: 'number',
        slider: 'number',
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
      function J(e) {
        return L[e] || e;
      }
      function K(e, t) {
        L[e]
          ? console.warn(
              '当前已经存在' + e + '(' + L[e] + ')，暂时不支持覆盖。',
            )
          : (L[e] = t);
      }
      function M(e, t) {
        var r = t || {};
        return (
          x(e) &&
            'object' === J(e.type) &&
            e.properties &&
            (e.propertyOrder ? e.propertyOrder : Object.keys(e.properties)).map(
              function (t) {
                var i = e.properties[t];
                r = $(i, r);
              },
            ),
          r
        );
      }
      function $(e, t) {
        var r = !t,
          i = t || {};
        if (e && '{}' !== JSON.stringify(e)) {
          var n = e.type;
          'object' === n || 'func' === n || 'style' === n || 'data' === n
            ? (!r && i.object ? (i.object += 1) : r || (i.object = 1),
              (i = M(e, i)))
            : 'array' === n
              ? (!r && i.array ? (i.array += 1) : r || (i.array = 1),
                (i = M((e = e.items), i)))
              : !r && i[n]
                ? (i[n] += 1)
                : r || (i[n] = 1);
        }
        return i;
      }
      var B = require('lodash/clone'),
        z = e.n(B),
        _ = require('lodash/isPlainObject'),
        H = e.n(_);
      function W(e, t) {
        var r =
          ('undefined' != typeof Symbol && e[Symbol.iterator]) ||
          e['@@iterator'];
        if (r) return (r = r.call(e)).next.bind(r);
        if (
          Array.isArray(e) ||
          (r = (function (e, t) {
            if (e) {
              if ('string' == typeof e) return Z(e, t);
              var r = {}.toString.call(e).slice(8, -1);
              return (
                'Object' === r && e.constructor && (r = e.constructor.name),
                'Map' === r || 'Set' === r
                  ? Array.from(e)
                  : 'Arguments' === r ||
                      /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
                    ? Z(e, t)
                    : void 0
              );
            }
          })(e)) ||
          (t && e && 'number' == typeof e.length)
        ) {
          r && (e = r);
          var i = 0;
          return function () {
            return i >= e.length ? { done: !0 } : { done: !1, value: e[i++] };
          };
        }
        throw new TypeError(
          'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
        );
      }
      function Z(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, i = Array(t); r < t; r++) i[r] = e[r];
        return i;
      }
      function G(e) {
        var t = new WeakMap(),
          r = [];
        function i(e) {
          if (!e || 'object' != typeof e) return e;
          if (t.has(e)) return t.get(e);
          if (!Array.isArray(e) && !H()(e)) return D(e);
          var i = z()(e);
          return (t.set(e, i), r.push(e), i);
        }
        for (var n = i(e); r.length;)
          for (
            var a, o = r.pop(), l = t.get(o), u = W(Reflect.ownKeys(l));
            !(a = u()).done;
          ) {
            var p = a.value,
              s = l[p];
            s && 'object' == typeof s && (l[p] = i(s));
          }
        return n;
      }
      function V(e) {
        var t = G(e);
        if (
          (!t.title && t.description && (t.title = t.description),
          t.type || (t.type = t.format),
          ('quantity' !== t.type &&
            'array' !== t.type &&
            'datasource' !== t.type &&
            'event' !== t.type &&
            'object' !== t.type) ||
            !N(t.default) ||
            delete t.default,
          'radio' === t.type &&
            ((t.type = 'string'),
            t.enum &&
              t.enumextra &&
              ((t.items = {
                type: 'string',
                enum: D(t.enum),
                enumextra: D(t.enumextra),
              }),
              delete t.enum,
              delete t.enumextra)),
          'quantity' === t.type)
        ) {
          var r = t.properties,
            i = D(p.quantity);
          if (r.quantity && x(r.quantity) && r.quantity.default) {
            var n = r.quantity.default;
            i.properties.quantity.default = 'percent' === n ? '%' : n;
          }
          t = i;
        }
        if ('datasource' === t.type) {
          var a = t.properties,
            o = a.type && a.type.default,
            l = a.data && a.data.default,
            u = a.filter && a.filter.default;
          ('local' === o
            ? ((t = D(d.local)).properties.data.default = l ? D(l) : '{}')
            : ((t = D(d.remote)).properties.data.default = l
                ? D(l)
                : 'http://xxx'),
            (t.properties.filter.default = u ? D(u) : '() => {}'));
        }
        if ('event' === t.type) {
          var c = t.properties,
            f = c.type && c.type.default;
          if ('in' === f || 'on' === f) {
            var y = (c.filter && c.filter.default) || '() => {}';
            ((t = D(s.on)),
              c.actionFunc &&
                x(c.actionFunc) &&
                (t.properties.actionFunc.default =
                  c.actionFunc.default || D(y)));
          } else {
            var m = (c.filter && c.filter.default) || '{}';
            ((t = D(s.emit)),
              c.eventData &&
                x(c.eventData) &&
                (t.properties.eventData.default = c.eventData.default || D(m)));
          }
        }
        return (X(t, !0), t);
      }
      function Q(e) {
        var t = G(e);
        return (X(t, !1), t);
      }
      function X(e, t) {
        for (var r = [e], i = new Set(); r.length;) {
          var n = r.pop();
          if (!i.has(n)) {
            i.add(n);
            var a = t && n === e;
            if ((a || Y(n), n.properties)) {
              n.propertyOrder || (n.propertyOrder = Object.keys(n.properties));
              for (var o, l = W(n.propertyOrder); !(o = l()).done;) {
                var u = o.value;
                r.push(n.properties[u]);
              }
            }
            (a || 'array' === n.type) && n.items && r.push(n.items);
          }
        }
      }
      function Y(e) {
        (e.required || delete e.required,
          ('quantity' !== e.type &&
            'array' !== e.type &&
            'datasource' !== e.type &&
            'event' !== e.type &&
            'object' !== e.type) ||
            !N(e.default) ||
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
      var ee = require('@babel/runtime/helpers/extends'),
        te = e.n(ee);
      function re(e) {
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
      function ie(e) {
        var t = !1,
          r = e.lastUpdateTime,
          i = new Date('2024-10-05T00:01:00.691Z').getTime();
        return (r && new Date(r).getTime() >= i && (t = !0), t);
      }
      function ne(e) {
        var t = !1,
          r = J(e.type),
          i = void 0 === e.isContainer || e.isContainer;
        return ('object' === r && i && (t = !0), t);
      }
      function ae(e) {
        var t = !0;
        return (
          'object' === e.type && e.propertyOrder && e.properties
            ? e.propertyOrder.map(function (r) {
                var i = e.properties[r];
                ('object' === e.type && i.propertyOrder && i.properties) ||
                  (t = !1);
              })
            : (t = !1),
          t
        );
      }
      function oe(e, t) {
        var r = e.split('-'),
          i = t.split('-');
        return (r.pop(), i.pop(), r.join('-') === i.join('-'));
      }
      function le(e, t) {
        for (
          var r = e.split('-'),
            i = t.split('-'),
            n = 'before',
            a = 0,
            o = (r.length > i.length ? i : r).length;
          a < o;
          a += 1
        )
          Number(r[a]) > Number(i[a]) && (n = 'after');
        return n;
      }
      function ue(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()];
        return (t.pop(), t.join('-'));
      }
      function pe(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()],
          r = t.pop(),
          i = Number(r) + 1;
        return (t.push('' + i), t.join('-'));
      }
      function se(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()],
          r = t.pop() || '';
        return [t.join('-'), r];
      }
      function de(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()],
          r = t.pop();
        return (t.push(Number(r) - 1), t.join('-'));
      }
      function ce(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()],
          r = t.pop();
        return (t.push(Number(r) + 1), t.join('-'));
      }
      function fe(e, t) {
        var r = '',
          i = !1;
        if (!1 !== e.defaultActiveFirstOption && e.defaultActiveFirstOption)
          return (
            e.options && e.options[0] && ((r = e.options[0].value), (i = !0)),
            (t || e.multiple) && (r = i ? [r] : []),
            r
          );
      }
      var ye = [
          {
            key: 'fontSize',
            label: '字号',
            kind: 'length',
            placeholder: '例如 14 或 14px',
          },
          {
            key: 'fontWeight',
            label: '字重',
            kind: 'select',
            options: [
              { label: '常规', value: 'normal' },
              { label: '粗体', value: 'bold' },
            ].concat(
              [100, 200, 300, 400, 500, 600, 700, 800, 900].map(function (e) {
                return { label: String(e), value: e };
              }),
            ),
          },
          { key: 'color', label: '文字颜色', kind: 'color' },
          {
            key: 'textAlign',
            label: '对齐',
            kind: 'select',
            options: [
              { label: '左对齐', value: 'left' },
              { label: '居中', value: 'center' },
              { label: '右对齐', value: 'right' },
              { label: '两端对齐', value: 'justify' },
            ],
          },
          { key: 'fontFamily', label: '字体族', kind: 'text' },
          { key: 'lineHeight', label: '行高', kind: 'length' },
          { key: 'fontStyle', label: '斜体', kind: 'text' },
          { key: 'textDecoration', label: '文字装饰', kind: 'text' },
          { key: 'verticalAlign', label: '垂直对齐', kind: 'text' },
        ],
        me = ye.map(function (e) {
          return e.key;
        });
      function be(e) {
        return (
          !0 === e.bindToParent &&
          ('date-range' === e.type ||
            ('border' === e.type && 'theme' !== e.borderMode) ||
            ('background-shadow' === e.type && 'chart' === e.styleMode))
        );
      }
      function ve(e, t) {
        var r,
          i,
          n,
          a,
          o,
          l,
          u,
          p = void 0,
          s = t;
        N(s) &&
          N(e.default) &&
          (typeof s != typeof e.default ||
            ((l = s),
            (u = e.default),
            x(l) + '-' + h(l) != x(u) + '-' + h(u))) &&
          (s = void 0);
        var d = N(s) ? s : e.default;
        switch (e.type) {
          case 'input-formula':
            p =
              'string' == typeof t
                ? t
                : 'string' == typeof e.default
                  ? e.default
                  : '';
            break;
          case 'select':
          case 'radio':
            p = null != d ? d : fe(e);
            break;
          case 'checkboxes':
            p = null != d ? d : fe(e, !0);
            break;
          case 'color':
            (('#fff' !== d && '#FFF' !== d) || (d = '#ffffff'),
              (p = N(d) ? d : '#ffffff'));
            break;
          case 'boolean':
            p = !!N(d) && d;
            break;
          case 'border-radius':
            var c = null != t ? t : e.default;
            return x(c)
              ? D(c)
              : 'string' == typeof c || Number.isFinite(c)
                ? c
                : 0;
          case 'slider':
            return 'number' == typeof t && Number.isFinite(t)
              ? t
              : null !==
                    (r =
                      null !== (i = e.default) && void 0 !== i
                        ? i
                        : e.minimum) && void 0 !== r
                ? r
                : 0;
          case 'number':
            p = N(d) ? d : void 0;
            break;
          case 'quantity':
            var f =
                (null === (n = e.properties) ||
                void 0 === n ||
                null === (n = n.quantity) ||
                void 0 === n
                  ? void 0
                  : n.default) || 'px',
              y =
                null !==
                  (a =
                    null === (o = e.properties) ||
                    void 0 === o ||
                    null === (o = o.unit) ||
                    void 0 === o
                      ? void 0
                      : o.default) && void 0 !== a
                  ? a
                  : '';
            p = N(d) ? d : '' + y + f;
            break;
          case 'json':
            var m = '';
            if (x(d) || h(d)) m = d;
            else if (k(d) || '' === d) m = {};
            else
              try {
                m = JSON.parse(d);
              } catch (e) {
                m = {};
              }
            p = m;
            break;
          default:
            p =
              'input' === e.type && '0' === e.default
                ? d || e.default
                : N(d)
                  ? d
                  : void 0;
        }
        return p;
      }
      function ge(e, t) {
        var r = {},
          i = e.type;
        if (x(e) && 'object' === J(e.type)) {
          var n = e,
            l = t;
          N(l) &&
            ((N(n.default) && typeof l != typeof e.default) || !x(l)) &&
            (l = void 0);
          var u = N(l) ? l : n.default;
          if ('flex-style' === i)
            return te()(
              {},
              a.default,
              x(n.default) ? D(n.default) : {},
              x(l) ? D(l) : {},
            );
          if (
            'date-range' === i ||
            'text-style' === i ||
            'border' === i ||
            'background-shadow' === i
          )
            return x(u) ? D(u) : {};
          if ('dynamic-data' === i)
            ((r = D(o)),
              u &&
                x(u) &&
                '{}' !== JSON.stringify(u) &&
                (r = Object.assign(r, u)));
          else if ('datasource' === i)
            n.properties &&
            n.properties.type &&
            n.properties.type.default &&
            'local' === n.properties.type.default
              ? ((r = { data: '{}', filter: '() => {}' }),
                u && u.data && (r.data = u.data),
                u && u.filter && (r.filter = u.filter),
                'http://xxx' === r.data && (r.data = '{}'))
              : ((r = { data: 'http://xxx', filter: '() => {}' }),
                u && u.data && (r.data = u.data),
                u && u.filter && (r.filter = u.filter),
                '{}' === r.data && (r.data = 'http://xxx'));
          else if ('event' === i)
            n.properties &&
            n.properties.type &&
            n.properties.type.default &&
            'emit' === n.properties.type.default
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
                  u && u.actionFunc && (r.actionFunc = u.actionFunc));
          else if (
            !1 === e.isContainer &&
            u &&
            x(u) &&
            '{}' !== JSON.stringify(u)
          )
            r = Object.assign(r, u);
          else if (void 0 === l && n.default && x(n.default)) r = n.default;
          else if (e.properties) {
            var p = [];
            ((p = e.propertyOrder
              ? e.propertyOrder
              : Object.keys(e.properties)),
              x(u) &&
                p.some(function (t) {
                  return be(e.properties[t]);
                }) &&
                (r = D(u)),
              p.map(function (i) {
                var n = e.properties[i];
                if (!be(n)) {
                  var a = t && t[i];
                  switch (J(n.type)) {
                    case 'array':
                      r[i] = he(n, a);
                      break;
                    case 'object':
                      r[i] = ge(n, a);
                      break;
                    default:
                      r[i] = ve(n, a);
                  }
                }
              }));
          }
        }
        return r;
      }
      function he(e, t) {
        var r = [];
        if (e && 'array' === J(e.type)) {
          var i = t;
          N(i) &&
            ((N(e.default) && typeof i != typeof e.default) || !h(i)) &&
            (i = void 0);
          var n = N(i) ? i : e.default;
          if ('array' === J(e.type))
            if (h(n))
              n.map(function (t) {
                r.push(je(e.items || { type: 'object' }, t));
              });
            else if (n) r = n;
            else {
              var a = je(e.items || { type: 'object' }, n);
              r.push(a);
            }
          else r = N(n) ? n : [];
        }
        return r;
      }
      function je(e, t) {
        return 'object' === J(e.type)
          ? ge(e, t)
          : 'array' === J(e.type)
            ? he(e, t)
            : ve(e, t);
      }
      var xe = p;
      function Oe(e, t) {
        var r = t || 'data';
        return (
          e.split('-').map(function (e) {
            r = /^\d+$/.test(e) ? r + '[' + e + ']' : r + '.' + e;
          }),
          r
        );
      }
      function Se(e, t) {
        var r = [];
        return (
          x(e)
            ? Object.keys(e).map(function (i) {
                var n = e[i],
                  a = t ? t + '-' + i : i;
                x(n) || h(n)
                  ? r.push({ title: i, value: a, key: a, children: Se(n, a) })
                  : r.push({ title: i, value: a, key: a });
              })
            : h(e) &&
              e.map(function (e, i) {
                var n = i.toString(),
                  a = t ? t + '-' + i : n;
                x(e) || h(e)
                  ? r.push({ title: n, value: a, key: a, children: Se(e, a) })
                  : r.push({ title: n, value: a, key: a });
              }),
          r
        );
      }
      function ke(e) {
        var t = e.split('-');
        return (t.pop(), t.join('-'));
      }
      function qe(e) {
        var t = e.split('-'),
          r = t.pop() || '';
        return [t.join('-'), r];
      }
      var Te = [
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
