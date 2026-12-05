/*! For license information please see index.js.LICENSE.txt */
!(function (e, t) {
  'object' == typeof exports && 'object' == typeof module
    ? (module.exports = t())
    : 'function' == typeof define && define.amd
      ? define([], t)
      : 'object' == typeof exports
        ? (exports.JSONSchemaEditor = t())
        : (e.JSONSchemaEditor = t());
})(this, function () {
  return (function () {
    var e = {
        286: function () {},
        382: function () {},
        961: function () {},
        80: function () {},
        707: function () {},
        915: function (e, t, n) {
          var a = n(286);
          (a.__esModule && (a = a.default),
            'string' == typeof a && (a = [[e.id, a, '']]),
            a.locals && (e.exports = a.locals),
            (0, n(611).A)('5e9c0933', a, !1, { sourceMap: !1 }));
        },
        23: function (e, t, n) {
          var a = n(382);
          (a.__esModule && (a = a.default),
            'string' == typeof a && (a = [[e.id, a, '']]),
            a.locals && (e.exports = a.locals),
            (0, n(611).A)('adbe60da', a, !1, { sourceMap: !1 }));
        },
        40: function (e, t, n) {
          var a = n(961);
          (a.__esModule && (a = a.default),
            'string' == typeof a && (a = [[e.id, a, '']]),
            a.locals && (e.exports = a.locals),
            (0, n(611).A)('405d88dc', a, !1, { sourceMap: !1 }));
        },
        617: function (e, t, n) {
          var a = n(80);
          (a.__esModule && (a = a.default),
            'string' == typeof a && (a = [[e.id, a, '']]),
            a.locals && (e.exports = a.locals),
            (0, n(611).A)('9c82b91a', a, !1, { sourceMap: !1 }));
        },
        790: function (e, t, n) {
          var a = n(707);
          (a.__esModule && (a = a.default),
            'string' == typeof a && (a = [[e.id, a, '']]),
            a.locals && (e.exports = a.locals),
            (0, n(611).A)('2b121068', a, !1, { sourceMap: !1 }));
        },
        611: function (e, t, n) {
          'use strict';
          function a(e, t) {
            for (var n = [], a = {}, r = 0; r < t.length; r++) {
              var o = t[r],
                i = o[0],
                s = {
                  id: e + ':' + r,
                  css: o[1],
                  media: o[2],
                  sourceMap: o[3],
                };
              a[i]
                ? a[i].parts.push(s)
                : n.push((a[i] = { id: i, parts: [s] }));
            }
            return n;
          }
          n.d(t, {
            A: function () {
              return m;
            },
          });
          var r = 'undefined' != typeof document;
          if ('undefined' != typeof DEBUG && DEBUG && !r)
            throw new Error(
              "vue-style-loader cannot be used in a non-browser environment. Use { target: 'node' } in your Webpack config to indicate a server-rendering environment.",
            );
          var o = {},
            i =
              r && (document.head || document.getElementsByTagName('head')[0]),
            s = null,
            l = 0,
            d = !1,
            p = function () {},
            c = null,
            u = 'data-vue-ssr-id',
            h =
              'undefined' != typeof navigator &&
              /msie [6-9]\b/.test(navigator.userAgent.toLowerCase());
          function m(e, t, n, r) {
            ((d = n), (c = r || {}));
            var i = a(e, t);
            return (
              y(i),
              function (t) {
                for (var n = [], r = 0; r < i.length; r++) {
                  var s = i[r];
                  ((l = o[s.id]).refs--, n.push(l));
                }
                for (
                  t ? y((i = a(e, t))) : (i = []), r = 0;
                  r < n.length;
                  r++
                ) {
                  var l;
                  if (0 === (l = n[r]).refs) {
                    for (var d = 0; d < l.parts.length; d++) l.parts[d]();
                    delete o[l.id];
                  }
                }
              }
            );
          }
          function y(e) {
            for (var t = 0; t < e.length; t++) {
              var n = e[t],
                a = o[n.id];
              if (a) {
                a.refs++;
                for (var r = 0; r < a.parts.length; r++) a.parts[r](n.parts[r]);
                for (; r < n.parts.length; r++) a.parts.push(v(n.parts[r]));
                a.parts.length > n.parts.length &&
                  (a.parts.length = n.parts.length);
              } else {
                var i = [];
                for (r = 0; r < n.parts.length; r++) i.push(v(n.parts[r]));
                o[n.id] = { id: n.id, refs: 1, parts: i };
              }
            }
          }
          function f() {
            var e = document.createElement('style');
            return ((e.type = 'text/css'), i.appendChild(e), e);
          }
          function v(e) {
            var t,
              n,
              a = document.querySelector('style[' + u + '~="' + e.id + '"]');
            if (a) {
              if (d) return p;
              a.parentNode.removeChild(a);
            }
            if (h) {
              var r = l++;
              ((a = s || (s = f())),
                (t = b.bind(null, a, r, !1)),
                (n = b.bind(null, a, r, !0)));
            } else
              ((a = f()),
                (t = x.bind(null, a)),
                (n = function () {
                  a.parentNode.removeChild(a);
                }));
            return (
              t(e),
              function (a) {
                if (a) {
                  if (
                    a.css === e.css &&
                    a.media === e.media &&
                    a.sourceMap === e.sourceMap
                  )
                    return;
                  t((e = a));
                } else n();
              }
            );
          }
          var g,
            S =
              ((g = []),
              function (e, t) {
                return ((g[e] = t), g.filter(Boolean).join('\n'));
              });
          function b(e, t, n, a) {
            var r = n ? '' : a.css;
            if (e.styleSheet) e.styleSheet.cssText = S(t, r);
            else {
              var o = document.createTextNode(r),
                i = e.childNodes;
              (i[t] && e.removeChild(i[t]),
                i.length ? e.insertBefore(o, i[t]) : e.appendChild(o));
            }
          }
          function x(e, t) {
            var n = t.css,
              a = t.media,
              r = t.sourceMap;
            if (
              (a && e.setAttribute('media', a),
              c.ssrId && e.setAttribute(u, t.id),
              r &&
                ((n += '\n/*# sourceURL=' + r.sources[0] + ' */'),
                (n +=
                  '\n/*# sourceMappingURL=data:application/json;base64,' +
                  btoa(unescape(encodeURIComponent(JSON.stringify(r)))) +
                  ' */')),
              e.styleSheet)
            )
              e.styleSheet.cssText = n;
            else {
              for (; e.firstChild;) e.removeChild(e.firstChild);
              e.appendChild(document.createTextNode(n));
            }
          }
        },
      },
      t = {};
    function n(a) {
      var r = t[a];
      if (void 0 !== r) return r.exports;
      var o = (t[a] = { id: a, exports: {} });
      return (e[a](o, o.exports, n), o.exports);
    }
    ((n.n = function (e) {
      var t =
        e && e.__esModule
          ? function () {
              return e.default;
            }
          : function () {
              return e;
            };
      return (n.d(t, { a: t }), t);
    }),
      (n.d = function (e, t) {
        for (var a in t)
          n.o(t, a) &&
            !n.o(e, a) &&
            Object.defineProperty(e, a, { enumerable: !0, get: t[a] });
      }),
      (n.o = function (e, t) {
        return Object.prototype.hasOwnProperty.call(e, t);
      }),
      (n.r = function (e) {
        ('undefined' != typeof Symbol &&
          Symbol.toStringTag &&
          Object.defineProperty(e, Symbol.toStringTag, { value: 'Module' }),
          Object.defineProperty(e, '__esModule', { value: !0 }));
      }));
    var a = {};
    return (
      (function () {
        'use strict';
        (n.r(a),
          n.d(a, {
            buildPropsSchema: function () {
              return R;
            },
            default: function () {
              return We;
            },
            registerSchema: function () {
              return O;
            },
            schemaRegistry: function () {
              return x;
            },
          }));
        var e = require('@babel/runtime/helpers/extends'),
          t = n.n(e),
          r = require('@babel/runtime/helpers/inheritsLoose'),
          o = n.n(r),
          i = require('react'),
          s = n.n(i),
          l = require('react-dom'),
          d = n.n(l),
          p = require('mobx-react'),
          c = require('tslib'),
          u = require('mobx'),
          h = require('antd'),
          m = require('lodash'),
          y = require('lodash/isEqual'),
          f = n.n(y),
          v = require('@wibetter/json-utils');
        function g(e) {
          return (0, v.objClone)(e);
        }
        function S(e, t) {
          window.sessionStorage && window.sessionStorage.setItem(e, t);
        }
        var b = (function () {
          function e() {
            this.descriptors = new Map();
          }
          e.getInstance = function () {
            return (e.instance || (e.instance = new e()), e.instance);
          };
          var t = e.prototype;
          return (
            (t.register = function (e) {
              this.descriptors.set(e.type, e);
            }),
            (t.registerAll = function (e) {
              var t = this;
              e.forEach(function (e) {
                return t.register(e);
              });
            }),
            (t.get = function (e) {
              return this.descriptors.get(e);
            }),
            (t.getAllTypes = function () {
              return Array.from(this.descriptors.keys());
            }),
            (t.getAll = function () {
              return Array.from(this.descriptors.values());
            }),
            (t.has = function (e) {
              return this.descriptors.has(e);
            }),
            (t.getDefaultSchema = function (e) {
              var t;
              return null === (t = this.descriptors.get(e)) || void 0 === t
                ? void 0
                : t.defaultSchema;
            }),
            e
          );
        })();
        b.instance = void 0;
        var x = b.getInstance(),
          O = function (e, t) {
            (void 0 === t && (t = !1),
              !x.has(e.type) || t
                ? x.register(e)
                : console.warn(
                    '[JSONSchemaEditor] 已存在 ' + e.type + ' 类型的描述:',
                    e,
                  ));
          },
          j = {
            description: {
              type: 'input',
              title: '字段描述',
              description: '字段描述内容将作为 Title 的补充信息提供给用户',
              placeholder: '请输入字段描述',
            },
            showKey: {
              type: 'boolean',
              title: '展示Key值',
              description:
                '开启后，在 JSONEditor 端会展示当前 Key 值，以便增加辨识度',
            },
            onShow: {
              type: 'input-formula',
              title: '显隐表达式',
              description:
                '通过公式控制当前字段显隐，例如 dataType === 1。变量列表包含同层字段，self 标签标记当前字段自身；点击变量插入实际 key。留空表示始终显示。',
              placeholder: '请输入显隐表达式',
            },
            titleStyle: {
              type: 'json',
              title: '标题样式',
              description: '可用于设置标题展示样式',
            },
          },
          E = Object.keys(j),
          C = {
            readOnly: {
              type: 'boolean',
              title: '是否只读',
              description: '当前属性设置为只读后，用户不能对其进行任何编辑操作',
            },
            isRequired: {
              type: 'boolean',
              title: '是否必填项',
              description:
                '当前属性设置为必填项后，如果用户没有给其设置数值，则会进行标红提示',
            },
          };
        function R(e) {
          void 0 === e && (e = {});
          var n = Object.keys(e);
          return {
            type: 'object',
            wrapWithPanel: !1,
            properties: t()({}, e, j),
            propertyOrder: [].concat(n, E),
          };
        }
        function I(e, t) {
          (null == t || t > e.length) && (t = e.length);
          for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
          return a;
        }
        var w = v.TypeDataList.jsonschema;
        function N() {
          return x.getDefaultSchema('input');
        }
        var _ = (function () {
          function e() {
            var e = this;
            ((this.curJsonKeyIndex = 1),
              (this.triggerChange = !1),
              (this.jsonSchema = {}),
              (this.SchemaTypeList = {}),
              (this.onChange = function (e) {}),
              (this.childElemSort = function (t) {
                for (
                  var n = (0, v.getSchemaByIndexRoute)(t, e.jsonSchema, !1),
                    a = n.propertyOrder,
                    r = [],
                    o = [],
                    i = [],
                    s = [],
                    l = [],
                    d = [],
                    p = [],
                    c = [],
                    u = 0,
                    h = a.length;
                  u < h;
                  u++
                ) {
                  var m = a[u];
                  switch (n.properties[m].type) {
                    case 'input':
                    case 'url':
                      r.push(m);
                      break;
                    case 'number':
                    case 'quantity':
                      o.push(m);
                      break;
                    case 'radio':
                    case 'checkboxes':
                    case 'boolean':
                    case 'color':
                      i.push(m);
                      break;
                    case 'date':
                    case 'date-time':
                    case 'time':
                      s.push(m);
                      break;
                    case 'textarea':
                    case 'json':
                    case 'codearea':
                    case 'htmlarea':
                      l.push(m);
                      break;
                    case 'image':
                      d.push(m);
                      break;
                    case 'object':
                    case 'array':
                      p.push(m);
                      break;
                    default:
                      c.push(m);
                  }
                }
                ((n.propertyOrder = [].concat(r, o, i, s, d, l, p, c)),
                  e.jsonSchemaChange(!1));
              }),
              (0, u.makeObservable)(this));
          }
          var n,
            a,
            r = e.prototype;
          return (
            (r.triggerChangeAction = function () {
              this.triggerChange = !this.triggerChange;
            }),
            (r.initSchemaTypeList = function (e) {}),
            (r.initJSONSchemaData = function (e) {
              if (e && '{}' !== JSON.stringify(e)) {
                if (!f()(e, this.jsonSchema))
                  if (e && (0, v.isNewSchemaData)(e)) this.jsonSchema = e;
                  else {
                    var t = (0, v.oldSchemaToNewSchema)(e);
                    this.jsonSchema = t;
                  }
              } else this.jsonSchema = g(w);
            }),
            (n = r),
            ((a = { configurable: !0, enumerable: !0 }).get = function () {
              return (0, u.toJS)(this.jsonSchema);
            }),
            Object.defineProperty(n, 'JSONSchemaObj', a),
            (r.initOnChange = function (e) {
              this.onChange = 'function' == typeof e ? e : function () {};
            }),
            (r.schemaChange = function (e) {
              ((this.jsonSchema = e), this.jsonSchemaChange(!1));
            }),
            (r.jsonSchemaChange = function (e) {
              ((this.jsonSchema.lastUpdateTime = new Date().getTime()),
                e || this.onChange(this.JSONSchemaObj));
            }),
            (r.indexRoute2keyRoute = function (e) {
              return (0, v.indexRoute2keyRoute)(e, this.jsonSchema);
            }),
            (r.keyRoute2indexRoute = function (e) {
              return (0, v.keyRoute2indexRoute)(e, this.jsonSchema);
            }),
            (r.getSchemaByIndexRoute = function (e) {
              return (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !0);
            }),
            (r.getSchemaByKeyRoute = function (e) {
              return (0, v.getSchemaByKeyRoute)(e, this.jsonSchema, !0);
            }),
            (r.getNewJsonKeyIndex = function (e, t) {
              var n = (t || 'field') + '_' + this.curJsonKeyIndex;
              return (
                e.propertyOrder.indexOf(n) >= 0 &&
                  ((this.curJsonKeyIndex += 1),
                  (n = this.getNewJsonKeyIndex(e, t))),
                (this.curJsonKeyIndex += 1),
                n
              );
            }),
            (r.isExitJsonKey = function (e, t) {
              var n = (0, v.getParentIndexRoute)(e),
                a = this.getSchemaByIndexRoute(n);
              return (
                !!(a.propertyOrder && a.propertyOrder.indexOf(t) >= 0) ||
                (v.KeyWordList &&
                  v.KeyWordList.indexOf(t) >= 0 &&
                  h.message.warning(
                    t +
                      '是JSONSchema的关键字，建议您换一个，避免后续出现数据异常。',
                  ),
                t &&
                  t.indexOf('-') > -1 &&
                  h.message.warning(
                    t +
                      '含特殊字符（‘-’），会影响后续数据获取和更新，建议您换一个数值。',
                  ),
                !1)
              );
            }),
            (r.addChildJson = function (e, t) {
              var n = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1),
                a = null == n ? void 0 : n.type,
                r = a ? x.get(a) : void 0;
              if (null != r && r.isContainer) {
                var o = this.getNewJsonKeyIndex(n);
                (n.propertyOrder.push(o),
                  (n.properties[o] = N()),
                  this.jsonSchemaChange(t));
              } else h.message.warning('非对象类型字段不允许插入子元素');
            }),
            (r.changeType = function (e, t, n, a, r) {
              var o = (0, v.getParentIndexRoute)(e),
                i = (0, v.getSchemaByIndexRoute)(o, this.jsonSchema, !1),
                s = Object.assign(
                  {},
                  n,
                  (0, m.pick)(a, [
                    'title',
                    'description',
                    'showKey',
                    'showCodeViewBtn',
                    'onShow',
                  ]),
                );
              ('' !== e || t
                ? i.properties && i.properties[t]
                  ? (i.properties[t] = g(s))
                  : i[t] && (i[t] = g(s))
                : (this.jsonSchema = g(s)),
                this.jsonSchemaChange(r));
            }),
            (r.updateSchemaData = function (e, t, n) {
              var a = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              (Object.assign(a, g(t)), this.jsonSchemaChange(n));
            }),
            (r.editSchemaData = function (e, n, a, r) {
              if ('' === e && !n) return this.updateSchemaData(e, a, r);
              var o = (0, v.getParentIndexRoute)(e),
                i = (0, v.getSchemaByIndexRoute)(o, this.jsonSchema, !1),
                s = 'array' === i.type && 'items' === n ? i : i.properties;
              ((s[n] = t()({}, g(s[n]), a)), this.jsonSchemaChange(r));
            }),
            (r.editJsonKey = function (e, t, n) {
              var a = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !0);
              (this.insertJsonData(e, t, a, '', !0),
                this.deleteJsonByIndex(e, !0),
                this.jsonSchemaChange(n));
            }),
            (r.addNextJsonData = function (e) {
              var t = (0, v.getParentIndexRoute)(e),
                n = (0, v.getSchemaByIndexRoute)(t, this.jsonSchema, !1),
                a = this.getNewJsonKeyIndex(n);
              this.insertJsonData(e, a, N(), '', !1);
            }),
            (r.insertJsonData = function (e, t, n, a, r) {
              var o = (0, v.getParentIndexRoute_CurIndex)(e),
                i = o[0] || '',
                s = o[1],
                l = (0, v.getSchemaByIndexRoute)(i, this.jsonSchema, !1);
              l.properties[t] = n;
              var d = l.propertyOrder,
                p = 'before' === a ? Number(s) : Number(s) + 1,
                c = d.slice(0, p),
                u = d.slice(p);
              ((l.propertyOrder = [].concat(c, [t], u)),
                this.jsonSchemaChange(r));
            }),
            (r.moveField = function (e, t, n) {
              var a,
                r = this;
              if (
                !/^\d+(?:-\d+)*$/.test(e) ||
                !/^\d+(?:-\d+)*$/.test(t) ||
                e === t ||
                t.startsWith(e + '-')
              )
                return !1;
              var o = function (e) {
                  for (
                    var t,
                      n,
                      a,
                      o = e.split('-').map(Number),
                      i = o.pop(),
                      s = r.jsonSchema,
                      l = (function (e, t) {
                        var n =
                          ('undefined' != typeof Symbol &&
                            e[Symbol.iterator]) ||
                          e['@@iterator'];
                        if (n) return (n = n.call(e)).next.bind(n);
                        if (
                          Array.isArray(e) ||
                          (n = (function (e, t) {
                            if (e) {
                              if ('string' == typeof e) return I(e, t);
                              var n = {}.toString.call(e).slice(8, -1);
                              return (
                                'Object' === n &&
                                  e.constructor &&
                                  (n = e.constructor.name),
                                'Map' === n || 'Set' === n
                                  ? Array.from(e)
                                  : 'Arguments' === n ||
                                      /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(
                                        n,
                                      )
                                    ? I(e, t)
                                    : void 0
                              );
                            }
                          })(e)) ||
                          (t && e && 'number' == typeof e.length)
                        ) {
                          n && (e = n);
                          var a = 0;
                          return function () {
                            return a >= e.length
                              ? { done: !0 }
                              : { done: !1, value: e[a++] };
                          };
                        }
                        throw new TypeError(
                          'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
                        );
                      })(o);
                    !(a = l()).done;
                  ) {
                    var d,
                      p,
                      c = a.value;
                    s =
                      0 === c &&
                      ['array', 'select', 'radio', 'checkboxes'].includes(
                        null == s ? void 0 : s.type,
                      )
                        ? s.options || s.items
                        : null == s ||
                            null === (d = s.properties) ||
                            void 0 === d
                          ? void 0
                          : d[
                              null === (p = s.propertyOrder) || void 0 === p
                                ? void 0
                                : p[c]
                            ];
                  }
                  var u =
                    null == s || null === (t = s.propertyOrder) || void 0 === t
                      ? void 0
                      : t[i];
                  return null != u &&
                    null != s &&
                    null !== (n = s.properties) &&
                    void 0 !== n &&
                    n[u]
                    ? { parent: s, index: i, key: u }
                    : void 0;
                },
                i = o(e),
                s = o(t);
              if (!i || !s) return !1;
              var l = i.parent.properties[i.key];
              if (null !== (a = x.get(l.type)) && void 0 !== a && a.isFixed)
                return !1;
              var d = i.parent !== s.parent;
              if (
                d &&
                Object.prototype.hasOwnProperty.call(s.parent.properties, i.key)
              )
                return (h.message.warning('目标位置中有重名的元素'), !1);
              (d &&
                (delete i.parent.properties[i.key],
                (s.parent.properties[i.key] = l)),
                i.parent.propertyOrder.splice(i.index, 1));
              var p = s.parent.propertyOrder.indexOf(s.key);
              return (
                s.parent.propertyOrder.splice(p + (n ? 0 : 1), 0, i.key),
                this.jsonSchemaChange(),
                !0
              );
            }),
            (r.deleteJsonByIndex_CurKey = function (e, t, n) {
              var a = (0, v.getParentIndexRoute)(e),
                r = (0, v.getSchemaByIndexRoute)(a, this.jsonSchema, !1);
              delete r.properties[t];
              var o = r.propertyOrder.indexOf(t);
              (r.propertyOrder.splice(o, 1), this.jsonSchemaChange(n));
            }),
            (r.deleteJsonByIndex = function (e, t) {
              var n = (0, v.getParentIndexRoute_CurIndex)(e),
                a = n[0] || '',
                r = n[1],
                o = (0, v.getSchemaByIndexRoute)(a, this.jsonSchema, !1),
                i = o.propertyOrder[r];
              delete o.properties[i];
              var s = o.propertyOrder.indexOf(i);
              (o.propertyOrder.splice(s, 1), this.jsonSchemaChange(t));
            }),
            (r.updateEnumItem = function (e, t, n, a, r) {
              var o = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              (o.enum && o.enumextra && ((o.enum[t] = n), (o.enumextra[t] = a)),
                this.jsonSchemaChange(r));
            }),
            (r.isExitEnumKey = function (e, t, n) {
              var a = !1,
                r = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              if (r.enum) {
                var o = g(r.enum);
                (t >= 0 && o.splice(t, 1), o.indexOf(n) >= 0 && (a = !0));
              }
              return (
                v.KeyWordList &&
                  v.KeyWordList.indexOf(n) >= 0 &&
                  h.message.warning(
                    n +
                      '是JSONSchema的关键字，建议您换一个，避免后续出现数据异常。',
                  ),
                a
              );
            }),
            (r.updateEnumKey = function (e, t, n, a) {
              var r = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              (r.enum && (r.enum[t] = n), this.jsonSchemaChange(a));
            }),
            (r.updateEnumText = function (e, t, n, a) {
              var r = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              (r.enumextra && (r.enumextra[t] = n), this.jsonSchemaChange(a));
            }),
            (r.deleteEnumItem = function (e, t, n) {
              var a = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              (a.enum &&
                a.enumextra &&
                (a.enum.splice(t, 1), a.enumextra.splice(t, 1)),
                this.jsonSchemaChange(n));
            }),
            (r.insertEnumItem = function (e, t, n, a, r, o) {
              var i = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              if (i.enum && i.enumextra) {
                var s = 'before' === r ? Number(t) : Number(t) + 1,
                  l = i.enum.slice(0, s),
                  d = i.enum.slice(s);
                i.enum = [].concat(l, [n], d);
                var p = i.enumextra.slice(0, s),
                  c = i.enumextra.slice(s);
                i.enumextra = [].concat(p, [a], c);
              }
              this.jsonSchemaChange(o);
            }),
            (r.getNewEnumIndex = function (e, t) {
              var n = (t || 'enum') + '_' + this.curJsonKeyIndex;
              return (
                e.indexOf(n) >= 0 &&
                  ((this.curJsonKeyIndex += 1),
                  (n = this.getNewEnumIndex(e, t))),
                (this.curJsonKeyIndex += 1),
                n
              );
            }),
            (r.addEnumItem = function (e, t) {
              var n = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              if (n.enum) {
                var a = this.getNewEnumIndex(n.enum),
                  r = '选项' + (this.curJsonKeyIndex - 1);
                this.insertEnumItem(e, t, a, r, '', !1);
              }
            }),
            (r.copyEnumItem = function (e, t) {
              var n = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              if (n.enum) {
                var a = n.enum[t],
                  r = n.enumextra[t],
                  o = this.getNewEnumIndex(n.enum, a),
                  i = r + '_' + (this.curJsonKeyIndex - 1);
                this.insertEnumItem(e, t, o, i, '', !1);
              }
            }),
            (r.updateOptionItem = function (e, t, n, a, r) {
              var o = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              (o.options &&
                o.options[t] &&
                ((o.options[t].label = n), (o.options[t].value = a)),
                this.jsonSchemaChange(r));
            }),
            (r.isExitOptionLabel = function (e, t) {
              var n = !1,
                a = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              return (
                a.options &&
                  a.options.find(function (e) {
                    return e.label === t;
                  }) &&
                  (n = !0),
                v.KeyWordList &&
                  v.KeyWordList.indexOf(t) >= 0 &&
                  h.message.warning(
                    t + '是JSONSchema的保留关键字，建议您换一个名称。',
                  ),
                n
              );
            }),
            (r.updateOptionLabel = function (e, t, n, a) {
              var r = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              (r.options && r.options[t] && (r.options[t].label = n),
                this.jsonSchemaChange(a));
            }),
            (r.updateOptionValue = function (e, t, n, a) {
              var r = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              (r.options && r.options[t] && (r.options[t].value = n),
                this.jsonSchemaChange(a));
            }),
            (r.deleteOptionItem = function (e, t, n) {
              var a = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              (a.options && a.options[t] && a.options.splice(t, 1),
                this.jsonSchemaChange(n));
            }),
            (r.insertOption = function (e, t, n, a, r, o) {
              var i = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              if (i.options) {
                var s = 'before' === r ? Number(t) : Number(t) + 1,
                  l = i.options.slice(0, s),
                  d = i.options.slice(s),
                  p = { label: n, value: a };
                i.options = [].concat(l, [p], d);
              }
              this.jsonSchemaChange(o);
            }),
            (r.getNewOptionValue = function (e) {
              return e && e.length > 0
                ? e[e.length - 1].value + '_' + (e.length + 1)
                : 'value1';
            }),
            (r.addOptionItem = function (e, t) {
              var n = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              if (n.options) {
                var a = this.getNewOptionValue(n.options),
                  r = '选项' + (n.options.length + 1);
                this.insertOption(e, t, r, a, '', !1);
              }
            }),
            (r.copyOptionItem = function (e, t) {
              var n = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              if (n.options) {
                var a = n.options[t],
                  r = this.getNewOptionValue(n.options),
                  o = (a.label || a.name) + '_copy';
                this.insertOption(e, t, o, r, '', !1);
              }
            }),
            e
          );
        })();
        ((0, c.__decorate)(
          [u.observable],
          _.prototype,
          'triggerChange',
          void 0,
        ),
          (0, c.__decorate)([u.observable], _.prototype, 'jsonSchema', void 0),
          (0, c.__decorate)(
            [u.observable],
            _.prototype,
            'SchemaTypeList',
            void 0,
          ),
          (0, c.__decorate)([u.observable], _.prototype, 'onChange', void 0),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'triggerChangeAction',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'initSchemaTypeList',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'initJSONSchemaData',
            null,
          ),
          (0, c.__decorate)([u.computed], _.prototype, 'JSONSchemaObj', null),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'initOnChange',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'schemaChange',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'jsonSchemaChange',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'indexRoute2keyRoute',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'keyRoute2indexRoute',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'getSchemaByIndexRoute',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'getSchemaByKeyRoute',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'getNewJsonKeyIndex',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'isExitJsonKey',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'addChildJson',
            null,
          ),
          (0, c.__decorate)([u.action.bound], _.prototype, 'changeType', null),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'updateSchemaData',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'editSchemaData',
            null,
          ),
          (0, c.__decorate)([u.action.bound], _.prototype, 'editJsonKey', null),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'addNextJsonData',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'insertJsonData',
            null,
          ),
          (0, c.__decorate)([u.action.bound], _.prototype, 'moveField', null),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'deleteJsonByIndex_CurKey',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'deleteJsonByIndex',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'updateEnumItem',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'isExitEnumKey',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'updateEnumKey',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'updateEnumText',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'deleteEnumItem',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'insertEnumItem',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'getNewEnumIndex',
            null,
          ),
          (0, c.__decorate)([u.action.bound], _.prototype, 'addEnumItem', null),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'copyEnumItem',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'updateOptionItem',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'isExitOptionLabel',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'updateOptionLabel',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'updateOptionValue',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'deleteOptionItem',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'insertOption',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'getNewOptionValue',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'addOptionItem',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'copyOptionItem',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            _.prototype,
            'childElemSort',
            void 0,
          ));
        var K = { schemaStore: _ },
          B = require('@babel/runtime/helpers/objectWithoutPropertiesLoose'),
          J = n.n(B),
          T = require('@ant-design/icons'),
          k = require('@wibetter/json-editor'),
          q = n.n(k);
        function D(e, t) {
          if ((void 0 === t && (t = ''), !e || !t)) return [];
          var n = (0, v.getSchemaByIndexRoute)(
              (0, v.getParentIndexRoute)(t),
              e,
            ),
            a = null == n ? void 0 : n.properties;
          if (!a || 'array' === n.type) return [];
          var r = Array.isArray(n.propertyOrder)
              ? n.propertyOrder
              : Object.keys(a),
            o = r[Number(t.split('-').pop())];
          return Array.from(new Set([].concat(r.slice(), Object.keys(a))))
            .filter(function (e) {
              return Object.prototype.hasOwnProperty.call(a, e) && a[e];
            })
            .map(function (e) {
              var t,
                n = a[e];
              return {
                label: n.title || e,
                value: e,
                tag:
                  e === o
                    ? 'self'
                    : (null === (t = x.get(n.type)) || void 0 === t
                        ? void 0
                        : t.label) || n.type,
              };
            });
        }
        var A = (function (e) {
            function n() {
              return e.apply(this, arguments) || this;
            }
            return (
              o()(n, e),
              (n.prototype.render = function () {
                var e = this.props,
                  n = e.indexRoute,
                  a = e.jsonKey,
                  r = e.targetJsonSchema,
                  o = this.props.schemaStore,
                  s = (o || {}).editSchemaData,
                  l = null == r ? void 0 : r.type;
                if (!l || !r)
                  return i.createElement(
                    'div',
                    { className: 'advance-config-empty' },
                    '暂无高级配置',
                  );
                var d = x.get(l),
                  p = null == d ? void 0 : d.propsSchema;
                if (!p || 0 === Object.keys(p.properties || {}).length)
                  return i.createElement(
                    'div',
                    { className: 'advance-config-empty' },
                    '当前类型暂无高级配置',
                  );
                var c = n + '-' + a + '-' + l,
                  u = t()({}, p.properties);
                (u.onShow &&
                  (u.onShow = t()({}, u.onShow, {
                    type: 'input-formula',
                    variables: D(null == o ? void 0 : o.jsonSchema, n),
                  })),
                  'input-formula' === l &&
                    u.default &&
                    (u.default = t()({}, u.default, {
                      variables: r.variables,
                    })));
                var h = t()({}, p, { properties: u }),
                  m =
                    'boolean' == typeof r.onShow
                      ? t()({}, r, { onShow: String(r.onShow) })
                      : r;
                return i.createElement(
                  'div',
                  { className: 'advance-config-model' },
                  i.createElement(q(), {
                    editorKey: c,
                    wideScreen: !0,
                    schemaData: h,
                    jsonData: m,
                    onChange: function (e) {
                      if (e && s) {
                        var t = {};
                        (Object.keys(h.properties || {}).forEach(function (n) {
                          void 0 !== e[n] &&
                            (t[n] =
                              'onShow' === n &&
                              'boolean' == typeof r.onShow &&
                              e[n] === String(r.onShow)
                                ? r.onShow
                                : e[n]);
                        }),
                          s(n, a, t));
                      }
                    },
                  }),
                );
              }),
              n
            );
          })(i.PureComponent),
          P = (0, p.inject)(function (e) {
            return { schemaStore: e.schemaStore };
          })((0, p.observer)(A)),
          L = (n(915), h.Select.Option),
          F = (function (e) {
            function t(t) {
              var n;
              return (
                ((n = e.call(this, t) || this).handleTypeChange = function (e) {
                  var t = (n.props.schemaStore || {}).changeType,
                    a = n.props,
                    r = a.indexRoute,
                    o = a.jsonKey,
                    i = a.targetJsonSchema;
                  i.type !== e && t(r, o, x.getDefaultSchema(e), i);
                }),
                (n.handleJsonKeyChange = function (e) {
                  var t = n.props.schemaStore || {},
                    a = t.editJsonKey,
                    r = t.isExitJsonKey,
                    o = e.target.value,
                    i = n.props,
                    s = i.indexRoute;
                  i.jsonKey !== o &&
                    (r(s, o)
                      ? h.message.warning('当前key已存在，请换一个吧。')
                      : a(s, o));
                }),
                (n.handleTitleChange = function (e) {
                  var t = (n.props.schemaStore || {}).editSchemaData,
                    a = e.target.value,
                    r = n.props,
                    o = r.indexRoute,
                    i = r.jsonKey;
                  r.targetJsonSchema.title !== a && t(o, i, { title: a });
                }),
                (n.getAllTypeList = function () {
                  return x.getAllTypes();
                }),
                (n.onAddBtnEvent = function () {
                  var e = n.props.schemaStore || {},
                    t = e.addChildJson,
                    a = e.addNextJsonData,
                    r = n.props,
                    o = r.indexRoute,
                    i = r.targetJsonSchema,
                    s = null == i ? void 0 : i.type,
                    l = s ? x.get(s) : void 0;
                  null != l && l.isContainer ? t(o) : a(o);
                }),
                (n.onCopyBtnEvent = function () {
                  var e = n.props,
                    t = e.indexRoute,
                    a = e.targetJsonSchema,
                    r = e.jsonKey,
                    o = n.props.schemaStore || {},
                    i = o.getSchemaByIndexRoute,
                    s = o.indexRoute2keyRoute,
                    l = o.insertJsonData,
                    d = o.getNewJsonKeyIndex,
                    p = g(a),
                    c = (0, v.getParentIndexRoute)(t),
                    u = d(i(c), r),
                    h = a.type;
                  (S(s(c) + '-' + u + '-' + h, s(t)), l(t, u, p));
                }),
                (n.onDeleteBtnEvent = function () {
                  var e = n.props,
                    t = e.jsonKey,
                    a = e.indexRoute;
                  (0, (n.props.schemaStore || {}).deleteJsonByIndex_CurKey)(
                    a,
                    t,
                  );
                }),
                (n.ignoreDragEvent = function (e) {
                  (e.preventDefault(), e.stopPropagation());
                }),
                (n.childElemSort = function () {
                  var e = n.props.indexRoute;
                  (0, (n.props.schemaStore || {}).childElemSort)(e);
                }),
                (n.state = { showAdvanceConfig: !1 }),
                (n.onAddBtnEvent = n.onAddBtnEvent.bind(n)),
                (n.onCopyBtnEvent = n.onCopyBtnEvent.bind(n)),
                (n.onDeleteBtnEvent = n.onDeleteBtnEvent.bind(n)),
                (n.handleJsonKeyChange = n.handleJsonKeyChange.bind(n)),
                (n.handleTitleChange = n.handleTitleChange.bind(n)),
                (n.handleTypeChange = n.handleTypeChange.bind(n)),
                (n.childElemSort = n.childElemSort.bind(n)),
                n
              );
            }
            return (
              o()(t, e),
              (t.prototype.render = function () {
                var e,
                  t,
                  n = this,
                  a = (this.props.schemaStore || {}).getSchemaByIndexRoute,
                  r = this.props,
                  o = (r.parentType, r.indexRoute),
                  s = r.jsonKey,
                  l = r.nodeKey,
                  d = r.targetJsonSchema,
                  p = this.state.showAdvanceConfig,
                  c = o ? (0, v.getParentIndexRoute)(o) : '',
                  u = c ? a(c) : {},
                  m = null === (e = u && u.isContainer) || void 0 === e || e,
                  y = null == d ? void 0 : d.type,
                  f = y ? x.get(y) : void 0,
                  g = (null == f ? void 0 : f.isFixed) || !1,
                  S =
                    (null == f || f.readOnly,
                    void 0 !== this.props.keyIsFixed
                      ? this.props.keyIsFixed
                      : void 0 !== (null == f ? void 0 : f.keyIsFixed)
                        ? f.keyIsFixed
                        : !m || g),
                  b =
                    void 0 !== this.props.typeIsFixed
                      ? this.props.typeIsFixed
                      : void 0 !== (null == f ? void 0 : f.typeIsFixed)
                        ? f.typeIsFixed
                        : g,
                  O =
                    void 0 !== this.props.titleIsFixed
                      ? this.props.titleIsFixed
                      : void 0 !== (null == f ? void 0 : f.titleIsFixed)
                        ? f.titleIsFixed
                        : g,
                  j =
                    void 0 !== this.props.hideOperaBtn
                      ? this.props.hideOperaBtn
                      : void 0 !== (null == f ? void 0 : f.hideOperaBtn)
                        ? f.hideOperaBtn
                        : !m,
                  E =
                    void 0 !== this.props.showAdvanceBtn
                      ? this.props.showAdvanceBtn
                      : void 0 === (null == f ? void 0 : f.showAdvanceBtn) ||
                        f.showAdvanceBtn,
                  C = this.getAllTypeList(),
                  R =
                    null !== (t = null == f ? void 0 : f.isContainer) &&
                    void 0 !== t &&
                    t;
                return i.createElement(
                  i.Fragment,
                  null,
                  d &&
                    i.createElement(
                      'div',
                      { className: 'base-schema-box', id: l },
                      i.createElement(
                        'div',
                        {
                          className: 'key-input-item',
                          draggable: 'true',
                          onDragStart: this.ignoreDragEvent,
                        },
                        i.createElement(h.Input, {
                          defaultValue: s || 'key值不存在',
                          disabled: S,
                          onBlur: this.handleJsonKeyChange,
                        }),
                      ),
                      i.createElement(
                        'div',
                        {
                          className: 'type-select-item',
                          draggable: 'true',
                          onDragStart: this.ignoreDragEvent,
                        },
                        i.createElement(
                          h.Select,
                          {
                            showSearch: !0,
                            defaultValue: y,
                            style: { width: 150 },
                            onChange: this.handleTypeChange,
                            disabled: b,
                            filterOption: function (e, t) {
                              return !!(
                                (t && t.value.indexOf(e) > -1) ||
                                (t.children && t.children.indexOf(e) > -1)
                              );
                            },
                          },
                          C.map(function (e) {
                            var t;
                            return i.createElement(
                              L,
                              { key: e, value: e },
                              (null === (t = x.get(e)) || void 0 === t
                                ? void 0
                                : t.label) || e,
                            );
                          }),
                        ),
                      ),
                      i.createElement(
                        'div',
                        {
                          className: 'title-input-item',
                          draggable: 'true',
                          onDragStart: this.ignoreDragEvent,
                        },
                        i.createElement(h.Input, {
                          defaultValue: d.title,
                          disabled: O,
                          onBlur: this.handleTitleChange,
                        }),
                      ),
                      i.createElement(
                        'div',
                        { className: 'operate-item' },
                        !j &&
                          i.createElement(
                            i.Fragment,
                            null,
                            !g &&
                              i.createElement(
                                h.Tooltip,
                                { title: '删除' },
                                i.createElement(T.CloseOutlined, {
                                  className: 'operate-btn delete-operate',
                                  onClick: this.onDeleteBtnEvent,
                                }),
                              ),
                            i.createElement(
                              h.Tooltip,
                              { title: R ? '新增子元素' : '新增同级元素' },
                              i.createElement(T.PlusOutlined, {
                                className: 'operate-btn',
                                onClick: this.onAddBtnEvent,
                              }),
                            ),
                            R &&
                              i.createElement(
                                h.Tooltip,
                                { title: '数据项排序' },
                                i.createElement(T.SortAscendingOutlined, {
                                  className: 'operate-btn',
                                  onClick: this.childElemSort,
                                }),
                              ),
                            !g &&
                              i.createElement(
                                i.Fragment,
                                null,
                                i.createElement(
                                  h.Tooltip,
                                  { title: '复制' },
                                  i.createElement(T.CopyOutlined, {
                                    className: 'operate-btn',
                                    onClick: this.onCopyBtnEvent,
                                  }),
                                ),
                                i.createElement(
                                  h.Tooltip,
                                  { title: '按住进行拖拽' },
                                  i.createElement(T.DragOutlined, {
                                    className: 'operate-btn drag-btn',
                                  }),
                                ),
                              ),
                          ),
                        E &&
                          i.createElement(
                            h.Tooltip,
                            { title: '高级设置' },
                            i.createElement(T.SettingOutlined, {
                              className: 'operate-btn',
                              onClick: function () {
                                n.setState({ showAdvanceConfig: !0 });
                              },
                            }),
                          ),
                      ),
                      p &&
                        i.createElement(
                          h.Modal,
                          {
                            open: !0,
                            title:
                              '高级设置 / 当前字段：' + d.title + '(' + s + ')',
                            width: 800,
                            onCancel: function () {
                              n.setState({ showAdvanceConfig: !1 });
                            },
                            footer: [
                              i.createElement(
                                h.Button,
                                {
                                  key: 'submit',
                                  type: 'primary',
                                  onClick: function () {
                                    n.setState({ showAdvanceConfig: !1 });
                                  },
                                },
                                '保存并关闭',
                              ),
                            ],
                          },
                          i.createElement(P, {
                            indexRoute: o,
                            jsonKey: s,
                            targetJsonSchema: d,
                          }),
                        ),
                    ),
                  !d &&
                    i.createElement(
                      'div',
                      { className: 'base-schema-box' },
                      i.createElement(
                        'div',
                        { className: 'warn-text' },
                        s,
                        '：数据元素为空',
                      ),
                    ),
                );
              }),
              t
            );
          })(i.PureComponent),
          V = (0, p.inject)(function (e) {
            return { schemaStore: e.schemaStore };
          })((0, p.observer)(F)),
          M = h.Tree.TreeNode,
          U = function (e) {
            return s().createElement(V, t()({}, e));
          },
          W = function (e) {
            var t = e.jsonKey,
              n = e.indexRoute,
              a = e.nodeKey,
              r = e.targetJsonSchema.type;
            return s().createElement(M, {
              className: r + '-schema schema-item-form',
              id: a,
              key: a,
              'data-indexRoute': n,
              'data-jsonKey': t,
              title: U(e),
            });
          },
          z = function (e) {
            var t = e.targetJsonSchema,
              n = t.type,
              a = x.get(n);
            return a && a.renderer
              ? a.renderer(e)
              : t.properties && Object.keys(t.properties).length > 0
                ? Z(e)
                : W(e);
          },
          G = [
            'propertyOrder',
            'properties',
            'parentIndexRoute',
            'parentNodeKey',
            'parentType',
            'isOnlyShowChild',
          ],
          H = h.Tree.TreeNode,
          $ = function (e) {
            return s().createElement(V, t()({}, e));
          },
          Z = function (e) {
            var n,
              a,
              r,
              o,
              i,
              l,
              d,
              p = e.jsonKey,
              c = e.indexRoute,
              u = e.nodeKey,
              h = e.targetJsonSchema,
              m = e.isOnlyShowChild,
              y = h.type,
              f = x.get(y),
              v = null == f ? void 0 : f.isFixed,
              g =
                ((a = (n = t()({}, e, {
                  propertyOrder: h.propertyOrder,
                  properties: h.properties,
                  parentIndexRoute: c,
                  parentNodeKey: u,
                  parentType: y,
                  isOnlyShowChild: m,
                })).propertyOrder),
                (r = n.properties),
                (o = n.parentIndexRoute),
                (i = n.parentNodeKey),
                (l = n.parentType),
                n.isOnlyShowChild,
                (d = J()(n, G)),
                a.map(function (e, n) {
                  var a = o ? o + '-' + n : '' + n,
                    s = e,
                    p = r[s],
                    c = p.type,
                    u = (i ? i + '-' : '') + c + '-' + s;
                  return z(
                    t()({}, d, {
                      parentType: l,
                      jsonKey: s,
                      indexRoute: a,
                      key: u,
                      nodeKey: u,
                      targetJsonSchema: p,
                    }),
                  );
                })),
              S = s().createElement(
                H,
                {
                  className: y + '-schema schema-item-form',
                  id: u,
                  key: u,
                  'data-indexRoute': c,
                  'data-jsonKey': p,
                  disabled: v,
                  title: $(t()({}, e)),
                },
                g,
              );
            return m ? g : S;
          },
          X = require('react-ace'),
          Q = n.n(X);
        function Y(e) {
          return JSON.stringify(void 0 === e ? {} : e, null, 2);
        }
        (require('ace-builds/src-noconflict/mode-json'),
          require('ace-builds/src-noconflict/theme-solarized_light'),
          n(40));
        var ee = (function (e) {
            function n() {
              for (
                var t, n = arguments.length, a = new Array(n), r = 0;
                r < n;
                r++
              )
                a[r] = arguments[r];
              return (
                ((t = e.call.apply(e, [this].concat(a)) || this).state = {
                  draft: Y(t.props.jsonData),
                  error: '',
                }),
                (t.timer = void 0),
                (t.pending = void 0),
                (t.emitted = void 0),
                (t.hasEmitted = !1),
                (t.flush = function (e) {
                  var n, a;
                  (void 0 === e && (e = !0), clearTimeout(t.timer));
                  var r = t.pending;
                  if (
                    ((t.pending = void 0), void 0 !== r && !t.props.readOnly)
                  ) {
                    var o;
                    try {
                      o = JSON.parse(r);
                      var i = t.props.kind;
                      if ('array' === i && !Array.isArray(o))
                        throw new Error('请输入 JSON 数组');
                      if (
                        ('object' === i || 'schema' === i) &&
                        (!o || 'object' != typeof o || Array.isArray(o))
                      )
                        throw new Error('请输入 JSON 对象');
                      if ('schema' === i && 'string' != typeof o.type)
                        throw new Error('Schema 缺少 type 字段');
                    } catch (n) {
                      return void (e && t.setState({ error: n.message }));
                    }
                    ((t.emitted = o),
                      (t.hasEmitted = !0),
                      e && t.setState({ error: '' }),
                      null === (n = (a = t.props).onChange) ||
                        void 0 === n ||
                        n.call(a, o));
                  }
                }),
                (t.edit = function (e) {
                  t.props.readOnly ||
                    ((t.pending = e),
                    t.setState({ draft: e }),
                    clearTimeout(t.timer),
                    (t.timer = setTimeout(t.flush, 250)));
                }),
                t
              );
            }
            o()(n, e);
            var a = n.prototype;
            return (
              (a.componentDidUpdate = function (e) {
                if (
                  !f()(e.jsonData, this.props.jsonData) ||
                  e.readOnly !== this.props.readOnly
                ) {
                  var n = this.props.jsonData,
                    a =
                      this.props.root &&
                      n &&
                      this.emitted &&
                      'object' == typeof this.emitted
                        ? t()({}, this.emitted, {
                            lastUpdateTime: n.lastUpdateTime,
                          })
                        : this.emitted;
                  (!this.props.readOnly && this.hasEmitted && f()(n, a)) ||
                    (clearTimeout(this.timer),
                    (this.pending = void 0),
                    (this.hasEmitted = !1),
                    this.setState({ draft: Y(n), error: '' }));
                }
              }),
              (a.componentWillUnmount = function () {
                this.flush(!1);
              }),
              (a.render = function () {
                var e = this,
                  t = this.props,
                  n = t.readOnly,
                  a = t.maxLines,
                  r = this.state,
                  o = r.error,
                  s = r.draft;
                return i.createElement(
                  'div',
                  { className: 'json-view-box' },
                  n &&
                    i.createElement(
                      'div',
                      { className: 'readOnly-btn' },
                      '[只读]',
                    ),
                  o &&
                    i.createElement(
                      'div',
                      { className: 'warning-box code-area-item' },
                      i.createElement('div', { className: 'warning-img' }, 'X'),
                      i.createElement('div', { className: 'warning-text' }, o),
                    ),
                  i.createElement(Q(), {
                    key: 'json_area_ace',
                    value: s,
                    className: 'json-view-ace',
                    mode: 'json',
                    theme: 'solarized_light',
                    name: 'JSON_CODE_EDIT',
                    fontSize: 14,
                    showPrintMargin: !0,
                    showGutter: !0,
                    highlightActiveLine: !0,
                    readOnly: n,
                    minLines: 5,
                    maxLines: a || 10,
                    width: '100%',
                    setOptions: {
                      useWorker: !1,
                      showLineNumbers: !0,
                      tabSize: 2,
                    },
                    onChange: this.edit,
                    onBlur: function () {
                      return e.flush();
                    },
                  }),
                );
              }),
              n
            );
          })(i.PureComponent),
          te = ee,
          ne =
            (n(23),
            (function (e) {
              function n(t) {
                var n;
                (((n = e.call(this, t) || this).onDragStart = function (e) {
                  var t = (n.props.schemaStore || {}).getSchemaByIndexRoute,
                    a = e.node,
                    r = t(a.indexRoute || a['data-indexRoute']),
                    o = x.get(r.type);
                  null != o &&
                    o.isFixed &&
                    h.message.warning('当前元素不支持拖拽哦。');
                }),
                  (n.onDrop = function (e) {
                    var t,
                      a,
                      r,
                      o,
                      i,
                      s,
                      l = e.dragNode,
                      d = e.node,
                      p = e.dropPosition,
                      c = e.dropToGap,
                      u = n.props.schemaStore,
                      h = u.moveField,
                      m = u.indexRoute2keyRoute,
                      y = String(
                        null !==
                          (t =
                            null !== (a = l.indexRoute) && void 0 !== a
                              ? a
                              : l['data-indexRoute']) && void 0 !== t
                          ? t
                          : '',
                      ),
                      f = String(
                        null !==
                          (r =
                            null !== (o = d.indexRoute) && void 0 !== o
                              ? o
                              : d['data-indexRoute']) && void 0 !== r
                          ? r
                          : '',
                      );
                    if (y && f && y !== f && !f.startsWith(y + '-')) {
                      var g =
                          d.dragOverGapTop ||
                          (c &&
                            p <
                              Number(
                                null === (i = d.pos) || void 0 === i
                                  ? void 0
                                  : i.split('-').pop(),
                              )),
                        b = !(0, v.isSameParent)(y, f),
                        x = b && m(y),
                        O = b && m((0, v.getParentIndexRoute)(f)),
                        j = l.jsonKey || l['data-jsonKey'],
                        E =
                          b &&
                          (null ===
                            (s = (0, v.getSchemaByIndexRoute)(
                              y,
                              n.props.schemaStore.jsonSchema,
                              !1,
                            )) || void 0 === s
                            ? void 0
                            : s.type);
                      h(y, f, Boolean(g)) &&
                        b &&
                        S(
                          O + '-' + j + '-' + E,
                          (function (e) {
                            if (window.sessionStorage)
                              return window.sessionStorage.getItem(e);
                          })(x + '-' + E) || x,
                        );
                    }
                  }),
                  (n.catchExpandedKeys = function (e) {
                    var t = [];
                    return (
                      e &&
                        e.propertyOrder &&
                        e.properties &&
                        e.propertyOrder.map(function (n, a) {
                          var r = n,
                            o = e.properties[r].type + '-' + r;
                          t.push(o);
                        }),
                      t
                    );
                  }));
                var a = n.props.schemaStore || {},
                  r = a.initJSONSchemaData,
                  o = a.initOnChange;
                return (t.data && r(t.data), t.onChange && o(t.onChange), n);
              }
              o()(n, e);
              var a = n.prototype;
              return (
                (a.componentWillReceiveProps = function (e) {
                  var t = this.props.schemaStore || {},
                    n = t.initJSONSchemaData,
                    a = t.initOnChange;
                  (f()(e.data, this.props.data) || n(e.data),
                    f()(e.onChange, this.props.onChange) || a(e.onChange));
                }),
                (a.render = function () {
                  var e = this.props,
                    n = e.jsonView,
                    a = e.jsonViewReadOnly,
                    r = this.props.schemaStore || {},
                    o = r.jsonSchema,
                    s = r.schemaChange,
                    l = (0, v.isEmptySchema)(o),
                    d = o.type;
                  return i.createElement(
                    'div',
                    { className: 'json-schema-container' },
                    !l &&
                      !n &&
                      i.createElement(
                        i.Fragment,
                        null,
                        i.createElement(
                          h.Tree,
                          {
                            draggable: !0,
                            selectable: !1,
                            onDragStart: this.onDragStart,
                            onDrop: this.onDrop,
                            defaultExpandedKeys:
                              'object' !== d || l
                                ? []
                                : this.catchExpandedKeys(o),
                          },
                          'object' === d &&
                            Z(
                              t()({}, this.props, {
                                parentType: '',
                                jsonKey: '',
                                indexRoute: '',
                                nodeKey: '',
                                targetJsonSchema: o,
                                isOnlyShowChild: !0,
                              }),
                            ),
                          'object' !== d &&
                            z(
                              t()({}, this.props, {
                                parentType: '',
                                jsonKey: '',
                                indexRoute: '',
                                nodeKey: 'first-schema',
                                targetJsonSchema: o,
                                key: 'schema',
                                isFirstSchema: !0,
                              }),
                            ),
                        ),
                      ),
                    !l &&
                      n &&
                      i.createElement(te, {
                        root: !0,
                        kind: 'schema',
                        jsonData: this.props.schemaStore.JSONSchemaObj,
                        readOnly: null == a || a,
                        maxLines: 25,
                        onChange: s,
                      }),
                    l &&
                      i.createElement(
                        'p',
                        { className: 'json-schema-empty' },
                        '当前jsonSchema没有数据内容',
                      ),
                  );
                }),
                n
              );
            })(i.PureComponent)),
          ae = (0, p.inject)(function (e) {
            return { schemaStore: e.schemaStore };
          })((0, p.observer)(ne)),
          re = {
            type: 'input',
            label: '字符串/单行文本',
            isContainer: !1,
            defaultSchema: {
              type: 'input',
              title: '单文本框',
              default: '',
              description: '',
              placeholder: '',
              autoComplete: !1,
              options: [],
            },
            renderer: W,
            propsSchema: R(
              t()({}, C, {
                default: {
                  type: 'input',
                  title: '默认值',
                  placeholder: '请输入默认值',
                },
                placeholder: {
                  type: 'input',
                  title: '输入提示',
                  description: '输入提示内容将作为输入区域的提示信息展示给用户',
                  placeholder: '请输入输入提示',
                },
                autoComplete: {
                  type: 'boolean',
                  title: '开启可选项',
                  description: '开启后支持添加可选项，并支持 autoComplete',
                },
                options: {
                  type: 'json',
                  title: '可选项',
                  description:
                    '开启可选项后，可在此设置可选数据列表（数组格式）',
                  onShow: 'autoComplete === true',
                },
              }),
            ),
          };
        (x.register(re),
          x.register({
            type: 'input-formula',
            label: '公式编辑器',
            isContainer: !1,
            defaultSchema: v.TypeDataList['input-formula'],
            renderer: W,
            propsSchema: R({
              readOnly: C.readOnly,
              isRequired: C.isRequired,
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
          }));
        var oe = {
          type: 'boolean',
          label: 'Boolean/开关',
          isContainer: !1,
          defaultSchema: {
            type: 'boolean',
            title: '布尔值',
            default: !1,
            description: '',
          },
          renderer: W,
          propsSchema: R({
            readOnly: C.readOnly,
            isRequired: C.isRequired,
            default: { type: 'boolean', title: '默认值' },
          }),
        };
        x.register(oe);
        var ie = {
          type: 'number',
          label: 'Number数值',
          isContainer: !1,
          defaultSchema: {
            type: 'number',
            title: '数量number',
            default: 1,
            description: '',
            placeholder: '',
          },
          renderer: W,
          propsSchema: R({
            readOnly: C.readOnly,
            isRequired: C.isRequired,
            default: {
              type: 'number',
              title: '默认值',
              placeholder: '请输入默认数值',
            },
            placeholder: {
              type: 'input',
              title: '输入提示',
              placeholder: '请输入输入提示',
            },
            minimum: {
              type: 'number',
              title: '最小值',
              description: '设置最小值后，用户输入的数值必须大于当前最小值',
            },
            maximum: {
              type: 'number',
              title: '最大值',
              description: '设置最大值后，用户输入的数值必须小于当前最大值',
            },
          }),
        };
        x.register(ie);
        var se = {
          type: 'color',
          label: '颜色数值',
          isContainer: !1,
          defaultSchema: {
            type: 'color',
            title: '颜色color',
            default: '#ffffff',
            description: '',
          },
          renderer: W,
          propsSchema: R({
            readOnly: C.readOnly,
            isRequired: C.isRequired,
            default: { type: 'color', title: '默认颜色值' },
          }),
        };
        x.register(se);
        var le = {
          type: 'url',
          label: 'URL数值',
          isContainer: !1,
          defaultSchema: {
            type: 'url',
            title: '链接地址url',
            default: '',
            description: '',
            placeholder: '',
          },
          renderer: W,
          propsSchema: R({
            readOnly: C.readOnly,
            isRequired: C.isRequired,
            default: {
              type: 'input',
              title: '默认值',
              placeholder: '请输入默认 URL',
            },
            placeholder: {
              type: 'input',
              title: '输入提示',
              placeholder: '请输入输入提示',
            },
          }),
        };
        x.register(le);
        var de = {
          type: 'textarea',
          label: '多行文本',
          isContainer: !1,
          defaultSchema: {
            type: 'textarea',
            title: '多行文本框',
            default: '',
            description: '',
            placeholder: '',
          },
          renderer: W,
          propsSchema: R({
            readOnly: C.readOnly,
            isRequired: C.isRequired,
            default: {
              type: 'textarea',
              title: '默认值',
              placeholder: '请输入默认值',
            },
            placeholder: {
              type: 'input',
              title: '输入提示',
              placeholder: '请输入输入提示',
            },
          }),
        };
        x.register(de);
        var pe = {
          type: 'text-editor',
          label: '富文本内容',
          isContainer: !1,
          defaultSchema: {
            type: 'text-editor',
            title: '富文本',
            default: '',
            description: '',
            placeholder: '',
          },
          renderer: W,
          propsSchema: R({
            readOnly: C.readOnly,
            isRequired: C.isRequired,
            default: {
              type: 'text-editor',
              title: '默认值',
              placeholder: '请输入默认富文本内容',
            },
            placeholder: {
              type: 'input',
              title: '输入提示',
              placeholder: '请输入输入提示',
            },
          }),
        };
        x.register(pe);
        var ce = function (e) {
            return (
              void 0 === e && (e = 'textarea'),
              R({
                readOnly: C.readOnly,
                isRequired: C.isRequired,
                default: {
                  type: e,
                  title: '默认值',
                  placeholder: '请输入默认值',
                },
                placeholder: {
                  type: 'input',
                  title: '输入提示',
                  placeholder: '请输入输入提示',
                },
              })
            );
          },
          ue = {
            type: 'json',
            label: 'json内容',
            isContainer: !1,
            defaultSchema: {
              type: 'json',
              title: 'json数据',
              default: '{}',
              description: '',
              placeholder: '',
            },
            renderer: W,
            propsSchema: ce('json'),
          },
          he = {
            type: 'codearea',
            label: 'code内容',
            isContainer: !1,
            defaultSchema: {
              type: 'codearea',
              title: '函数类型',
              default: 'function func() { console.log("hello, world!"); }',
              description: '用于定义函数方法',
              placeholder: '请输入函数方法',
            },
            renderer: W,
            propsSchema: ce('codearea'),
          },
          me = {
            type: 'htmlarea',
            label: 'html内容',
            isContainer: !1,
            defaultSchema: {
              type: 'htmlarea',
              title: '富文本',
              default: '<p>hello,world!</p>',
              description: '用于放置html代码片段',
              placeholder: '请输入html代码片段',
            },
            renderer: W,
            propsSchema: ce('htmlarea'),
          };
        x.registerAll([ue, he, me]);
        var ye = function (e) {
            return (
              void 0 === e && (e = 'date'),
              R({
                readOnly: C.readOnly,
                isRequired: C.isRequired,
                default: {
                  type: e,
                  title: '默认值',
                  placeholder: '请输入默认日期值',
                },
                placeholder: {
                  type: 'input',
                  title: '输入提示',
                  placeholder: '请输入输入提示',
                },
              })
            );
          },
          fe = {
            type: 'date',
            label: '日期',
            isContainer: !1,
            defaultSchema: {
              type: 'date',
              title: '日期Date',
              default: '',
              description: '',
              placeholder: '',
            },
            renderer: W,
            propsSchema: ye(),
          },
          ve = {
            type: 'date-time',
            label: '日期时间',
            isContainer: !1,
            defaultSchema: {
              type: 'date-time',
              title: '日期时间',
              default: '',
              description: '',
              placeholder: '',
            },
            renderer: W,
            propsSchema: ye('date-time'),
          },
          ge = {
            type: 'time',
            label: '时间',
            isContainer: !1,
            defaultSchema: {
              type: 'time',
              title: '时间Time',
              default: '',
              description: '',
              placeholder: '',
            },
            renderer: W,
            propsSchema: ye('time'),
          };
        x.registerAll([fe, ve, ge]);
        var Se = {
          type: 'input-image',
          label: '图片上传',
          isContainer: !1,
          defaultSchema: {
            type: 'input-image',
            title: '图片地址',
            default: '',
            description: '',
          },
          renderer: W,
          propsSchema: R({
            readOnly: C.readOnly,
            isRequired: C.isRequired,
            default: {
              type: 'input',
              title: '默认图片URL',
              placeholder: '请输入默认图片地址',
            },
          }),
        };
        (x.register(Se), n(617));
        var be = h.Select.Option,
          xe = (function (e) {
            function t(t) {
              var n;
              return (
                ((n = e.call(this, t) || this).handleLabelChange = function (
                  e,
                ) {
                  var t = n.props.schemaStore || {},
                    a = t.isExitOptionLabel,
                    r = t.updateOptionLabel,
                    o = e.target.value,
                    i = n.props,
                    s = i.indexRoute,
                    l = i.optionIndex;
                  o !== i.optionLabel &&
                    (a(s, o)
                      ? h.message.warning(
                          '对不起，存在相同的Label值，请重新设置。',
                        )
                      : r(s, l, o));
                }),
                (n.handleValueChange = function (e) {
                  var t = (n.props.schemaStore || {}).updateOptionValue,
                    a = e.target.value,
                    r = n.props,
                    o = r.indexRoute,
                    i = r.optionIndex,
                    s = r.optionValue;
                  if (a !== s) {
                    var l = a;
                    if ((0, v.isObject)(s) && (0, v.isString)(l))
                      try {
                        l = JSON.parse(l);
                      } catch (e) {
                        (console.warn('option 数值转换失败：', l), (l = s));
                      }
                    t(o, i, l);
                  }
                }),
                (n.onAddBtnEvent = function () {
                  var e = (n.props.schemaStore || {}).addOptionItem,
                    t = n.props;
                  e(t.indexRoute, t.optionIndex);
                }),
                (n.onCopyBtnEvent = function () {
                  var e = (n.props.schemaStore || {}).copyOptionItem,
                    t = n.props;
                  e(t.indexRoute, t.optionIndex);
                }),
                (n.onDeleteBtnEvent = function () {
                  var e = n.props.schemaStore || {},
                    t = (e.getSchemaByIndexRoute, e.deleteOptionItem),
                    a = n.props;
                  t(a.indexRoute, a.optionIndex);
                }),
                (n.onAddBtnEvent = n.onAddBtnEvent.bind(n)),
                (n.onCopyBtnEvent = n.onCopyBtnEvent.bind(n)),
                (n.onDeleteBtnEvent = n.onDeleteBtnEvent.bind(n)),
                (n.handleLabelChange = n.handleLabelChange.bind(n)),
                (n.handleValueChange = n.handleValueChange.bind(n)),
                n
              );
            }
            return (
              o()(t, e),
              (t.prototype.render = function () {
                var e = this.props,
                  t = e.optionLabel,
                  n = e.optionValue,
                  a = (e.optionNodeKey, n);
                return (
                  ((0, v.isObject)(n) || (0, v.isArray)(n)) &&
                    (a = JSON.stringify(n)),
                  i.createElement(
                    'div',
                    { className: 'option-schema-box', id: t },
                    i.createElement(
                      'div',
                      { className: 'key-input-item' },
                      i.createElement(h.Input, {
                        defaultValue: a,
                        onPressEnter: this.handleValueChange,
                        onBlur: this.handleValueChange,
                      }),
                    ),
                    i.createElement(
                      'div',
                      { className: 'type-select-item' },
                      i.createElement(
                        h.Select,
                        { defaultValue: 'string', style: { width: 120 } },
                        i.createElement(
                          be,
                          { key: 'string', value: 'string' },
                          'string',
                        ),
                      ),
                    ),
                    i.createElement(
                      'div',
                      { className: 'title-input-item' },
                      i.createElement(h.Input, {
                        defaultValue: t,
                        onPressEnter: this.handleLabelChange,
                        onBlur: this.handleLabelChange,
                      }),
                    ),
                    i.createElement(
                      'div',
                      { className: 'operate-item' },
                      i.createElement(
                        h.Tooltip,
                        { title: '删除' },
                        i.createElement(T.CloseOutlined, {
                          className: 'operate-btn delete-operate',
                          onClick: this.onDeleteBtnEvent,
                        }),
                      ),
                      i.createElement(
                        h.Tooltip,
                        { title: '新增可选项' },
                        i.createElement(T.PlusOutlined, {
                          className: 'operate-btn',
                          onClick: this.onAddBtnEvent,
                        }),
                      ),
                      i.createElement(
                        h.Tooltip,
                        { title: '复制' },
                        i.createElement(T.CopyOutlined, {
                          className: 'operate-btn',
                          onClick: this.onCopyBtnEvent,
                        }),
                      ),
                    ),
                  )
                );
              }),
              t
            );
          })(i.PureComponent),
          Oe = (0, p.inject)(function (e) {
            return { schemaStore: e.schemaStore };
          })((0, p.observer)(xe)),
          je = h.Tree.TreeNode,
          Ee = function (e) {
            return s().createElement(Oe, t()({}, e));
          },
          Ce = function (e) {
            var n,
              a = e.jsonKey,
              r = e.indexRoute,
              o = e.nodeKey,
              i = e.targetJsonSchema,
              l = i.type,
              d = i.options,
              p = r || '0';
            return s().createElement(
              je,
              {
                className: l + '-schema schema-item-form',
                id: o,
                key: o,
                'data-indexRoute': r || '0',
                'data-jsonKey': a,
                title: ((n = t()({}, e)), s().createElement(V, t()({}, n))),
              },
              d &&
                d.length > 0 &&
                d.map(function (e, t) {
                  var n = e.label || e.name,
                    a = e.value,
                    r = '' + o + l + '-' + n;
                  return s().createElement(je, {
                    className: 'enum-item-schema schema-item-form',
                    id: r,
                    key: r,
                    'data-indexRoute': p,
                    disabled: !0,
                    title: Ee({
                      indexRoute: p,
                      optionIndex: t,
                      optionLabel: n,
                      optionValue: a,
                      optionNodeKey: r,
                    }),
                  });
                }),
            );
          },
          Re = {
            type: 'radio',
            label: '单选',
            isContainer: !1,
            defaultSchema: {
              type: 'radio',
              title: '单选',
              options: [
                { label: '选项a', value: 'a' },
                { label: '选项b', value: 'b' },
                { label: '选项c', value: 'c' },
              ],
              default: '',
              description: '',
            },
            renderer: Ce,
            propsSchema: R({
              readOnly: C.readOnly,
              isRequired: C.isRequired,
              defaultActiveFirstOption: {
                type: 'boolean',
                title: '选中第一项',
                description: '是否默认高亮第一个选项',
              },
              default: {
                type: 'input',
                title: '默认值',
                placeholder: '请输入默认选中项的 value 值',
              },
            }),
          };
        x.register(Re);
        var Ie = {
          type: 'select',
          label: '下拉选择/多选',
          isContainer: !1,
          defaultSchema: {
            type: 'select',
            title: '下拉选择',
            options: [
              { label: '选项a', value: 'a' },
              { label: '选项b', value: 'b' },
              { label: '选项c', value: 'c' },
            ],
            description: '',
          },
          renderer: Ce,
          propsSchema: R({
            readOnly: C.readOnly,
            isRequired: C.isRequired,
            multiple: {
              type: 'boolean',
              title: '支持多选',
              description: '开启多选后，select 下拉列表支持选择多个选项',
            },
            defaultActiveFirstOption: {
              type: 'boolean',
              title: '选中第一项',
              description: '是否默认高亮第一个选项',
            },
            withLabel: {
              type: 'boolean',
              title: '附带label数值',
              description:
                '开启后，选中选项时，其数值会带上当前选项的 label 数值',
            },
            default: {
              type: 'input',
              title: '默认值',
              placeholder: '请输入默认选中项的 value 值',
            },
          }),
        };
        x.register(Ie);
        var we = {
          type: 'cascader',
          label: '级联选择',
          isContainer: !1,
          defaultSchema: {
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
          },
          renderer: W,
          propsSchema: R({
            readOnly: C.readOnly,
            isRequired: C.isRequired,
            multiple: {
              type: 'boolean',
              title: '支持多选',
              description: '开启多选后，级联选择支持选择多个选项',
            },
            options: {
              type: 'json',
              title: 'options 配置',
              description: '用于添加级联选择组件的 options 数据',
            },
            default: {
              type: 'input',
              title: '默认值',
              placeholder: '请输入默认值',
            },
          }),
        };
        x.register(we);
        var Ne = {
          type: 'checkboxes',
          label: '多选框',
          isContainer: !1,
          defaultSchema: {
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
          renderer: Ce,
          propsSchema: R({
            readOnly: C.readOnly,
            isRequired: C.isRequired,
            default: {
              type: 'json',
              title: '默认值',
              description: '默认选中的选项值数组，格式为 ["value1", "value2"]',
            },
          }),
        };
        (x.register(Ne), n(790));
        var _e = h.Select.Option,
          Ke = (function (e) {
            function t(t) {
              var n;
              return (
                ((n = e.call(this, t) || this).typeChange = function (e) {
                  var t = n.props.schemaStore || {},
                    a = t.editSchemaData,
                    r = (t.updateSchemaData, n.props),
                    o = r.indexRoute,
                    i = r.jsonKey,
                    s = r.targetJsonSchema;
                  (r.typeSelectData,
                    s.default !== e && a(o || '', i, { default: e }));
                }),
                (n.typeChange = n.typeChange.bind(n)),
                n
              );
            }
            return (
              o()(t, e),
              (t.prototype.render = function () {
                var e = this.props,
                  t = e.nodeKey,
                  n = e.targetJsonSchema,
                  a = n.type,
                  r = n.options || [];
                return i.createElement(
                  'div',
                  { className: 'typeSelect-schema-box', id: t },
                  i.createElement(
                    'div',
                    { className: 'key-input-item' },
                    i.createElement(
                      h.Select,
                      {
                        defaultValue: n.default || 'local',
                        onChange: this.typeChange,
                      },
                      r.map(function (e, t) {
                        return i.createElement(
                          _e,
                          { key: t, value: e.value },
                          e.label || e.name,
                        );
                      }),
                    ),
                  ),
                  i.createElement(
                    'div',
                    { className: 'type-select-item' },
                    i.createElement(
                      h.Select,
                      { defaultValue: a, style: { width: 120 }, disabled: !0 },
                      i.createElement(_e, { key: a, value: a }, a),
                    ),
                  ),
                  i.createElement(
                    'div',
                    { className: 'title-input-item' },
                    i.createElement(h.Input, {
                      defaultValue: n.title,
                      disabled: !0,
                    }),
                  ),
                  i.createElement('div', { className: 'operate-item' }, ' '),
                );
              }),
              t
            );
          })(i.PureComponent),
          Be = (0, p.inject)(function (e) {
            return { schemaStore: e.schemaStore };
          })((0, p.observer)(Ke)),
          Je = h.Tree.TreeNode,
          Te = function (e) {
            return s().createElement(V, t()({}, e));
          },
          ke = {
            type: 'quantity',
            label: '数值单位设置',
            isContainer: !1,
            defaultSchema: {
              type: 'quantity',
              title: '单位计量',
              description: '',
              properties: {
                unit: { type: 'number', title: '单位数值', default: 50 },
                quantity: {
                  type: 'select',
                  title: '单位类型',
                  options: [
                    { label: 'px', value: 'px' },
                    { label: 'rem', value: 'rem' },
                    { label: 'em', value: 'em' },
                    { label: '%', value: '%' },
                  ],
                  default: 'px',
                },
              },
              propertyOrder: ['unit', 'quantity'],
            },
            showAdvanceBtn: !1,
            renderer: function (e) {
              var n,
                a = e.jsonKey,
                r = e.indexRoute,
                o = e.nodeKey,
                i = e.targetJsonSchema,
                l = i.type,
                d = i.propertyOrder[0],
                p = i.properties[d];
              return s().createElement(
                Je,
                {
                  className: l + '-schema schema-item-form',
                  id: o,
                  key: o,
                  'data-indexRoute': r,
                  'data-jsonKey': a,
                  title: Te(t()({}, e)),
                },
                s().createElement(Je, {
                  className: 'quantity-unit-item-schema schema-item-form',
                  id: o + '-' + d,
                  key: o + '-' + d,
                  'data-indexRoute': r ? r + '-0' : '0',
                  'data-jsonKey': d,
                  disabled: !0,
                  title: Te(
                    t()({}, e, {
                      indexRoute: r ? r + '-0' : '0',
                      jsonKey: d,
                      targetJsonSchema: p,
                      parentType: l,
                      nodeKey: o + '-' + d,
                      hideOperaBtn: !0,
                      showAdvanceBtn: !0,
                      typeIsFixed: !0,
                    }),
                  ),
                }),
                s().createElement(Je, {
                  className: 'quantity-typeSelect-item-schema schema-item-form',
                  id: o + '-quantity',
                  key: o + '-quantity',
                  'data-indexRoute': r ? r + '-1' : '1',
                  'data-jsonKey': 'quantity',
                  disabled: !0,
                  title:
                    ((n = t()({}, e, {
                      indexRoute: r ? r + '-1' : '1',
                      jsonKey: 'quantity',
                      targetJsonSchema: i.properties.quantity,
                      parentType: l,
                      nodeKey: o + '-quantity',
                    })),
                    s().createElement(Be, t()({}, n))),
                }),
              );
            },
            propsSchema: R({
              readOnly: C.readOnly,
              isRequired: C.isRequired,
              autoComplete: {
                type: 'boolean',
                title: '开启可选项',
                description: '开启后支持添加可选项，并支持 autoComplete',
              },
              options: {
                type: 'json',
                title: '可选项',
                description: '可选项数据列表（数组格式）',
                onShow: 'autoComplete === true',
              },
            }),
          };
        x.register(ke);
        var qe = {
          type: 'padding-margin',
          label: '边距设置',
          isContainer: !1,
          defaultSchema: {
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
          propsSchema: R({
            autoComplete: {
              type: 'boolean',
              title: '开启可选项',
              description: '开启后支持添加可选项，并支持 autoComplete',
            },
          }),
          renderer: Z,
        };
        x.register(qe);
        var De = {
          type: 'object',
          label: '对象(Object)',
          isContainer: !0,
          wrapWithPanel: !0,
          defaultSchema: {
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
          propsSchema: R({
            enablePagination: {
              type: 'boolean',
              title: '开启分页',
              default: !1,
            },
            pageSize: {
              type: 'number',
              title: '每页条数',
              default: 50,
              minimum: 1,
              onShow: 'enablePagination',
            },
            showCodeViewBtn: {
              type: 'boolean',
              title: '源码模式',
              description: '用于控制是否显示源码模式切换按钮，默认显示',
            },
          }),
          renderer: Z,
        };
        x.register(De);
        var Ae = h.Tree.TreeNode,
          Pe = function (e) {
            return s().createElement(V, t()({}, e));
          },
          Le = {
            type: 'array',
            label: '数组(Array)',
            isContainer: !1,
            defaultSchema: {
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
            propsSchema: R({
              enablePagination: {
                type: 'boolean',
                title: '开启分页',
                default: !0,
              },
              pageSize: {
                type: 'number',
                title: '每页条数',
                default: 50,
                minimum: 1,
                onShow: 'enablePagination',
              },
              showCodeViewBtn: {
                type: 'boolean',
                title: '源码模式',
                description: '用于控制是否显示源码模式切换按钮，默认显示',
              },
              'minimum-child': {
                type: 'number',
                title: '最小数据项',
                description: '用于限制数据项最小个数',
              },
              'maximum-child': {
                type: 'number',
                title: '最多数据项',
                description: '用于限制数据项最多个数',
              },
            }),
            renderer: function (e) {
              var n = e.jsonKey,
                a = e.indexRoute,
                r = e.nodeKey,
                o = e.targetJsonSchema,
                i = o.type,
                l = a ? a + '-0' : '0',
                d = 'items',
                p = r ? r + '-' + d : d,
                c = o[d] || {};
              return s().createElement(
                Ae,
                {
                  className: i + '-schema schema-item-form',
                  id: r,
                  key: r,
                  'data-indexRoute': a,
                  'data-jsonKey': n,
                  title: Pe(t()({}, e)),
                },
                (function (e) {
                  var n = e.parentType,
                    a = e.jsonKey,
                    r = e.indexRoute,
                    o = e.nodeKey,
                    i = e.targetJsonSchema;
                  return s().createElement(
                    Ae,
                    {
                      className: 'array-item-schema schema-item-form',
                      id: o,
                      key: o,
                      'data-jsonKey': a,
                      disabled: !0,
                      title: Pe(
                        t()({}, e, {
                          indexRoute: r,
                          jsonKey: a,
                          targetJsonSchema: i,
                          parentType: n,
                          nodeKey: o,
                          isFixed: !0,
                          typeIsFixed: !1,
                        }),
                      ),
                    },
                    'object' === i.type &&
                      (function (e) {
                        var n = e.propertyOrder,
                          a = e.properties,
                          r = e.parentIndexRoute,
                          o = e.parentNodeKey,
                          i = e.parentType;
                        return n.map(function (n, s) {
                          var l = r ? r + '-' + s : '' + s,
                            d = n,
                            p = a[d],
                            c = p.type,
                            u = (o ? o + '-' : '') + c + '-' + d;
                          return z(
                            t()({}, e, {
                              parentType: i,
                              jsonKey: d,
                              indexRoute: l,
                              key: u,
                              nodeKey: u,
                              targetJsonSchema: p,
                            }),
                          );
                        });
                      })(
                        t()({}, e, {
                          propertyOrder: i.propertyOrder,
                          properties: i.properties,
                          parentIndexRoute: r,
                          parentNodeKey: o,
                          parentType: n,
                        }),
                      ),
                  );
                })(
                  t()({}, e, {
                    parentType: 'array',
                    jsonKey: d,
                    indexRoute: l,
                    nodeKey: p,
                    targetJsonSchema: c,
                  }),
                ),
              );
            },
          };
        x.register(Le);
        var Fe = h.Tree.TreeNode,
          Ve = {
            type: 'api',
            label: 'API 配置',
            isContainer: !1,
            isFixed: !1,
            keyIsFixed: !1,
            typeIsFixed: !1,
            defaultSchema: {
              type: 'api',
              title: 'API 配置',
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
            propsSchema: R(),
            renderer: function (e) {
              var n = e.jsonKey,
                a = e.indexRoute,
                r = e.nodeKey,
                o = e.targetJsonSchema,
                i = o.type,
                l = o.properties.url || {},
                d = o.properties.method || {},
                p = o.properties.headers || {},
                c = o.properties.data || {};
              return s().createElement(
                Fe,
                {
                  className: i + '-schema schema-item-form',
                  id: r,
                  key: r,
                  'data-indexRoute': a,
                  'data-jsonKey': n,
                  title: s().createElement(V, t()({}, e)),
                },
                s().createElement(Fe, {
                  className: 'api-url-item-schema schema-item-form',
                  id: r + '-url',
                  key: r + '-url',
                  'data-indexRoute': a ? a + '-0' : '0',
                  'data-jsonKey': 'url',
                  title: s().createElement(
                    V,
                    t()({}, e, {
                      indexRoute: a ? a + '-0' : '0',
                      jsonKey: 'url',
                      targetJsonSchema: l,
                      parentType: i,
                      nodeKey: r + '-url',
                      hideOperaBtn: !0,
                      keyIsFixed: !0,
                      typeIsFixed: !0,
                    }),
                  ),
                }),
                s().createElement(Fe, {
                  className: 'api-method-item-schema schema-item-form',
                  id: r + '-method',
                  key: r + '-method',
                  'data-indexRoute': a ? a + '-1' : '1',
                  title: s().createElement(
                    V,
                    t()({}, e, {
                      indexRoute: a ? a + '-1' : '1',
                      jsonKey: 'method',
                      targetJsonSchema: d,
                      parentType: i,
                      nodeKey: r + '-method',
                      hideOperaBtn: !0,
                      keyIsFixed: !0,
                      typeIsFixed: !0,
                    }),
                  ),
                }),
                s().createElement(Fe, {
                  className: 'api-headers-item-schema schema-item-form',
                  id: r + '-headers',
                  key: r + '-headers',
                  'data-indexRoute': a ? a + '-2' : '2',
                  'data-jsonKey': 'headers',
                  title: s().createElement(
                    V,
                    t()({}, e, {
                      indexRoute: a ? a + '-2' : '2',
                      jsonKey: 'headers',
                      targetJsonSchema: p,
                      parentType: i,
                      nodeKey: r + '-headers',
                      hideOperaBtn: !0,
                      keyIsFixed: !0,
                      typeIsFixed: !0,
                    }),
                  ),
                }),
                s().createElement(Fe, {
                  className: 'api-data-item-schema schema-item-form',
                  id: r + '-data',
                  key: r + '-data',
                  'data-indexRoute': a ? a + '-3' : '3',
                  'data-jsonKey': 'data',
                  title: s().createElement(
                    V,
                    t()({}, e, {
                      indexRoute: a ? a + '-3' : '3',
                      jsonKey: 'data',
                      targetJsonSchema: c,
                      parentType: i,
                      nodeKey: r + '-data',
                      hideOperaBtn: !0,
                      keyIsFixed: !0,
                      typeIsFixed: !0,
                    }),
                  ),
                }),
              );
            },
          };
        x.register(Ve);
        var Me = {
          type: 'button-group-select',
          label: '按钮组单选',
          isContainer: !1,
          defaultSchema: {
            type: 'button-group-select',
            title: '按钮组单选',
            options: [
              { label: '选项a', value: 'a' },
              { label: '选项b', value: 'b' },
              { label: '选项c', value: 'c' },
            ],
            default: '',
            description: '',
          },
          renderer: Ce,
          propsSchema: R({
            readOnly: C.readOnly,
            isRequired: C.isRequired,
            vertical: {
              type: 'boolean',
              title: '垂直模式',
              description:
                '开启后，按钮组以垂直方向排列展示（默认为平铺/水平模式）',
            },
            defaultActiveFirstOption: {
              type: 'boolean',
              title: '选中第一项',
              description: '是否默认高亮第一个选项',
            },
            default: {
              type: 'input',
              title: '默认值',
              placeholder: '请输入默认选中项的 value 值',
            },
          }),
        };
        x.register(Me);
        var Ue = {
          type: 'input-rate',
          label: '评分',
          isContainer: !1,
          defaultSchema: {
            type: 'input-rate',
            title: '评分',
            default: 0,
            description: '',
            count: 5,
            allowHalf: !1,
            allowClear: !0,
            size: 'default',
          },
          renderer: W,
          propsSchema: R({
            readOnly: C.readOnly,
            isRequired: C.isRequired,
            default: {
              type: 'number',
              title: '默认值',
              description: '评分的默认数值',
              minimum: 0,
            },
            count: {
              type: 'number',
              title: 'star 总数',
              description: '评分 star 的总数量，默认为 5',
              minimum: 1,
            },
            allowHalf: {
              type: 'boolean',
              title: '允许半选',
              description: '是否允许选择半星',
            },
            allowClear: {
              type: 'boolean',
              title: '允许清除',
              description: '是否允许再次点击后清除评分',
            },
            size: {
              type: 'button-group-select',
              title: '尺寸',
              description: '评分组件的尺寸大小',
              options: [
                { label: '小', value: 'small' },
                { label: '默认', value: 'default' },
                { label: '大', value: 'large' },
              ],
              default: 'default',
            },
            tooltips: {
              type: 'input',
              title: '提示文案',
              description:
                '自定义每项的提示信息，多个值用英文逗号分隔，如：差,较差,一般,良好,优秀',
              placeholder: '差,较差,一般,良好,优秀',
            },
          }),
        };
        x.register(Ue);
        var We = (function (e) {
          function n(t) {
            var n;
            return (
              ((n = e.call(this, t) || this).state = {
                schemaStore: new K.schemaStore(),
              }),
              n
            );
          }
          return (
            o()(n, e),
            (n.prototype.render = function () {
              var e = this.props.element,
                n = this.state.schemaStore,
                a = i.createElement(
                  p.Provider,
                  { schemaStore: n },
                  i.createElement(ae, t()({}, this.props)),
                );
              return e ? (d().render(a, e), null) : a;
            }),
            n
          );
        })(i.PureComponent);
      })(),
      a
    );
  })();
});
