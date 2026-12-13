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
            return c;
          },
          EventTypeDataList: function () {
            return s;
          },
          KeyWordList: function () {
            return Ke;
          },
          TypeDataList: function () {
            return p;
          },
          dataRoute2dataPath: function () {
            return Le;
          },
          defaultReportTextFields: function () {
            return De;
          },
          editsParentStyle: function () {
            return Ce;
          },
          getCurPosition: function () {
            return B;
          },
          getDefaultOptionVal: function () {
            return V;
          },
          getExpectType: function () {
            return P;
          },
          getInputTableKey: function () {
            return ve;
          },
          getJsonDataByKeyRoute: function () {
            return D;
          },
          getNextIndexRoute: function () {
            return K;
          },
          getParentIndexRoute: function () {
            return J;
          },
          getParentIndexRoute_CurIndex: function () {
            return z;
          },
          getParentKeyRoute: function () {
            return Be;
          },
          getParentKeyRoute_CurKey: function () {
            return Je;
          },
          getSchemaByIndexRoute: function () {
            return C;
          },
          getSchemaByKeyRoute: function () {
            return G;
          },
          getSchemaVariables: function () {
            return W;
          },
          hasProperties: function () {
            return F;
          },
          indexRoute2keyRoute: function () {
            return Z;
          },
          inputTableValue: function () {
            return me;
          },
          isArray: function () {
            return h;
          },
          isBoolean: function () {
            return v;
          },
          isColor: function () {
            return S;
          },
          isContainerSchema: function () {
            return $;
          },
          isDateStr: function () {
            return m;
          },
          isDateTimeStr: function () {
            return b;
          },
          isEmptySchema: function () {
            return I;
          },
          isEqual: function () {
            return w;
          },
          isEqualByIdT: function () {
            return R;
          },
          isFunction: function () {
            return k;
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
            return M;
          },
          isSelect: function () {
            return j;
          },
          isString: function () {
            return f;
          },
          isStructuredSchema: function () {
            return L;
          },
          isTimeStr: function () {
            return g;
          },
          isURL: function () {
            return d;
          },
          json2schema: function () {
            return X;
          },
          json2treeData: function () {
            return Me;
          },
          keyRoute2indexRoute: function () {
            return Q;
          },
          metaElemAnalyzer: function () {
            return ee;
          },
          moveBackward: function () {
            return H;
          },
          moveForward: function () {
            return _;
          },
          objClone: function () {
            return A;
          },
          oldSchemaToNewSchema: function () {
            return pe;
          },
          oldSchemaToNewSchemaV1: function () {
            return ue;
          },
          readThemeBorder: function () {
            return Re;
          },
          registerExpectType: function () {
            return U;
          },
          reportTextFields: function () {
            return Ne;
          },
          schema2json: function () {
            return Ie;
          },
          schemaMetaList: function () {
            return $e;
          },
          themeBorderValue: function () {
            return Fe;
          },
          truncate: function () {
            return N;
          },
          urlParse: function () {
            return T;
          },
          urlStringify: function () {
            return q;
          },
        }));
      var r = require('lodash'),
        n = require('qs'),
        i = e.n(n),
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
          'input-table': {
            type: 'input-table',
            title: '表格选择',
            columns: [
              { name: 'key', label: 'API字段' },
              { name: 'label', label: '字段类型' },
            ],
            options: [
              { key: 'value', value: 123, label: '数字' },
              { key: 'name', value: 'name', label: '文本' },
            ],
            multiple: !1,
            showSearch: !0,
            allowClear: !0,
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
        c = {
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
      function d(e) {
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
      function v(e) {
        return 'Boolean' === Object.prototype.toString.call(e).slice(8, -1);
      }
      function m(e) {
        return /^\d{4}-\d{2}-\d{2}$/.test(e);
      }
      function b(e) {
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
      function T() {
        var e = {};
        return (
          location.search && (e = i().parse(location.search.substring(1))),
          e
        );
      }
      function q(e) {
        var t = '';
        return (e && (t = i().stringify(e)), t);
      }
      function A(e) {
        return (0, r.cloneDeep)(e);
      }
      function w(e, t) {
        if ((F(e) && !F(t)) || (!F(e) && F(t)) || typeof e != typeof t)
          return !1;
        if (x(e) && (e.id !== t.id || e.lastUpdateTime !== t.lastUpdateTime))
          return !1;
        var n = new Date().getTime();
        return (
          !!(
            x(e) &&
            e.lastUpdateTime &&
            e.lastUpdateTime === t.lastUpdateTime &&
            n - e.lastUpdateTime < 500
          ) || (0, r.isEqual)(e, t)
        );
      }
      function R(e, t) {
        if ((F(e) && !F(t)) || (!F(e) && F(t)) || typeof e != typeof t)
          return !1;
        if (x(e) && (e.id !== t.id || e.lastUpdateTime !== t.lastUpdateTime))
          return !1;
        var n = new Date().getTime();
        return (
          !!(
            x(e) &&
            e.lastUpdateTime &&
            e.lastUpdateTime === t.lastUpdateTime &&
            n - e.lastUpdateTime < 500
          ) ||
          !(
            !x(e) ||
            !(
              (F(e.id) && e.id === t.id) ||
              (F(e.lastUpdateTime) && e.lastUpdateTime === t.lastUpdateTime)
            )
          ) ||
          (0, r.isEqual)(e, t)
        );
      }
      function F(e) {
        var t = !1;
        return (null != e && (t = !0), t);
      }
      function N(e, t) {
        return (0, r.truncate)(e, t);
      }
      function D(e, t, r) {
        var n = t;
        if (e)
          for (var i = e.split('-'), a = 0, o = i.length; a < o; a++) {
            var l = i[a];
            l && (n = n && n[l]);
          }
        return r
          ? e
            ? null !== n && 'object' == typeof n
              ? A([n])[0]
              : n
            : A(n)
          : n;
      }
      function C(e, t, r) {
        var n = t;
        if ((r && (n = A(t)), e))
          for (
            var i = 'string' == typeof e ? e.split('-') : [e.toString()],
              a = 0,
              o = i.length;
            a < o;
            a++
          ) {
            var l = i[a];
            if (
              '0' !== l ||
              ('array' !== n.type &&
                'radio' !== n.type &&
                'select' !== n.type &&
                'checkboxes' !== n.type) ||
              (!n.options && !n.items)
            ) {
              if (l) {
                var u = '0';
                (n.propertyOrder
                  ? (u = n.propertyOrder[l])
                  : n.properties && (u = Object.keys(n.properties)[Number(l)]),
                  (n = n.properties[u]));
              }
            } else n = n.options || n.items;
          }
        return n;
      }
      var E = {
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
        'background-style': 'object',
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
      function P(e) {
        return E[e] || e;
      }
      function U(e, t) {
        E[e]
          ? console.warn(
              '当前已经存在' + e + '(' + E[e] + ')，暂时不支持覆盖。',
            )
          : (E[e] = t);
      }
      function I(e) {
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
      function $(e) {
        var t = !1,
          r = P(e.type),
          n = void 0 === e.isContainer || e.isContainer;
        return ('object' === r && n && (t = !0), t);
      }
      function L(e) {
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
      function M(e, t) {
        var r = e.split('-'),
          n = t.split('-');
        return (r.pop(), n.pop(), r.join('-') === n.join('-'));
      }
      function B(e, t) {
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
      function J(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()];
        return (t.pop(), t.join('-'));
      }
      function K(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()],
          r = t.pop(),
          n = Number(r) + 1;
        return (t.push('' + n), t.join('-'));
      }
      function z(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()],
          r = t.pop() || '';
        return [t.join('-'), r];
      }
      function _(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()],
          r = t.pop();
        return (t.push(Number(r) - 1), t.join('-'));
      }
      function H(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()],
          r = t.pop();
        return (t.push(Number(r) + 1), t.join('-'));
      }
      function V(e, t) {
        var r = '',
          n = !1;
        if (!1 !== e.defaultActiveFirstOption && e.defaultActiveFirstOption)
          return (
            e.options && e.options[0] && ((r = e.options[0].value), (n = !0)),
            (t || e.multiple) && (r = n ? [r] : []),
            r
          );
      }
      function W(e, t, r) {
        if (
          (void 0 === t && (t = ''), void 0 === r && (r = {}), !e || '' === t)
        )
          return [];
        var n = z(t),
          i = n[0],
          a = n[1],
          o = C(i, e),
          l = null == o ? void 0 : o.properties;
        if (!l || 'array' === o.type) return [];
        var u = Array.isArray(o.propertyOrder)
            ? o.propertyOrder
            : Object.keys(l),
          p = u[Number(a)];
        return Array.from(new Set([].concat(u.slice(), Object.keys(l))))
          .filter(function (e) {
            return (
              (r.includeSelf || e !== p) &&
              Object.prototype.hasOwnProperty.call(l, e) &&
              l[e]
            );
          })
          .map(function (e) {
            var t,
              n,
              i = l[e];
            return {
              label: i.title || e,
              value: e,
              tag:
                e === p
                  ? 'self'
                  : (null === (t = (n = r).getTypeLabel) || void 0 === t
                      ? void 0
                      : t.call(n, i.type)) || i.type,
            };
          });
      }
      function G(e, t, r) {
        var n = t;
        if ((r && (n = A(t)), e && n))
          for (var i = e.split('-'), a = 0, o = i.length; a < o; a++) {
            var l = i[a];
            l && n.properties && (n = n.properties[l]);
          }
        return n;
      }
      function Z(e, t) {
        for (
          var r = t,
            n = '',
            i = 'string' == typeof e ? e.split('-') : [e.toString()],
            a = 0,
            o = i.length;
          a < o;
          a++
        ) {
          var l = i[a];
          if ('0' === l && r.items)
            ((r = r.items), (n = n ? n + '-items' : 'items'));
          else if ('0' === l && r.options)
            ((r = r.options), (n = n ? n + '-options' : 'options'));
          else if (l) {
            var u = '0';
            (r.propertyOrder
              ? (u = r.propertyOrder[l])
              : r.properties && (u = Object.keys(r.properties)[Number(l)]),
              (r = r.properties[u]),
              (n = n ? n + '-' + u : u));
          }
        }
        return n;
      }
      function Q(e, t) {
        for (
          var r = t, n = '', i = e.split('-'), a = 0, o = i.length;
          a < o;
          a++
        ) {
          var l = i[a];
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
              (n = n ? n + '-' + u : u.toString()));
          }
        }
        return n;
      }
      function X(e) {
        var t;
        return (
          (t =
            e && x(e)
              ? (function (e) {
                  var t = {};
                  if (x(e)) {
                    var r = Object.keys(e);
                    e.data && e.filter && 2 === r.length
                      ? (t = h(e.data) || x(e.data) ? A(c.local) : A(c.remote))
                      : e.trigger && e.eventData && 2 === r.length
                        ? (t = A(s.emit))
                        : e.register && e.actionFunc && 2 === r.length
                          ? (t = A(s.on))
                          : e.quantity && O(e.quantity) && 2 === r.length
                            ? (t = A(p.quantity))
                            : ((t = A(p['empty-object'])),
                              Object.keys(e).map(function (r) {
                                var n = e[r];
                                t.properties[r] = X(n);
                              }));
                  }
                  return t;
                })(e)
              : e && h(e)
                ? (function (e) {
                    if (e.length && j(e)) {
                      var t = A(p.select);
                      return (
                        (t.multiple = !0),
                        (t.options = Array.from(new Set(e), function (e) {
                          return { label: e, value: e };
                        })),
                        t
                      );
                    }
                    var r = A(p['empty-array']);
                    if (e.length) {
                      var n = X(e[0]);
                      'object' === n.type
                        ? (r.items.properties = n.properties)
                        : (r.items = n);
                    }
                    return r;
                  })(e)
                : (function (e) {
                    var t = '';
                    if (v(e)) t = A(p.boolean);
                    else if (y(e)) t = A(p.number);
                    else if (d(e)) t = A(p.url);
                    else if (m(e)) t = A(p.date);
                    else if (b(e)) t = A(p['date-time']);
                    else if (g(e)) t = A(p.time);
                    else if (S(e)) t = A(p.color);
                    else
                      try {
                        t = y(JSON.parse(e)) ? A(p.input) : A(p.json);
                      } catch (r) {
                        t = e && e.length > 30 ? A(p.textarea) : A(p.input);
                      }
                    return t;
                  })(e)),
          t
        );
      }
      function Y(e, t) {
        var r = t || {};
        return (
          x(e) &&
            'object' === P(e.type) &&
            e.properties &&
            (e.propertyOrder ? e.propertyOrder : Object.keys(e.properties)).map(
              function (t) {
                var n = e.properties[t];
                r = ee(n, r);
              },
            ),
          r
        );
      }
      function ee(e, t) {
        var r = !t,
          n = t || {};
        if (e && '{}' !== JSON.stringify(e)) {
          var i = e.type;
          'object' === i || 'func' === i || 'style' === i || 'data' === i
            ? (!r && n.object ? (n.object += 1) : r || (n.object = 1),
              (n = Y(e, n)))
            : 'array' === i
              ? (!r && n.array ? (n.array += 1) : r || (n.array = 1),
                (n = Y((e = e.items), n)))
              : !r && n[i]
                ? (n[i] += 1)
                : r || (n[i] = 1);
        }
        return n;
      }
      var te = require('lodash/clone'),
        re = e.n(te),
        ne = require('lodash/isPlainObject'),
        ie = e.n(ne);
      function ae(e, t) {
        var r =
          ('undefined' != typeof Symbol && e[Symbol.iterator]) ||
          e['@@iterator'];
        if (r) return (r = r.call(e)).next.bind(r);
        if (
          Array.isArray(e) ||
          (r = (function (e, t) {
            if (e) {
              if ('string' == typeof e) return oe(e, t);
              var r = {}.toString.call(e).slice(8, -1);
              return (
                'Object' === r && e.constructor && (r = e.constructor.name),
                'Map' === r || 'Set' === r
                  ? Array.from(e)
                  : 'Arguments' === r ||
                      /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
                    ? oe(e, t)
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
      function oe(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
        return n;
      }
      function le(e) {
        var t = new WeakMap(),
          r = [];
        function n(e) {
          if (!e || 'object' != typeof e) return e;
          if (t.has(e)) return t.get(e);
          if (!Array.isArray(e) && !ie()(e)) return A(e);
          var n = re()(e);
          return (t.set(e, n), r.push(e), n);
        }
        for (var i = n(e); r.length;)
          for (
            var a, o = r.pop(), l = t.get(o), u = ae(Reflect.ownKeys(l));
            !(a = u()).done;
          ) {
            var p = a.value,
              s = l[p];
            s && 'object' == typeof s && (l[p] = n(s));
          }
        return i;
      }
      function ue(e) {
        var t = le(e);
        if (
          (!t.title && t.description && (t.title = t.description),
          t.type || (t.type = t.format),
          ('quantity' !== t.type &&
            'array' !== t.type &&
            'datasource' !== t.type &&
            'event' !== t.type &&
            'object' !== t.type) ||
            !F(t.default) ||
            delete t.default,
          'radio' === t.type &&
            ((t.type = 'string'),
            t.enum &&
              t.enumextra &&
              ((t.items = {
                type: 'string',
                enum: A(t.enum),
                enumextra: A(t.enumextra),
              }),
              delete t.enum,
              delete t.enumextra)),
          'quantity' === t.type)
        ) {
          var r = t.properties,
            n = A(p.quantity);
          if (r.quantity && x(r.quantity) && r.quantity.default) {
            var i = r.quantity.default;
            n.properties.quantity.default = 'percent' === i ? '%' : i;
          }
          t = n;
        }
        if ('datasource' === t.type) {
          var a = t.properties,
            o = a.type && a.type.default,
            l = a.data && a.data.default,
            u = a.filter && a.filter.default;
          ('local' === o
            ? ((t = A(c.local)).properties.data.default = l ? A(l) : '{}')
            : ((t = A(c.remote)).properties.data.default = l
                ? A(l)
                : 'http://xxx'),
            (t.properties.filter.default = u ? A(u) : '() => {}'));
        }
        if ('event' === t.type) {
          var d = t.properties,
            f = d.type && d.type.default;
          if ('in' === f || 'on' === f) {
            var y = (d.filter && d.filter.default) || '() => {}';
            ((t = A(s.on)),
              d.actionFunc &&
                x(d.actionFunc) &&
                (t.properties.actionFunc.default =
                  d.actionFunc.default || A(y)));
          } else {
            var v = (d.filter && d.filter.default) || '{}';
            ((t = A(s.emit)),
              d.eventData &&
                x(d.eventData) &&
                (t.properties.eventData.default = d.eventData.default || A(v)));
          }
        }
        return (se(t, !0), t);
      }
      function pe(e) {
        var t = le(e);
        return (se(t, !1), t);
      }
      function se(e, t) {
        for (var r = [e], n = new Set(); r.length;) {
          var i = r.pop();
          if (!n.has(i)) {
            n.add(i);
            var a = t && i === e;
            if ((a || ce(i), i.properties)) {
              i.propertyOrder || (i.propertyOrder = Object.keys(i.properties));
              for (var o, l = ae(i.propertyOrder); !(o = l()).done;) {
                var u = o.value;
                r.push(i.properties[u]);
              }
            }
            (a || 'array' === i.type) && i.items && r.push(i.items);
          }
        }
      }
      function ce(e) {
        (e.required || delete e.required,
          ('quantity' !== e.type &&
            'array' !== e.type &&
            'datasource' !== e.type &&
            'event' !== e.type &&
            'object' !== e.type) ||
            !F(e.default) ||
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
      var de = require('@babel/runtime/helpers/extends'),
        fe = e.n(de);
      function ye(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
        return n;
      }
      function ve(e) {
        if (e && 'object' == typeof e && !Array.isArray(e))
          for (var t = 0, r = ['key', 'value', 'label']; t < r.length; t++) {
            var n = e[r[t]];
            if (
              ('string' == typeof n && '' !== n.trim()) ||
              'boolean' == typeof n ||
              Number.isFinite(n)
            )
              return n;
          }
      }
      function me(e, t) {
        var r = !0 === e.multiple,
          n =
            t && 'object' == typeof t && !Array.isArray(t) && void 0 === ve(t)
              ? e.default
              : null != t
                ? t
                : e.default;
        if (null == n) return r ? [] : void 0;
        for (
          var i,
            a,
            o = new Map(),
            l = function () {
              var t = a.value;
              if (null == t || '' === t) return 0;
              var n = t;
              if ('object' != typeof t) {
                var i = e.valueField || 'value';
                n = (Array.isArray(e.options) &&
                  e.options.find(function (e) {
                    return (null == e ? void 0 : e[i]) === t;
                  })) || { value: t };
              }
              var l = ve(n);
              return void 0 === l || o.has(l)
                ? 0
                : r
                  ? void o.set(l, n)
                  : { v: A(n) };
            },
            u = (function (e, t) {
              var r =
                ('undefined' != typeof Symbol && e[Symbol.iterator]) ||
                e['@@iterator'];
              if (r) return (r = r.call(e)).next.bind(r);
              if (
                Array.isArray(e) ||
                (r = (function (e, t) {
                  if (e) {
                    if ('string' == typeof e) return ye(e, t);
                    var r = {}.toString.call(e).slice(8, -1);
                    return (
                      'Object' === r &&
                        e.constructor &&
                        (r = e.constructor.name),
                      'Map' === r || 'Set' === r
                        ? Array.from(e)
                        : 'Arguments' === r ||
                            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
                          ? ye(e, t)
                          : void 0
                    );
                  }
                })(e)) ||
                (t && e && 'number' == typeof e.length)
              ) {
                r && (e = r);
                var n = 0;
                return function () {
                  return n >= e.length
                    ? { done: !0 }
                    : { done: !1, value: e[n++] };
                };
              }
              throw new TypeError(
                'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
              );
            })(Array.isArray(n) ? n : [n]);
          !(a = u()).done;
        )
          if (0 !== (i = l()) && i) return i.v;
        return r ? A(Array.from(o.values())) : '';
      }
      function be(e, t) {
        var r =
          ('undefined' != typeof Symbol && e[Symbol.iterator]) ||
          e['@@iterator'];
        if (r) return (r = r.call(e)).next.bind(r);
        if (
          Array.isArray(e) ||
          (r = (function (e, t) {
            if (e) {
              if ('string' == typeof e) return ge(e, t);
              var r = {}.toString.call(e).slice(8, -1);
              return (
                'Object' === r && e.constructor && (r = e.constructor.name),
                'Map' === r || 'Set' === r
                  ? Array.from(e)
                  : 'Arguments' === r ||
                      /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
                    ? ge(e, t)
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
      function ge(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
        return n;
      }
      var he = ['top', 'right', 'bottom', 'left'],
        je = ['width', 'style', 'color'],
        xe =
          /^border(?:-?(top|right|bottom|left))?(?:-?(width|style|color))?$/i,
        Oe =
          /^(none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i,
        Se = /^(?:[+.\d]|thin$|medium$|thick$|(?:calc|min|max|clamp)\()/i;
      function ke(e) {
        return e[0].toUpperCase() + e.slice(1);
      }
      function Te(e) {
        for (
          var t = String(null != e ? e : '').trim(),
            r = [],
            n = 0,
            i = 0,
            a = 0;
          a < t.length;
          a++
        )
          ('(' === t[a] && n++,
            ')' === t[a] && n--,
            !n &&
              /\s/.test(t[a]) &&
              (a > i && r.push(t.slice(i, a)), (i = a + 1)));
        return (i < t.length && r.push(t.slice(i)), r);
      }
      function qe(e) {
        var t = {},
          r = Te(e);
        return (
          r.forEach(function (e, n) {
            var i = 3 === r.length && 0 === n && /^var\(/i.test(e);
            Oe.test(e)
              ? (t.style = e)
              : Se.test(e) || i
                ? (t.width = Ae('width', e))
                : (t.color = e);
          }),
          t
        );
      }
      function Ae(e, t) {
        var r = String(null != t ? t : '').trim();
        return 'width' === e && /^(?:\d+\.?\d*|\.\d+)$/.test(r) && Number(r)
          ? r + 'px'
          : r || void 0;
      }
      function we(e) {
        for (
          var t = fe()({}, e),
            r = he.map(function () {
              return {};
            }),
            n = function () {
              var e,
                n,
                o = a[i],
                l = o[0],
                u = o[1],
                p = xe.exec(l);
              if (!p) return 1;
              delete t[l];
              var s =
                  null === (e = p[1]) || void 0 === e
                    ? void 0
                    : e.toLowerCase(),
                c =
                  null === (n = p[2]) || void 0 === n
                    ? void 0
                    : n.toLowerCase();
              if (c)
                if (s) {
                  var d = he.findIndex(function (e) {
                    return e === s;
                  });
                  r[d][c] = Ae(c, u);
                } else {
                  var f = Te(u),
                    y = f[0],
                    v = f[1],
                    m = void 0 === v ? y : v,
                    b = f[2],
                    g = void 0 === b ? y : b,
                    h = f[3];
                  [y, m, g, void 0 === h ? m : h].forEach(function (e, t) {
                    r[t][c] = Ae(c, e);
                  });
                }
              else {
                var j = qe(u);
                he.forEach(function (e, t) {
                  (s && e !== s) || (r[t] = fe()({}, j));
                });
              }
            },
            i = 0,
            a = Object.entries(t);
          i < a.length;
          i++
        )
          n();
        return { edges: r, rest: t };
      }
      function Re(e, t) {
        var r = we(e).edges;
        if ('all' !== t) return r[he.indexOf(t)];
        for (
          var n,
            i = {},
            a = function () {
              var e = n.value;
              r.every(function (t) {
                return t[e] === r[0][e];
              }) && (i[e] = r[0][e]);
            },
            o = be(je);
          !(n = o()).done;
        )
          a();
        return i;
      }
      function Fe(e, t) {
        var r = we(e),
          n = r.edges,
          i = r.rest;
        function a(e, t) {
          var r = je
            .map(function (e) {
              return t[e];
            })
            .filter(Boolean)
            .join(' ');
          if (r) {
            var n = qe(r);
            if (
              je.every(function (e) {
                return n[e] === t[e];
              })
            )
              i[e] = r;
            else
              for (var a, o = be(je); !(a = o()).done;) {
                var l = a.value;
                t[l] && (i[e + ke(l)] = t[l]);
              }
          }
        }
        return (
          t &&
            he.forEach(function (e, r) {
              ('all' !== t.side && t.side !== e) ||
                (n[r][t.key] = Ae(t.key, t.value));
            }),
          n.every(function (e) {
            return je.every(function (t) {
              return e[t] === n[0][t];
            });
          })
            ? a('border', n[0])
            : he.forEach(function (e, t) {
                return a('border' + ke(e), n[t]);
              }),
          i
        );
      }
      var Ne = [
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
        De = Ne.map(function (e) {
          return e.key;
        });
      function Ce(e) {
        return (
          !0 === e.bindToParent &&
          ('date-range' === e.type ||
            ('border' === e.type && 'theme' !== e.borderMode) ||
            ('background-style' === e.type && 'chart' === e.styleMode))
        );
      }
      function Ee(e, t) {
        var r, n, i, a, o;
        if ('input-table' === e.type) return me(e, t);
        var l,
          u,
          p = void 0,
          s = t;
        F(s) &&
          F(e.default) &&
          (typeof s != typeof e.default ||
            ((l = s),
            (u = e.default),
            x(l) + '-' + h(l) != x(u) + '-' + h(u))) &&
          (s = void 0);
        var c = F(s) ? s : e.default;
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
            p = null != c ? c : V(e);
            break;
          case 'checkboxes':
            p = null != c ? c : V(e, !0);
            break;
          case 'color':
            (('#fff' !== c && '#FFF' !== c) || (c = '#ffffff'),
              (p = F(c) ? c : '#ffffff'));
            break;
          case 'boolean':
            p = !!F(c) && c;
            break;
          case 'border-radius':
            var d = null != t ? t : e.default;
            return x(d)
              ? A(d)
              : 'string' == typeof d || Number.isFinite(d)
                ? d
                : 0;
          case 'slider':
            return 'number' == typeof t && Number.isFinite(t)
              ? t
              : null !==
                    (r =
                      null !== (n = e.default) && void 0 !== n
                        ? n
                        : e.minimum) && void 0 !== r
                ? r
                : 0;
          case 'number':
            p = F(c) ? c : void 0;
            break;
          case 'quantity':
            var f =
                (null === (i = e.properties) ||
                void 0 === i ||
                null === (i = i.quantity) ||
                void 0 === i
                  ? void 0
                  : i.default) || 'px',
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
            p = F(c) ? c : '' + y + f;
            break;
          case 'json':
            var v = '';
            if (x(c) || h(c)) v = c;
            else if (k(c) || '' === c) v = {};
            else
              try {
                v = JSON.parse(c);
              } catch (e) {
                v = {};
              }
            p = v;
            break;
          default:
            p =
              'input' === e.type && '0' === e.default
                ? c || e.default
                : F(c)
                  ? c
                  : void 0;
        }
        return p;
      }
      function Pe(e, t) {
        var r = {},
          n = e.type;
        if (x(e) && 'object' === P(e.type)) {
          var i = e,
            l = t;
          F(l) &&
            ((F(i.default) && typeof l != typeof e.default) || !x(l)) &&
            (l = void 0);
          var u = F(l) ? l : i.default;
          if ('flex-style' === n)
            return fe()(
              {},
              a.default,
              x(i.default) ? A(i.default) : {},
              x(l) ? A(l) : {},
            );
          if (
            'date-range' === n ||
            'text-style' === n ||
            'border' === n ||
            'background-style' === n
          ) {
            var p = x(u) ? A(u) : {};
            return 'border' === n && 'theme' === e.borderMode ? Fe(p) : p;
          }
          if ('dynamic-data' === n)
            ((r = A(o)),
              u &&
                x(u) &&
                '{}' !== JSON.stringify(u) &&
                (r = Object.assign(r, u)));
          else if ('datasource' === n)
            i.properties &&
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
                '{}' === r.data && (r.data = 'http://xxx'));
          else if ('event' === n)
            i.properties &&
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
                  u && u.actionFunc && (r.actionFunc = u.actionFunc));
          else if (
            !1 === e.isContainer &&
            u &&
            x(u) &&
            '{}' !== JSON.stringify(u)
          )
            r = Object.assign(r, u);
          else if (void 0 === l && i.default && x(i.default)) r = i.default;
          else if (e.properties) {
            var s = [];
            ((s = e.propertyOrder
              ? e.propertyOrder
              : Object.keys(e.properties)),
              x(u) &&
                s.some(function (t) {
                  return Ce(e.properties[t]);
                }) &&
                (r = A(u)),
              s.map(function (n) {
                var i = e.properties[n];
                if (!Ce(i)) {
                  var a = t && t[n];
                  switch (P(i.type)) {
                    case 'array':
                      r[n] = Ue(i, a);
                      break;
                    case 'object':
                      r[n] = Pe(i, a);
                      break;
                    default:
                      r[n] = Ee(i, a);
                  }
                }
              }));
          }
        }
        return r;
      }
      function Ue(e, t) {
        var r = [];
        if (e && 'array' === P(e.type)) {
          var n = t;
          F(n) &&
            ((F(e.default) && typeof n != typeof e.default) || !h(n)) &&
            (n = void 0);
          var i = F(n) ? n : e.default;
          if ('array' === P(e.type))
            if (h(i))
              i.map(function (t) {
                r.push(Ie(e.items || { type: 'object' }, t));
              });
            else if (i) r = i;
            else {
              var a = Ie(e.items || { type: 'object' }, i);
              r.push(a);
            }
          else r = F(i) ? i : [];
        }
        return r;
      }
      function Ie(e, t) {
        return 'object' === P(e.type)
          ? Pe(e, t)
          : 'array' === P(e.type)
            ? Ue(e, t)
            : Ee(e, t);
      }
      var $e = p;
      function Le(e, t) {
        var r = t || 'data';
        return (
          e.split('-').map(function (e) {
            r = /^\d+$/.test(e) ? r + '[' + e + ']' : r + '.' + e;
          }),
          r
        );
      }
      function Me(e, t) {
        var r = [];
        return (
          x(e)
            ? Object.keys(e).map(function (n) {
                var i = e[n],
                  a = t ? t + '-' + n : n;
                x(i) || h(i)
                  ? r.push({ title: n, value: a, key: a, children: Me(i, a) })
                  : r.push({ title: n, value: a, key: a });
              })
            : h(e) &&
              e.map(function (e, n) {
                var i = n.toString(),
                  a = t ? t + '-' + n : i;
                x(e) || h(e)
                  ? r.push({ title: i, value: a, key: a, children: Me(e, a) })
                  : r.push({ title: i, value: a, key: a });
              }),
          r
        );
      }
      function Be(e) {
        var t = e.split('-');
        return (t.pop(), t.join('-'));
      }
      function Je(e) {
        var t = e.split('-'),
          r = t.pop() || '';
        return [t.join('-'), r];
      }
      var Ke = [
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
