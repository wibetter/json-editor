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
          KeyWordList: function () {
            return Be;
          },
          TypeDataList: function () {
            return c;
          },
          dataRoute2dataPath: function () {
            return Le;
          },
          defaultReportTextFields: function () {
            return Ne;
          },
          editsParentStyle: function () {
            return Ie;
          },
          getCurPosition: function () {
            return M;
          },
          getDefaultOptionVal: function () {
            return _;
          },
          getExpectType: function () {
            return E;
          },
          getInputTableKey: function () {
            return fe;
          },
          getJsonDataByKeyRoute: function () {
            return I;
          },
          getNextIndexRoute: function () {
            return K;
          },
          getParentIndexRoute: function () {
            return B;
          },
          getParentIndexRoute_CurIndex: function () {
            return J;
          },
          getParentKeyRoute: function () {
            return De;
          },
          getParentKeyRoute_CurKey: function () {
            return Me;
          },
          getSchemaByIndexRoute: function () {
            return R;
          },
          getSchemaByKeyRoute: function () {
            return H;
          },
          getSchemaVariables: function () {
            return V;
          },
          hasProperties: function () {
            return N;
          },
          hexToRgb: function () {
            return u;
          },
          indexRoute2keyRoute: function () {
            return Z;
          },
          inputTableValue: function () {
            return de;
          },
          isArray: function () {
            return g;
          },
          isBoolean: function () {
            return y;
          },
          isBorderType: function () {
            return Ce;
          },
          isColor: function () {
            return x;
          },
          isContainerSchema: function () {
            return L;
          },
          isDateStr: function () {
            return m;
          },
          isDateTimeStr: function () {
            return v;
          },
          isEmptySchema: function () {
            return $;
          },
          isEqual: function () {
            return q;
          },
          isEqualByIdT: function () {
            return w;
          },
          isFunction: function () {
            return S;
          },
          isNumber: function () {
            return d;
          },
          isObject: function () {
            return j;
          },
          isQuantity: function () {
            return O;
          },
          isSameParent: function () {
            return D;
          },
          isSelect: function () {
            return h;
          },
          isString: function () {
            return f;
          },
          isStructuredSchema: function () {
            return F;
          },
          isTimeStr: function () {
            return b;
          },
          isURL: function () {
            return s;
          },
          json2schema: function () {
            return Q;
          },
          json2treeData: function () {
            return Fe;
          },
          keyRoute2indexRoute: function () {
            return G;
          },
          metaElemAnalyzer: function () {
            return Y;
          },
          moveBackward: function () {
            return W;
          },
          moveForward: function () {
            return z;
          },
          objClone: function () {
            return T;
          },
          oldSchemaToNewSchema: function () {
            return le;
          },
          oldSchemaToNewSchemaV1: function () {
            return ue;
          },
          parseColor: function () {
            return l;
          },
          readThemeBorder: function () {
            return Te;
          },
          registerExpectType: function () {
            return P;
          },
          reportTextFields: function () {
            return we;
          },
          schema2json: function () {
            return Pe;
          },
          schemaMetaList: function () {
            return $e;
          },
          themeBorderValue: function () {
            return qe;
          },
          truncate: function () {
            return C;
          },
          urlParse: function () {
            return k;
          },
          urlStringify: function () {
            return A;
          },
        }));
      var r = require('lodash'),
        n = require('qs'),
        i = e.n(n),
        o = require('@babel/runtime/helpers/extends'),
        a = e.n(o);
      function u(e) {
        var t =
          'string' == typeof e && /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(e.trim());
        if (!t) return null;
        var r = t[1],
          n =
            3 === r.length
              ? r.replace(/./g, function (e) {
                  return e + e;
                })
              : r;
        return {
          r: parseInt(n.slice(0, 2), 16),
          g: parseInt(n.slice(2, 4), 16),
          b: parseInt(n.slice(4, 6), 16),
        };
      }
      function l(e) {
        if ('string' != typeof e) return null;
        var t = e.trim();
        if (t.startsWith('#')) {
          var r = u(t);
          return r && a()({}, r, { alpha: 1 });
        }
        var n = /^(rgb|rgba)\(([^()]*)\)$/i.exec(t);
        if (!n) return null;
        var i = n[2].split(',').map(function (e) {
            return e.trim();
          }),
          o = 'rgba' === n[1].toLowerCase();
        if (i.length !== (o ? 4 : 3)) return null;
        var l = i.slice(0, 3);
        if (
          !l.every(function (e) {
            return /^\d{1,3}$/.test(e) && Number(e) <= 255;
          })
        )
          return null;
        if (o && !/^(?:0|0?\.\d+|1(?:\.0+)?)$/.test(i[3])) return null;
        var p = l.map(Number);
        return { r: p[0], g: p[1], b: p[2], alpha: o ? Number(i[3]) : 1 };
      }
      var p = {
          type: 'flex-style',
          title: '内部对齐',
          default: {
            flexDirection: 'row',
            justifyContent: 'flex-start',
            alignItems: 'stretch',
          },
        },
        c = {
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
          'event-action': {
            type: 'event-action',
            title: '事件配置',
            isContainer: !1,
            default: {},
            includeDefaultActions: !0,
            actions: [],
            events: [
              { eventName: 'init', eventLabel: '初始化' },
              { eventName: 'click', eventLabel: '点击' },
              { eventName: 'change', eventLabel: '值变化' },
              { eventName: 'mouseenter', eventLabel: '鼠标移入' },
              { eventName: 'mouseleave', eventLabel: '鼠标移出' },
            ],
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
          'flex-style': p,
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
        };
      function s(e) {
        return /^http[s]?:\/\/.*/.test(e);
      }
      function f(e) {
        return 'String' === Object.prototype.toString.call(e).slice(8, -1);
      }
      function d(e) {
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
        for (var t = 0, r = e.length; t < r; t++) if (!f(e[t])) return !1;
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
            (null === (t = c.quantity.properties.quantity) || void 0 === t
              ? void 0
              : t.enum) || []
          ).indexOf(e) >= 0 && (r = !0),
          r
        );
      }
      function x(e) {
        if ('string' != typeof e) return !1;
        var t = e.trim();
        return (
          null !== l(t) ||
          /^#(?:[\da-f]{4}|[\da-f]{8})$/i.test(t) ||
          'transparent' === t ||
          (/^var\(\s*--(?:brand-color|color-(?:bg|text|border|icon|button-primary))(?:-[a-z0-9]+)*\s*\)$/.test(
            t,
          ) &&
            !/-rgb\s*\)$/.test(t))
        );
      }
      function S(e) {
        var t = !1;
        return (
          'Function' === Object.prototype.toString.call(e).slice(8, -1) &&
            (t = !0),
          t
        );
      }
      function k() {
        var e = {};
        return (
          location.search && (e = i().parse(location.search.substring(1))),
          e
        );
      }
      function A(e) {
        var t = '';
        return (e && (t = i().stringify(e)), t);
      }
      function T(e) {
        return (0, r.cloneDeep)(e);
      }
      function q(e, t) {
        if ((N(e) && !N(t)) || (!N(e) && N(t)) || typeof e != typeof t)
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
      function w(e, t) {
        if ((N(e) && !N(t)) || (!N(e) && N(t)) || typeof e != typeof t)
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
      function C(e, t) {
        return (0, r.truncate)(e, t);
      }
      function I(e, t, r) {
        var n = t;
        if (e)
          for (var i = e.split('-'), o = 0, a = i.length; o < a; o++) {
            var u = i[o];
            u && (n = n && n[u]);
          }
        return r
          ? e
            ? null !== n && 'object' == typeof n
              ? T([n])[0]
              : n
            : T(n)
          : n;
      }
      function R(e, t, r) {
        var n = t;
        if ((r && (n = T(t)), e))
          for (
            var i = 'string' == typeof e ? e.split('-') : [e.toString()],
              o = 0,
              a = i.length;
            o < a;
            o++
          ) {
            var u = i[o];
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
      var U = {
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
        'border-style': 'object',
        'background-style': 'object',
        'date-time': 'string',
        'func-body': 'string',
        htmlarea: 'string',
        image: 'string',
        input: 'string',
        'input-formula': 'string',
        'event-action': 'object',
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
      };
      function E(e) {
        return U[e] || e;
      }
      function P(e, t) {
        U[e]
          ? console.warn(
              '当前已经存在' + e + '(' + U[e] + ')，暂时不支持覆盖。',
            )
          : (U[e] = t);
      }
      function $(e) {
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
      function L(e) {
        if ('event-action' === e.type) return !1;
        var t = !1,
          r = E(e.type),
          n = void 0 === e.isContainer || e.isContainer;
        return ('object' === r && n && (t = !0), t);
      }
      function F(e) {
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
      function D(e, t) {
        var r = e.split('-'),
          n = t.split('-');
        return (r.pop(), n.pop(), r.join('-') === n.join('-'));
      }
      function M(e, t) {
        for (
          var r = e.split('-'),
            n = t.split('-'),
            i = 'before',
            o = 0,
            a = (r.length > n.length ? n : r).length;
          o < a;
          o += 1
        )
          Number(r[o]) > Number(n[o]) && (i = 'after');
        return i;
      }
      function B(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()];
        return (t.pop(), t.join('-'));
      }
      function K(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()],
          r = t.pop(),
          n = Number(r) + 1;
        return (t.push('' + n), t.join('-'));
      }
      function J(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()],
          r = t.pop() || '';
        return [t.join('-'), r];
      }
      function z(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()],
          r = t.pop();
        return (t.push(Number(r) - 1), t.join('-'));
      }
      function W(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()],
          r = t.pop();
        return (t.push(Number(r) + 1), t.join('-'));
      }
      function _(e, t) {
        var r = '',
          n = !1;
        if (!1 !== e.defaultActiveFirstOption && e.defaultActiveFirstOption)
          return (
            e.options && e.options[0] && ((r = e.options[0].value), (n = !0)),
            (t || e.multiple) && (r = n ? [r] : []),
            r
          );
      }
      function V(e, t, r) {
        if (
          (void 0 === t && (t = ''), void 0 === r && (r = {}), !e || '' === t)
        )
          return [];
        var n = J(t),
          i = n[0],
          o = n[1],
          a = R(i, e),
          u = null == a ? void 0 : a.properties;
        if (!u || 'array' === a.type) return [];
        var l = Array.isArray(a.propertyOrder)
            ? a.propertyOrder
            : Object.keys(u),
          p = l[Number(o)];
        return Array.from(new Set([].concat(l.slice(), Object.keys(u))))
          .filter(function (e) {
            return (
              (r.includeSelf || e !== p) &&
              Object.prototype.hasOwnProperty.call(u, e) &&
              u[e]
            );
          })
          .map(function (e) {
            var t,
              n,
              i = u[e];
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
      function H(e, t, r) {
        var n = t;
        if ((r && (n = T(t)), e && n))
          for (var i = e.split('-'), o = 0, a = i.length; o < a; o++) {
            var u = i[o];
            u && n.properties && (n = n.properties[u]);
          }
        return n;
      }
      function Z(e, t) {
        for (
          var r = t,
            n = '',
            i = 'string' == typeof e ? e.split('-') : [e.toString()],
            o = 0,
            a = i.length;
          o < a;
          o++
        ) {
          var u = i[o];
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
      function G(e, t) {
        for (
          var r = t, n = '', i = e.split('-'), o = 0, a = i.length;
          o < a;
          o++
        ) {
          var u = i[o];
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
      function Q(e) {
        var t;
        return (
          (t =
            e && j(e)
              ? (function (e) {
                  var t = {};
                  if (j(e)) {
                    var r = Object.keys(e);
                    e.quantity && O(e.quantity) && 2 === r.length
                      ? (t = T(c.quantity))
                      : ((t = T(c['empty-object'])),
                        Object.keys(e).map(function (r) {
                          var n = e[r];
                          t.properties[r] = Q(n);
                        }));
                  }
                  return t;
                })(e)
              : e && g(e)
                ? (function (e) {
                    if (e.length && h(e)) {
                      var t = T(c.select);
                      return (
                        (t.multiple = !0),
                        (t.options = Array.from(new Set(e), function (e) {
                          return { label: e, value: e };
                        })),
                        t
                      );
                    }
                    var r = T(c['empty-array']);
                    if (e.length) {
                      var n = Q(e[0]);
                      'object' === n.type
                        ? (r.items.properties = n.properties)
                        : (r.items = n);
                    }
                    return r;
                  })(e)
                : (function (e) {
                    var t = '';
                    if (y(e)) t = T(c.boolean);
                    else if (d(e)) t = T(c.number);
                    else if (s(e)) t = T(c.url);
                    else if (m(e)) t = T(c.date);
                    else if (v(e)) t = T(c['date-time']);
                    else if (b(e)) t = T(c.time);
                    else if (x(e)) t = T(c.color);
                    else
                      try {
                        t = d(JSON.parse(e)) ? T(c.input) : T(c.json);
                      } catch (r) {
                        t = e && e.length > 30 ? T(c.textarea) : T(c.input);
                      }
                    return t;
                  })(e)),
          t
        );
      }
      function X(e, t) {
        var r = t || {};
        return (
          j(e) &&
            'object' === E(e.type) &&
            e.properties &&
            (e.propertyOrder ? e.propertyOrder : Object.keys(e.properties)).map(
              function (t) {
                var n = e.properties[t];
                r = Y(n, r);
              },
            ),
          r
        );
      }
      function Y(e, t) {
        var r = !t,
          n = t || {};
        if (e && '{}' !== JSON.stringify(e)) {
          var i = e.type;
          'object' === i || 'func' === i || 'style' === i || 'data' === i
            ? (!r && n.object ? (n.object += 1) : r || (n.object = 1),
              (n = X(e, n)))
            : 'array' === i
              ? (!r && n.array ? (n.array += 1) : r || (n.array = 1),
                (n = X((e = e.items), n)))
              : !r && n[i]
                ? (n[i] += 1)
                : r || (n[i] = 1);
        }
        return n;
      }
      var ee = require('lodash/clone'),
        te = e.n(ee),
        re = require('lodash/isPlainObject'),
        ne = e.n(re);
      function ie(e, t) {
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
      function ae(e) {
        var t = new WeakMap(),
          r = [];
        function n(e) {
          if (!e || 'object' != typeof e) return e;
          if (t.has(e)) return t.get(e);
          if (!Array.isArray(e) && !ne()(e)) return T(e);
          var n = te()(e);
          return (t.set(e, n), r.push(e), n);
        }
        for (var i = n(e); r.length;)
          for (
            var o, a = r.pop(), u = t.get(a), l = ie(Reflect.ownKeys(u));
            !(o = l()).done;
          ) {
            var p = o.value,
              c = u[p];
            c && 'object' == typeof c && (u[p] = n(c));
          }
        return i;
      }
      function ue(e) {
        var t = ae(e);
        if (
          (!t.title && t.description && (t.title = t.description),
          t.type || (t.type = t.format),
          ('quantity' !== t.type &&
            'array' !== t.type &&
            'object' !== t.type) ||
            !N(t.default) ||
            delete t.default,
          'radio' === t.type &&
            ((t.type = 'string'),
            t.enum &&
              t.enumextra &&
              ((t.items = {
                type: 'string',
                enum: T(t.enum),
                enumextra: T(t.enumextra),
              }),
              delete t.enum,
              delete t.enumextra)),
          'quantity' === t.type)
        ) {
          var r = t.properties,
            n = T(c.quantity);
          if (r.quantity && j(r.quantity) && r.quantity.default) {
            var i = r.quantity.default;
            n.properties.quantity.default = 'percent' === i ? '%' : i;
          }
          t = n;
        }
        return (pe(t, !0), t);
      }
      function le(e) {
        var t = ae(e);
        return (pe(t, !1), t);
      }
      function pe(e, t) {
        for (var r = [e], n = new Set(); r.length;) {
          var i = r.pop();
          if (!n.has(i)) {
            n.add(i);
            var o = t && i === e;
            if ((o || ce(i), i.properties)) {
              i.propertyOrder || (i.propertyOrder = Object.keys(i.properties));
              for (var a, u = ie(i.propertyOrder); !(a = u()).done;) {
                var l = a.value;
                r.push(i.properties[l]);
              }
            }
            (o || 'array' === i.type) && i.items && r.push(i.items);
          }
        }
      }
      function ce(e) {
        (e.required || delete e.required,
          ('quantity' !== e.type &&
            'array' !== e.type &&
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
      function se(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
        return n;
      }
      function fe(e) {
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
      function de(e, t) {
        var r = !0 === e.multiple,
          n =
            t && 'object' == typeof t && !Array.isArray(t) && void 0 === fe(t)
              ? e.default
              : null != t
                ? t
                : e.default;
        if (null == n) return r ? [] : void 0;
        for (
          var i,
            o,
            a = new Map(),
            u = function () {
              var t = o.value;
              if (null == t || '' === t) return 0;
              var n = t;
              if ('object' != typeof t) {
                var i = e.valueField || 'value';
                n = (Array.isArray(e.options) &&
                  e.options.find(function (e) {
                    return (null == e ? void 0 : e[i]) === t;
                  })) || { value: t };
              }
              var u = fe(n);
              return void 0 === u || a.has(u)
                ? 0
                : r
                  ? void a.set(u, n)
                  : { v: T(n) };
            },
            l = (function (e, t) {
              var r =
                ('undefined' != typeof Symbol && e[Symbol.iterator]) ||
                e['@@iterator'];
              if (r) return (r = r.call(e)).next.bind(r);
              if (
                Array.isArray(e) ||
                (r = (function (e, t) {
                  if (e) {
                    if ('string' == typeof e) return se(e, t);
                    var r = {}.toString.call(e).slice(8, -1);
                    return (
                      'Object' === r &&
                        e.constructor &&
                        (r = e.constructor.name),
                      'Map' === r || 'Set' === r
                        ? Array.from(e)
                        : 'Arguments' === r ||
                            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
                          ? se(e, t)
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
          !(o = l()).done;
        )
          if (0 !== (i = u()) && i) return i.v;
        return r ? T(Array.from(a.values())) : '';
      }
      function ye(e, t) {
        var r =
          ('undefined' != typeof Symbol && e[Symbol.iterator]) ||
          e['@@iterator'];
        if (r) return (r = r.call(e)).next.bind(r);
        if (
          Array.isArray(e) ||
          (r = (function (e, t) {
            if (e) {
              if ('string' == typeof e) return me(e, t);
              var r = {}.toString.call(e).slice(8, -1);
              return (
                'Object' === r && e.constructor && (r = e.constructor.name),
                'Map' === r || 'Set' === r
                  ? Array.from(e)
                  : 'Arguments' === r ||
                      /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
                    ? me(e, t)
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
      function me(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
        return n;
      }
      var ve = ['top', 'right', 'bottom', 'left'],
        be = ['width', 'style', 'color'],
        ge =
          /^border(?:-?(top|right|bottom|left))?(?:-?(width|style|color))?$/i,
        he =
          /^(none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i,
        je = /^(?:[+.\d]|thin$|medium$|thick$|(?:calc|min|max|clamp)\()/i;
      function Oe(e) {
        return e[0].toUpperCase() + e.slice(1);
      }
      function xe(e) {
        for (
          var t = String(null != e ? e : '').trim(),
            r = [],
            n = 0,
            i = 0,
            o = 0;
          o < t.length;
          o++
        )
          ('(' === t[o] && n++,
            ')' === t[o] && n--,
            !n &&
              /\s/.test(t[o]) &&
              (o > i && r.push(t.slice(i, o)), (i = o + 1)));
        return (i < t.length && r.push(t.slice(i)), r);
      }
      function Se(e) {
        var t = {},
          r = xe(e);
        return (
          r.forEach(function (e, n) {
            var i = 3 === r.length && 0 === n && /^var\(/i.test(e);
            he.test(e)
              ? (t.style = e)
              : je.test(e) || i
                ? (t.width = ke('width', e))
                : (t.color = e);
          }),
          t
        );
      }
      function ke(e, t) {
        var r = String(null != t ? t : '').trim();
        return 'width' === e && /^(?:\d+\.?\d*|\.\d+)$/.test(r) && Number(r)
          ? r + 'px'
          : r || void 0;
      }
      function Ae(e) {
        for (
          var t = a()({}, e),
            r = ve.map(function () {
              return {};
            }),
            n = function () {
              var e,
                n,
                u = o[i],
                l = u[0],
                p = u[1],
                c = ge.exec(l);
              if (!c) return 1;
              delete t[l];
              var s =
                  null === (e = c[1]) || void 0 === e
                    ? void 0
                    : e.toLowerCase(),
                f =
                  null === (n = c[2]) || void 0 === n
                    ? void 0
                    : n.toLowerCase();
              if (f)
                if (s) {
                  var d = ve.findIndex(function (e) {
                    return e === s;
                  });
                  r[d][f] = ke(f, p);
                } else {
                  var y = xe(p),
                    m = y[0],
                    v = y[1],
                    b = void 0 === v ? m : v,
                    g = y[2],
                    h = void 0 === g ? m : g,
                    j = y[3];
                  [m, b, h, void 0 === j ? b : j].forEach(function (e, t) {
                    r[t][f] = ke(f, e);
                  });
                }
              else {
                var O = Se(p);
                ve.forEach(function (e, t) {
                  (s && e !== s) || (r[t] = a()({}, O));
                });
              }
            },
            i = 0,
            o = Object.entries(t);
          i < o.length;
          i++
        )
          n();
        return { edges: r, rest: t };
      }
      function Te(e, t) {
        var r = Ae(e).edges;
        if ('all' !== t) return r[ve.indexOf(t)];
        for (
          var n,
            i = {},
            o = function () {
              var e = n.value;
              r.every(function (t) {
                return t[e] === r[0][e];
              }) && (i[e] = r[0][e]);
            },
            a = ye(be);
          !(n = a()).done;
        )
          o();
        return i;
      }
      function qe(e, t) {
        var r = Ae(e),
          n = r.edges,
          i = r.rest;
        function o(e, t) {
          var r = be
            .map(function (e) {
              return t[e];
            })
            .filter(Boolean)
            .join(' ');
          if (r) {
            var n = Se(r);
            if (
              be.every(function (e) {
                return n[e] === t[e];
              })
            )
              i[e] = r;
            else
              for (var o, a = ye(be); !(o = a()).done;) {
                var u = o.value;
                t[u] && (i[e + Oe(u)] = t[u]);
              }
          }
        }
        return (
          t &&
            ve.forEach(function (e, r) {
              ('all' !== t.side && t.side !== e) ||
                (n[r][t.key] = ke(t.key, t.value));
            }),
          n.every(function (e) {
            return be.every(function (t) {
              return e[t] === n[0][t];
            });
          })
            ? o('border', n[0])
            : ve.forEach(function (e, t) {
                return o('border' + Oe(e), n[t]);
              }),
          i
        );
      }
      var we = [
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
        Ne = we.map(function (e) {
          return e.key;
        });
      function Ce(e) {
        return 'border' === e || 'border-style' === e;
      }
      function Ie(e) {
        return (
          !0 === e.bindToParent &&
          ('date-range' === e.type ||
            (Ce(e.type) && 'theme' !== e.borderMode) ||
            ('background-style' === e.type && 'chart' === e.styleMode))
        );
      }
      function Re(e, t) {
        var r, n, i, o, a;
        if ('input-table' === e.type) return de(e, t);
        var u,
          l,
          p = void 0,
          c = t;
        N(c) &&
          N(e.default) &&
          (typeof c != typeof e.default ||
            ((u = c),
            (l = e.default),
            j(u) + '-' + g(u) != j(l) + '-' + g(l))) &&
          (c = void 0);
        var s = N(c) ? c : e.default;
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
            p = null != s ? s : _(e);
            break;
          case 'checkboxes':
            p = null != s ? s : _(e, !0);
            break;
          case 'color':
            (('#fff' !== s && '#FFF' !== s) || (s = '#ffffff'),
              (p = N(s) ? s : '#ffffff'));
            break;
          case 'boolean':
            p = !!N(s) && s;
            break;
          case 'border-radius':
            var f = null != t ? t : e.default;
            return j(f)
              ? T(f)
              : 'string' == typeof f || Number.isFinite(f)
                ? f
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
          default:
            p = N(s) ? s : void 0;
            break;
          case 'quantity':
            var d =
                (null === (i = e.properties) ||
                void 0 === i ||
                null === (i = i.quantity) ||
                void 0 === i
                  ? void 0
                  : i.default) || 'px',
              y =
                null !==
                  (o =
                    null === (a = e.properties) ||
                    void 0 === a ||
                    null === (a = a.unit) ||
                    void 0 === a
                      ? void 0
                      : a.default) && void 0 !== o
                  ? o
                  : '';
            p = N(s) ? s : '' + y + d;
            break;
          case 'json':
            var m = '';
            if (j(s) || g(s)) m = s;
            else if (S(s) || '' === s) m = {};
            else
              try {
                m = JSON.parse(s);
              } catch (e) {
                m = {};
              }
            p = m;
        }
        return p;
      }
      function Ue(e, t) {
        var r = {},
          n = e.type;
        if (j(e) && 'object' === E(e.type)) {
          var i = e,
            o = t;
          N(o) &&
            ((N(i.default) && typeof o != typeof e.default) || !j(o)) &&
            (o = void 0);
          var u = N(o) ? o : i.default;
          if ('flex-style' === n)
            return a()(
              {},
              p.default,
              j(i.default) ? T(i.default) : {},
              j(o) ? T(o) : {},
            );
          if (
            'event-action' === n ||
            'date-range' === n ||
            'text-style' === n ||
            Ce(n) ||
            'background-style' === n
          ) {
            var l = j(u) ? T(u) : {};
            return Ce(n) && 'theme' === e.borderMode ? qe(l) : l;
          }
          if (!1 === e.isContainer && u && j(u) && '{}' !== JSON.stringify(u))
            r = Object.assign(r, u);
          else if (void 0 === o && i.default && j(i.default)) r = i.default;
          else if (e.properties) {
            var c = [];
            ((c = e.propertyOrder
              ? e.propertyOrder
              : Object.keys(e.properties)),
              j(u) &&
                c.some(function (t) {
                  return Ie(e.properties[t]);
                }) &&
                (r = T(u)),
              c.map(function (n) {
                var i = e.properties[n];
                if (!Ie(i)) {
                  var o = t && t[n];
                  switch (E(i.type)) {
                    case 'array':
                      r[n] = Ee(i, o);
                      break;
                    case 'object':
                      r[n] = Ue(i, o);
                      break;
                    default:
                      r[n] = Re(i, o);
                  }
                }
              }));
          }
        }
        return r;
      }
      function Ee(e, t) {
        var r = [];
        if (e && 'array' === E(e.type)) {
          var n = t;
          N(n) &&
            ((N(e.default) && typeof n != typeof e.default) || !g(n)) &&
            (n = void 0);
          var i = N(n) ? n : e.default;
          if ('array' === E(e.type))
            if (g(i))
              i.map(function (t) {
                r.push(Pe(e.items || { type: 'object' }, t));
              });
            else if (i) r = i;
            else {
              var o = Pe(e.items || { type: 'object' }, i);
              r.push(o);
            }
          else r = N(i) ? i : [];
        }
        return r;
      }
      function Pe(e, t) {
        return 'object' === E(e.type)
          ? Ue(e, t)
          : 'array' === E(e.type)
            ? Ee(e, t)
            : Re(e, t);
      }
      var $e = c;
      function Le(e, t) {
        var r = t || 'data';
        return (
          e.split('-').map(function (e) {
            r = /^\d+$/.test(e) ? r + '[' + e + ']' : r + '.' + e;
          }),
          r
        );
      }
      function Fe(e, t) {
        var r = [];
        return (
          j(e)
            ? Object.keys(e).map(function (n) {
                var i = e[n],
                  o = t ? t + '-' + n : n;
                j(i) || g(i)
                  ? r.push({ title: n, value: o, key: o, children: Fe(i, o) })
                  : r.push({ title: n, value: o, key: o });
              })
            : g(e) &&
              e.map(function (e, n) {
                var i = n.toString(),
                  o = t ? t + '-' + n : i;
                j(e) || g(e)
                  ? r.push({ title: i, value: o, key: o, children: Fe(e, o) })
                  : r.push({ title: i, value: o, key: o });
              }),
          r
        );
      }
      function De(e) {
        var t = e.split('-');
        return (t.pop(), t.join('-'));
      }
      function Me(e) {
        var t = e.split('-'),
          r = t.pop() || '';
        return [t.join('-'), r];
      }
      var Be = [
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
        'array',
        'object',
      ];
    })(),
    t
  );
  var e, t;
});
