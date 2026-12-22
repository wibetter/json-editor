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
      function r(e) {
        var t = e.split('-');
        return (t.pop(), t.join('-'));
      }
      function n(e) {
        var t = e.split('-'),
          r = t.pop() || '';
        return [t.join('-'), r];
      }
      function i(e) {
        return e.replace(/~/g, '~0').replace(/-/g, '~1');
      }
      function o(e, t, r) {
        if ((void 0 === r && (r = !1), !e)) return [];
        for (
          var n = e.split('-'),
            i = [],
            o = t,
            a = function (e) {
              var t = r ? (null == o ? void 0 : o.properties) : o,
                a = n[e].replace(/~1/g, '-').replace(/~0/g, '~'),
                l = function (e) {
                  return (
                    null != t && Object.prototype.hasOwnProperty.call(t, e)
                  );
                };
              if (t && !l(a))
                for (var p = e + 1; p < n.length; p++) {
                  var c = n.slice(e, p + 1).join('-');
                  if (l(c)) {
                    ((a = c), (e = p));
                    break;
                  }
                }
              (i.push(a),
                (o =
                  r && null != o && o.items ? o.items : l(a) ? t[a] : void 0),
                (u = e));
            },
            u = 0;
          u < n.length;
          u++
        )
          a(u);
        return i;
      }
      (e.r(t),
        e.d(t, {
          KeyWordList: function () {
            return Be;
          },
          TypeDataList: function () {
            return y;
          },
          dataRoute2dataPath: function () {
            return De;
          },
          defaultReportTextFields: function () {
            return Ie;
          },
          editsParentStyle: function () {
            return Ee;
          },
          fieldPath: function () {
            return o;
          },
          fieldSegment: function () {
            return i;
          },
          getCurPosition: function () {
            return z;
          },
          getDefaultOptionVal: function () {
            return G;
          },
          getExpectType: function () {
            return K;
          },
          getInputTableKey: function () {
            return ve;
          },
          getJsonDataByKeyRoute: function () {
            return $;
          },
          getNextIndexRoute: function () {
            return _;
          },
          getParentIndexRoute: function () {
            return W;
          },
          getParentIndexRoute_CurIndex: function () {
            return V;
          },
          getParentKeyRoute: function () {
            return r;
          },
          getParentKeyRoute_CurKey: function () {
            return n;
          },
          getSchemaByIndexRoute: function () {
            return F;
          },
          getSchemaByKeyRoute: function () {
            return Y;
          },
          getSchemaVariables: function () {
            return X;
          },
          hasProperties: function () {
            return R;
          },
          hexToRgb: function () {
            return s;
          },
          indexRoute2keyRoute: function () {
            return ee;
          },
          inputTableValue: function () {
            return me;
          },
          isArray: function () {
            return x;
          },
          isBoolean: function () {
            return g;
          },
          isBorderType: function () {
            return Re;
          },
          isColor: function () {
            return w;
          },
          isContainerSchema: function () {
            return B;
          },
          isDateStr: function () {
            return h;
          },
          isDateTimeStr: function () {
            return j;
          },
          isEmptySchema: function () {
            return M;
          },
          isEqual: function () {
            return C;
          },
          isEqualByIdT: function () {
            return I;
          },
          isFunction: function () {
            return q;
          },
          isNumber: function () {
            return b;
          },
          isObject: function () {
            return k;
          },
          isQuantity: function () {
            return A;
          },
          isSameParent: function () {
            return J;
          },
          isSelect: function () {
            return S;
          },
          isString: function () {
            return m;
          },
          isStructuredSchema: function () {
            return U;
          },
          isTimeStr: function () {
            return O;
          },
          isURL: function () {
            return v;
          },
          json2schema: function () {
            return re;
          },
          json2treeData: function () {
            return Me;
          },
          keyRoute2indexRoute: function () {
            return te;
          },
          moveBackward: function () {
            return Z;
          },
          moveForward: function () {
            return H;
          },
          normalizeSchema: function () {
            return Q;
          },
          objClone: function () {
            return P;
          },
          oldSchemaToNewSchema: function () {
            return se;
          },
          oldSchemaToNewSchemaV1: function () {
            return ce;
          },
          parseColor: function () {
            return f;
          },
          readThemeBorder: function () {
            return Te;
          },
          registerExpectType: function () {
            return D;
          },
          reportTextFields: function () {
            return Ce;
          },
          schema2json: function () {
            return Ke;
          },
          themeBorderValue: function () {
            return Pe;
          },
          truncate: function () {
            return E;
          },
          urlParse: function () {
            return N;
          },
          urlStringify: function () {
            return T;
          },
        }));
      var a = require('lodash'),
        u = require('qs'),
        l = e.n(u),
        p = require('@babel/runtime/helpers/extends'),
        c = e.n(p);
      function s(e) {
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
      function f(e) {
        if ('string' != typeof e) return null;
        var t = e.trim();
        if (t.startsWith('#')) {
          var r = s(t);
          return r && c()({}, r, { alpha: 1 });
        }
        var n = /^(rgb|rgba)\(([^()]*)\)$/i.exec(t);
        if (!n) return null;
        var i = n[2].split(',').map(function (e) {
            return e.trim();
          }),
          o = 'rgba' === n[1].toLowerCase();
        if (i.length !== (o ? 4 : 3)) return null;
        var a = i.slice(0, 3);
        if (
          !a.every(function (e) {
            return /^\d{1,3}$/.test(e) && Number(e) <= 255;
          })
        )
          return null;
        if (o && !/^(?:0|0?\.\d+|1(?:\.0+)?)$/.test(i[3])) return null;
        var u = a.map(Number);
        return { r: u[0], g: u[1], b: u[2], alpha: o ? Number(i[3]) : 1 };
      }
      var d = {
          type: 'flex-style',
          title: '内部对齐',
          default: {
            flexDirection: 'row',
            justifyContent: 'flex-start',
            alignItems: 'stretch',
          },
        },
        y = {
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
              propertyOrder: [],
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
            default: {},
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
          'flex-style': d,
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
      function v(e) {
        return /^http[s]?:\/\/.*/.test(e);
      }
      function m(e) {
        return 'String' === Object.prototype.toString.call(e).slice(8, -1);
      }
      function b(e) {
        return (
          'number' == typeof e ||
          '[object Number]' === Object.prototype.toString.call(e)
        );
      }
      function g(e) {
        return 'Boolean' === Object.prototype.toString.call(e).slice(8, -1);
      }
      function h(e) {
        return /^\d{4}-\d{2}-\d{2}$/.test(e);
      }
      function j(e) {
        return (
          /^\d{4}-\d{2}-\d{2}\s\d{2}:\d{2}$/.test(e) ||
          /^\d{4}-\d{2}-\d{2}\s\d{2}:\d{2}:\d{2}$/.test(e)
        );
      }
      function O(e) {
        return /^\d{2}:\d{2}:\d{2}$/.test(e) || /^\d{2}:\d{2}$/.test(e);
      }
      function x(e) {
        var t = !1;
        return (
          'Array' === Object.prototype.toString.call(e).slice(8, -1) &&
            (t = !0),
          t
        );
      }
      function S(e) {
        if (!x(e)) return !1;
        for (var t = 0, r = e.length; t < r; t++) if (!m(e[t])) return !1;
        return !0;
      }
      function k(e) {
        var t = !1;
        return (
          'Object' === Object.prototype.toString.call(e).slice(8, -1) &&
            (t = !0),
          t
        );
      }
      function A(e) {
        var t,
          r = !1;
        return (
          (
            (null === (t = y.quantity.properties.quantity) || void 0 === t
              ? void 0
              : t.enum) || []
          ).indexOf(e) >= 0 && (r = !0),
          r
        );
      }
      function w(e) {
        if ('string' != typeof e) return !1;
        var t = e.trim();
        return (
          null !== f(t) ||
          /^#(?:[\da-f]{4}|[\da-f]{8})$/i.test(t) ||
          'transparent' === t ||
          (/^var\(\s*--(?:brand-color|color-(?:bg|text|border|icon|button-primary))(?:-[a-z0-9]+)*\s*\)$/.test(
            t,
          ) &&
            !/-rgb\s*\)$/.test(t))
        );
      }
      function q(e) {
        var t = !1;
        return (
          'Function' === Object.prototype.toString.call(e).slice(8, -1) &&
            (t = !0),
          t
        );
      }
      function N() {
        var e = {};
        return (
          location.search && (e = l().parse(location.search.substring(1))),
          e
        );
      }
      function T(e) {
        var t = '';
        return (e && (t = l().stringify(e)), t);
      }
      function P(e) {
        return (0, a.cloneDeep)(e);
      }
      function C(e, t) {
        return (0, a.isEqual)(e, t);
      }
      function I(e, t) {
        if (R(e) !== R(t) || typeof e != typeof t) return !1;
        if (k(e)) {
          var r = e.id,
            n = e.lastUpdateTime;
          if (r !== t.id || n !== t.lastUpdateTime) return !1;
          if (R(r) || R(n)) return !0;
        }
        return C(e, t);
      }
      function R(e) {
        var t = !1;
        return (null != e && (t = !0), t);
      }
      function E(e, t) {
        return (0, a.truncate)(e, t);
      }
      function $(e, t, r) {
        var n = t;
        if (e)
          for (var i = o(e, t), a = 0, u = i.length; a < u; a++) {
            var l = i[a];
            l &&
              (n =
                null != n && Object.prototype.hasOwnProperty.call(n, l)
                  ? n[l]
                  : void 0);
          }
        return r
          ? e
            ? null !== n && 'object' == typeof n
              ? P([n])[0]
              : n
            : P(n)
          : n;
      }
      function F(e, t, r) {
        var n = t;
        if ((r && (n = P(t)), e))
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
      function K(e) {
        return L[e] || e;
      }
      function D(e, t) {
        L[e]
          ? console.warn(
              '当前已经存在' + e + '(' + L[e] + ')，暂时不支持覆盖。',
            )
          : (L[e] = t);
      }
      function M(e) {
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
      function B(e) {
        if ('event-action' === e.type) return !1;
        var t = !1,
          r = K(e.type),
          n = void 0 === e.isContainer || e.isContainer;
        return ('object' === r && n && (t = !0), t);
      }
      function U(e) {
        var t = !0;
        return (
          'object' === e.type && e.propertyOrder && e.properties
            ? e.propertyOrder.map(function (r) {
                var n = e.properties[r];
                ('object' === e.type &&
                  r.trim() &&
                  null != n &&
                  n.propertyOrder &&
                  n.properties) ||
                  (t = !1);
              })
            : (t = !1),
          t
        );
      }
      function J(e, t) {
        var r = e.split('-'),
          n = t.split('-');
        return (r.pop(), n.pop(), r.join('-') === n.join('-'));
      }
      function z(e, t) {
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
      function W(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()];
        return (t.pop(), t.join('-'));
      }
      function _(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()],
          r = t.pop(),
          n = Number(r) + 1;
        return (t.push('' + n), t.join('-'));
      }
      function V(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()],
          r = t.pop() || '';
        return [t.join('-'), r];
      }
      function H(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()],
          r = t.pop();
        return (t.push(Number(r) - 1), t.join('-'));
      }
      function Z(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()],
          r = t.pop();
        return (t.push(Number(r) + 1), t.join('-'));
      }
      function G(e, t) {
        var r = '',
          n = !1;
        if (!1 !== e.defaultActiveFirstOption && e.defaultActiveFirstOption)
          return (
            e.options && e.options[0] && ((r = e.options[0].value), (n = !0)),
            (t || e.multiple) && (r = n ? [r] : []),
            r
          );
      }
      function Q(e) {
        var t;
        if ('array' === (null == e ? void 0 : e.type) && e.items)
          return c()({}, e, { items: Q(e.items) });
        if ('object' !== (null == e ? void 0 : e.type) || !e.properties)
          return e;
        var r = Object.fromEntries(
          Object.keys(e.properties).map(function (t) {
            return [t, Q(e.properties[t])];
          }),
        );
        return c()({}, e, {
          properties: r,
          propertyOrder:
            null !== (t = e.propertyOrder) && void 0 !== t ? t : Object.keys(r),
        });
      }
      function X(e, t, r) {
        if (
          (void 0 === t && (t = ''), void 0 === r && (r = {}), !e || '' === t)
        )
          return [];
        var n = V(t),
          i = n[0],
          o = n[1],
          a = F(i, e),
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
      function Y(e, t, r) {
        var n = t;
        if ((r && (n = P(t)), e && n))
          for (var i = e.split('-'), o = 0, a = i.length; o < a; o++) {
            var u = i[o];
            u && n.properties && (n = n.properties[u]);
          }
        return n;
      }
      function ee(e, t) {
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
      function te(e, t) {
        for (
          var r = t, n = '', i = o(e, t, !0), a = 0, u = i.length;
          a < u;
          a++
        ) {
          var l = i[a];
          if (!r || !l) return '-1';
          if (l) {
            var p = -1;
            if (
              (r.propertyOrder
                ? ((p = r.propertyOrder.indexOf(l)), (r = r.properties[l]))
                : r.properties
                  ? ((p = Object.keys(r.properties).indexOf(l)),
                    (r = r.properties[l]))
                  : r.items
                    ? ((p = 0), (r = r.items))
                    : r.options && ((p = 0), (r = r.options)),
              p < 0)
            )
              return '-1';
            n = n ? n + '-' + p : p.toString();
          }
        }
        return n;
      }
      function re(e) {
        var t;
        return (
          (t =
            e && k(e)
              ? (function (e) {
                  var t = {};
                  if (k(e)) {
                    var r = Object.keys(e);
                    (((t = P(y['empty-object'])).propertyOrder = r),
                      (t.properties = Object.fromEntries(
                        r.map(function (t) {
                          return [t, re(e[t])];
                        }),
                      )));
                  }
                  return t;
                })(e)
              : e && x(e)
                ? (function (e) {
                    if (e.length && S(e)) {
                      var t = P(y.select);
                      return (
                        (t.multiple = !0),
                        (t.options = Array.from(new Set(e), function (e) {
                          return { label: e, value: e };
                        })),
                        t
                      );
                    }
                    var r = P(y['empty-array']);
                    if (e.length) {
                      var n = re(e[0]),
                        i = JSON.stringify(n);
                      if (
                        e.some(function (e, t) {
                          return t > 0 && JSON.stringify(re(e)) !== i;
                        })
                      )
                        return {
                          type: 'json',
                          jsonKind: 'array',
                          title: '数组 JSON',
                          default: [],
                        };
                      r.items = n;
                    }
                    return r;
                  })(e)
                : (function (e) {
                    return null === e
                      ? { type: 'json', default: null }
                      : g(e)
                        ? P(y.boolean)
                        : b(e)
                          ? P(y.number)
                          : v(e)
                            ? P(y.url)
                            : h(e)
                              ? P(y.date)
                              : j(e)
                                ? P(y['date-time'])
                                : O(e)
                                  ? P(y.time)
                                  : w(e)
                                    ? P(y.color)
                                    : P(
                                        (null == e ? void 0 : e.length) > 30
                                          ? y.textarea
                                          : y.input,
                                      );
                  })(e)),
          t
        );
      }
      var ne = require('lodash/clone'),
        ie = e.n(ne),
        oe = require('lodash/isPlainObject'),
        ae = e.n(oe);
      function ue(e, t) {
        var r =
          ('undefined' != typeof Symbol && e[Symbol.iterator]) ||
          e['@@iterator'];
        if (r) return (r = r.call(e)).next.bind(r);
        if (
          Array.isArray(e) ||
          (r = (function (e, t) {
            if (e) {
              if ('string' == typeof e) return le(e, t);
              var r = {}.toString.call(e).slice(8, -1);
              return (
                'Object' === r && e.constructor && (r = e.constructor.name),
                'Map' === r || 'Set' === r
                  ? Array.from(e)
                  : 'Arguments' === r ||
                      /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
                    ? le(e, t)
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
      function le(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
        return n;
      }
      function pe(e) {
        var t = new WeakMap(),
          r = [];
        function n(e) {
          if (!e || 'object' != typeof e) return e;
          if (t.has(e)) return t.get(e);
          if (!Array.isArray(e) && !ae()(e)) return P(e);
          var n = ie()(e);
          return (t.set(e, n), r.push(e), n);
        }
        for (var i = n(e); r.length;)
          for (
            var o, a = r.pop(), u = t.get(a), l = ue(Reflect.ownKeys(u));
            !(o = l()).done;
          ) {
            var p = o.value,
              c = u[p];
            c && 'object' == typeof c && (u[p] = n(c));
          }
        return i;
      }
      function ce(e) {
        var t = pe(e);
        if (
          (!t.title && t.description && (t.title = t.description),
          t.type || (t.type = t.format),
          ('quantity' !== t.type &&
            'array' !== t.type &&
            'object' !== t.type) ||
            !R(t.default) ||
            delete t.default,
          'radio' === t.type &&
            ((t.type = 'string'),
            t.enum &&
              t.enumextra &&
              ((t.items = {
                type: 'string',
                enum: P(t.enum),
                enumextra: P(t.enumextra),
              }),
              delete t.enum,
              delete t.enumextra)),
          'quantity' === t.type)
        ) {
          var r = t.properties,
            n = P(y.quantity);
          if (r.quantity && k(r.quantity) && r.quantity.default) {
            var i = r.quantity.default;
            n.properties.quantity.default = 'percent' === i ? '%' : i;
          }
          t = n;
        }
        return (fe(t, !0), t);
      }
      function se(e) {
        var t = pe(e);
        return (fe(t, !1), t);
      }
      function fe(e, t) {
        for (var r = [e], n = new Set(); r.length;) {
          var i = r.pop();
          if (!n.has(i)) {
            n.add(i);
            var o = t && i === e;
            if ((o || de(i), i.properties)) {
              i.propertyOrder || (i.propertyOrder = Object.keys(i.properties));
              for (var a, u = ue(i.propertyOrder); !(a = u()).done;) {
                var l = a.value;
                r.push(i.properties[l]);
              }
            }
            (o || 'array' === i.type) && i.items && r.push(i.items);
          }
        }
      }
      function de(e) {
        (e.required || delete e.required,
          ('quantity' !== e.type &&
            'array' !== e.type &&
            'object' !== e.type) ||
            !R(e.default) ||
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
              var u = ve(n);
              return void 0 === u || a.has(u)
                ? 0
                : r
                  ? void a.set(u, n)
                  : { v: P(n) };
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
          !(o = l()).done;
        )
          if (0 !== (i = u()) && i) return i.v;
        return r ? P(Array.from(a.values())) : '';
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
        Oe =
          /^border(?:-?(top|right|bottom|left))?(?:-?(width|style|color))?$/i,
        xe =
          /^(none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i,
        Se = /^(?:[+.\d]|thin$|medium$|thick$|(?:calc|min|max|clamp)\()/i;
      function ke(e) {
        return e[0].toUpperCase() + e.slice(1);
      }
      function Ae(e) {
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
      function we(e) {
        var t = {},
          r = Ae(e);
        return (
          r.forEach(function (e, n) {
            var i = 3 === r.length && 0 === n && /^var\(/i.test(e);
            xe.test(e)
              ? (t.style = e)
              : Se.test(e) || i
                ? (t.width = qe('width', e))
                : (t.color = e);
          }),
          t
        );
      }
      function qe(e, t) {
        var r = String(null != t ? t : '').trim();
        return 'width' === e && /^(?:\d+\.?\d*|\.\d+)$/.test(r) && Number(r)
          ? r + 'px'
          : r || void 0;
      }
      function Ne(e) {
        for (
          var t = c()({}, e),
            r = he.map(function () {
              return {};
            }),
            n = function () {
              var e,
                n,
                a = o[i],
                u = a[0],
                l = a[1],
                p = Oe.exec(u);
              if (!p) return 1;
              delete t[u];
              var s =
                  null === (e = p[1]) || void 0 === e
                    ? void 0
                    : e.toLowerCase(),
                f =
                  null === (n = p[2]) || void 0 === n
                    ? void 0
                    : n.toLowerCase();
              if (f)
                if (s) {
                  var d = he.findIndex(function (e) {
                    return e === s;
                  });
                  r[d][f] = qe(f, l);
                } else {
                  var y = Ae(l),
                    v = y[0],
                    m = y[1],
                    b = void 0 === m ? v : m,
                    g = y[2],
                    h = void 0 === g ? v : g,
                    j = y[3];
                  [v, b, h, void 0 === j ? b : j].forEach(function (e, t) {
                    r[t][f] = qe(f, e);
                  });
                }
              else {
                var O = we(l);
                he.forEach(function (e, t) {
                  (s && e !== s) || (r[t] = c()({}, O));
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
        var r = Ne(e).edges;
        if ('all' !== t) return r[he.indexOf(t)];
        for (
          var n,
            i = {},
            o = function () {
              var e = n.value;
              r.every(function (t) {
                return t[e] === r[0][e];
              }) && (i[e] = r[0][e]);
            },
            a = be(je);
          !(n = a()).done;
        )
          o();
        return i;
      }
      function Pe(e, t) {
        var r = Ne(e),
          n = r.edges,
          i = r.rest;
        function o(e, t) {
          var r = je
            .map(function (e) {
              return t[e];
            })
            .filter(Boolean)
            .join(' ');
          if (r) {
            var n = we(r);
            if (
              je.every(function (e) {
                return n[e] === t[e];
              })
            )
              i[e] = r;
            else
              for (var o, a = be(je); !(o = a()).done;) {
                var u = o.value;
                t[u] && (i[e + ke(u)] = t[u]);
              }
          }
        }
        return (
          t &&
            he.forEach(function (e, r) {
              ('all' !== t.side && t.side !== e) ||
                (n[r][t.key] = qe(t.key, t.value));
            }),
          n.every(function (e) {
            return je.every(function (t) {
              return e[t] === n[0][t];
            });
          })
            ? o('border', n[0])
            : he.forEach(function (e, t) {
                return o('border' + ke(e), n[t]);
              }),
          i
        );
      }
      var Ce = [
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
        Ie = Ce.map(function (e) {
          return e.key;
        });
      function Re(e) {
        return 'border' === e || 'border-style' === e;
      }
      function Ee(e) {
        return (
          !0 === e.bindToParent &&
          ('date-range' === e.type ||
            (Re(e.type) && 'theme' !== e.borderMode) ||
            ('background-style' === e.type && 'chart' === e.styleMode))
        );
      }
      function $e(e, t) {
        var r, n, i, o, a;
        if ('json' === e.type) {
          var u = function (t) {
            return (
              void 0 !== t &&
              !q(t) &&
              ('array' === e.jsonKind ? x(t) : 'object' !== e.jsonKind || k(t))
            );
          };
          if (u(t)) return P(t);
          var l = e.default;
          if ('string' == typeof l)
            try {
              l = JSON.parse(l);
            } catch (e) {}
          return u(l) ? P(l) : 'array' === e.jsonKind ? [] : {};
        }
        if ('input-table' === e.type) return me(e, t);
        var p,
          c,
          s = void 0,
          f = t;
        R(f) &&
          R(e.default) &&
          (typeof f != typeof e.default ||
            ((p = f),
            (c = e.default),
            k(p) + '-' + x(p) != k(c) + '-' + x(c))) &&
          (f = void 0);
        var d,
          v = R(f) ? f : e.default;
        switch (e.type) {
          case 'input-formula':
            s =
              'string' == typeof t
                ? t
                : 'string' == typeof e.default
                  ? e.default
                  : '';
            break;
          case 'select':
          case 'radio':
            s = null != v ? v : G(e);
            break;
          case 'checkboxes':
            s = null != v ? v : G(e, !0);
            break;
          case 'color':
            (('#fff' !== v && '#FFF' !== v) || (v = '#ffffff'),
              (s = R(v) ? v : '#ffffff'));
            break;
          case 'boolean':
            s = !!R(v) && v;
            break;
          case 'border-radius':
            var m = null != t ? t : e.default;
            return k(m)
              ? P(m)
              : 'string' == typeof m || Number.isFinite(m)
                ? m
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
            s = R(v) ? v : void 0;
            break;
          case 'quantity':
            var b =
                (null === (i = e.properties) ||
                void 0 === i ||
                null === (i = i.quantity) ||
                void 0 === i
                  ? void 0
                  : i.default) || 'px',
              g =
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
            s = R(v) ? v : '' + g + b;
            break;
          default:
            if (
              void 0 !== t &&
              (e.typeOn ||
                ((d = e.type),
                !Object.prototype.hasOwnProperty.call(y, d) &&
                  K(d) === d &&
                  'input-rate' !== d &&
                  'button-group-select' !== d))
            )
              return P(t);
            s = R(v) ? v : void 0;
        }
        return s;
      }
      function Fe(e, t) {
        var r = {},
          n = e.type;
        if (k(e) && 'object' === K(e.type)) {
          if ('event-action' === n) return k(t) ? P(t) : {};
          var i = e,
            o = t;
          R(o) &&
            ((R(i.default) && typeof o != typeof e.default) || !k(o)) &&
            (o = void 0);
          var a = R(o) ? o : i.default;
          if ('flex-style' === n)
            return c()(
              {},
              d.default,
              k(i.default) ? P(i.default) : {},
              k(o) ? P(o) : {},
            );
          if (
            'date-range' === n ||
            'text-style' === n ||
            Re(n) ||
            'background-style' === n
          ) {
            var u = k(a) ? P(a) : {};
            return Re(n) && 'theme' === e.borderMode ? Pe(u) : u;
          }
          if (!1 === e.isContainer && a && k(a) && '{}' !== JSON.stringify(a))
            r = Object.assign(r, a);
          else if (void 0 === o && i.default && k(i.default)) r = i.default;
          else if (e.properties) {
            var l = [];
            ((l = e.propertyOrder
              ? e.propertyOrder
              : Object.keys(e.properties)),
              k(a) &&
                l.some(function (t) {
                  return Ee(e.properties[t]);
                }) &&
                (r = P(a)),
              l.map(function (n) {
                var i = e.properties[n];
                if (!Ee(i)) {
                  var o = t && t[n];
                  switch (K(i.type)) {
                    case 'array':
                      r[n] = Le(i, o);
                      break;
                    case 'object':
                      r[n] = Fe(i, o);
                      break;
                    default:
                      r[n] = $e(i, o);
                  }
                }
              }));
          }
        }
        return r;
      }
      function Le(e, t) {
        var r = [];
        if (e && 'array' === K(e.type)) {
          var n = t;
          R(n) &&
            ((R(e.default) && typeof n != typeof e.default) || !x(n)) &&
            (n = void 0);
          var i = R(n) ? n : e.default;
          if ('array' === K(e.type))
            if (x(i))
              i.map(function (t) {
                r.push(Ke(e.items || { type: 'object' }, t));
              });
            else if (i) r = i;
            else {
              var o = Ke(e.items || { type: 'object' }, i);
              r.push(o);
            }
          else r = R(i) ? i : [];
        }
        return r;
      }
      function Ke(e, t) {
        return 'object' === K(e.type)
          ? Fe(e, t)
          : 'array' === K(e.type)
            ? Le(e, t)
            : $e(e, t);
      }
      function De(e, t) {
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
          k(e)
            ? Object.keys(e).map(function (n) {
                var i = e[n],
                  o = t ? t + '-' + n : n;
                k(i) || x(i)
                  ? r.push({ title: n, value: o, key: o, children: Me(i, o) })
                  : r.push({ title: n, value: o, key: o });
              })
            : x(e) &&
              e.map(function (e, n) {
                var i = n.toString(),
                  o = t ? t + '-' + n : i;
                k(e) || x(e)
                  ? r.push({ title: i, value: o, key: o, children: Me(e, o) })
                  : r.push({ title: i, value: o, key: o });
              }),
          r
        );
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
