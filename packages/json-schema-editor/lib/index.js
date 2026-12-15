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
        933: function () {},
        382: function () {},
        961: function () {},
        391: function () {},
        808: function () {},
        584: function (e, t, n) {
          var a = n(933);
          (a.__esModule && (a = a.default),
            'string' == typeof a && (a = [[e.id, a, '']]),
            a.locals && (e.exports = a.locals),
            (0, n(611).A)('5afb9758', a, !1, { sourceMap: !1 }));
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
        806: function (e, t, n) {
          var a = n(391);
          (a.__esModule && (a = a.default),
            'string' == typeof a && (a = [[e.id, a, '']]),
            a.locals && (e.exports = a.locals),
            (0, n(611).A)('71357e94', a, !1, { sourceMap: !1 }));
        },
        165: function (e, t, n) {
          var a = n(808);
          (a.__esModule && (a = a.default),
            'string' == typeof a && (a = [[e.id, a, '']]),
            a.locals && (e.exports = a.locals),
            (0, n(611).A)('15070749', a, !1, { sourceMap: !1 }));
        },
        611: function (e, t, n) {
          'use strict';
          function a(e, t) {
            for (var n = [], a = {}, r = 0; r < t.length; r++) {
              var o = t[r],
                i = o[0],
                l = {
                  id: e + ':' + r,
                  css: o[1],
                  media: o[2],
                  sourceMap: o[3],
                };
              a[i]
                ? a[i].parts.push(l)
                : n.push((a[i] = { id: i, parts: [l] }));
            }
            return n;
          }
          n.d(t, {
            A: function () {
              return h;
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
            l = null,
            s = 0,
            d = !1,
            p = function () {},
            u = null,
            c = 'data-vue-ssr-id',
            m =
              'undefined' != typeof navigator &&
              /msie [6-9]\b/.test(navigator.userAgent.toLowerCase());
          function h(e, t, n, r) {
            ((d = n), (u = r || {}));
            var i = a(e, t);
            return (
              y(i),
              function (t) {
                for (var n = [], r = 0; r < i.length; r++) {
                  var l = i[r];
                  ((s = o[l.id]).refs--, n.push(s));
                }
                for (
                  t ? y((i = a(e, t))) : (i = []), r = 0;
                  r < n.length;
                  r++
                ) {
                  var s;
                  if (0 === (s = n[r]).refs) {
                    for (var d = 0; d < s.parts.length; d++) s.parts[d]();
                    delete o[s.id];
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
              a = document.querySelector('style[' + c + '~="' + e.id + '"]');
            if (a) {
              if (d) return p;
              a.parentNode.removeChild(a);
            }
            if (m) {
              var r = s++;
              ((a = l || (l = f())),
                (t = g.bind(null, a, r, !1)),
                (n = g.bind(null, a, r, !0)));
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
          var b,
            S =
              ((b = []),
              function (e, t) {
                return ((b[e] = t), b.filter(Boolean).join('\n'));
              });
          function g(e, t, n, a) {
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
              u.ssrId && e.setAttribute(c, t.id),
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
              return I;
            },
            default: function () {
              return Ge;
            },
            registerSchema: function () {
              return E;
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
          l = n.n(i),
          s = require('react-dom'),
          d = n.n(s),
          p = require('mobx-react'),
          u = require('tslib'),
          c = require('mobx'),
          m = require('antd'),
          h = require('lodash'),
          y = require('lodash/isEqual'),
          f = n.n(y),
          v = require('@wibetter/json-utils');
        function b(e) {
          return (0, v.objClone)(e);
        }
        function S(e, t) {
          window.sessionStorage && window.sessionStorage.setItem(e, t);
        }
        var g = (function () {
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
        g.instance = void 0;
        var x = g.getInstance(),
          E = function (e, t) {
            (void 0 === t && (t = !1),
              !x.has(e.type) || t
                ? x.register(e)
                : console.warn(
                    '[JSONSchemaEditor] 已存在 ' + e.type + ' 类型的描述:',
                    e,
                  ));
          },
          O = new Set(['select', 'radio', 'checkboxes', 'button-group-select']),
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
          C = Object.keys(j),
          R = {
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
        function I(e) {
          void 0 === e && (e = {});
          var n = Object.keys(e);
          return {
            type: 'object',
            wrapWithPanel: !1,
            properties: t()({}, e, j),
            propertyOrder: [].concat(n, C),
          };
        }
        function N(e, t) {
          (null == t || t > e.length) && (t = e.length);
          for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
          return a;
        }
        var _ = v.TypeDataList.jsonschema;
        function k() {
          return x.getDefaultSchema('input');
        }
        var w = (function () {
          function e() {
            var e = this;
            ((this.curJsonKeyIndex = 1),
              (this.triggerChange = !1),
              (this.jsonSchema = {}),
              (this.lockStatus = !1),
              (this.SchemaTypeList = {}),
              (this.onChange = function (e) {}),
              (this.childElemSort = function (t) {
                if (!e.lockStatus) {
                  for (
                    var n = (0, v.getSchemaByIndexRoute)(t, e.jsonSchema, !1),
                      a = n.propertyOrder,
                      r = [],
                      o = [],
                      i = [],
                      l = [],
                      s = [],
                      d = [],
                      p = [],
                      u = [],
                      c = 0,
                      m = a.length;
                    c < m;
                    c++
                  ) {
                    var h = a[c];
                    switch (n.properties[h].type) {
                      case 'input':
                      case 'url':
                        r.push(h);
                        break;
                      case 'number':
                      case 'slider':
                      case 'quantity':
                        o.push(h);
                        break;
                      case 'radio':
                      case 'input-table':
                      case 'checkboxes':
                      case 'boolean':
                      case 'color':
                        i.push(h);
                        break;
                      case 'date':
                      case 'date-range':
                      case 'date-time':
                      case 'time':
                        l.push(h);
                        break;
                      case 'textarea':
                      case 'json':
                      case 'codearea':
                      case 'htmlarea':
                        s.push(h);
                        break;
                      case 'image':
                        d.push(h);
                        break;
                      case 'object':
                      case 'array':
                        p.push(h);
                        break;
                      default:
                        u.push(h);
                    }
                  }
                  ((n.propertyOrder = [].concat(r, o, i, l, d, s, p, u)),
                    e.jsonSchemaChange(!1));
                }
              }),
              (0, c.makeObservable)(this));
          }
          var n,
            a,
            r = e.prototype;
          return (
            (r.setLockStatus = function (e) {
              (void 0 === e && (e = !1), (this.lockStatus = e));
            }),
            (r.getEditableProperties = function (e, t) {
              if (!this.lockStatus) return t;
              var n = [
                'type',
                'properties',
                'propertyOrder',
                'items',
                'enum',
                'enumextra',
              ];
              return (O.has(e) && n.push('options'), (0, h.omit)(t, n));
            }),
            (r.triggerChangeAction = function () {
              this.triggerChange = !this.triggerChange;
            }),
            (r.initSchemaTypeList = function (e) {}),
            (r.initJSONSchemaData = function (e) {
              e && '{}' !== JSON.stringify(e)
                ? f()(e, this.jsonSchema) || (this.jsonSchema = e)
                : (this.jsonSchema = b(_));
            }),
            (n = r),
            ((a = { configurable: !0, enumerable: !0 }).get = function () {
              return (0, c.toJS)(this.jsonSchema);
            }),
            Object.defineProperty(n, 'JSONSchemaObj', a),
            (r.initOnChange = function (e) {
              this.onChange = 'function' == typeof e ? e : function () {};
            }),
            (r.schemaChange = function (e) {
              this.lockStatus ||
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
                  m.message.warning(
                    t +
                      '是JSONSchema的关键字，建议您换一个，避免后续出现数据异常。',
                  ),
                t &&
                  t.indexOf('-') > -1 &&
                  m.message.warning(
                    t +
                      '含特殊字符（‘-’），会影响后续数据获取和更新，建议您换一个数值。',
                  ),
                !1)
              );
            }),
            (r.addChildJson = function (e, t) {
              if (!this.lockStatus) {
                var n = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1),
                  a = null == n ? void 0 : n.type,
                  r = a ? x.get(a) : void 0;
                if (null != r && r.isContainer) {
                  var o = this.getNewJsonKeyIndex(n);
                  (n.propertyOrder.push(o),
                    (n.properties[o] = k()),
                    this.jsonSchemaChange(t));
                } else m.message.warning('非对象类型字段不允许插入子元素');
              }
            }),
            (r.changeType = function (e, t, n, a, r) {
              if (!this.lockStatus) {
                var o = (0, v.getParentIndexRoute)(e),
                  i = (0, v.getSchemaByIndexRoute)(o, this.jsonSchema, !1),
                  l = Object.assign(
                    {},
                    n,
                    (0, h.pick)(a, [
                      'title',
                      'description',
                      'showKey',
                      'showCodeViewBtn',
                      'onShow',
                    ]),
                  );
                ('' !== e || t
                  ? i.properties && i.properties[t]
                    ? (i.properties[t] = b(l))
                    : i[t] && (i[t] = b(l))
                  : (this.jsonSchema = b(l)),
                  this.jsonSchemaChange(r));
              }
            }),
            (r.updateSchemaData = function (e, t, n) {
              var a = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              if (!this.lockStatus || a) {
                var r = this.getEditableProperties(a.type, t);
                (this.lockStatus && !Object.keys(r).length) ||
                  (Object.assign(a, b(r)), this.jsonSchemaChange(n));
              }
            }),
            (r.editSchemaData = function (e, n, a, r) {
              var o;
              if ('' === e && !n) return this.updateSchemaData(e, a, r);
              var i = (0, v.getParentIndexRoute)(e),
                l = (0, v.getSchemaByIndexRoute)(i, this.jsonSchema, !1),
                s =
                  'array' === (null == l ? void 0 : l.type) && 'items' === n
                    ? l
                    : null == l
                      ? void 0
                      : l.properties;
              if (
                !this.lockStatus ||
                Object.prototype.hasOwnProperty.call(s || {}, n)
              ) {
                var d = this.getEditableProperties(
                  null === (o = s[n]) || void 0 === o ? void 0 : o.type,
                  a,
                );
                (this.lockStatus && !Object.keys(d).length) ||
                  ((s[n] = t()({}, b(s[n]), d)), this.jsonSchemaChange(r));
              }
            }),
            (r.editJsonKey = function (e, t, n) {
              if (!this.lockStatus) {
                var a = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !0);
                (this.insertJsonData(e, t, a, '', !0),
                  this.deleteJsonByIndex(e, !0),
                  this.jsonSchemaChange(n));
              }
            }),
            (r.addNextJsonData = function (e) {
              if (!this.lockStatus) {
                var t = (0, v.getParentIndexRoute)(e),
                  n = (0, v.getSchemaByIndexRoute)(t, this.jsonSchema, !1),
                  a = this.getNewJsonKeyIndex(n);
                this.insertJsonData(e, a, k(), '', !1);
              }
            }),
            (r.insertJsonData = function (e, t, n, a, r) {
              if (!this.lockStatus) {
                var o = (0, v.getParentIndexRoute_CurIndex)(e),
                  i = o[0] || '',
                  l = o[1],
                  s = (0, v.getSchemaByIndexRoute)(i, this.jsonSchema, !1);
                s.properties[t] = n;
                var d = s.propertyOrder,
                  p = 'before' === a ? Number(l) : Number(l) + 1,
                  u = d.slice(0, p),
                  c = d.slice(p);
                ((s.propertyOrder = [].concat(u, [t], c)),
                  this.jsonSchemaChange(r));
              }
            }),
            (r.moveField = function (e, t, n) {
              var a,
                r = this;
              if (this.lockStatus) return !1;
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
                      l = r.jsonSchema,
                      s = (function (e, t) {
                        var n =
                          ('undefined' != typeof Symbol &&
                            e[Symbol.iterator]) ||
                          e['@@iterator'];
                        if (n) return (n = n.call(e)).next.bind(n);
                        if (
                          Array.isArray(e) ||
                          (n = (function (e, t) {
                            if (e) {
                              if ('string' == typeof e) return N(e, t);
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
                                    ? N(e, t)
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
                    !(a = s()).done;
                  ) {
                    var d,
                      p,
                      u = a.value;
                    l =
                      0 === u &&
                      ['array', 'select', 'radio', 'checkboxes'].includes(
                        null == l ? void 0 : l.type,
                      )
                        ? l.options || l.items
                        : null == l ||
                            null === (d = l.properties) ||
                            void 0 === d
                          ? void 0
                          : d[
                              null === (p = l.propertyOrder) || void 0 === p
                                ? void 0
                                : p[u]
                            ];
                  }
                  var c =
                    null == l || null === (t = l.propertyOrder) || void 0 === t
                      ? void 0
                      : t[i];
                  return null != c &&
                    null != l &&
                    null !== (n = l.properties) &&
                    void 0 !== n &&
                    n[c]
                    ? { parent: l, index: i, key: c }
                    : void 0;
                },
                i = o(e),
                l = o(t);
              if (!i || !l) return !1;
              var s = i.parent.properties[i.key];
              if (null !== (a = x.get(s.type)) && void 0 !== a && a.isFixed)
                return !1;
              var d = i.parent !== l.parent;
              if (
                d &&
                Object.prototype.hasOwnProperty.call(l.parent.properties, i.key)
              )
                return (m.message.warning('目标位置中有重名的元素'), !1);
              (d &&
                (delete i.parent.properties[i.key],
                (l.parent.properties[i.key] = s)),
                i.parent.propertyOrder.splice(i.index, 1));
              var p = l.parent.propertyOrder.indexOf(l.key);
              return (
                l.parent.propertyOrder.splice(p + (n ? 0 : 1), 0, i.key),
                this.jsonSchemaChange(),
                !0
              );
            }),
            (r.deleteJsonByIndex_CurKey = function (e, t, n) {
              if (!this.lockStatus) {
                var a = (0, v.getParentIndexRoute)(e),
                  r = (0, v.getSchemaByIndexRoute)(a, this.jsonSchema, !1);
                delete r.properties[t];
                var o = r.propertyOrder.indexOf(t);
                (r.propertyOrder.splice(o, 1), this.jsonSchemaChange(n));
              }
            }),
            (r.deleteJsonByIndex = function (e, t) {
              if (!this.lockStatus) {
                var n = (0, v.getParentIndexRoute_CurIndex)(e),
                  a = n[0] || '',
                  r = n[1],
                  o = (0, v.getSchemaByIndexRoute)(a, this.jsonSchema, !1),
                  i = o.propertyOrder[r];
                delete o.properties[i];
                var l = o.propertyOrder.indexOf(i);
                (o.propertyOrder.splice(l, 1), this.jsonSchemaChange(t));
              }
            }),
            (r.canEditEnumIndex = function (e, t) {
              return (
                !this.lockStatus ||
                (Number.isInteger(t) &&
                  t >= 0 &&
                  t < (null == e ? void 0 : e.length))
              );
            }),
            (r.updateEnumItem = function (e, t, n, a, r) {
              var o = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              this.canEditEnumIndex(o.enum, t) &&
                this.canEditEnumIndex(o.enumextra, t) &&
                (o.enum &&
                  o.enumextra &&
                  ((o.enum[t] = n), (o.enumextra[t] = a)),
                this.jsonSchemaChange(r));
            }),
            (r.isExitEnumKey = function (e, t, n) {
              var a = !1,
                r = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              if (r.enum) {
                var o = b(r.enum);
                (t >= 0 && o.splice(t, 1), o.indexOf(n) >= 0 && (a = !0));
              }
              return (
                v.KeyWordList &&
                  v.KeyWordList.indexOf(n) >= 0 &&
                  m.message.warning(
                    n +
                      '是JSONSchema的关键字，建议您换一个，避免后续出现数据异常。',
                  ),
                a
              );
            }),
            (r.updateEnumKey = function (e, t, n, a) {
              var r = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              this.canEditEnumIndex(r.enum, t) &&
                (r.enum && (r.enum[t] = n), this.jsonSchemaChange(a));
            }),
            (r.updateEnumText = function (e, t, n, a) {
              var r = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              this.canEditEnumIndex(r.enumextra, t) &&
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
                var l = 'before' === r ? Number(t) : Number(t) + 1,
                  s = i.enum.slice(0, l),
                  d = i.enum.slice(l);
                i.enum = [].concat(s, [n], d);
                var p = i.enumextra.slice(0, l),
                  u = i.enumextra.slice(l);
                i.enumextra = [].concat(p, [a], u);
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
              if (!this.lockStatus) {
                var n = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
                if (n.enum) {
                  var a = n.enum[t],
                    r = n.enumextra[t],
                    o = this.getNewEnumIndex(n.enum, a),
                    i = r + '_' + (this.curJsonKeyIndex - 1);
                  this.insertEnumItem(e, t, o, i, '', !1);
                }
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
                  m.message.warning(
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
              Array.isArray(null == a ? void 0 : a.options) &&
                a.options[t] &&
                (a.options.splice(t, 1), this.jsonSchemaChange(n));
            }),
            (r.insertOption = function (e, t, n, a, r, o) {
              var i = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              if (
                (null == (null == i ? void 0 : i.options) &&
                  O.has(null == i ? void 0 : i.type) &&
                  (i.options = []),
                Array.isArray(null == i ? void 0 : i.options))
              ) {
                var l = 'before' === r ? Number(t) : Number(t) + 1;
                (i.options.splice(l, 0, { label: n, value: a }),
                  this.jsonSchemaChange(o));
              }
            }),
            (r.getNewOptionValue = function (e) {
              if (null == e || !e.length) return 'value1';
              for (
                var t = e[e.length - 1].value,
                  n = new Set(
                    e.map(function (e) {
                      return e.value;
                    }),
                  ),
                  a = e.length + 1;
                n.has(t + '_' + a);
              )
                a++;
              return t + '_' + a;
            }),
            (r.addOptionItem = function (e, t) {
              var n;
              void 0 === t && (t = -1);
              var a = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1),
                r =
                  null !== (n = null == a ? void 0 : a.options) && void 0 !== n
                    ? n
                    : [];
              if (Array.isArray(r)) {
                for (
                  var o = new Set(
                      r.map(function (e) {
                        return e.label || e.name;
                      }),
                    ),
                    i = r.length + 1;
                  o.has('选项' + i);
                )
                  i++;
                this.insertOption(e, t, '选项' + i, this.getNewOptionValue(r));
              }
            }),
            (r.copyOptionItem = function (e, t) {
              if (!this.lockStatus) {
                var n = (0, v.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
                if (n.options) {
                  var a = n.options[t],
                    r = this.getNewOptionValue(n.options),
                    o = (a.label || a.name) + '_copy';
                  this.insertOption(e, t, o, r, '', !1);
                }
              }
            }),
            e
          );
        })();
        ((0, u.__decorate)(
          [c.observable],
          w.prototype,
          'triggerChange',
          void 0,
        ),
          (0, u.__decorate)([c.observable], w.prototype, 'jsonSchema', void 0),
          (0, u.__decorate)([c.observable], w.prototype, 'lockStatus', void 0),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'setLockStatus',
            null,
          ),
          (0, u.__decorate)(
            [c.observable],
            w.prototype,
            'SchemaTypeList',
            void 0,
          ),
          (0, u.__decorate)([c.observable], w.prototype, 'onChange', void 0),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'triggerChangeAction',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'initSchemaTypeList',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'initJSONSchemaData',
            null,
          ),
          (0, u.__decorate)([c.computed], w.prototype, 'JSONSchemaObj', null),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'initOnChange',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'schemaChange',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'jsonSchemaChange',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'indexRoute2keyRoute',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'keyRoute2indexRoute',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'getSchemaByIndexRoute',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'getSchemaByKeyRoute',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'getNewJsonKeyIndex',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'isExitJsonKey',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'addChildJson',
            null,
          ),
          (0, u.__decorate)([c.action.bound], w.prototype, 'changeType', null),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'updateSchemaData',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'editSchemaData',
            null,
          ),
          (0, u.__decorate)([c.action.bound], w.prototype, 'editJsonKey', null),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'addNextJsonData',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'insertJsonData',
            null,
          ),
          (0, u.__decorate)([c.action.bound], w.prototype, 'moveField', null),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'deleteJsonByIndex_CurKey',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'deleteJsonByIndex',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'updateEnumItem',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'isExitEnumKey',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'updateEnumKey',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'updateEnumText',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'deleteEnumItem',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'insertEnumItem',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'getNewEnumIndex',
            null,
          ),
          (0, u.__decorate)([c.action.bound], w.prototype, 'addEnumItem', null),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'copyEnumItem',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'updateOptionItem',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'isExitOptionLabel',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'updateOptionLabel',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'updateOptionValue',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'deleteOptionItem',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'insertOption',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'getNewOptionValue',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'addOptionItem',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'copyOptionItem',
            null,
          ),
          (0, u.__decorate)(
            [c.action.bound],
            w.prototype,
            'childElemSort',
            void 0,
          ));
        var K = { schemaStore: w },
          T = require('@babel/runtime/helpers/objectWithoutPropertiesLoose'),
          B = n.n(T),
          J = require('@ant-design/icons'),
          A = require('@wibetter/json-editor'),
          D = n.n(A),
          q = (function (e) {
            function n() {
              return e.apply(this, arguments) || this;
            }
            return (
              o()(n, e),
              (n.prototype.render = function () {
                var e,
                  n = this.props,
                  a = n.indexRoute,
                  r = n.jsonKey,
                  o = n.targetJsonSchema,
                  l = this.props.schemaStore,
                  s = (l || {}).editSchemaData,
                  d = null == o ? void 0 : o.type;
                if (!d || !o)
                  return i.createElement(
                    'div',
                    { className: 'advance-config-empty' },
                    '暂无高级配置',
                  );
                var p = x.get(d),
                  u = null == p ? void 0 : p.propsSchema;
                if (null == u || !u.properties)
                  return i.createElement(
                    'div',
                    { className: 'advance-config-empty' },
                    '当前类型暂无高级配置',
                  );
                var c = a + '-' + r + '-' + d,
                  m = t()({}, l.getEditableProperties(d, u.properties)),
                  h = l.lockStatus
                    ? (null !== (e = u.propertyOrder) && void 0 !== e
                        ? e
                        : Object.keys(m)
                      ).filter(function (e) {
                        return Object.prototype.hasOwnProperty.call(m, e);
                      })
                    : u.propertyOrder;
                if (!Object.keys(m).length)
                  return i.createElement(
                    'div',
                    { className: 'advance-config-empty' },
                    '当前类型暂无高级配置',
                  );
                var y = (function (e, t) {
                    return (
                      void 0 === t && (t = ''),
                      (0, v.getSchemaVariables)(e, t, {
                        includeSelf: !0,
                        getTypeLabel: function (e) {
                          var t;
                          return null === (t = x.get(e)) || void 0 === t
                            ? void 0
                            : t.label;
                        },
                      })
                    );
                  })(null == l ? void 0 : l.jsonSchema, a),
                  f = y.filter(function (e) {
                    return 'self' !== e.tag;
                  });
                if (
                  (m.onShow &&
                    (m.onShow = t()({}, m.onShow, {
                      type: 'input-formula',
                      variables: y,
                    })),
                  'input-formula' === d &&
                    m.default &&
                    (m.default = t()({}, m.default, {
                      variables: o.variables,
                    })),
                  'input-table' === d)
                ) {
                  var b = o.columns,
                    S = o.options,
                    g = o.multiple;
                  m.default = t()({}, m.default, {
                    columns: b,
                    options: S,
                    multiple: g,
                  });
                }
                var E = t()({}, u, { properties: m, propertyOrder: h }),
                  O =
                    'boolean' == typeof o.onShow
                      ? t()({}, o, { onShow: String(o.onShow) })
                      : o;
                return i.createElement(
                  'div',
                  { className: 'advance-config-model' },
                  i.createElement(D(), {
                    editorKey: c,
                    options: { formulaVariables: f },
                    wideScreen: !0,
                    schemaData: E,
                    jsonData: O,
                    onChange: function (e) {
                      if (e && s) {
                        var t = {};
                        (Object.keys(E.properties || {}).forEach(function (n) {
                          void 0 !== e[n] &&
                            (t[n] =
                              'onShow' === n &&
                              'boolean' == typeof o.onShow &&
                              e[n] === String(o.onShow)
                                ? o.onShow
                                : e[n]);
                        }),
                          'input-table' === d &&
                            void 0 !== t.default &&
                            Boolean(t.multiple) !== Boolean(o.multiple) &&
                            (t.default = (0, v.inputTableValue)(t, t.default)),
                          s(a, r, t));
                      }
                    },
                  }),
                );
              }),
              n
            );
          })(i.PureComponent),
          L = (0, p.inject)(function (e) {
            return { schemaStore: e.schemaStore };
          })((0, p.observer)(q)),
          F = (n(584), m.Select.Option),
          P = (function (e) {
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
                    l = i.indexRoute;
                  i.jsonKey !== o &&
                    (r(l, o)
                      ? m.message.warning('当前key已存在，请换一个吧。')
                      : a(l, o));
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
                    l = null == i ? void 0 : i.type,
                    s = l ? x.get(l) : void 0;
                  null != s && s.isContainer ? t(o) : a(o);
                }),
                (n.onCopyBtnEvent = function () {
                  if (!n.props.schemaStore.lockStatus) {
                    var e = n.props,
                      t = e.indexRoute,
                      a = e.targetJsonSchema,
                      r = e.jsonKey,
                      o = n.props.schemaStore || {},
                      i = o.getSchemaByIndexRoute,
                      l = o.indexRoute2keyRoute,
                      s = o.insertJsonData,
                      d = o.getNewJsonKeyIndex,
                      p = b(a),
                      u = (0, v.getParentIndexRoute)(t),
                      c = d(i(u), r),
                      m = a.type;
                    (S(l(u) + '-' + c + '-' + m, l(t)), s(t, c, p));
                  }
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
                  a = this.props.schemaStore,
                  r = a.getSchemaByIndexRoute,
                  o = a.lockStatus,
                  l = this.props,
                  s = (l.parentType, l.indexRoute),
                  d = l.jsonKey,
                  p = l.nodeKey,
                  u = l.targetJsonSchema,
                  c = this.state.showAdvanceConfig,
                  h = s ? (0, v.getParentIndexRoute)(s) : '',
                  y = h ? r(h) : {},
                  f = null === (e = y && y.isContainer) || void 0 === e || e,
                  b = null == u ? void 0 : u.type,
                  S = b ? x.get(b) : void 0,
                  g = (null == S ? void 0 : S.isFixed) || !1,
                  E =
                    (null == S || S.readOnly,
                    void 0 !== this.props.keyIsFixed
                      ? this.props.keyIsFixed
                      : void 0 !== (null == S ? void 0 : S.keyIsFixed)
                        ? S.keyIsFixed
                        : !f || g),
                  O =
                    void 0 !== this.props.typeIsFixed
                      ? this.props.typeIsFixed
                      : void 0 !== (null == S ? void 0 : S.typeIsFixed)
                        ? S.typeIsFixed
                        : g,
                  j =
                    void 0 !== this.props.titleIsFixed
                      ? this.props.titleIsFixed
                      : void 0 !== (null == S ? void 0 : S.titleIsFixed)
                        ? S.titleIsFixed
                        : g,
                  C =
                    void 0 !== this.props.hideOperaBtn
                      ? this.props.hideOperaBtn
                      : void 0 !== (null == S ? void 0 : S.hideOperaBtn)
                        ? S.hideOperaBtn
                        : !f,
                  R =
                    void 0 !== this.props.showAdvanceBtn
                      ? this.props.showAdvanceBtn
                      : void 0 === (null == S ? void 0 : S.showAdvanceBtn) ||
                        S.showAdvanceBtn,
                  I = this.getAllTypeList(),
                  N =
                    null !== (t = null == S ? void 0 : S.isContainer) &&
                    void 0 !== t &&
                    t;
                return i.createElement(
                  i.Fragment,
                  null,
                  u &&
                    i.createElement(
                      'div',
                      { className: 'base-schema-box', id: p },
                      i.createElement(
                        'div',
                        {
                          className: 'key-input-item',
                          draggable: !o,
                          onDragStart: this.ignoreDragEvent,
                        },
                        i.createElement(m.Input, {
                          key: o ? 'locked' : 'editable',
                          defaultValue: d || 'key值不存在',
                          disabled: o || E,
                          onBlur: this.handleJsonKeyChange,
                        }),
                      ),
                      i.createElement(
                        'div',
                        {
                          className: 'type-select-item',
                          draggable: !o,
                          onDragStart: this.ignoreDragEvent,
                        },
                        i.createElement(
                          m.Select,
                          {
                            showSearch: !0,
                            defaultValue: b,
                            style: { width: 150 },
                            onChange: this.handleTypeChange,
                            disabled: o || O,
                            filterOption: function (e, t) {
                              return !!(
                                (t && t.value.indexOf(e) > -1) ||
                                (t.children && t.children.indexOf(e) > -1)
                              );
                            },
                          },
                          I.map(function (e) {
                            var t;
                            return i.createElement(
                              F,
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
                          draggable: !o,
                          onDragStart: this.ignoreDragEvent,
                        },
                        i.createElement(m.Input, {
                          defaultValue: u.title,
                          disabled: j,
                          onBlur: this.handleTitleChange,
                        }),
                      ),
                      i.createElement(
                        'div',
                        { className: 'operate-item' },
                        !o &&
                          !C &&
                          i.createElement(
                            i.Fragment,
                            null,
                            !g &&
                              i.createElement(
                                m.Tooltip,
                                { title: '删除' },
                                i.createElement(J.CloseOutlined, {
                                  className: 'operate-btn delete-operate',
                                  onClick: this.onDeleteBtnEvent,
                                }),
                              ),
                            i.createElement(
                              m.Tooltip,
                              { title: N ? '新增子元素' : '新增同级元素' },
                              i.createElement(J.PlusOutlined, {
                                className: 'operate-btn',
                                onClick: this.onAddBtnEvent,
                              }),
                            ),
                            N &&
                              i.createElement(
                                m.Tooltip,
                                { title: '数据项排序' },
                                i.createElement(J.SortAscendingOutlined, {
                                  className: 'operate-btn',
                                  onClick: this.childElemSort,
                                }),
                              ),
                            !g &&
                              i.createElement(
                                i.Fragment,
                                null,
                                i.createElement(
                                  m.Tooltip,
                                  { title: '复制' },
                                  i.createElement(J.CopyOutlined, {
                                    className: 'operate-btn',
                                    onClick: this.onCopyBtnEvent,
                                  }),
                                ),
                                i.createElement(
                                  m.Tooltip,
                                  { title: '按住进行拖拽' },
                                  i.createElement(J.DragOutlined, {
                                    className: 'operate-btn drag-btn',
                                  }),
                                ),
                              ),
                          ),
                        R &&
                          i.createElement(
                            m.Tooltip,
                            { title: '高级设置' },
                            i.createElement(J.SettingOutlined, {
                              className: 'operate-btn',
                              onClick: function () {
                                n.setState({ showAdvanceConfig: !0 });
                              },
                            }),
                          ),
                      ),
                      c &&
                        i.createElement(
                          m.Modal,
                          {
                            open: !0,
                            title:
                              '高级设置 / 当前字段：' + u.title + '(' + d + ')',
                            width: 800,
                            onCancel: function () {
                              n.setState({ showAdvanceConfig: !1 });
                            },
                            footer: [
                              i.createElement(
                                m.Button,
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
                          i.createElement(L, {
                            indexRoute: s,
                            jsonKey: d,
                            targetJsonSchema: u,
                          }),
                        ),
                    ),
                  !u &&
                    i.createElement(
                      'div',
                      { className: 'base-schema-box' },
                      i.createElement(
                        'div',
                        { className: 'warn-text' },
                        d,
                        '：数据元素为空',
                      ),
                    ),
                );
              }),
              t
            );
          })(i.PureComponent),
          M = (0, p.inject)(function (e) {
            return { schemaStore: e.schemaStore };
          })((0, p.observer)(P)),
          V = m.Tree.TreeNode,
          G = function (e) {
            return l().createElement(M, t()({}, e));
          },
          U = function (e) {
            var t = e.jsonKey,
              n = e.indexRoute,
              a = e.nodeKey,
              r = e.targetJsonSchema.type;
            return l().createElement(V, {
              className: r + '-schema schema-item-form',
              id: a,
              key: a,
              'data-indexRoute': n,
              'data-jsonKey': t,
              title: G(e),
            });
          },
          W = function (e) {
            var t = e.targetJsonSchema,
              n = t.type,
              a = x.get(n);
            return a && a.renderer
              ? a.renderer(e)
              : t.properties && Object.keys(t.properties).length > 0
                ? $(e)
                : U(e);
          },
          z = [
            'propertyOrder',
            'properties',
            'parentIndexRoute',
            'parentNodeKey',
            'parentType',
            'isOnlyShowChild',
          ],
          X = m.Tree.TreeNode,
          H = function (e) {
            return l().createElement(M, t()({}, e));
          },
          $ = function (e) {
            var n,
              a,
              r,
              o,
              i,
              s,
              d,
              p = e.jsonKey,
              u = e.indexRoute,
              c = e.nodeKey,
              m = e.targetJsonSchema,
              h = e.isOnlyShowChild,
              y = m.type,
              f = x.get(y),
              v = null == f ? void 0 : f.isFixed,
              b =
                ((a = (n = t()({}, e, {
                  propertyOrder: m.propertyOrder,
                  properties: m.properties,
                  parentIndexRoute: u,
                  parentNodeKey: c,
                  parentType: y,
                  isOnlyShowChild: h,
                })).propertyOrder),
                (r = n.properties),
                (o = n.parentIndexRoute),
                (i = n.parentNodeKey),
                (s = n.parentType),
                n.isOnlyShowChild,
                (d = B()(n, z)),
                a.map(function (e, n) {
                  var a = o ? o + '-' + n : '' + n,
                    l = e,
                    p = r[l],
                    u = p.type,
                    c = (i ? i + '-' : '') + u + '-' + l;
                  return W(
                    t()({}, d, {
                      parentType: s,
                      jsonKey: l,
                      indexRoute: a,
                      key: c,
                      nodeKey: c,
                      targetJsonSchema: p,
                    }),
                  );
                })),
              S = l().createElement(
                X,
                {
                  className: y + '-schema schema-item-form',
                  id: c,
                  key: c,
                  'data-indexRoute': u,
                  'data-jsonKey': p,
                  disabled: v,
                  title: H(t()({}, e)),
                },
                b,
              );
            return h ? b : S;
          },
          Z = require('react-ace'),
          Q = n.n(Z);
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
                  l = r.draft;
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
                    value: l,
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
                    m.message.warning('当前元素不支持拖拽哦。');
                }),
                  (n.onDrop = function (e) {
                    var t,
                      a,
                      r,
                      o,
                      i,
                      l,
                      s = e.dragNode,
                      d = e.node,
                      p = e.dropPosition,
                      u = e.dropToGap,
                      c = n.props.schemaStore,
                      m = c.moveField,
                      h = c.indexRoute2keyRoute,
                      y = String(
                        null !==
                          (t =
                            null !== (a = s.indexRoute) && void 0 !== a
                              ? a
                              : s['data-indexRoute']) && void 0 !== t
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
                      var b =
                          d.dragOverGapTop ||
                          (u &&
                            p <
                              Number(
                                null === (i = d.pos) || void 0 === i
                                  ? void 0
                                  : i.split('-').pop(),
                              )),
                        g = !(0, v.isSameParent)(y, f),
                        x = g && h(y),
                        E = g && h((0, v.getParentIndexRoute)(f)),
                        O = s.jsonKey || s['data-jsonKey'],
                        j =
                          g &&
                          (null ===
                            (l = (0, v.getSchemaByIndexRoute)(
                              y,
                              n.props.schemaStore.jsonSchema,
                              !1,
                            )) || void 0 === l
                            ? void 0
                            : l.type);
                      m(y, f, Boolean(b)) &&
                        g &&
                        S(
                          E + '-' + O + '-' + j,
                          (function (e) {
                            if (window.sessionStorage)
                              return window.sessionStorage.getItem(e);
                          })(x + '-' + j) || x,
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
                var a = t.schemaStore,
                  r = a.initJSONSchemaData,
                  o = a.initOnChange;
                return (
                  (0, a.setLockStatus)(t.lockStatus),
                  t.data && r(t.data),
                  t.onChange && o(t.onChange),
                  n
                );
              }
              o()(n, e);
              var a = n.prototype;
              return (
                (a.componentWillReceiveProps = function (e) {
                  var t = this.props.schemaStore,
                    n = t.initJSONSchemaData,
                    a = t.initOnChange,
                    r = t.setLockStatus;
                  (e.lockStatus !== this.props.lockStatus && r(e.lockStatus),
                    f()(e.data, this.props.data) || n(e.data),
                    f()(e.onChange, this.props.onChange) || a(e.onChange));
                }),
                (a.render = function () {
                  var e = this.props,
                    n = e.jsonView,
                    a = e.jsonViewReadOnly,
                    r = this.props.schemaStore,
                    o = r.jsonSchema,
                    l = r.schemaChange,
                    s = r.lockStatus,
                    d = (0, v.isEmptySchema)(o),
                    p = o.type;
                  return i.createElement(
                    'div',
                    { className: 'json-schema-container' },
                    !d &&
                      !n &&
                      i.createElement(
                        i.Fragment,
                        null,
                        i.createElement(
                          m.Tree,
                          {
                            draggable: !s,
                            selectable: !1,
                            onDragStart: this.onDragStart,
                            onDrop: this.onDrop,
                            defaultExpandedKeys:
                              'object' !== p || d
                                ? []
                                : this.catchExpandedKeys(o),
                          },
                          'object' === p &&
                            $(
                              t()({}, this.props, {
                                parentType: '',
                                jsonKey: '',
                                indexRoute: '',
                                nodeKey: '',
                                targetJsonSchema: o,
                                isOnlyShowChild: !0,
                              }),
                            ),
                          'object' !== p &&
                            W(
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
                    !d &&
                      n &&
                      i.createElement(te, {
                        root: !0,
                        kind: 'schema',
                        jsonData: this.props.schemaStore.JSONSchemaObj,
                        readOnly: s || null == a || a,
                        maxLines: 25,
                        onChange: l,
                      }),
                    d &&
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
            renderer: U,
            propsSchema: I(
              t()({}, R, {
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
            renderer: U,
            propsSchema: I({
              readOnly: R.readOnly,
              isRequired: R.isRequired,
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
          renderer: U,
          propsSchema: I({
            readOnly: R.readOnly,
            isRequired: R.isRequired,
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
          renderer: U,
          propsSchema: I({
            readOnly: R.readOnly,
            isRequired: R.isRequired,
            default: {
              type: 'number',
              title: '默认值',
              minimum: -Number.MAX_SAFE_INTEGER,
              maximum: Number.MAX_SAFE_INTEGER,
              placeholder: '请输入默认数值',
            },
            placeholder: {
              type: 'input',
              title: '输入提示',
              placeholder: '请输入输入提示',
            },
            step: {
              type: 'number',
              title: '步长',
              description: '每次增减的数值，支持小数',
            },
            precision: {
              type: 'number',
              title: '小数位数',
              minimum: 0,
              maximum: 20,
              precision: 0,
            },
            minimum: {
              type: 'number',
              title: '最小值',
              minimum: -Number.MAX_SAFE_INTEGER,
              maximum: Number.MAX_SAFE_INTEGER,
              description: '设置最小值后，用户输入的数值必须大于当前最小值',
            },
            maximum: {
              type: 'number',
              title: '最大值',
              minimum: -Number.MAX_SAFE_INTEGER,
              maximum: Number.MAX_SAFE_INTEGER,
              description: '设置最大值后，用户输入的数值必须小于当前最大值',
            },
          }),
        };
        x.register(ie);
        var le = {
          type: 'color',
          label: '颜色数值',
          isContainer: !1,
          defaultSchema: {
            type: 'color',
            title: '颜色color',
            default: '#ffffff',
            description: '',
          },
          renderer: U,
          propsSchema: I({
            readOnly: R.readOnly,
            isRequired: R.isRequired,
            default: { type: 'color', title: '默认颜色值' },
          }),
        };
        x.register(le);
        var se = {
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
          renderer: U,
          propsSchema: I({
            readOnly: R.readOnly,
            isRequired: R.isRequired,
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
        x.register(se);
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
          renderer: U,
          propsSchema: I({
            readOnly: R.readOnly,
            isRequired: R.isRequired,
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
          renderer: U,
          propsSchema: I({
            readOnly: R.readOnly,
            isRequired: R.isRequired,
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
        var ue = function (e) {
            return (
              void 0 === e && (e = 'textarea'),
              I({
                readOnly: R.readOnly,
                isRequired: R.isRequired,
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
          ce = {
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
            renderer: U,
            propsSchema: ue('json'),
          },
          me = {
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
            renderer: U,
            propsSchema: ue('codearea'),
          },
          he = {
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
            renderer: U,
            propsSchema: ue('htmlarea'),
          };
        x.registerAll([ce, me, he]);
        var ye = function (e) {
            return (
              void 0 === e && (e = 'date'),
              I({
                readOnly: R.readOnly,
                isRequired: R.isRequired,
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
            renderer: U,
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
            renderer: U,
            propsSchema: ye('date-time'),
          },
          be = {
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
            renderer: U,
            propsSchema: ye('time'),
          };
        x.registerAll([fe, ve, be]);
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
          renderer: U,
          propsSchema: I({
            readOnly: R.readOnly,
            isRequired: R.isRequired,
            default: {
              type: 'input',
              title: '默认图片URL',
              placeholder: '请输入默认图片地址',
            },
          }),
        };
        (x.register(Se), n(806));
        var ge = (function (e) {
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
                    l = i.indexRoute,
                    s = i.optionIndex;
                  o !== i.optionLabel &&
                    (a(l, o)
                      ? m.message.warning(
                          '对不起，存在相同的Label值，请重新设置。',
                        )
                      : r(l, s, o));
                }),
                (n.handleValueChange = function (e) {
                  var t = (n.props.schemaStore || {}).updateOptionValue,
                    a = e.target.value,
                    r = n.props,
                    o = r.indexRoute,
                    i = r.optionIndex,
                    l = r.optionValue;
                  if (a !== l) {
                    var s = a;
                    if ((0, v.isObject)(l) && (0, v.isString)(s))
                      try {
                        s = JSON.parse(s);
                      } catch (e) {
                        (console.warn('option 数值转换失败：', s), (s = l));
                      }
                    t(o, i, s);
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
                  var e = n.props,
                    t = e.indexRoute,
                    a = e.optionIndex;
                  e.schemaStore.deleteOptionItem(t, a);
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
                var e = this.props.schemaStore.lockStatus,
                  t = this.props,
                  n = t.optionLabel,
                  a = t.optionValue,
                  r = a;
                return (
                  ((0, v.isObject)(a) || (0, v.isArray)(a)) &&
                    (r = JSON.stringify(a)),
                  i.createElement(
                    'div',
                    { className: 'option-schema-box', id: n },
                    i.createElement(
                      'div',
                      { className: 'key-input-item' },
                      i.createElement(m.Input, {
                        defaultValue: r,
                        onPressEnter: this.handleValueChange,
                        onBlur: this.handleValueChange,
                      }),
                    ),
                    i.createElement(
                      'div',
                      { className: 'type-select-item' },
                      i.createElement(
                        m.Select,
                        {
                          defaultValue: 'string',
                          style: { width: 120 },
                          disabled: e,
                        },
                        i.createElement(
                          m.Select.Option,
                          { key: 'string', value: 'string' },
                          'string',
                        ),
                      ),
                    ),
                    i.createElement(
                      'div',
                      { className: 'title-input-item' },
                      i.createElement(m.Input, {
                        defaultValue: n,
                        onPressEnter: this.handleLabelChange,
                        onBlur: this.handleLabelChange,
                      }),
                    ),
                    i.createElement(
                      'div',
                      { className: 'operate-item' },
                      i.createElement(
                        m.Tooltip,
                        { title: '删除选项' },
                        i.createElement(J.CloseOutlined, {
                          'aria-label': '删除选项',
                          className: 'operate-btn delete-operate',
                          onClick: this.onDeleteBtnEvent,
                        }),
                      ),
                      i.createElement(
                        m.Tooltip,
                        { title: '新增可选项' },
                        i.createElement(J.PlusOutlined, {
                          'aria-label': '新增可选项',
                          className: 'operate-btn',
                          onClick: this.onAddBtnEvent,
                        }),
                      ),
                      !e &&
                        i.createElement(
                          m.Tooltip,
                          { title: '复制' },
                          i.createElement(J.CopyOutlined, {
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
          xe = (0, p.inject)(function (e) {
            return { schemaStore: e.schemaStore };
          })((0, p.observer)(ge)),
          Ee = m.Tree.TreeNode,
          Oe = function (e) {
            var n = e.indexRoute,
              a = e.nodeKey,
              r = e.targetJsonSchema,
              o = e.schemaStore,
              i = r.type,
              s = r.options;
            return null == s || Array.isArray(s)
              ? null != s && s.length
                ? s.map(function (r, o) {
                    var s = r.label || r.name,
                      d = '' + a + i + '-' + s;
                    return l().createElement(Ee, {
                      className: 'enum-item-schema schema-item-form',
                      id: d,
                      key: d,
                      'data-indexRoute': n,
                      disabled: !0,
                      title: l().createElement(
                        xe,
                        t()({}, e, {
                          optionIndex: o,
                          optionLabel: s,
                          optionValue: r.value,
                          optionNodeKey: d,
                        }),
                      ),
                    });
                  })
                : l().createElement(Ee, {
                    key: a + '-empty-options',
                    disabled: !0,
                    title: l().createElement(
                      m.Button,
                      {
                        type: 'link',
                        size: 'small',
                        onClick: function () {
                          return o.addOptionItem(n);
                        },
                      },
                      '新增可选项',
                    ),
                  })
              : null;
          },
          je = function (e) {
            var n,
              a = e.jsonKey,
              r = e.indexRoute,
              o = e.nodeKey,
              i = e.targetJsonSchema.type;
            return l().createElement(
              Ee,
              {
                className: i + '-schema schema-item-form',
                id: o,
                key: o,
                'data-indexRoute': r || '0',
                'data-jsonKey': a,
                title: ((n = t()({}, e)), l().createElement(M, t()({}, n))),
              },
              Oe(e),
            );
          },
          Ce = {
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
            renderer: je,
            propsSchema: I({
              readOnly: R.readOnly,
              isRequired: R.isRequired,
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
        x.register(Ce);
        var Re = {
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
          renderer: je,
          propsSchema: I({
            readOnly: R.readOnly,
            isRequired: R.isRequired,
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
        (x.register(Re),
          E({
            type: 'input-table',
            label: '表格选择',
            isContainer: !1,
            defaultSchema: v.TypeDataList['input-table'],
            propsSchema: I({
              columns: {
                type: 'json',
                title: '展示列',
                description:
                  '按顺序填写列定义，name 为行内字段名，label 为表头。',
                default: [],
              },
              options: {
                type: 'json',
                title: '候选行',
                description:
                  '选择时保存整行。行标识依次取 key、value、label，各行标识须唯一。',
                default: [],
              },
              multiple: { type: 'boolean', title: '允许多选', default: !1 },
              default: { type: 'input-table', title: '默认选项' },
              showSearch: { type: 'boolean', title: '允许搜索', default: !0 },
              allowClear: { type: 'boolean', title: '允许清空', default: !0 },
              readOnly: R.readOnly,
            }),
          }));
        var Ie = {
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
          renderer: U,
          propsSchema: I({
            readOnly: R.readOnly,
            isRequired: R.isRequired,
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
        x.register(Ie);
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
          renderer: je,
          propsSchema: I({
            readOnly: R.readOnly,
            isRequired: R.isRequired,
            default: {
              type: 'json',
              title: '默认值',
              description: '默认选中的选项值数组，格式为 ["value1", "value2"]',
            },
          }),
        };
        (x.register(Ne), n(165));
        var _e = m.Select.Option,
          ke = (function (e) {
            function t(t) {
              var n;
              return (
                ((n = e.call(this, t) || this).typeChange = function (e) {
                  var t = (n.props.schemaStore || {}).editSchemaData,
                    a = n.props,
                    r = a.indexRoute,
                    o = a.jsonKey;
                  a.targetJsonSchema.default !== e &&
                    t(r || '', o, { default: e });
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
                      m.Select,
                      { defaultValue: n.default, onChange: this.typeChange },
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
                      m.Select,
                      { defaultValue: a, style: { width: 120 }, disabled: !0 },
                      i.createElement(_e, { key: a, value: a }, a),
                    ),
                  ),
                  i.createElement(
                    'div',
                    { className: 'title-input-item' },
                    i.createElement(m.Input, {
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
          we = (0, p.inject)(function (e) {
            return { schemaStore: e.schemaStore };
          })((0, p.observer)(ke)),
          Ke = m.Tree.TreeNode,
          Te = function (e) {
            return l().createElement(M, t()({}, e));
          },
          Be = {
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
                s = i.type,
                d = i.propertyOrder[0],
                p = i.properties[d];
              return l().createElement(
                Ke,
                {
                  className: s + '-schema schema-item-form',
                  id: o,
                  key: o,
                  'data-indexRoute': r,
                  'data-jsonKey': a,
                  title: Te(t()({}, e)),
                },
                l().createElement(Ke, {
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
                      parentType: s,
                      nodeKey: o + '-' + d,
                      hideOperaBtn: !0,
                      showAdvanceBtn: !0,
                      typeIsFixed: !0,
                    }),
                  ),
                }),
                l().createElement(Ke, {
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
                      parentType: s,
                      nodeKey: o + '-quantity',
                    })),
                    l().createElement(we, t()({}, n))),
                }),
              );
            },
            propsSchema: I({
              readOnly: R.readOnly,
              isRequired: R.isRequired,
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
        x.register(Be);
        var Je = {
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
          propsSchema: I({
            autoComplete: {
              type: 'boolean',
              title: '开启可选项',
              description: '开启后支持添加可选项，并支持 autoComplete',
            },
          }),
          renderer: $,
        };
        x.register(Je);
        var Ae = {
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
          propsSchema: I({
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
          renderer: $,
        };
        x.register(Ae);
        var De = m.Tree.TreeNode,
          qe = function (e) {
            return l().createElement(M, t()({}, e));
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
            propsSchema: I({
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
                s = a ? a + '-0' : '0',
                d = 'items',
                p = r ? r + '-' + d : d,
                u = o[d] || {};
              return l().createElement(
                De,
                {
                  className: i + '-schema schema-item-form',
                  id: r,
                  key: r,
                  'data-indexRoute': a,
                  'data-jsonKey': n,
                  title: qe(t()({}, e)),
                },
                (function (e) {
                  var n = e.parentType,
                    a = e.jsonKey,
                    r = e.indexRoute,
                    o = e.nodeKey,
                    i = e.targetJsonSchema;
                  return l().createElement(
                    De,
                    {
                      className: 'array-item-schema schema-item-form',
                      id: o,
                      key: o,
                      'data-jsonKey': a,
                      disabled: !0,
                      title: qe(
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
                    O.has(i.type) && Oe(e),
                    'object' === i.type &&
                      (function (e) {
                        var n = e.propertyOrder,
                          a = e.properties,
                          r = e.parentIndexRoute,
                          o = e.parentNodeKey,
                          i = e.parentType;
                        return n.map(function (n, l) {
                          var s = r ? r + '-' + l : '' + l,
                            d = n,
                            p = a[d],
                            u = p.type,
                            c = (o ? o + '-' : '') + u + '-' + d;
                          return W(
                            t()({}, e, {
                              parentType: i,
                              jsonKey: d,
                              indexRoute: s,
                              key: c,
                              nodeKey: c,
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
                    indexRoute: s,
                    nodeKey: p,
                    targetJsonSchema: u,
                  }),
                ),
              );
            },
          };
        x.register(Le);
        var Fe = m.Tree.TreeNode,
          Pe = {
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
            propsSchema: I(),
            renderer: function (e) {
              var n = e.jsonKey,
                a = e.indexRoute,
                r = e.nodeKey,
                o = e.targetJsonSchema,
                i = o.type,
                s = o.properties.url || {},
                d = o.properties.method || {},
                p = o.properties.headers || {},
                u = o.properties.data || {};
              return l().createElement(
                Fe,
                {
                  className: i + '-schema schema-item-form',
                  id: r,
                  key: r,
                  'data-indexRoute': a,
                  'data-jsonKey': n,
                  title: l().createElement(M, t()({}, e)),
                },
                l().createElement(Fe, {
                  className: 'api-url-item-schema schema-item-form',
                  id: r + '-url',
                  key: r + '-url',
                  'data-indexRoute': a ? a + '-0' : '0',
                  'data-jsonKey': 'url',
                  title: l().createElement(
                    M,
                    t()({}, e, {
                      indexRoute: a ? a + '-0' : '0',
                      jsonKey: 'url',
                      targetJsonSchema: s,
                      parentType: i,
                      nodeKey: r + '-url',
                      hideOperaBtn: !0,
                      keyIsFixed: !0,
                      typeIsFixed: !0,
                    }),
                  ),
                }),
                l().createElement(Fe, {
                  className: 'api-method-item-schema schema-item-form',
                  id: r + '-method',
                  key: r + '-method',
                  'data-indexRoute': a ? a + '-1' : '1',
                  title: l().createElement(
                    M,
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
                l().createElement(Fe, {
                  className: 'api-headers-item-schema schema-item-form',
                  id: r + '-headers',
                  key: r + '-headers',
                  'data-indexRoute': a ? a + '-2' : '2',
                  'data-jsonKey': 'headers',
                  title: l().createElement(
                    M,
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
                l().createElement(Fe, {
                  className: 'api-data-item-schema schema-item-form',
                  id: r + '-data',
                  key: r + '-data',
                  'data-indexRoute': a ? a + '-3' : '3',
                  'data-jsonKey': 'data',
                  title: l().createElement(
                    M,
                    t()({}, e, {
                      indexRoute: a ? a + '-3' : '3',
                      jsonKey: 'data',
                      targetJsonSchema: u,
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
        x.register(Pe);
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
          renderer: je,
          propsSchema: I({
            readOnly: R.readOnly,
            isRequired: R.isRequired,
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
        var Ve = {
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
          renderer: U,
          propsSchema: I({
            readOnly: R.readOnly,
            isRequired: R.isRequired,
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
        (x.register(Ve),
          E({
            type: 'date-range',
            label: '日期范围',
            isContainer: !1,
            defaultSchema: v.TypeDataList['date-range'],
            propsSchema: I({
              readOnly: R.readOnly,
              bindToParent: {
                type: 'boolean',
                title: '写入同层字段',
                description:
                  '将此控件作为对象中的配置组，直接读写同层的报表字段',
              },
              timeType: {
                type: 'select',
                title: '时间类型',
                default: 'date',
                options: [
                  { label: '日期', value: 'date' },
                  { label: '日期时间', value: 'date-time' },
                  { label: '时间', value: 'time' },
                ],
              },
              startKey: {
                type: 'input',
                title: '起始字段名',
                default: 'rangeStart',
              },
              endKey: {
                type: 'input',
                title: '结束字段名',
                default: 'rangeEnd',
              },
            }),
          }),
          E({
            type: 'slider',
            label: '数值滑块',
            isContainer: !1,
            defaultSchema: v.TypeDataList.slider,
            propsSchema: I({
              readOnly: R.readOnly,
              minimum: {
                type: 'number',
                title: '最小值',
                minimum: -Number.MAX_SAFE_INTEGER,
                maximum: Number.MAX_SAFE_INTEGER,
              },
              maximum: {
                type: 'number',
                title: '最大值',
                minimum: -Number.MAX_SAFE_INTEGER,
                maximum: Number.MAX_SAFE_INTEGER,
              },
              step: {
                type: 'number',
                title: '步长',
                description: '正数，支持小数',
              },
              default: {
                type: 'number',
                title: '默认值',
                minimum: -Number.MAX_SAFE_INTEGER,
                maximum: Number.MAX_SAFE_INTEGER,
              },
            }),
          }),
          E({
            type: 'event-action',
            label: '事件配置',
            isContainer: !1,
            defaultSchema: v.TypeDataList['event-action'],
            propsSchema: I({
              events: {
                type: 'json',
                title: '可用事件',
                description:
                  '填写事件数组，每项包含 eventName、eventLabel，可附带 variables 变量目录。',
                default: v.TypeDataList['event-action'].events,
              },
              components: {
                type: 'json',
                title: '可用的目标组件',
                description:
                  '填写组件数组，每项包含 id、label。所有组件默认支持八个通用动作，actions 仅限定其他动作。留空时由画布提供或手填 ID。',
                default: [],
              },
              includeDefaultActions: {
                type: 'boolean',
                title: '使用默认动作',
                description: '关闭后只展示实例和当前字段配置的动作。',
                default: !0,
              },
              actions: {
                type: 'json',
                title: '可用动作',
                description:
                  '填写动作数组，例如 [{"type":"highlight","label":"高亮","group":"图表","target":true,"params":true}]。同名定义覆盖共享配置。',
                default: [],
              },
              default: {
                type: 'json',
                title: '默认事件',
                jsonKind: 'object',
                description:
                  '填写事件名和规则组成的 JSON 对象，例如 {"click":{"actions":[]}}。使用 {} 清空默认事件。',
                default: {},
              },
              readOnly: R.readOnly,
            }),
          }),
          E({
            type: 'text-style',
            label: '字体样式',
            isContainer: !1,
            defaultSchema: {
              type: 'text-style',
              title: '字体样式',
              fields: v.defaultReportTextFields,
            },
            propsSchema: I({
              readOnly: R.readOnly,
              fields: {
                type: 'checkboxes',
                title: '可编辑子项',
                default: v.defaultReportTextFields,
                options: v.reportTextFields.map(function (e) {
                  var t = e.key;
                  return { label: e.label, value: t };
                }),
              },
            }),
          }),
          E({
            type: 'flex-style',
            label: '内部对齐',
            isContainer: !1,
            defaultSchema: v.TypeDataList['flex-style'],
            propsSchema: I({
              readOnly: R.readOnly,
              default: t()({}, v.TypeDataList['flex-style'], {
                title: '默认内部对齐',
              }),
            }),
          }),
          E({
            type: 'border',
            label: '边框样式',
            isContainer: !1,
            defaultSchema: {
              type: 'border',
              title: '边框样式',
              borderMode: 'theme',
            },
            propsSchema: I({
              readOnly: R.readOnly,
              bindToParent: {
                type: 'boolean',
                title: '写入同层字段',
                description:
                  '将此控件作为对象中的配置组，直接读写同层的报表字段',
                onShow: 'borderMode !== "theme"',
              },
              borderMode: {
                type: 'select',
                title: '边框格式',
                default: 'chart',
                options: [
                  { label: '报表描边', value: 'chart' },
                  { label: '容器四边', value: 'theme' },
                ],
              },
            }),
          }),
          E({
            type: 'border-radius',
            label: '圆角样式',
            isContainer: !1,
            defaultSchema: {
              type: 'border-radius',
              title: '圆角样式',
              default: 0,
            },
            propsSchema: I({
              readOnly: R.readOnly,
              default: { type: 'border-radius', title: '默认圆角', default: 0 },
            }),
          }),
          E({
            type: 'background-style',
            label: '背景与阴影样式',
            isContainer: !1,
            defaultSchema: {
              type: 'background-style',
              title: '背景与阴影样式',
              styleMode: 'theme',
            },
            propsSchema: I({
              readOnly: R.readOnly,
              bindToParent: {
                type: 'boolean',
                title: '写入同层字段',
                description:
                  '将此控件作为对象中的配置组，直接读写同层的报表字段',
                onShow: 'styleMode === "chart"',
              },
              styleMode: {
                type: 'select',
                title: '样式用途',
                default: 'theme',
                options: [
                  { label: '容器样式', value: 'theme' },
                  { label: '图表样式', value: 'chart' },
                  {
                    label: '自定义 CSS（wrapperCustomStyle）',
                    value: 'custom-css',
                  },
                ],
              },
            }),
          }));
        var Ge = (function (e) {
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
