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
            return Ve;
          },
          TypeDataList: function () {
            return y;
          },
          dataRoute2dataPath: function () {
            return We;
          },
          defaultReportTextFields: function () {
            return Le;
          },
          editsParentStyle: function () {
            return Ue;
          },
          fieldPath: function () {
            return o;
          },
          fieldSegment: function () {
            return i;
          },
          getCurPosition: function () {
            return _;
          },
          getDefaultOptionVal: function () {
            return X;
          },
          getExpectType: function () {
            return U;
          },
          getInputTableKey: function () {
            return je;
          },
          getJsonDataByKeyRoute: function () {
            return R;
          },
          getNextIndexRoute: function () {
            return H;
          },
          getParentIndexRoute: function () {
            return V;
          },
          getParentIndexRoute_CurIndex: function () {
            return Z;
          },
          getParentKeyRoute: function () {
            return r;
          },
          getParentKeyRoute_CurKey: function () {
            return n;
          },
          getSchemaByIndexRoute: function () {
            return L;
          },
          getSchemaByKeyRoute: function () {
            return ie;
          },
          getSchemaVariables: function () {
            return re;
          },
          hasProperties: function () {
            return C;
          },
          hexToRgb: function () {
            return f;
          },
          indexRoute2keyRoute: function () {
            return oe;
          },
          inputTableValue: function () {
            return Oe;
          },
          isArray: function () {
            return S;
          },
          isBoolean: function () {
            return g;
          },
          isBorderType: function () {
            return Fe;
          },
          isColor: function () {
            return w;
          },
          isContainerSchema: function () {
            return J;
          },
          isDateStr: function () {
            return h;
          },
          isDateTimeStr: function () {
            return j;
          },
          isEmptySchema: function () {
            return B;
          },
          isEqual: function () {
            return P;
          },
          isEqualByIdT: function () {
            return $;
          },
          isFunction: function () {
            return q;
          },
          isNumber: function () {
            return b;
          },
          isObject: function () {
            return A;
          },
          isQuantity: function () {
            return k;
          },
          isSameParent: function () {
            return W;
          },
          isSelect: function () {
            return x;
          },
          isString: function () {
            return m;
          },
          isStructuredSchema: function () {
            return z;
          },
          isTimeStr: function () {
            return O;
          },
          isURL: function () {
            return v;
          },
          json2schema: function () {
            return ue;
          },
          json2treeData: function () {
            return _e;
          },
          keyRoute2indexRoute: function () {
            return ae;
          },
          migrateTemplate: function () {
            return Y;
          },
          moveBackward: function () {
            return Q;
          },
          moveForward: function () {
            return G;
          },
          normalizeSchema: function () {
            return ee;
          },
          objClone: function () {
            return N;
          },
          oldSchemaToNewSchema: function () {
            return me;
          },
          oldSchemaToNewSchemaV1: function () {
            return ve;
          },
          parseColor: function () {
            return s;
          },
          readThemeBorder: function () {
            return Ee;
          },
          registerExpectType: function () {
            return K;
          },
          reportTextFields: function () {
            return Me;
          },
          schema2json: function () {
            return ze;
          },
          schemaError: function () {
            return te;
          },
          themeBorderValue: function () {
            return Re;
          },
          truncate: function () {
            return E;
          },
          urlParse: function () {
            return I;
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
      function f(e) {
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
      function s(e) {
        if ('string' != typeof e) return null;
        var t = e.trim();
        if (t.startsWith('#')) {
          var r = f(t);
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
                type: 'object',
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
      function S(e) {
        var t = !1;
        return (
          'Array' === Object.prototype.toString.call(e).slice(8, -1) &&
            (t = !0),
          t
        );
      }
      function x(e) {
        if (!S(e)) return !1;
        for (var t = 0, r = e.length; t < r; t++) if (!m(e[t])) return !1;
        return !0;
      }
      function A(e) {
        var t = !1;
        return (
          'Object' === Object.prototype.toString.call(e).slice(8, -1) &&
            (t = !0),
          t
        );
      }
      function k(e) {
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
          null !== s(t) ||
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
      function I() {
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
      function N(e) {
        return (0, a.cloneDeep)(e);
      }
      function P(e, t) {
        return (0, a.isEqual)(e, t);
      }
      function $(e, t) {
        if (C(e) !== C(t) || typeof e != typeof t) return !1;
        if (A(e)) {
          var r = e.id,
            n = e.lastUpdateTime;
          if (r !== t.id || n !== t.lastUpdateTime) return !1;
          if (C(r) || C(n)) return !0;
        }
        return P(e, t);
      }
      function C(e) {
        var t = !1;
        return (null != e && (t = !0), t);
      }
      function E(e, t) {
        return (0, a.truncate)(e, t);
      }
      function R(e, t, r) {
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
              ? N([n])[0]
              : n
            : N(n)
          : n;
      }
      function M(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
        return n;
      }
      function L(e, t, r) {
        var n = t;
        if ('' === e) return r ? N(n) : n;
        for (
          var i,
            o = (function (e, t) {
              var r =
                ('undefined' != typeof Symbol && e[Symbol.iterator]) ||
                e['@@iterator'];
              if (r) return (r = r.call(e)).next.bind(r);
              if (
                Array.isArray(e) ||
                (r = (function (e, t) {
                  if (e) {
                    if ('string' == typeof e) return M(e, t);
                    var r = {}.toString.call(e).slice(8, -1);
                    return (
                      'Object' === r &&
                        e.constructor &&
                        (r = e.constructor.name),
                      'Map' === r || 'Set' === r
                        ? Array.from(e)
                        : 'Arguments' === r ||
                            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
                          ? M(e, t)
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
            })(String(e).split('-'));
          !(i = o()).done;
        ) {
          var a = i.value;
          if (!n || !/^(0|[1-9]\d*)$/.test(a)) return;
          if ('array' === n.type && '0' === a) n = n.items;
          else if (n.options && '0' === a) n = n.options;
          else {
            var u,
              l,
              p,
              c = (
                null !== (u = n.propertyOrder) && void 0 !== u
                  ? u
                  : Object.keys(
                      null !== (l = n.properties) && void 0 !== l ? l : {},
                    )
              )[Number(a)];
            if (
              void 0 === c ||
              !Object.prototype.hasOwnProperty.call(
                null !== (p = n.properties) && void 0 !== p ? p : {},
                c,
              )
            )
              return;
            n = n.properties[c];
          }
        }
        return r ? N(n) : n;
      }
      var F = {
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
      function U(e) {
        return F[e] || e;
      }
      function K(e, t) {
        F[e]
          ? console.warn(
              '当前已经存在' + e + '(' + F[e] + ')，暂时不支持覆盖。',
            )
          : (F[e] = t);
      }
      function D(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
        return n;
      }
      function B(e) {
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
      function J(e) {
        if ('event-action' === e.type) return !1;
        var t = !1,
          r = U(e.type),
          n = void 0 === e.isContainer || e.isContainer;
        return ('object' === r && n && (t = !0), t);
      }
      function z(e) {
        var t = !0;
        return (
          'object' === e.type && e.propertyOrder && e.properties
            ? e.propertyOrder.map(function (r) {
                var n = e.properties[r];
                ('object' === (null == n ? void 0 : n.type) &&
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
      function W(e, t) {
        var r = e.split('-'),
          n = t.split('-');
        return (r.pop(), n.pop(), r.join('-') === n.join('-'));
      }
      function _(e, t) {
        for (
          var r = e.split('-'), n = t.split('-'), i = 0;
          i < Math.min(r.length, n.length);
          i++
        ) {
          var o = Number(r[i]) - Number(n[i]);
          if (0 !== o) return o > 0 ? 'after' : 'before';
        }
        return r.length > n.length ? 'after' : 'before';
      }
      function V(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()];
        return (t.pop(), t.join('-'));
      }
      function H(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()],
          r = t.pop(),
          n = Number(r) + 1;
        return (t.push('' + n), t.join('-'));
      }
      function Z(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()],
          r = t.pop() || '';
        return [t.join('-'), r];
      }
      function G(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()],
          r = t.pop();
        return (t.push(Number(r) - 1), t.join('-'));
      }
      function Q(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()],
          r = t.pop();
        return (t.push(Number(r) + 1), t.join('-'));
      }
      function X(e, t) {
        var r = '',
          n = !1;
        if (!1 !== e.defaultActiveFirstOption && e.defaultActiveFirstOption)
          return (
            e.options && e.options[0] && ((r = e.options[0].value), (n = !0)),
            (t || e.multiple) && (r = n ? [r] : []),
            r
          );
      }
      function Y(e) {
        var t,
          r,
          n,
          i = null == e ? void 0 : e.properties,
          o = null == i ? void 0 : i.data;
        return 'jsonSchemaObject' === (null == e ? void 0 : e.title) &&
          'object' ===
            (null == i || null === (t = i.func) || void 0 === t
              ? void 0
              : t.type) &&
          'object' ===
            (null == i || null === (r = i.style) || void 0 === r
              ? void 0
              : r.type) &&
          'data' === (null == o ? void 0 : o.type) &&
          '数据设置' === o.title &&
          null !== (n = o.properties) &&
          void 0 !== n &&
          n.c
          ? c()({}, e, {
              properties: c()({}, i, { data: c()({}, o, { type: 'object' }) }),
            })
          : e;
      }
      function ee(e) {
        var t;
        if ('array' === (null == (e = Y(e)) ? void 0 : e.type) && e.items)
          return c()({}, e, { items: ee(e.items) });
        if ('object' !== (null == e ? void 0 : e.type) || !e.properties)
          return e;
        var r = Object.fromEntries(
          Object.keys(e.properties).map(function (t) {
            return [t, ee(e.properties[t])];
          }),
        );
        return c()({}, e, {
          properties: r,
          propertyOrder:
            null !== (t = e.propertyOrder) && void 0 !== t ? t : Object.keys(r),
        });
      }
      function te(e, t, r) {
        if (
          (void 0 === t && (t = '$'),
          !e || 'string' != typeof e.type || !e.type.trim())
        )
          return t + '.type 缺失';
        if (r && !r(e.type)) return t + '.type 未注册 ' + e.type;
        if ('array' === e.type) return te(e.items, t + '.items', r);
        if ('object' === e.type) {
          var n = e.properties;
          if (!n || 'object' != typeof n || Array.isArray(n))
            return t + '.properties 应为对象';
          var i = void 0 === e.propertyOrder ? Object.keys(n) : e.propertyOrder;
          if (!Array.isArray(i)) return t + '.propertyOrder 应为数组';
          for (
            var o,
              a = new Set(),
              u = (function (e, t) {
                var r =
                  ('undefined' != typeof Symbol && e[Symbol.iterator]) ||
                  e['@@iterator'];
                if (r) return (r = r.call(e)).next.bind(r);
                if (
                  Array.isArray(e) ||
                  (r = (function (e, t) {
                    if (e) {
                      if ('string' == typeof e) return D(e, t);
                      var r = {}.toString.call(e).slice(8, -1);
                      return (
                        'Object' === r &&
                          e.constructor &&
                          (r = e.constructor.name),
                        'Map' === r || 'Set' === r
                          ? Array.from(e)
                          : 'Arguments' === r ||
                              /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
                            ? D(e, t)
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
              })(i.entries());
            !(o = u()).done;
          ) {
            var l = o.value,
              p = l[0],
              c = l[1],
              f = t + '.propertyOrder[' + p + ']';
            if ('string' != typeof c || !c.trim()) return f + ' 字段名不能为空';
            if (a.has(c)) return f + ' 重复字段 ' + c;
            if (!Object.prototype.hasOwnProperty.call(n, c))
              return f + ' 未找到字段 ' + c;
            a.add(c);
            var s = te(n[c], t + '.properties.' + c, r);
            if (s) return s;
          }
          for (var d = 0, y = Object.keys(n); d < y.length; d++) {
            var v = y[d];
            if (!a.has(v)) return t + '.propertyOrder 遗漏字段 ' + v;
          }
        }
      }
      function re(e, t, r) {
        if (
          (void 0 === t && (t = ''), void 0 === r && (r = {}), !e || '' === t)
        )
          return [];
        var n = Z(t),
          i = n[0],
          o = n[1],
          a = L(i, e),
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
      function ne(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
        return n;
      }
      function ie(e, t, r) {
        for (
          var n,
            i = t,
            a = (function (e, t) {
              var r =
                ('undefined' != typeof Symbol && e[Symbol.iterator]) ||
                e['@@iterator'];
              if (r) return (r = r.call(e)).next.bind(r);
              if (
                Array.isArray(e) ||
                (r = (function (e, t) {
                  if (e) {
                    if ('string' == typeof e) return ne(e, t);
                    var r = {}.toString.call(e).slice(8, -1);
                    return (
                      'Object' === r &&
                        e.constructor &&
                        (r = e.constructor.name),
                      'Map' === r || 'Set' === r
                        ? Array.from(e)
                        : 'Arguments' === r ||
                            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
                          ? ne(e, t)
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
            })(o(e, i, !0));
          !(n = a()).done;
        ) {
          var u,
            l = n.value;
          if (!i || !l) return;
          if (
            'array' !== i.type ||
            ('items' !== l && !/^(0|[1-9]\d*)$/.test(l))
          ) {
            if (
              !Object.prototype.hasOwnProperty.call(
                null !== (u = i.properties) && void 0 !== u ? u : {},
                l,
              )
            )
              return;
            i = i.properties[l];
          } else i = i.items;
        }
        return r ? N(i) : i;
      }
      function oe(e, t) {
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
      function ae(e, t) {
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
                  : r.items && ('items' === l || /^(0|[1-9]\d*)$/.test(l))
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
      function ue(e) {
        var t;
        return (
          (t =
            e && A(e)
              ? (function (e) {
                  var t = {};
                  if (A(e)) {
                    var r = Object.keys(e);
                    (((t = N(y['empty-object'])).propertyOrder = r),
                      (t.properties = Object.fromEntries(
                        r.map(function (t) {
                          return [t, ue(e[t])];
                        }),
                      )));
                  }
                  return t;
                })(e)
              : e && S(e)
                ? (function (e) {
                    if (e.length && x(e)) {
                      var t = N(y.select);
                      return (
                        (t.multiple = !0),
                        (t.options = Array.from(new Set(e), function (e) {
                          return { label: e, value: e };
                        })),
                        t
                      );
                    }
                    var r = N(y['empty-array']);
                    if (e.length) {
                      var n = ue(e[0]),
                        i = JSON.stringify(n);
                      if (
                        e.some(function (e, t) {
                          return t > 0 && JSON.stringify(ue(e)) !== i;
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
                        ? N(y.boolean)
                        : b(e)
                          ? N(y.number)
                          : v(e)
                            ? N(y.url)
                            : h(e)
                              ? N(y.date)
                              : j(e)
                                ? N(y['date-time'])
                                : O(e)
                                  ? N(y.time)
                                  : w(e)
                                    ? N(y.color)
                                    : N(
                                        (null == e ? void 0 : e.length) > 30
                                          ? y.textarea
                                          : y.input,
                                      );
                  })(e)),
          t
        );
      }
      var le = require('lodash/clone'),
        pe = e.n(le),
        ce = require('lodash/isPlainObject'),
        fe = e.n(ce);
      function se(e, t) {
        var r =
          ('undefined' != typeof Symbol && e[Symbol.iterator]) ||
          e['@@iterator'];
        if (r) return (r = r.call(e)).next.bind(r);
        if (
          Array.isArray(e) ||
          (r = (function (e, t) {
            if (e) {
              if ('string' == typeof e) return de(e, t);
              var r = {}.toString.call(e).slice(8, -1);
              return (
                'Object' === r && e.constructor && (r = e.constructor.name),
                'Map' === r || 'Set' === r
                  ? Array.from(e)
                  : 'Arguments' === r ||
                      /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
                    ? de(e, t)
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
      function de(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
        return n;
      }
      function ye(e) {
        var t = new WeakMap(),
          r = [];
        function n(e) {
          if (!e || 'object' != typeof e) return e;
          if (t.has(e)) return t.get(e);
          if (!Array.isArray(e) && !fe()(e)) return N(e);
          var n = pe()(e);
          return (t.set(e, n), r.push(e), n);
        }
        for (var i = n(e); r.length;)
          for (
            var o, a = r.pop(), u = t.get(a), l = se(Reflect.ownKeys(u));
            !(o = l()).done;
          ) {
            var p = o.value,
              c = u[p];
            c && 'object' == typeof c && (u[p] = n(c));
          }
        return i;
      }
      function ve(e) {
        var t = ye(e);
        if (
          (!t.title && t.description && (t.title = t.description),
          t.type || (t.type = t.format),
          ('quantity' !== t.type &&
            'array' !== t.type &&
            'object' !== t.type) ||
            !C(t.default) ||
            delete t.default,
          'radio' === t.type &&
            ((t.type = 'string'),
            t.enum &&
              t.enumextra &&
              ((t.items = {
                type: 'string',
                enum: N(t.enum),
                enumextra: N(t.enumextra),
              }),
              delete t.enum,
              delete t.enumextra)),
          'quantity' === t.type)
        ) {
          var r = t.properties,
            n = N(y.quantity);
          if (r.quantity && A(r.quantity) && r.quantity.default) {
            var i = r.quantity.default;
            n.properties.quantity.default = 'percent' === i ? '%' : i;
          }
          t = n;
        }
        return (be(t, !0), t);
      }
      function me(e) {
        var t = ye(e);
        return (be(t, !1), t);
      }
      function be(e, t) {
        for (var r = [e], n = new Set(); r.length;) {
          var i = r.pop();
          if (!n.has(i)) {
            n.add(i);
            var o = t && i === e;
            if ((o || ge(i), i.properties)) {
              i.propertyOrder || (i.propertyOrder = Object.keys(i.properties));
              for (var a, u = se(i.propertyOrder); !(a = u()).done;) {
                var l = a.value;
                r.push(i.properties[l]);
              }
            }
            (o || 'array' === i.type) && i.items && r.push(i.items);
          }
        }
      }
      function ge(e) {
        (e.required || delete e.required,
          ('quantity' !== e.type &&
            'array' !== e.type &&
            'object' !== e.type) ||
            !C(e.default) ||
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
      function he(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
        return n;
      }
      function je(e) {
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
      function Oe(e, t) {
        var r = !0 === e.multiple,
          n =
            t && 'object' == typeof t && !Array.isArray(t) && void 0 === je(t)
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
              var u = je(n);
              return void 0 === u || a.has(u)
                ? 0
                : r
                  ? void a.set(u, n)
                  : { v: N(n) };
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
                    if ('string' == typeof e) return he(e, t);
                    var r = {}.toString.call(e).slice(8, -1);
                    return (
                      'Object' === r &&
                        e.constructor &&
                        (r = e.constructor.name),
                      'Map' === r || 'Set' === r
                        ? Array.from(e)
                        : 'Arguments' === r ||
                            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
                          ? he(e, t)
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
        return r ? N(Array.from(a.values())) : '';
      }
      function Se(e, t) {
        var r =
          ('undefined' != typeof Symbol && e[Symbol.iterator]) ||
          e['@@iterator'];
        if (r) return (r = r.call(e)).next.bind(r);
        if (
          Array.isArray(e) ||
          (r = (function (e, t) {
            if (e) {
              if ('string' == typeof e) return xe(e, t);
              var r = {}.toString.call(e).slice(8, -1);
              return (
                'Object' === r && e.constructor && (r = e.constructor.name),
                'Map' === r || 'Set' === r
                  ? Array.from(e)
                  : 'Arguments' === r ||
                      /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
                    ? xe(e, t)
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
      function xe(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
        return n;
      }
      var Ae = ['top', 'right', 'bottom', 'left'],
        ke = ['width', 'style', 'color'],
        we =
          /^border(?:-?(top|right|bottom|left))?(?:-?(width|style|color))?$/i,
        qe =
          /^(none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i,
        Ie = /^(?:[+.\d]|thin$|medium$|thick$|(?:calc|min|max|clamp)\()/i;
      function Te(e) {
        return e[0].toUpperCase() + e.slice(1);
      }
      function Ne(e) {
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
      function Pe(e) {
        var t = {},
          r = Ne(e);
        return (
          r.forEach(function (e, n) {
            var i = 3 === r.length && 0 === n && /^var\(/i.test(e);
            qe.test(e)
              ? (t.style = e)
              : Ie.test(e) || i
                ? (t.width = $e('width', e))
                : (t.color = e);
          }),
          t
        );
      }
      function $e(e, t) {
        var r = String(null != t ? t : '').trim();
        return 'width' === e && /^(?:\d+\.?\d*|\.\d+)$/.test(r) && Number(r)
          ? r + 'px'
          : r || void 0;
      }
      function Ce(e) {
        for (
          var t = c()({}, e),
            r = Ae.map(function () {
              return {};
            }),
            n = function () {
              var e,
                n,
                a = o[i],
                u = a[0],
                l = a[1],
                p = we.exec(u);
              if (!p) return 1;
              delete t[u];
              var f =
                  null === (e = p[1]) || void 0 === e
                    ? void 0
                    : e.toLowerCase(),
                s =
                  null === (n = p[2]) || void 0 === n
                    ? void 0
                    : n.toLowerCase();
              if (s)
                if (f) {
                  var d = Ae.findIndex(function (e) {
                    return e === f;
                  });
                  r[d][s] = $e(s, l);
                } else {
                  var y = Ne(l),
                    v = y[0],
                    m = y[1],
                    b = void 0 === m ? v : m,
                    g = y[2],
                    h = void 0 === g ? v : g,
                    j = y[3];
                  [v, b, h, void 0 === j ? b : j].forEach(function (e, t) {
                    r[t][s] = $e(s, e);
                  });
                }
              else {
                var O = Pe(l);
                Ae.forEach(function (e, t) {
                  (f && e !== f) || (r[t] = c()({}, O));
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
      function Ee(e, t) {
        var r = Ce(e).edges;
        if ('all' !== t) return r[Ae.indexOf(t)];
        for (
          var n,
            i = {},
            o = function () {
              var e = n.value;
              r.every(function (t) {
                return t[e] === r[0][e];
              }) && (i[e] = r[0][e]);
            },
            a = Se(ke);
          !(n = a()).done;
        )
          o();
        return i;
      }
      function Re(e, t) {
        var r = Ce(e),
          n = r.edges,
          i = r.rest;
        function o(e, t) {
          var r = ke
            .map(function (e) {
              return t[e];
            })
            .filter(Boolean)
            .join(' ');
          if (r) {
            var n = Pe(r);
            if (
              ke.every(function (e) {
                return n[e] === t[e];
              })
            )
              i[e] = r;
            else
              for (var o, a = Se(ke); !(o = a()).done;) {
                var u = o.value;
                t[u] && (i[e + Te(u)] = t[u]);
              }
          }
        }
        return (
          t &&
            Ae.forEach(function (e, r) {
              ('all' !== t.side && t.side !== e) ||
                (n[r][t.key] = $e(t.key, t.value));
            }),
          n.every(function (e) {
            return ke.every(function (t) {
              return e[t] === n[0][t];
            });
          })
            ? o('border', n[0])
            : Ae.forEach(function (e, t) {
                return o('border' + Te(e), n[t]);
              }),
          i
        );
      }
      var Me = [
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
        Le = Me.map(function (e) {
          return e.key;
        });
      function Fe(e) {
        return 'border' === e || 'border-style' === e;
      }
      function Ue(e) {
        return (
          !0 === e.bindToParent &&
          ('date-range' === e.type ||
            (Fe(e.type) && 'theme' !== e.borderMode) ||
            ('background-style' === e.type && 'chart' === e.styleMode))
        );
      }
      function Ke(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
        return n;
      }
      function De(e, t) {
        var r, n, i, o, a;
        if ('json' === e.type) {
          var u = function (t) {
            return (
              void 0 !== t &&
              !q(t) &&
              ('array' === e.jsonKind ? S(t) : 'object' !== e.jsonKind || A(t))
            );
          };
          if (u(t)) return N(t);
          var l = e.default;
          if ('string' == typeof l)
            try {
              l = JSON.parse(l);
            } catch (e) {}
          return u(l) ? N(l) : 'array' === e.jsonKind ? [] : {};
        }
        if ('select' === e.type && e.withLabel && void 0 !== t) return N(t);
        if ('input-table' === e.type) return Oe(e, t);
        var p,
          c,
          f = void 0,
          s = t;
        C(s) &&
          C(e.default) &&
          (typeof s != typeof e.default ||
            ((p = s),
            (c = e.default),
            A(p) + '-' + S(p) != A(c) + '-' + S(c))) &&
          (s = void 0);
        var d,
          v = C(s) ? s : e.default;
        switch (e.type) {
          case 'input-formula':
            f =
              'string' == typeof t
                ? t
                : 'string' == typeof e.default
                  ? e.default
                  : '';
            break;
          case 'select':
          case 'radio':
            f = null != v ? v : X(e);
            break;
          case 'checkboxes':
            f = null != v ? v : X(e, !0);
            break;
          case 'color':
            (('#fff' !== v && '#FFF' !== v) || (v = '#ffffff'),
              (f = C(v) ? v : '#ffffff'));
            break;
          case 'boolean':
            f = !!C(v) && v;
            break;
          case 'border-radius':
            var m = null != t ? t : e.default;
            return A(m)
              ? N(m)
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
            f = C(v) ? v : void 0;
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
            f = C(v) ? v : '' + g + b;
            break;
          default:
            if (
              void 0 !== t &&
              (e.typeOn ||
                ((d = e.type),
                !Object.prototype.hasOwnProperty.call(y, d) &&
                  U(d) === d &&
                  'input-rate' !== d &&
                  'button-group-select' !== d))
            )
              return N(t);
            f = C(v) ? v : void 0;
        }
        return N(f);
      }
      function Be(e, t) {
        e = Y(e);
        var r = {},
          n = e.type;
        if (A(e) && 'object' === U(e.type)) {
          if ('event-action' === n) return A(t) ? N(t) : {};
          var i = e,
            o = t;
          C(o) &&
            ((C(i.default) && typeof o != typeof e.default) || !A(o)) &&
            (o = void 0);
          var a = C(o) ? o : i.default;
          if ('flex-style' === n)
            return c()(
              {},
              d.default,
              A(i.default) ? N(i.default) : {},
              A(o) ? N(o) : {},
            );
          if (
            'date-range' === n ||
            'text-style' === n ||
            Fe(n) ||
            'background-style' === n
          ) {
            var u = A(a) ? N(a) : {};
            return Fe(n) && 'theme' === e.borderMode ? Re(u) : u;
          }
          if (!1 === e.isContainer && a && A(a) && '{}' !== JSON.stringify(a))
            r = N(a);
          else if (void 0 === o && i.default && A(i.default)) r = N(i.default);
          else if (e.properties) {
            var l = [];
            if (e.propertyOrder)
              for (
                var p,
                  f = (function (e, t) {
                    var r =
                      ('undefined' != typeof Symbol && e[Symbol.iterator]) ||
                      e['@@iterator'];
                    if (r) return (r = r.call(e)).next.bind(r);
                    if (
                      Array.isArray(e) ||
                      (r = (function (e, t) {
                        if (e) {
                          if ('string' == typeof e) return Ke(e, t);
                          var r = {}.toString.call(e).slice(8, -1);
                          return (
                            'Object' === r &&
                              e.constructor &&
                              (r = e.constructor.name),
                            'Map' === r || 'Set' === r
                              ? Array.from(e)
                              : 'Arguments' === r ||
                                  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(
                                    r,
                                  )
                                ? Ke(e, t)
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
                  })((l = e.propertyOrder));
                !(p = f()).done;
              ) {
                var s = p.value;
                if (!Object.prototype.hasOwnProperty.call(e.properties, s))
                  throw new Error('propertyOrder 未找到字段 ' + s);
              }
            else l = Object.keys(e.properties);
            (A(a) &&
              l.some(function (t) {
                return Ue(e.properties[t]);
              }) &&
              (r = N(a)),
              l.map(function (n) {
                var i = e.properties[n];
                if (!Ue(i)) {
                  var o = t && t[n];
                  switch (U(i.type)) {
                    case 'array':
                      r[n] = Je(i, o);
                      break;
                    case 'object':
                      r[n] = Be(i, o);
                      break;
                    default:
                      r[n] = De(i, o);
                  }
                }
              }));
          }
        }
        return r;
      }
      function Je(e, t) {
        var r = [];
        if (e && 'array' === U(e.type)) {
          var n = t;
          C(n) &&
            ((C(e.default) && typeof n != typeof e.default) || !S(n)) &&
            (n = void 0);
          var i = C(n) ? n : e.default;
          if ('array' === U(e.type))
            if (S(i))
              i.map(function (t) {
                r.push(ze(e.items || { type: 'object' }, t));
              });
            else if (i) r = N(i);
            else {
              var o = ze(e.items || { type: 'object' }, i);
              void 0 !== o && r.push(o);
            }
          else r = C(i) ? i : [];
        }
        return r;
      }
      function ze(e, t) {
        return 'object' === U(e.type)
          ? Be(e, t)
          : 'array' === U(e.type)
            ? Je(e, t)
            : De(e, t);
      }
      function We(e, t) {
        var r = t || 'data';
        return (
          e.split('-').map(function (e) {
            r = /^\d+$/.test(e) ? r + '[' + e + ']' : r + '.' + e;
          }),
          r
        );
      }
      function _e(e, t) {
        var r = [];
        return (
          A(e)
            ? Object.keys(e).map(function (n) {
                var i = e[n],
                  o = t ? t + '-' + n : n;
                A(i) || S(i)
                  ? r.push({ title: n, value: o, key: o, children: _e(i, o) })
                  : r.push({ title: n, value: o, key: o });
              })
            : S(e) &&
              e.map(function (e, n) {
                var i = n.toString(),
                  o = t ? t + '-' + n : i;
                A(e) || S(e)
                  ? r.push({ title: i, value: o, key: o, children: _e(e, o) })
                  : r.push({ title: i, value: o, key: o });
              }),
          r
        );
      }
      var Ve = [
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
