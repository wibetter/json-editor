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
      function o(e) {
        return e
          ? e.split('-').map(function (e) {
              return e.replace(/~1/g, '-').replace(/~0/g, '~');
            })
          : [];
      }
      (e.r(t),
        e.d(t, {
          KeyWordList: function () {
            return Fe;
          },
          TypeDataList: function () {
            return y;
          },
          dataRoute2dataPath: function () {
            return Le;
          },
          defaultReportTextFields: function () {
            return $e;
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
            return _;
          },
          getDefaultOptionVal: function () {
            return X;
          },
          getExpectType: function () {
            return U;
          },
          getInputTableKey: function () {
            return ye;
          },
          getJsonDataByKeyRoute: function () {
            return R;
          },
          getNextIndexRoute: function () {
            return V;
          },
          getParentIndexRoute: function () {
            return H;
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
            return M;
          },
          getSchemaByKeyRoute: function () {
            return ne;
          },
          getSchemaVariables: function () {
            return te;
          },
          hasProperties: function () {
            return E;
          },
          hexToRgb: function () {
            return s;
          },
          indexRoute2keyRoute: function () {
            return ie;
          },
          inputTableValue: function () {
            return ve;
          },
          isArray: function () {
            return S;
          },
          isBoolean: function () {
            return g;
          },
          isBorderType: function () {
            return Ce;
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
            return $;
          },
          isEqualByIdT: function () {
            return C;
          },
          isFunction: function () {
            return I;
          },
          isNumber: function () {
            return m;
          },
          isObject: function () {
            return k;
          },
          isQuantity: function () {
            return A;
          },
          isSameParent: function () {
            return W;
          },
          isSelect: function () {
            return x;
          },
          isString: function () {
            return b;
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
            return fe;
          },
          json2treeData: function () {
            return Me;
          },
          keyRoute2indexRoute: function () {
            return oe;
          },
          moveBackward: function () {
            return Q;
          },
          moveForward: function () {
            return G;
          },
          normalizeSchema: function () {
            return Y;
          },
          objClone: function () {
            return P;
          },
          parseColor: function () {
            return f;
          },
          readThemeBorder: function () {
            return Te;
          },
          registerExpectType: function () {
            return K;
          },
          reportTextFields: function () {
            return Pe;
          },
          schema2json: function () {
            return Re;
          },
          schemaError: function () {
            return ee;
          },
          themeBorderValue: function () {
            return Ne;
          },
          truncate: function () {
            return q;
          },
          urlParse: function () {
            return T;
          },
          urlStringify: function () {
            return N;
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
      function b(e) {
        return 'String' === Object.prototype.toString.call(e).slice(8, -1);
      }
      function m(e) {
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
        for (var t = 0, r = e.length; t < r; t++) if (!b(e[t])) return !1;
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
        return y.quantity.properties.quantity.options.some(function (t) {
          return t.value === e;
        });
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
      function I(e) {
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
          location.search && (e = l().parse(location.search.substring(1))),
          e
        );
      }
      function N(e) {
        var t = '';
        return (e && (t = l().stringify(e)), t);
      }
      function P(e) {
        return null !== e && 'object' == typeof e ? (0, a.cloneDeep)(e) : e;
      }
      function $(e, t) {
        return (0, a.isEqual)(e, t);
      }
      function C(e, t) {
        if (E(e) !== E(t) || typeof e != typeof t) return !1;
        if (k(e)) {
          var r = e.id,
            n = e.lastUpdateTime;
          if (r !== t.id || n !== t.lastUpdateTime) return !1;
          if (E(r) || E(n)) return !0;
        }
        return $(e, t);
      }
      function E(e) {
        var t = !1;
        return (null != e && (t = !0), t);
      }
      function q(e, t) {
        return (0, a.truncate)(e, t);
      }
      function R(e, t, r) {
        var n = t;
        if (e)
          for (var i = o(e), a = 0, u = i.length; a < u; a++) {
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
      function L(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
        return n;
      }
      function M(e, t, r) {
        var n = t;
        if ('' === e) return r ? P(n) : n;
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
                    if ('string' == typeof e) return L(e, t);
                    var r = {}.toString.call(e).slice(8, -1);
                    return (
                      'Object' === r &&
                        e.constructor &&
                        (r = e.constructor.name),
                      'Map' === r || 'Set' === r
                        ? Array.from(e)
                        : 'Arguments' === r ||
                            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
                          ? L(e, t)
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
        return r ? P(n) : n;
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
      function H(e) {
        var t = 'string' == typeof e ? e.split('-') : [e.toString()];
        return (t.pop(), t.join('-'));
      }
      function V(e) {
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
            Array.isArray(e.options) &&
              e.options[0] &&
              ((r = e.options[0].value), (n = !0)),
            (t || e.multiple) && (r = n ? [r] : []),
            r
          );
      }
      function Y(e) {
        var t;
        if ('array' === (null == e ? void 0 : e.type) && e.items)
          return c()({}, e, { items: Y(e.items) });
        if ('object' !== (null == e ? void 0 : e.type) || !e.properties)
          return e;
        var r = Object.fromEntries(
          Object.keys(e.properties).map(function (t) {
            return [t, Y(e.properties[t])];
          }),
        );
        return c()({}, e, {
          properties: r,
          propertyOrder:
            null !== (t = e.propertyOrder) && void 0 !== t ? t : Object.keys(r),
        });
      }
      function ee(e, t, r) {
        if (
          (void 0 === t && (t = '$'),
          !e || 'string' != typeof e.type || !e.type.trim())
        )
          return t + '.type 缺失';
        if (r && !r(e.type)) return t + '.type 未注册 ' + e.type;
        if ('array' === e.type) return ee(e.items, t + '.items', r);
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
              s = t + '.propertyOrder[' + p + ']';
            if ('string' != typeof c || !c.trim()) return s + ' 字段名不能为空';
            if (a.has(c)) return s + ' 重复字段 ' + c;
            if (!Object.prototype.hasOwnProperty.call(n, c))
              return s + ' 未找到字段 ' + c;
            a.add(c);
            var f = ee(n[c], t + '.properties.' + c, r);
            if (f) return f;
          }
          for (var d = 0, y = Object.keys(n); d < y.length; d++) {
            var v = y[d];
            if (!a.has(v)) return t + '.propertyOrder 遗漏字段 ' + v;
          }
        }
      }
      function te(e, t, r) {
        if (
          (void 0 === t && (t = ''), void 0 === r && (r = {}), !e || '' === t)
        )
          return [];
        var n = Z(t),
          i = n[0],
          o = n[1],
          a = M(i, e),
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
      function re(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
        return n;
      }
      function ne(e, t, r) {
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
                    if ('string' == typeof e) return re(e, t);
                    var r = {}.toString.call(e).slice(8, -1);
                    return (
                      'Object' === r &&
                        e.constructor &&
                        (r = e.constructor.name),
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
                  return n >= e.length
                    ? { done: !0 }
                    : { done: !1, value: e[n++] };
                };
              }
              throw new TypeError(
                'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
              );
            })(o(e));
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
        return r ? P(i) : i;
      }
      function ie(e, t) {
        for (
          var r = t,
            n = '',
            o = 'string' == typeof e ? e.split('-') : [e.toString()],
            a = 0,
            u = o.length;
          a < u;
          a++
        ) {
          var l = o[a];
          if ('0' === l && r.items)
            ((r = r.items), (n = n ? n + '-items' : 'items'));
          else if ('0' === l && r.options)
            ((r = r.options), (n = n ? n + '-options' : 'options'));
          else if (l) {
            var p = '0';
            (r.propertyOrder
              ? (p = r.propertyOrder[l])
              : r.properties && (p = Object.keys(r.properties)[Number(l)]),
              (r = r.properties[p]));
            var c = p && i(p);
            n = n ? n + '-' + c : c;
          }
        }
        return n;
      }
      function oe(e, t) {
        for (var r = t, n = '', i = o(e), a = 0, u = i.length; a < u; a++) {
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
      var ae = require('@babel/runtime/helpers/objectWithoutPropertiesLoose'),
        ue = e.n(ae),
        le = ['properties'],
        pe = ['options'],
        ce = ['items'];
      function se(e, t) {
        if (k(e)) {
          var r = y['empty-object'],
            n = (r.properties, ue()(r, le)),
            i = Object.keys(e);
          return c()({}, t ? P(n) : n, {
            propertyOrder: i,
            properties: Object.fromEntries(
              i.map(function (r) {
                return [r, se(e[r], t)];
              }),
            ),
          });
        }
        if (!S(e)) {
          var o = (function (e) {
            return null === e
              ? { type: 'json', default: null }
              : g(e)
                ? y.boolean
                : m(e)
                  ? y.number
                  : v(e)
                    ? y.url
                    : h(e)
                      ? y.date
                      : j(e)
                        ? y['date-time']
                        : O(e)
                          ? y.time
                          : w(e)
                            ? y.color
                            : (null == e ? void 0 : e.length) > 30
                              ? y.textarea
                              : y.input;
          })(e);
          return t ? P(o) : o;
        }
        if (!e.length) {
          var a = y['empty-array'];
          return t ? P(a) : a;
        }
        if (x(e)) {
          var u = y.select,
            l = (u.options, ue()(u, pe));
          return c()({}, t ? P(l) : l, {
            multiple: !0,
            options: Array.from(new Set(e), function (e) {
              return { label: e, value: e };
            }),
          });
        }
        var p = se(e[0], t);
        if (e.length > 1)
          for (var s = JSON.stringify(p), f = 1; f < e.length; f++)
            if (JSON.stringify(se(e[f], !1)) !== s)
              return {
                type: 'json',
                jsonKind: 'array',
                title: '数组 JSON',
                default: [],
              };
        var d = y['empty-array'],
          b = (d.items, ue()(d, ce));
        return c()({}, t ? P(b) : b, { items: p });
      }
      function fe(e) {
        return se(e, !0);
      }
      function de(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
        return n;
      }
      function ye(e) {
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
      function ve(e, t) {
        var r = !0 === e.multiple,
          n = null != t ? t : e.default;
        if (!r) {
          if (null == n) return;
          return void 0 === ye(n) ? '' : P(n);
        }
        if (!Array.isArray(n)) return [];
        for (
          var i,
            o = new Map(),
            a = (function (e, t) {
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
                      'Object' === r &&
                        e.constructor &&
                        (r = e.constructor.name),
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
                  return n >= e.length
                    ? { done: !0 }
                    : { done: !1, value: e[n++] };
                };
              }
              throw new TypeError(
                'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
              );
            })(n);
          !(i = a()).done;
        ) {
          var u = i.value,
            l = ye(u);
          void 0 === l || o.has(l) || o.set(l, u);
        }
        return P(Array.from(o.values()));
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
      var ge = ['top', 'right', 'bottom', 'left'],
        he = ['width', 'style', 'color'],
        je =
          /^border(?:-?(top|right|bottom|left))?(?:-?(width|style|color))?$/i,
        Oe =
          /^(none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i,
        Se = /^(?:[+.\d]|thin$|medium$|thick$|(?:calc|min|max|clamp)\()/i;
      function xe(e) {
        return e[0].toUpperCase() + e.slice(1);
      }
      function ke(e) {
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
      function Ae(e) {
        var t = {},
          r = ke(e);
        return (
          r.forEach(function (e, n) {
            var i = 3 === r.length && 0 === n && /^var\(/i.test(e);
            Oe.test(e)
              ? (t.style = e)
              : Se.test(e) || i
                ? (t.width = we('width', e))
                : (t.color = e);
          }),
          t
        );
      }
      function we(e, t) {
        var r = String(null != t ? t : '').trim();
        return 'width' === e && /^(?:\d+\.?\d*|\.\d+)$/.test(r) && Number(r)
          ? r + 'px'
          : r || void 0;
      }
      function Ie(e) {
        for (
          var t = c()({}, e),
            r = ge.map(function () {
              return {};
            }),
            n = function () {
              var e,
                n,
                a = o[i],
                u = a[0],
                l = a[1],
                p = je.exec(u);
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
                  var d = ge.findIndex(function (e) {
                    return e === s;
                  });
                  r[d][f] = we(f, l);
                } else {
                  var y = ke(l),
                    v = y[0],
                    b = y[1],
                    m = void 0 === b ? v : b,
                    g = y[2],
                    h = void 0 === g ? v : g,
                    j = y[3];
                  [v, m, h, void 0 === j ? m : j].forEach(function (e, t) {
                    r[t][f] = we(f, e);
                  });
                }
              else {
                var O = Ae(l);
                ge.forEach(function (e, t) {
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
        var r = Ie(e).edges;
        if ('all' !== t) return r[ge.indexOf(t)];
        for (
          var n,
            i = {},
            o = function () {
              var e = n.value;
              r.every(function (t) {
                return t[e] === r[0][e];
              }) && (i[e] = r[0][e]);
            },
            a = be(he);
          !(n = a()).done;
        )
          o();
        return i;
      }
      function Ne(e, t) {
        var r = Ie(e),
          n = r.edges,
          i = r.rest;
        function o(e, t) {
          var r = he
            .map(function (e) {
              return t[e];
            })
            .filter(Boolean)
            .join(' ');
          if (r) {
            var n = Ae(r);
            if (
              he.every(function (e) {
                return n[e] === t[e];
              })
            )
              i[e] = r;
            else
              for (var o, a = be(he); !(o = a()).done;) {
                var u = o.value;
                t[u] && (i[e + xe(u)] = t[u]);
              }
          }
        }
        return (
          t &&
            ge.forEach(function (e, r) {
              ('all' !== t.side && t.side !== e) ||
                (n[r][t.key] = we(t.key, t.value));
            }),
          n.every(function (e) {
            return he.every(function (t) {
              return e[t] === n[0][t];
            });
          })
            ? o('border', n[0])
            : ge.forEach(function (e, t) {
                return o('border' + xe(e), n[t]);
              }),
          i
        );
      }
      var Pe = [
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
        $e = Pe.map(function (e) {
          return e.key;
        });
      function Ce(e) {
        return 'border' === e || 'border-style' === e;
      }
      function Ee(e) {
        return (
          !0 === e.bindToParent &&
          ('date-range' === e.type ||
            (Ce(e.type) && 'theme' !== e.borderMode) ||
            ('background-style' === e.type && 'chart' === e.styleMode))
        );
      }
      function qe(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
        return n;
      }
      function Re(e, t) {
        var r = U(e.type);
        return 'object' === r
          ? (function (e, t) {
              var r = e.type,
                n = e.properties,
                i = e.propertyOrder;
              if ('event-action' === r) return k(t) ? P(t) : {};
              var o = k(t) ? t : void 0,
                a = k(e.default) ? e.default : void 0,
                u = null != o ? o : a;
              if ('flex-style' === r) return P(c()({}, d.default, a, o));
              if (
                'date-range' === r ||
                'text-style' === r ||
                Ce(r) ||
                'background-style' === r
              ) {
                var l = P(null != u ? u : {});
                return Ce(r) && 'theme' === e.borderMode ? Ne(l) : l;
              }
              if (
                (!o && a) ||
                (!1 === e.isContainer && u && Object.keys(u).length)
              )
                return P(u);
              if (!n) return {};
              for (
                var p,
                  s = {},
                  f = !1,
                  y = (function (e, t) {
                    var r =
                      ('undefined' != typeof Symbol && e[Symbol.iterator]) ||
                      e['@@iterator'];
                    if (r) return (r = r.call(e)).next.bind(r);
                    if (
                      Array.isArray(e) ||
                      (r = (function (e, t) {
                        if (e) {
                          if ('string' == typeof e) return qe(e, t);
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
                                ? qe(e, t)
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
                  })(null != i ? i : Object.keys(n));
                !(p = y()).done;
              ) {
                var v = p.value;
                if (!Object.prototype.hasOwnProperty.call(n, v))
                  throw new Error('propertyOrder 未找到字段 ' + v);
                var b = n[v];
                Ee(b) ? (f = !0) : (s[v] = Re(b, null == o ? void 0 : o[v]));
              }
              if (f && o)
                for (var m = 0, g = Object.keys(o); m < g.length; m++) {
                  var h = g[m];
                  Object.prototype.hasOwnProperty.call(s, h) ||
                    (s[h] = P(o[h]));
                }
              return s;
            })(e, t)
          : 'array' === r
            ? (function (e, t) {
                var r,
                  n =
                    null !== (r = e.items) && void 0 !== r
                      ? r
                      : { type: 'object' },
                  i = S(t) ? t : e.default;
                if (S(i))
                  return i.map(function (e) {
                    return Re(n, e);
                  });
                var o = Re(n);
                return void 0 === o ? [] : [o];
              })(e, t)
            : (function (e, t) {
                var r, n, i, o, a;
                if ('json' === e.type) {
                  var u = function (t) {
                    return (
                      void 0 !== t &&
                      !I(t) &&
                      ('array' === e.jsonKind
                        ? S(t)
                        : 'object' !== e.jsonKind || k(t))
                    );
                  };
                  if (u(t)) return P(t);
                  var l = e.default;
                  if ('string' == typeof l)
                    try {
                      var p = JSON.parse(l);
                      if (u(p)) return p;
                    } catch (e) {}
                  return u(l) ? P(l) : 'array' === e.jsonKind ? [] : {};
                }
                if ('select' === e.type && e.withLabel && void 0 !== t)
                  return P(t);
                if ('input-table' === e.type) return ve(e, t);
                var c,
                  s,
                  f = void 0,
                  d = t;
                E(d) &&
                  E(e.default) &&
                  (typeof d != typeof e.default ||
                    ((c = d),
                    (s = e.default),
                    k(c) !== k(s) || S(c) !== S(s))) &&
                  (d = void 0);
                var v,
                  b = E(d) ? d : e.default;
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
                    f = null != b ? b : X(e);
                    break;
                  case 'checkboxes':
                    f = null != b ? b : X(e, !0);
                    break;
                  case 'color':
                    (('#fff' !== b && '#FFF' !== b) || (b = '#ffffff'),
                      (f = E(b) ? b : '#ffffff'));
                    break;
                  case 'boolean':
                    f = !!E(b) && b;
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
                    f = E(b) ? b : void 0;
                    break;
                  case 'quantity':
                    var g =
                        (null === (i = e.properties) ||
                        void 0 === i ||
                        null === (i = i.quantity) ||
                        void 0 === i
                          ? void 0
                          : i.default) || 'px',
                      h =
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
                    f = 'string' == typeof b ? b : '' + h + g;
                    break;
                  default:
                    if (
                      void 0 !== t &&
                      (e.typeOn ||
                        ((v = e.type),
                        !Object.prototype.hasOwnProperty.call(y, v) &&
                          U(v) === v &&
                          'input-rate' !== v &&
                          'button-group-select' !== v))
                    )
                      return P(t);
                    f = E(b) ? b : void 0;
                }
                return P(f);
              })(e, t);
      }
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
          k(e)
            ? Object.keys(e).map(function (n) {
                var i = e[n],
                  o = t ? t + '-' + n : n;
                k(i) || S(i)
                  ? r.push({ title: n, value: o, key: o, children: Me(i, o) })
                  : r.push({ title: n, value: o, key: o });
              })
            : S(e) &&
              e.map(function (e, n) {
                var i = n.toString(),
                  o = t ? t + '-' + n : i;
                k(e) || S(e)
                  ? r.push({ title: i, value: o, key: o, children: Me(e, o) })
                  : r.push({ title: i, value: o, key: o });
              }),
          r
        );
      }
      var Fe = [
        'key',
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
