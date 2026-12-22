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
            u = function () {},
            p = null,
            c = 'data-vue-ssr-id',
            m =
              'undefined' != typeof navigator &&
              /msie [6-9]\b/.test(navigator.userAgent.toLowerCase());
          function h(e, t, n, r) {
            ((d = n), (p = r || {}));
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
              if (d) return u;
              a.parentNode.removeChild(a);
            }
            if (m) {
              var r = s++;
              ((a = l || (l = f())),
                (t = S.bind(null, a, r, !1)),
                (n = S.bind(null, a, r, !0)));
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
            g =
              ((b = []),
              function (e, t) {
                return ((b[e] = t), b.filter(Boolean).join('\n'));
              });
          function S(e, t, n, a) {
            var r = n ? '' : a.css;
            if (e.styleSheet) e.styleSheet.cssText = g(t, r);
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
              p.ssrId && e.setAttribute(c, t.id),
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
              return N;
            },
            default: function () {
              return Ue;
            },
            registerSchema: function () {
              return O;
            },
            schemaRegistry: function () {
              return E;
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
          u = require('mobx-react'),
          p = require('tslib'),
          c = require('@wibetter/json-utils'),
          m = require('mobx'),
          h = require('antd'),
          y = require('lodash'),
          f = require('lodash/isEqual'),
          v = n.n(f);
        function b(e) {
          return (0, c.objClone)(e);
        }
        function g(e, t) {
          try {
            window.sessionStorage.setItem(e, t);
          } catch (e) {}
        }
        function S(e) {
          return 'string' == typeof e ? e.trim().toLowerCase() : '';
        }
        var x = (function () {
          function e() {
            this.descriptors = m.observable.map(void 0, { deep: !1 });
          }
          e.getInstance = function () {
            return (e.instance || (e.instance = new e()), e.instance);
          };
          var t = e.prototype;
          return (
            (t.register = function (e) {
              var t = this,
                n = S(e.type);
              n
                ? (0, m.runInAction)(function () {
                    return t.descriptors.set(n, e);
                  })
                : console.warn('[JSONSchemaEditor] 请设置有效的类型名。');
            }),
            (t.unregister = function (e) {
              var t = this;
              return (0, m.runInAction)(function () {
                return t.descriptors.delete(S(e));
              });
            }),
            (t.registerAll = function (e) {
              var t = this;
              e.forEach(function (e) {
                return t.register(e);
              });
            }),
            (t.get = function (e) {
              return this.descriptors.get(S(e));
            }),
            (t.getAllTypes = function () {
              return Array.from(this.descriptors.keys());
            }),
            (t.getAll = function () {
              return Array.from(this.descriptors.values());
            }),
            (t.has = function (e) {
              return this.descriptors.has(S(e));
            }),
            (t.getDefaultSchema = function (e) {
              var t;
              return null === (t = this.get(e)) || void 0 === t
                ? void 0
                : t.defaultSchema;
            }),
            e
          );
        })();
        x.instance = void 0;
        var E = x.getInstance(),
          O = function (e, t) {
            (void 0 === t && (t = !1),
              !E.has(e.type) || t
                ? E.register(e)
                : console.warn(
                    '[JSONSchemaEditor] 已存在 ' + e.type + ' 类型的描述:',
                    e,
                  ));
          },
          j = new Set(['select', 'radio', 'checkboxes', 'button-group-select']),
          C = {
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
          R = Object.keys(C),
          I = {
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
        function N(e) {
          void 0 === e && (e = {});
          var n = Object.keys(e);
          return {
            type: 'object',
            wrapWithPanel: !1,
            properties: t()({}, e, C),
            propertyOrder: [].concat(n, R),
          };
        }
        function _(e, t) {
          (null == t || t > e.length) && (t = e.length);
          for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
          return a;
        }
        var k = c.TypeDataList.jsonschema;
        function w() {
          return E.getDefaultSchema('input');
        }
        var T = (function () {
          function e() {
            var e = this;
            ((this.curJsonKeyIndex = 1),
              (this.triggerChange = !1),
              (this.jsonSchema = {}),
              (this.lockStatus = !1),
              (this.onChange = function (e) {}),
              (this.childElemSort = function (t) {
                if (!e.lockStatus) {
                  for (
                    var n = (0, c.getSchemaByIndexRoute)(t, e.jsonSchema, !1),
                      a = n.propertyOrder,
                      r = [],
                      o = [],
                      i = [],
                      l = [],
                      s = [],
                      d = [],
                      u = [],
                      p = [],
                      m = 0,
                      h = a.length;
                    m < h;
                    m++
                  ) {
                    var y = a[m];
                    switch (n.properties[y].type) {
                      case 'input':
                      case 'url':
                        r.push(y);
                        break;
                      case 'number':
                      case 'slider':
                      case 'quantity':
                        o.push(y);
                        break;
                      case 'radio':
                      case 'input-table':
                      case 'checkboxes':
                      case 'boolean':
                      case 'color':
                        i.push(y);
                        break;
                      case 'date':
                      case 'date-range':
                      case 'date-time':
                      case 'time':
                        l.push(y);
                        break;
                      case 'textarea':
                      case 'json':
                      case 'codearea':
                      case 'htmlarea':
                        s.push(y);
                        break;
                      case 'image':
                        d.push(y);
                        break;
                      case 'object':
                      case 'array':
                        u.push(y);
                        break;
                      default:
                        p.push(y);
                    }
                  }
                  ((n.propertyOrder = [].concat(r, o, i, l, d, s, u, p)),
                    e.jsonSchemaChange(!1));
                }
              }),
              (0, m.makeObservable)(this));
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
              return (j.has(e) && n.push('options'), (0, y.omit)(t, n));
            }),
            (r.triggerChangeAction = function () {
              this.triggerChange = !this.triggerChange;
            }),
            (r.initJSONSchemaData = function (e) {
              e && '{}' !== JSON.stringify(e)
                ? v()(e, this.jsonSchema) ||
                  (this.jsonSchema = (0, c.normalizeSchema)(e))
                : (this.jsonSchema = b(k));
            }),
            (n = r),
            ((a = { configurable: !0, enumerable: !0 }).get = function () {
              return (0, m.toJS)(this.jsonSchema);
            }),
            Object.defineProperty(n, 'JSONSchemaObj', a),
            (r.initOnChange = function (e) {
              this.onChange = 'function' == typeof e ? e : function () {};
            }),
            (r.schemaChange = function (e) {
              this.lockStatus ||
                (0, c.schemaError)(e) ||
                ((this.jsonSchema = (0, c.normalizeSchema)(e)),
                this.jsonSchemaChange(!1));
            }),
            (r.jsonSchemaChange = function (e) {
              ((this.jsonSchema.lastUpdateTime = new Date().getTime()),
                e || this.onChange(this.JSONSchemaObj));
            }),
            (r.indexRoute2keyRoute = function (e) {
              return (0, c.indexRoute2keyRoute)(e, this.jsonSchema);
            }),
            (r.keyRoute2indexRoute = function (e) {
              return (0, c.keyRoute2indexRoute)(e, this.jsonSchema);
            }),
            (r.getSchemaByIndexRoute = function (e) {
              return (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !0);
            }),
            (r.getSchemaByKeyRoute = function (e) {
              return (0, c.getSchemaByKeyRoute)(e, this.jsonSchema, !0);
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
              var n = (0, c.getParentIndexRoute)(e),
                a = this.getSchemaByIndexRoute(n);
              return (
                !!(a.propertyOrder && a.propertyOrder.indexOf(t) >= 0) ||
                (c.KeyWordList &&
                  c.KeyWordList.indexOf(t) >= 0 &&
                  h.message.warning(
                    t +
                      '是JSONSchema的关键字，建议您换一个，避免后续出现数据异常。',
                  ),
                !1)
              );
            }),
            (r.addChildJson = function (e, t) {
              if (!this.lockStatus) {
                var n = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1),
                  a = null == n ? void 0 : n.type,
                  r = a ? E.get(a) : void 0;
                if (null != r && r.isContainer) {
                  var o = this.getNewJsonKeyIndex(n);
                  (n.propertyOrder.push(o),
                    (n.properties[o] = w()),
                    this.jsonSchemaChange(t));
                } else h.message.warning('非对象类型字段不允许插入子元素');
              }
            }),
            (r.changeType = function (e, t, n, a, r) {
              if (!this.lockStatus) {
                var o = (0, c.getParentIndexRoute)(e),
                  i = (0, c.getSchemaByIndexRoute)(o, this.jsonSchema, !1),
                  l = Object.assign(
                    {},
                    n,
                    (0, y.pick)(a, [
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
              var a = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              if (!this.lockStatus || a) {
                var r = this.getEditableProperties(a.type, t);
                (this.lockStatus && !Object.keys(r).length) ||
                  (Object.assign(a, b(r)), this.jsonSchemaChange(n));
              }
            }),
            (r.editSchemaData = function (e, n, a, r) {
              var o;
              if ('' === e && !n) return this.updateSchemaData(e, a, r);
              var i = (0, c.getParentIndexRoute)(e),
                l = (0, c.getSchemaByIndexRoute)(i, this.jsonSchema, !1),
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
              if (null != t && t.trim() && !this.lockStatus) {
                var a = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !0);
                (this.insertJsonData(e, t, a, '', !0),
                  this.deleteJsonByIndex(e, !0),
                  this.jsonSchemaChange(n));
              }
            }),
            (r.addNextJsonData = function (e) {
              if (!this.lockStatus) {
                var t = (0, c.getParentIndexRoute)(e),
                  n = (0, c.getSchemaByIndexRoute)(t, this.jsonSchema, !1),
                  a = this.getNewJsonKeyIndex(n);
                this.insertJsonData(e, a, w(), '', !1);
              }
            }),
            (r.insertJsonData = function (e, t, n, a, r) {
              if (null != t && t.trim() && !this.lockStatus) {
                var o = (0, c.getParentIndexRoute_CurIndex)(e),
                  i = o[0] || '',
                  l = o[1],
                  s = (0, c.getSchemaByIndexRoute)(i, this.jsonSchema, !1);
                s.properties[t] = n;
                var d = s.propertyOrder,
                  u = 'before' === a ? Number(l) : Number(l) + 1,
                  p = d.slice(0, u),
                  m = d.slice(u);
                ((s.propertyOrder = [].concat(p, [t], m)),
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
                              if ('string' == typeof e) return _(e, t);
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
                                    ? _(e, t)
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
                      u,
                      p = a.value;
                    l =
                      0 === p &&
                      ['array', 'select', 'radio', 'checkboxes'].includes(
                        null == l ? void 0 : l.type,
                      )
                        ? l.options || l.items
                        : null == l ||
                            null === (d = l.properties) ||
                            void 0 === d
                          ? void 0
                          : d[
                              null === (u = l.propertyOrder) || void 0 === u
                                ? void 0
                                : u[p]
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
              if (null !== (a = E.get(s.type)) && void 0 !== a && a.isFixed)
                return !1;
              var d = i.parent !== l.parent;
              if (
                d &&
                Object.prototype.hasOwnProperty.call(l.parent.properties, i.key)
              )
                return (h.message.warning('目标位置中有重名的元素'), !1);
              (d &&
                (delete i.parent.properties[i.key],
                (l.parent.properties[i.key] = s)),
                i.parent.propertyOrder.splice(i.index, 1));
              var u = l.parent.propertyOrder.indexOf(l.key);
              return (
                l.parent.propertyOrder.splice(u + (n ? 0 : 1), 0, i.key),
                this.jsonSchemaChange(),
                !0
              );
            }),
            (r.deleteJsonByIndex_CurKey = function (e, t, n) {
              if (!this.lockStatus) {
                var a = (0, c.getParentIndexRoute)(e),
                  r = (0, c.getSchemaByIndexRoute)(a, this.jsonSchema, !1);
                delete r.properties[t];
                var o = r.propertyOrder.indexOf(t);
                (r.propertyOrder.splice(o, 1), this.jsonSchemaChange(n));
              }
            }),
            (r.deleteJsonByIndex = function (e, t) {
              if (!this.lockStatus) {
                var n = (0, c.getParentIndexRoute_CurIndex)(e),
                  a = n[0] || '',
                  r = n[1],
                  o = (0, c.getSchemaByIndexRoute)(a, this.jsonSchema, !1),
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
              var o = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              this.canEditEnumIndex(o.enum, t) &&
                this.canEditEnumIndex(o.enumextra, t) &&
                (o.enum &&
                  o.enumextra &&
                  ((o.enum[t] = n), (o.enumextra[t] = a)),
                this.jsonSchemaChange(r));
            }),
            (r.isExitEnumKey = function (e, t, n) {
              var a = !1,
                r = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              if (r.enum) {
                var o = b(r.enum);
                (t >= 0 && o.splice(t, 1), o.indexOf(n) >= 0 && (a = !0));
              }
              return (
                c.KeyWordList &&
                  c.KeyWordList.indexOf(n) >= 0 &&
                  h.message.warning(
                    n +
                      '是JSONSchema的关键字，建议您换一个，避免后续出现数据异常。',
                  ),
                a
              );
            }),
            (r.updateEnumKey = function (e, t, n, a) {
              var r = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              this.canEditEnumIndex(r.enum, t) &&
                (r.enum && (r.enum[t] = n), this.jsonSchemaChange(a));
            }),
            (r.updateEnumText = function (e, t, n, a) {
              var r = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              this.canEditEnumIndex(r.enumextra, t) &&
                (r.enumextra && (r.enumextra[t] = n), this.jsonSchemaChange(a));
            }),
            (r.deleteEnumItem = function (e, t, n) {
              var a = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              (a.enum &&
                a.enumextra &&
                (a.enum.splice(t, 1), a.enumextra.splice(t, 1)),
                this.jsonSchemaChange(n));
            }),
            (r.insertEnumItem = function (e, t, n, a, r, o) {
              var i = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              if (i.enum && i.enumextra) {
                var l = 'before' === r ? Number(t) : Number(t) + 1,
                  s = i.enum.slice(0, l),
                  d = i.enum.slice(l);
                i.enum = [].concat(s, [n], d);
                var u = i.enumextra.slice(0, l),
                  p = i.enumextra.slice(l);
                i.enumextra = [].concat(u, [a], p);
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
              var n = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              if (n.enum) {
                var a = this.getNewEnumIndex(n.enum),
                  r = '选项' + (this.curJsonKeyIndex - 1);
                this.insertEnumItem(e, t, a, r, '', !1);
              }
            }),
            (r.copyEnumItem = function (e, t) {
              if (!this.lockStatus) {
                var n = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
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
              var o = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              (o.options &&
                o.options[t] &&
                ((o.options[t].label = n), (o.options[t].value = a)),
                this.jsonSchemaChange(r));
            }),
            (r.isExitOptionLabel = function (e, t) {
              var n = !1,
                a = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              return (
                a.options &&
                  a.options.find(function (e) {
                    return e.label === t;
                  }) &&
                  (n = !0),
                c.KeyWordList &&
                  c.KeyWordList.indexOf(t) >= 0 &&
                  h.message.warning(
                    t + '是JSONSchema的保留关键字，建议您换一个名称。',
                  ),
                n
              );
            }),
            (r.updateOptionLabel = function (e, t, n, a) {
              var r = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              (r.options && r.options[t] && (r.options[t].label = n),
                this.jsonSchemaChange(a));
            }),
            (r.updateOptionValue = function (e, t, n, a) {
              var r = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              if (r.options && r.options[t]) {
                if (v()(r.options[t].value, n)) return;
                r.options[t].value = n;
              }
              this.jsonSchemaChange(a);
            }),
            (r.deleteOptionItem = function (e, t, n) {
              var a = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              Array.isArray(null == a ? void 0 : a.options) &&
                a.options[t] &&
                (a.options.splice(t, 1), this.jsonSchemaChange(n));
            }),
            (r.insertOption = function (e, t, n, a, r, o) {
              var i = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              if (
                (null == (null == i ? void 0 : i.options) &&
                  j.has(null == i ? void 0 : i.type) &&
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
              var a = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1),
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
                var n = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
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
        ((0, p.__decorate)(
          [m.observable],
          T.prototype,
          'triggerChange',
          void 0,
        ),
          (0, p.__decorate)([m.observable], T.prototype, 'jsonSchema', void 0),
          (0, p.__decorate)([m.observable], T.prototype, 'lockStatus', void 0),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'setLockStatus',
            null,
          ),
          (0, p.__decorate)([m.observable], T.prototype, 'onChange', void 0),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'triggerChangeAction',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'initJSONSchemaData',
            null,
          ),
          (0, p.__decorate)([m.computed], T.prototype, 'JSONSchemaObj', null),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'initOnChange',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'schemaChange',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'jsonSchemaChange',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'indexRoute2keyRoute',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'keyRoute2indexRoute',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'getSchemaByIndexRoute',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'getSchemaByKeyRoute',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'getNewJsonKeyIndex',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'isExitJsonKey',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'addChildJson',
            null,
          ),
          (0, p.__decorate)([m.action.bound], T.prototype, 'changeType', null),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'updateSchemaData',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'editSchemaData',
            null,
          ),
          (0, p.__decorate)([m.action.bound], T.prototype, 'editJsonKey', null),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'addNextJsonData',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'insertJsonData',
            null,
          ),
          (0, p.__decorate)([m.action.bound], T.prototype, 'moveField', null),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'deleteJsonByIndex_CurKey',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'deleteJsonByIndex',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'updateEnumItem',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'isExitEnumKey',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'updateEnumKey',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'updateEnumText',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'deleteEnumItem',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'insertEnumItem',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'getNewEnumIndex',
            null,
          ),
          (0, p.__decorate)([m.action.bound], T.prototype, 'addEnumItem', null),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'copyEnumItem',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'updateOptionItem',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'isExitOptionLabel',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'updateOptionLabel',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'updateOptionValue',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'deleteOptionItem',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'insertOption',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'getNewOptionValue',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'addOptionItem',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'copyOptionItem',
            null,
          ),
          (0, p.__decorate)(
            [m.action.bound],
            T.prototype,
            'childElemSort',
            void 0,
          ));
        var K = { schemaStore: T },
          J = require('@ant-design/icons'),
          A = require('@babel/runtime/helpers/objectWithoutPropertiesLoose'),
          B = n.n(A),
          q = require('@wibetter/json-editor'),
          D = n.n(q),
          F = (function (e) {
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
                  o = n.schemaStore,
                  l = (0, m.toJS)(this.props.targetJsonSchema),
                  s = (o || {}).editSchemaData,
                  d = null == l ? void 0 : l.type;
                if (!d || !l)
                  return i.createElement(
                    'div',
                    { className: 'advance-config-empty' },
                    '暂无高级配置',
                  );
                var u = E.get(d),
                  p = null == u ? void 0 : u.propsSchema;
                if (null == p || !p.properties)
                  return i.createElement(
                    'div',
                    { className: 'advance-config-empty' },
                    '当前类型暂无高级配置',
                  );
                var h = a + '-' + r + '-' + d,
                  y = t()({}, o.getEditableProperties(d, p.properties)),
                  f = o.lockStatus
                    ? (null !== (e = p.propertyOrder) && void 0 !== e
                        ? e
                        : Object.keys(y)
                      ).filter(function (e) {
                        return Object.prototype.hasOwnProperty.call(y, e);
                      })
                    : p.propertyOrder;
                if (!Object.keys(y).length)
                  return i.createElement(
                    'div',
                    { className: 'advance-config-empty' },
                    '当前类型暂无高级配置',
                  );
                var b = (function (e, t) {
                    return (
                      void 0 === t && (t = ''),
                      (0, c.getSchemaVariables)(e, t, {
                        includeSelf: !0,
                        getTypeLabel: function (e) {
                          var t;
                          return null === (t = E.get(e)) || void 0 === t
                            ? void 0
                            : t.label;
                        },
                      })
                    );
                  })(null == o ? void 0 : o.jsonSchema, a),
                  g = b.filter(function (e) {
                    return 'self' !== e.tag;
                  });
                if (
                  (y.onShow &&
                    (y.onShow = t()({}, y.onShow, {
                      type: 'input-formula',
                      variables: b,
                    })),
                  'input-formula' === d &&
                    y.default &&
                    (y.default = t()({}, y.default, {
                      variables: l.variables,
                    })),
                  'input-table' === d)
                ) {
                  var S = l.columns,
                    x = l.options,
                    O = l.multiple;
                  y.default = t()({}, y.default, {
                    columns: S,
                    options: x,
                    multiple: O,
                  });
                }
                var j = t()({}, p, { properties: y, propertyOrder: f }),
                  C =
                    'boolean' == typeof l.onShow
                      ? t()({}, l, { onShow: String(l.onShow) })
                      : l,
                  R = (0, c.schema2json)(j, C);
                return i.createElement(
                  'div',
                  { className: 'advance-config-model' },
                  i.createElement(D(), {
                    editorKey: h,
                    options: { formulaVariables: g, cache: !1, wideScreen: !0 },
                    schemaData: j,
                    jsonData: C,
                    onChange: function (e) {
                      if (e && s) {
                        var t = {};
                        if (
                          (Object.keys(j.properties || {}).forEach(
                            function (n) {
                              v()(e[n], R[n]) || (t[n] = e[n]);
                            },
                          ),
                          'input-table' === d &&
                            'multiple' in t &&
                            void 0 !== e.default &&
                            (t.default = (0, c.inputTableValue)(e, e.default)),
                          !Object.keys(t).length)
                        )
                          return;
                        s(a, r, t);
                      }
                    },
                  }),
                );
              }),
              n
            );
          })(i.PureComponent),
          P = (0, u.inject)(function (e) {
            return { schemaStore: e.schemaStore };
          })((0, u.observer)(F)),
          L = (n(584), h.Select.Option),
          M = (function (e) {
            function t(t) {
              var n;
              return (
                ((n = e.call(this, t) || this).settings = i.createRef()),
                (n.closeSettings = function () {
                  return n.setState({ showAdvanceConfig: !1 }, function () {
                    var e;
                    return null === (e = n.settings.current) || void 0 === e
                      ? void 0
                      : e.focus();
                  });
                }),
                (n.handleTypeChange = function (e) {
                  var t = (n.props.schemaStore || {}).changeType,
                    a = n.props,
                    r = a.indexRoute,
                    o = a.jsonKey,
                    i = a.targetJsonSchema;
                  S(i.type) !== S(e) && t(r, o, E.getDefaultSchema(e), i);
                }),
                (n.handleJsonKeyChange = function (e) {
                  var t = n.props.schemaStore || {},
                    a = t.editJsonKey,
                    r = t.isExitJsonKey,
                    o = e.target.value,
                    i = n.props,
                    l = i.indexRoute,
                    s = i.jsonKey;
                  if (!o.trim())
                    return (
                      (e.target.value = null != s ? s : ''),
                      void h.message.warning('字段名不能为空')
                    );
                  s !== o &&
                    (r(l, o)
                      ? h.message.warning('当前key已存在，请换一个吧。')
                      : a(l, o));
                }),
                (n.handleTitleChange = function (e) {
                  var t,
                    a = (n.props.schemaStore || {}).editSchemaData,
                    r = e.target.value,
                    o = n.props,
                    i = o.indexRoute,
                    l = o.jsonKey;
                  (null !== (t = o.targetJsonSchema.title) && void 0 !== t
                    ? t
                    : '') !== r && a(i, l, { title: r });
                }),
                (n.getAllTypeList = function () {
                  return E.getAllTypes();
                }),
                (n.onAddBtnEvent = function () {
                  var e = n.props.schemaStore || {},
                    t = e.addChildJson,
                    a = e.addNextJsonData,
                    r = n.props,
                    o = r.indexRoute,
                    i = r.targetJsonSchema,
                    l = null == i ? void 0 : i.type,
                    s = l ? E.get(l) : void 0;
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
                      u = b(a),
                      p = (0, c.getParentIndexRoute)(t),
                      m = d(i(p), r),
                      h = a.type;
                    (g(l(p) + '-' + m + '-' + h, l(t)), s(t, m, u));
                  }
                }),
                (n.onDeleteBtnEvent = function (e) {
                  var t,
                    a = e.currentTarget.closest('.json-schema-container'),
                    r = Array.from(
                      null !==
                        (t =
                          null == a
                            ? void 0
                            : a.querySelectorAll('button.delete-operate')) &&
                        void 0 !== t
                        ? t
                        : [],
                    ).indexOf(e.currentTarget);
                  requestAnimationFrame(function () {
                    var e,
                      t,
                      n =
                        null == a
                          ? void 0
                          : a.querySelectorAll('button.delete-operate');
                    null ===
                      (e =
                        null !==
                          (t =
                            null == n
                              ? void 0
                              : n[Math.min(r, n.length - 1)]) && void 0 !== t
                          ? t
                          : null == a
                            ? void 0
                            : a.querySelector('button')) ||
                      void 0 === e ||
                      e.focus();
                  });
                  var o = n.props,
                    i = o.jsonKey,
                    l = o.indexRoute;
                  (0, (n.props.schemaStore || {}).deleteJsonByIndex_CurKey)(
                    l,
                    i,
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
                  r = a.jsonSchema,
                  o = a.lockStatus,
                  l = this.props,
                  s = (l.parentType, l.indexRoute),
                  d = l.jsonKey,
                  u = l.nodeKey,
                  p = l.targetJsonSchema,
                  m = this.state.showAdvanceConfig,
                  y = s ? (0, c.getParentIndexRoute)(s) : '',
                  f = y ? (0, c.getSchemaByIndexRoute)(y, r) : {},
                  v = null === (e = f && f.isContainer) || void 0 === e || e,
                  b = null == p ? void 0 : p.type,
                  g = b ? E.get(b) : void 0,
                  x = (null == g ? void 0 : g.isFixed) || !1,
                  O =
                    (null == g || g.readOnly,
                    void 0 !== this.props.keyIsFixed
                      ? this.props.keyIsFixed
                      : void 0 !== (null == g ? void 0 : g.keyIsFixed)
                        ? g.keyIsFixed
                        : !v || x),
                  j =
                    void 0 !== this.props.typeIsFixed
                      ? this.props.typeIsFixed
                      : void 0 !== (null == g ? void 0 : g.typeIsFixed)
                        ? g.typeIsFixed
                        : x,
                  C =
                    void 0 !== this.props.titleIsFixed
                      ? this.props.titleIsFixed
                      : void 0 !== (null == g ? void 0 : g.titleIsFixed)
                        ? g.titleIsFixed
                        : x,
                  R =
                    void 0 !== this.props.hideOperaBtn
                      ? this.props.hideOperaBtn
                      : void 0 !== (null == g ? void 0 : g.hideOperaBtn)
                        ? g.hideOperaBtn
                        : !v,
                  I =
                    void 0 !== this.props.showAdvanceBtn
                      ? this.props.showAdvanceBtn
                      : void 0 === (null == g ? void 0 : g.showAdvanceBtn) ||
                        g.showAdvanceBtn,
                  N = this.getAllTypeList(),
                  _ =
                    null !== (t = null == g ? void 0 : g.isContainer) &&
                    void 0 !== t &&
                    t;
                return i.createElement(
                  i.Fragment,
                  null,
                  p &&
                    i.createElement(
                      'div',
                      { className: 'base-schema-box', id: u },
                      i.createElement(
                        'div',
                        {
                          className: 'key-input-item',
                          draggable: !o,
                          onDragStart: this.ignoreDragEvent,
                        },
                        i.createElement(h.Input, {
                          key: JSON.stringify([o, d]),
                          defaultValue: d || 'key值不存在',
                          disabled: o || O,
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
                          h.Select,
                          {
                            showSearch: !0,
                            value: g ? S(b) : b,
                            style: { width: 150 },
                            onChange: this.handleTypeChange,
                            disabled: o || j,
                            filterOption: function (e, t) {
                              return !!(
                                (t && t.value.includes(S(e))) ||
                                (t.children && t.children.indexOf(e) > -1)
                              );
                            },
                          },
                          N.map(function (e) {
                            var t;
                            return i.createElement(
                              L,
                              { key: e, value: e },
                              (null === (t = E.get(e)) || void 0 === t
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
                        i.createElement(h.Input, {
                          key: p.title,
                          defaultValue: p.title,
                          disabled: C,
                          onBlur: this.handleTitleChange,
                        }),
                      ),
                      i.createElement(
                        'div',
                        { className: 'operate-item' },
                        !o &&
                          !R &&
                          i.createElement(
                            i.Fragment,
                            null,
                            !x &&
                              i.createElement(
                                h.Tooltip,
                                { title: '删除' },
                                i.createElement(
                                  'button',
                                  {
                                    type: 'button',
                                    className:
                                      'je-tree-action operate-btn delete-operate',
                                    'aria-label':
                                      '删除' + (d || p.title || '字段'),
                                    onClick: this.onDeleteBtnEvent,
                                  },
                                  i.createElement(J.CloseOutlined, {
                                    'aria-hidden': 'true',
                                  }),
                                ),
                              ),
                            i.createElement(
                              h.Tooltip,
                              { title: _ ? '新增子元素' : '新增同级元素' },
                              i.createElement(
                                'button',
                                {
                                  type: 'button',
                                  className: 'je-tree-action operate-btn',
                                  'aria-label':
                                    '新增字段 ' + (d || p.title || '字段'),
                                  onClick: this.onAddBtnEvent,
                                },
                                i.createElement(J.PlusOutlined, {
                                  'aria-hidden': 'true',
                                }),
                              ),
                            ),
                            _ &&
                              i.createElement(
                                h.Tooltip,
                                { title: '数据项排序' },
                                i.createElement(
                                  'button',
                                  {
                                    type: 'button',
                                    className: 'je-tree-action operate-btn',
                                    'aria-label':
                                      '排序' + (d || p.title || '字段'),
                                    onClick: this.childElemSort,
                                  },
                                  i.createElement(J.SortAscendingOutlined, {
                                    'aria-hidden': 'true',
                                  }),
                                ),
                              ),
                            !x &&
                              i.createElement(
                                i.Fragment,
                                null,
                                i.createElement(
                                  h.Tooltip,
                                  { title: '复制' },
                                  i.createElement(
                                    'button',
                                    {
                                      type: 'button',
                                      className: 'je-tree-action operate-btn',
                                      'aria-label':
                                        '复制' + (d || p.title || '字段'),
                                      onClick: this.onCopyBtnEvent,
                                    },
                                    i.createElement(J.CopyOutlined, {
                                      'aria-hidden': 'true',
                                    }),
                                  ),
                                ),
                                i.createElement(
                                  h.Tooltip,
                                  { title: '按住进行拖拽' },
                                  i.createElement(J.DragOutlined, {
                                    className: 'operate-btn drag-btn',
                                  }),
                                ),
                              ),
                          ),
                        I &&
                          i.createElement(
                            h.Tooltip,
                            { title: '高级设置' },
                            i.createElement(
                              'button',
                              {
                                type: 'button',
                                className: 'je-tree-action operate-btn',
                                ref: this.settings,
                                'aria-label':
                                  '高级设置 ' + (d || p.title || '字段'),
                                onClick: function () {
                                  n.setState({ showAdvanceConfig: !0 });
                                },
                              },
                              i.createElement(J.SettingOutlined, {
                                'aria-hidden': 'true',
                              }),
                            ),
                          ),
                      ),
                      m &&
                        i.createElement(
                          h.Modal,
                          {
                            open: !0,
                            title:
                              '高级设置 / 当前字段：' + p.title + '(' + d + ')',
                            width: 800,
                            onCancel: this.closeSettings,
                            footer: [
                              i.createElement(
                                h.Button,
                                {
                                  key: 'submit',
                                  type: 'primary',
                                  onClick: this.closeSettings,
                                },
                                '保存并关闭',
                              ),
                            ],
                          },
                          i.createElement(P, {
                            indexRoute: s,
                            jsonKey: d,
                            targetJsonSchema: p,
                          }),
                        ),
                    ),
                  !p &&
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
          V = (0, u.inject)(function (e) {
            return { schemaStore: e.schemaStore };
          })((0, u.observer)(M)),
          G = h.Tree.TreeNode,
          U = function (e) {
            return l().createElement(V, t()({}, e));
          },
          W = function (e) {
            var t = e.jsonKey,
              n = e.indexRoute,
              a = e.nodeKey,
              r = e.targetJsonSchema.type;
            return l().createElement(G, {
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
              a = E.get(n);
            return a && a.renderer
              ? a.renderer(e)
              : t.properties && Object.keys(t.properties).length > 0
                ? Z(e)
                : W(e);
          },
          X = [
            'propertyOrder',
            'properties',
            'parentIndexRoute',
            'parentNodeKey',
            'parentType',
            'isOnlyShowChild',
          ],
          H = h.Tree.TreeNode,
          $ = function (e) {
            return l().createElement(V, t()({}, e));
          },
          Z = function (e) {
            var n,
              a,
              r,
              o,
              i,
              s,
              d,
              u = e.jsonKey,
              p = e.indexRoute,
              c = e.nodeKey,
              m = e.targetJsonSchema,
              h = e.isOnlyShowChild,
              y = m.type,
              f = E.get(y),
              v = null == f ? void 0 : f.isFixed,
              b =
                ((a = (n = t()({}, e, {
                  propertyOrder: m.propertyOrder,
                  properties: m.properties,
                  parentIndexRoute: p,
                  parentNodeKey: c,
                  parentType: y,
                  isOnlyShowChild: h,
                })).propertyOrder),
                (r = n.properties),
                (o = n.parentIndexRoute),
                (i = n.parentNodeKey),
                (s = n.parentType),
                n.isOnlyShowChild,
                (d = B()(n, X)),
                a.map(function (e, n) {
                  var a = o ? o + '-' + n : '' + n,
                    l = e,
                    u = r[l],
                    p = u.type,
                    c = (i ? i + '-' : '') + p + '-' + l;
                  return z(
                    t()({}, d, {
                      parentType: s,
                      jsonKey: l,
                      indexRoute: a,
                      key: c,
                      nodeKey: c,
                      targetJsonSchema: u,
                    }),
                  );
                })),
              g = l().createElement(
                H,
                {
                  className: y + '-schema schema-item-form',
                  id: c,
                  key: c,
                  'data-indexRoute': p,
                  'data-jsonKey': u,
                  disabled: v,
                  title: $(t()({}, e)),
                },
                b,
              );
            return h ? b : g;
          },
          Q = require('react-ace'),
          Y = n.n(Q);
        function ee(e) {
          return JSON.stringify(void 0 === e ? {} : e, null, 2);
        }
        (require('ace-builds/src-noconflict/mode-json'),
          require('ace-builds/src-noconflict/theme-solarized_light'),
          n(40));
        var te = (function (e) {
            function n() {
              for (
                var t, n = arguments.length, a = new Array(n), r = 0;
                r < n;
                r++
              )
                a[r] = arguments[r];
              return (
                ((t = e.call.apply(e, [this].concat(a)) || this).state = {
                  draft: ee(t.props.jsonData),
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
                      if ('schema' === i) {
                        var l = (0, c.schemaError)(o, '$', function (e) {
                          return !!E.get(e);
                        });
                        if (l) throw new Error(l);
                      }
                    } catch (l) {
                      return void (e && t.setState({ error: l.message }));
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
                  !v()(e.jsonData, this.props.jsonData) ||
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
                  (!this.props.readOnly && this.hasEmitted && v()(n, a)) ||
                    (clearTimeout(this.timer),
                    (this.pending = void 0),
                    (this.hasEmitted = !1),
                    this.setState({ draft: ee(n), error: '' }));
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
                  i.createElement(Y(), {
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
          ne = te,
          ae =
            (n(23),
            (function (e) {
              function n(t) {
                var n;
                (((n = e.call(this, t) || this).revision = 0),
                  (n.onDragStart = function (e) {
                    var t = (n.props.schemaStore || {}).getSchemaByIndexRoute,
                      a = e.node,
                      r = t(a.indexRoute || a['data-indexRoute']),
                      o = E.get(r.type);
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
                      l,
                      s = e.dragNode,
                      d = e.node,
                      u = e.dropPosition,
                      p = e.dropToGap,
                      m = n.props.schemaStore,
                      h = m.moveField,
                      y = m.indexRoute2keyRoute,
                      f = String(
                        null !==
                          (t =
                            null !== (a = s.indexRoute) && void 0 !== a
                              ? a
                              : s['data-indexRoute']) && void 0 !== t
                          ? t
                          : '',
                      ),
                      v = String(
                        null !==
                          (r =
                            null !== (o = d.indexRoute) && void 0 !== o
                              ? o
                              : d['data-indexRoute']) && void 0 !== r
                          ? r
                          : '',
                      );
                    if (f && v && f !== v && !v.startsWith(f + '-')) {
                      var b =
                          d.dragOverGapTop ||
                          (p &&
                            u <
                              Number(
                                null === (i = d.pos) || void 0 === i
                                  ? void 0
                                  : i.split('-').pop(),
                              )),
                        S = !(0, c.isSameParent)(f, v),
                        x = S && y(f),
                        E = S && y((0, c.getParentIndexRoute)(v)),
                        O = s.jsonKey || s['data-jsonKey'],
                        j =
                          S &&
                          (null ===
                            (l = (0, c.getSchemaByIndexRoute)(
                              f,
                              n.props.schemaStore.jsonSchema,
                              !1,
                            )) || void 0 === l
                            ? void 0
                            : l.type);
                      h(f, v, Boolean(b)) &&
                        S &&
                        g(
                          E + '-' + O + '-' + j,
                          (function (e) {
                            try {
                              return window.sessionStorage.getItem(e);
                            } catch (e) {}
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
                  ((v()(e.data, this.props.data) &&
                    !e.lockStatus &&
                    !0 !== e.jsonViewReadOnly) ||
                    this.revision++,
                    e.lockStatus !== this.props.lockStatus && r(e.lockStatus),
                    v()(e.data, this.props.data) || n(e.data),
                    v()(e.onChange, this.props.onChange) || a(e.onChange));
                }),
                (a.render = function () {
                  var e,
                    n = this,
                    a = this.revision,
                    r = this.props,
                    o = r.jsonView,
                    l = r.jsonViewReadOnly,
                    s = this.props.schemaStore,
                    d = s.jsonSchema,
                    u = s.schemaChange,
                    p = s.lockStatus,
                    m = (0, c.isEmptySchema)(d),
                    y = d.type;
                  return i.createElement(
                    'div',
                    { className: 'json-schema-container' },
                    !o &&
                      'object' === y &&
                      !(
                        null !== (e = d.propertyOrder) &&
                        void 0 !== e &&
                        e.length
                      ) &&
                      !p &&
                      i.createElement(
                        h.Button,
                        {
                          icon: i.createElement(J.PlusOutlined, null),
                          onClick: function () {
                            return n.props.schemaStore.addChildJson('');
                          },
                        },
                        '新增字段',
                      ),
                    !m &&
                      !o &&
                      i.createElement(
                        i.Fragment,
                        null,
                        i.createElement(
                          h.Tree,
                          {
                            draggable: !p,
                            selectable: !1,
                            onDragStart: this.onDragStart,
                            onDrop: this.onDrop,
                            defaultExpandedKeys:
                              'object' !== y || m
                                ? []
                                : this.catchExpandedKeys(d),
                          },
                          'object' === y &&
                            Z(
                              t()({}, this.props, {
                                parentType: '',
                                jsonKey: '',
                                indexRoute: '',
                                nodeKey: '',
                                targetJsonSchema: d,
                                isOnlyShowChild: !0,
                              }),
                            ),
                          'object' !== y &&
                            z(
                              t()({}, this.props, {
                                parentType: '',
                                jsonKey: '',
                                indexRoute: '',
                                nodeKey: 'first-schema',
                                targetJsonSchema: d,
                                key: 'schema',
                                isFirstSchema: !0,
                              }),
                            ),
                        ),
                      ),
                    !m &&
                      o &&
                      i.createElement(ne, {
                        root: !0,
                        kind: 'schema',
                        jsonData: this.props.schemaStore.JSONSchemaObj,
                        readOnly: p || null == l || l,
                        maxLines: 25,
                        onChange: function (e) {
                          a === n.revision && u(e);
                        },
                      }),
                    m &&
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
          re = (0, u.inject)(function (e) {
            return { schemaStore: e.schemaStore };
          })((0, u.observer)(ae)),
          oe = {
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
            propsSchema: N(
              t()({}, I, {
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
        (E.register(oe),
          E.register({
            type: 'input-formula',
            label: '公式编辑器',
            isContainer: !1,
            defaultSchema: c.TypeDataList['input-formula'],
            renderer: W,
            propsSchema: N({
              readOnly: I.readOnly,
              isRequired: I.isRequired,
              default: { type: 'input-formula', title: '默认公式' },
              placeholder: { type: 'input', title: '输入提示' },
            }),
          }));
        var ie = {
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
          propsSchema: N({
            readOnly: I.readOnly,
            isRequired: I.isRequired,
            default: { type: 'boolean', title: '默认值' },
          }),
        };
        E.register(ie);
        var le = {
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
          propsSchema: N({
            readOnly: I.readOnly,
            isRequired: I.isRequired,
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
        E.register(le);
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
          propsSchema: N({
            readOnly: I.readOnly,
            isRequired: I.isRequired,
            default: { type: 'color', title: '默认颜色值' },
          }),
        };
        E.register(se);
        var de = {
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
          propsSchema: N({
            readOnly: I.readOnly,
            isRequired: I.isRequired,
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
        E.register(de);
        var ue = {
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
          propsSchema: N({
            readOnly: I.readOnly,
            isRequired: I.isRequired,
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
        E.register(ue);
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
          propsSchema: N({
            readOnly: I.readOnly,
            isRequired: I.isRequired,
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
        E.register(pe);
        var ce = function (e) {
            return (
              void 0 === e && (e = 'textarea'),
              N({
                readOnly: I.readOnly,
                isRequired: I.isRequired,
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
          me = {
            type: 'json',
            label: 'json内容',
            isContainer: !1,
            defaultSchema: {
              type: 'json',
              title: 'json数据',
              default: {},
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
          ye = {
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
        E.registerAll([me, he, ye]);
        var fe = function (e) {
            return (
              void 0 === e && (e = 'date'),
              N({
                readOnly: I.readOnly,
                isRequired: I.isRequired,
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
          ve = {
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
            propsSchema: fe(),
          },
          be = {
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
            propsSchema: fe('date-time'),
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
            propsSchema: fe('time'),
          };
        E.registerAll([ve, be, ge]);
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
          propsSchema: N({
            readOnly: I.readOnly,
            isRequired: I.isRequired,
            default: {
              type: 'input',
              title: '默认图片URL',
              placeholder: '请输入默认图片地址',
            },
          }),
        };
        (E.register(Se), n(806));
        var xe = (function (e) {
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
                      ? h.message.warning(
                          '对不起，存在相同的Label值，请重新设置。',
                        )
                      : r(l, s, o));
                }),
                (n.optionType = function (e) {
                  return Array.isArray(e)
                    ? 'array'
                    : null === e
                      ? 'null'
                      : typeof e;
                }),
                (n.optionText = function (e) {
                  var t;
                  return 'string' == typeof e
                    ? e
                    : null !== (t = JSON.stringify(e)) && void 0 !== t
                      ? t
                      : '';
                }),
                (n.handleValueChange = function (e) {
                  var t = n.props,
                    a = t.indexRoute,
                    r = t.optionIndex,
                    o = t.optionValue,
                    i = t.schemaStore,
                    l = e.target.value;
                  if (l !== n.optionText(o)) {
                    var s = n.optionType(o);
                    try {
                      var d = 'string' === s ? l : JSON.parse(l);
                      if (
                        n.optionType(d) !== s ||
                        ('number' === s && !Number.isFinite(d))
                      )
                        throw new Error();
                      i.updateOptionValue(a, r, d);
                    } catch (t) {
                      ((e.target.value = n.optionText(o)),
                        h.message.warning('请输入有效的 ' + s + ' 值'));
                    }
                  }
                }),
                (n.changeValueType = function (e) {
                  var t = n.props,
                    a = t.indexRoute,
                    r = t.optionIndex,
                    o = t.optionValue,
                    i = t.schemaStore,
                    l = n.optionText(o),
                    s = {
                      number: 0,
                      boolean: !1,
                      array: [],
                      object: {},
                      string: l,
                      null: null,
                    }[e];
                  try {
                    var d = JSON.parse(l);
                    n.optionType(d) === e && (s = d);
                  } catch (e) {}
                  i.updateOptionValue(a, r, s);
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
                  r = this.optionText(a);
                return i.createElement(
                  'div',
                  { className: 'option-schema-box', id: n },
                  i.createElement(
                    'div',
                    { className: 'key-input-item' },
                    i.createElement(h.Input, {
                      key: this.optionType(a) + r,
                      defaultValue: r,
                      onPressEnter: this.handleValueChange,
                      onBlur: this.handleValueChange,
                    }),
                  ),
                  i.createElement(
                    'div',
                    { className: 'type-select-item' },
                    i.createElement(
                      h.Select,
                      {
                        value: this.optionType(a),
                        onChange: this.changeValueType,
                        style: { width: 120 },
                        disabled: e,
                      },
                      [
                        'string',
                        'number',
                        'boolean',
                        'object',
                        'array',
                        'null',
                      ].map(function (e) {
                        return i.createElement(
                          h.Select.Option,
                          { key: e, value: e },
                          e,
                        );
                      }),
                    ),
                  ),
                  i.createElement(
                    'div',
                    { className: 'title-input-item' },
                    i.createElement(h.Input, {
                      key: n,
                      defaultValue: n,
                      onPressEnter: this.handleLabelChange,
                      onBlur: this.handleLabelChange,
                    }),
                  ),
                  i.createElement(
                    'div',
                    { className: 'operate-item' },
                    i.createElement(
                      h.Tooltip,
                      { title: '删除选项' },
                      i.createElement(J.CloseOutlined, {
                        'aria-label': '删除选项',
                        className: 'operate-btn delete-operate',
                        onClick: this.onDeleteBtnEvent,
                      }),
                    ),
                    i.createElement(
                      h.Tooltip,
                      { title: '新增可选项' },
                      i.createElement(J.PlusOutlined, {
                        'aria-label': '新增可选项',
                        className: 'operate-btn',
                        onClick: this.onAddBtnEvent,
                      }),
                    ),
                    !e &&
                      i.createElement(
                        h.Tooltip,
                        { title: '复制' },
                        i.createElement(J.CopyOutlined, {
                          className: 'operate-btn',
                          onClick: this.onCopyBtnEvent,
                        }),
                      ),
                  ),
                );
              }),
              t
            );
          })(i.PureComponent),
          Ee = (0, u.inject)(function (e) {
            return { schemaStore: e.schemaStore };
          })((0, u.observer)(xe)),
          Oe = h.Tree.TreeNode,
          je = function (e) {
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
                    return l().createElement(Oe, {
                      className: 'enum-item-schema schema-item-form',
                      id: d,
                      key: d,
                      'data-indexRoute': n,
                      disabled: !0,
                      title: l().createElement(
                        Ee,
                        t()({}, e, {
                          optionIndex: o,
                          optionLabel: s,
                          optionValue: r.value,
                          optionNodeKey: d,
                        }),
                      ),
                    });
                  })
                : l().createElement(Oe, {
                    key: a + '-empty-options',
                    disabled: !0,
                    title: l().createElement(
                      h.Button,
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
          Ce = function (e) {
            var n,
              a = e.jsonKey,
              r = e.indexRoute,
              o = e.nodeKey,
              i = e.targetJsonSchema.type;
            return l().createElement(
              Oe,
              {
                className: i + '-schema schema-item-form',
                id: o,
                key: o,
                'data-indexRoute': r || '0',
                'data-jsonKey': a,
                title: ((n = t()({}, e)), l().createElement(V, t()({}, n))),
              },
              je(e),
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
            propsSchema: N({
              readOnly: I.readOnly,
              isRequired: I.isRequired,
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
        E.register(Re);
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
          propsSchema: N({
            readOnly: I.readOnly,
            isRequired: I.isRequired,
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
        (E.register(Ie),
          O({
            type: 'input-table',
            label: '表格选择',
            isContainer: !1,
            defaultSchema: c.TypeDataList['input-table'],
            propsSchema: N({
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
              readOnly: I.readOnly,
            }),
          }));
        var Ne = {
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
          propsSchema: N({
            readOnly: I.readOnly,
            isRequired: I.isRequired,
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
        E.register(Ne);
        var _e = {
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
          propsSchema: N({
            readOnly: I.readOnly,
            isRequired: I.isRequired,
            default: {
              type: 'json',
              title: '默认值',
              description: '默认选中的选项值数组，格式为 ["value1", "value2"]',
            },
          }),
        };
        (E.register(_e), n(165));
        var ke = h.Select.Option,
          we = (function (e) {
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
                      h.Select,
                      { defaultValue: n.default, onChange: this.typeChange },
                      r.map(function (e, t) {
                        return i.createElement(
                          ke,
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
                      i.createElement(ke, { key: a, value: a }, a),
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
          Te = (0, u.inject)(function (e) {
            return { schemaStore: e.schemaStore };
          })((0, u.observer)(we)),
          Ke = h.Tree.TreeNode,
          Je = function (e) {
            return l().createElement(V, t()({}, e));
          },
          Ae = {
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
                u = i.properties[d];
              return l().createElement(
                Ke,
                {
                  className: s + '-schema schema-item-form',
                  id: o,
                  key: o,
                  'data-indexRoute': r,
                  'data-jsonKey': a,
                  title: Je(t()({}, e)),
                },
                l().createElement(Ke, {
                  className: 'quantity-unit-item-schema schema-item-form',
                  id: o + '-' + d,
                  key: o + '-' + d,
                  'data-indexRoute': r ? r + '-0' : '0',
                  'data-jsonKey': d,
                  disabled: !0,
                  title: Je(
                    t()({}, e, {
                      indexRoute: r ? r + '-0' : '0',
                      jsonKey: d,
                      targetJsonSchema: u,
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
                    l().createElement(Te, t()({}, n))),
                }),
              );
            },
            propsSchema: N({
              readOnly: I.readOnly,
              isRequired: I.isRequired,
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
        E.register(Ae);
        var Be = {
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
          propsSchema: N({
            autoComplete: {
              type: 'boolean',
              title: '开启可选项',
              description: '开启后支持添加可选项，并支持 autoComplete',
            },
          }),
          renderer: Z,
        };
        E.register(Be);
        var qe = {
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
          propsSchema: N({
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
        E.register(qe);
        var De = h.Tree.TreeNode,
          Fe = function (e) {
            return l().createElement(V, t()({}, e));
          },
          Pe = {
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
            propsSchema: N({
              enablePagination: {
                type: 'boolean',
                title: '开启分页',
                default: !0,
              },
              pageSize: {
                type: 'number',
                title: '每页条数',
                default: 5,
                minimum: 1,
                onShow: 'enablePagination',
              },
              showCodeViewBtn: {
                type: 'boolean',
                title: '源码模式',
                default: !0,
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
                u = r ? r + '-' + d : d,
                p = o[d] || {};
              return l().createElement(
                De,
                {
                  className: i + '-schema schema-item-form',
                  id: r,
                  key: r,
                  'data-indexRoute': a,
                  'data-jsonKey': n,
                  title: Fe(t()({}, e)),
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
                      title: Fe(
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
                    j.has(i.type) && je(e),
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
                            u = a[d],
                            p = u.type,
                            c = (o ? o + '-' : '') + p + '-' + d;
                          return z(
                            t()({}, e, {
                              parentType: i,
                              jsonKey: d,
                              indexRoute: s,
                              key: c,
                              nodeKey: c,
                              targetJsonSchema: u,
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
                    nodeKey: u,
                    targetJsonSchema: p,
                  }),
                ),
              );
            },
          };
        E.register(Pe);
        var Le = h.Tree.TreeNode,
          Me = {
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
            propsSchema: N(),
            renderer: function (e) {
              var n = e.jsonKey,
                a = e.indexRoute,
                r = e.nodeKey,
                o = e.targetJsonSchema,
                i = o.type,
                s = o.properties.url || {},
                d = o.properties.method || {},
                u = o.properties.headers || {},
                p = o.properties.data || {};
              return l().createElement(
                Le,
                {
                  className: i + '-schema schema-item-form',
                  id: r,
                  key: r,
                  'data-indexRoute': a,
                  'data-jsonKey': n,
                  title: l().createElement(V, t()({}, e)),
                },
                l().createElement(Le, {
                  className: 'api-url-item-schema schema-item-form',
                  id: r + '-url',
                  key: r + '-url',
                  'data-indexRoute': a ? a + '-0' : '0',
                  'data-jsonKey': 'url',
                  title: l().createElement(
                    V,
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
                l().createElement(Le, {
                  className: 'api-method-item-schema schema-item-form',
                  id: r + '-method',
                  key: r + '-method',
                  'data-indexRoute': a ? a + '-1' : '1',
                  title: l().createElement(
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
                l().createElement(Le, {
                  className: 'api-headers-item-schema schema-item-form',
                  id: r + '-headers',
                  key: r + '-headers',
                  'data-indexRoute': a ? a + '-2' : '2',
                  'data-jsonKey': 'headers',
                  title: l().createElement(
                    V,
                    t()({}, e, {
                      indexRoute: a ? a + '-2' : '2',
                      jsonKey: 'headers',
                      targetJsonSchema: u,
                      parentType: i,
                      nodeKey: r + '-headers',
                      hideOperaBtn: !0,
                      keyIsFixed: !0,
                      typeIsFixed: !0,
                    }),
                  ),
                }),
                l().createElement(Le, {
                  className: 'api-data-item-schema schema-item-form',
                  id: r + '-data',
                  key: r + '-data',
                  'data-indexRoute': a ? a + '-3' : '3',
                  'data-jsonKey': 'data',
                  title: l().createElement(
                    V,
                    t()({}, e, {
                      indexRoute: a ? a + '-3' : '3',
                      jsonKey: 'data',
                      targetJsonSchema: p,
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
        E.register(Me);
        var Ve = {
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
          propsSchema: N({
            readOnly: I.readOnly,
            isRequired: I.isRequired,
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
        E.register(Ve);
        var Ge = {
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
          propsSchema: N({
            readOnly: I.readOnly,
            isRequired: I.isRequired,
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
        (E.register(Ge),
          O({
            type: 'date-range',
            label: '日期范围',
            isContainer: !1,
            defaultSchema: c.TypeDataList['date-range'],
            propsSchema: N({
              readOnly: I.readOnly,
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
          O({
            type: 'slider',
            label: '数值滑块',
            isContainer: !1,
            defaultSchema: c.TypeDataList.slider,
            propsSchema: N({
              readOnly: I.readOnly,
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
          O({
            type: 'event-action',
            label: '事件配置',
            isContainer: !1,
            defaultSchema: {
              type: 'event-action',
              title: '事件配置',
              isContainer: !1,
              includeDefaultActions: !0,
            },
            propsSchema: N({
              includeDefaultActions: {
                type: 'boolean',
                title: '使用默认动作',
                description:
                  '关闭后只展示注册的自定义动作和实例提供的组件特性动作。',
                default: !0,
              },
            }),
          }),
          O({
            type: 'text-style',
            label: '字体样式',
            isContainer: !1,
            defaultSchema: {
              type: 'text-style',
              title: '字体样式',
              fields: c.defaultReportTextFields,
            },
            propsSchema: N({
              readOnly: I.readOnly,
              fields: {
                type: 'checkboxes',
                title: '可编辑子项',
                default: c.defaultReportTextFields,
                options: c.reportTextFields.map(function (e) {
                  var t = e.key;
                  return { label: e.label, value: t };
                }),
              },
            }),
          }),
          O({
            type: 'flex-style',
            label: '内部对齐',
            isContainer: !1,
            defaultSchema: c.TypeDataList['flex-style'],
            propsSchema: N({
              readOnly: I.readOnly,
              default: t()({}, c.TypeDataList['flex-style'], {
                title: '默认内部对齐',
              }),
            }),
          }),
          O({
            type: 'border',
            label: '边框样式',
            isContainer: !1,
            defaultSchema: {
              type: 'border',
              title: '边框样式',
              borderMode: 'theme',
            },
            propsSchema: N({
              readOnly: I.readOnly,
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
          O({
            type: 'border-radius',
            label: '圆角样式',
            isContainer: !1,
            defaultSchema: {
              type: 'border-radius',
              title: '圆角样式',
              default: 0,
            },
            propsSchema: N({
              readOnly: I.readOnly,
              default: { type: 'border-radius', title: '默认圆角', default: 0 },
            }),
          }),
          O({
            type: 'background-style',
            label: '背景与阴影样式',
            isContainer: !1,
            defaultSchema: {
              type: 'background-style',
              title: '背景与阴影样式',
              styleMode: 'theme',
            },
            propsSchema: N({
              readOnly: I.readOnly,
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
        var Ue = (function (e) {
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
                  u.Provider,
                  { schemaStore: n },
                  i.createElement(re, t()({}, this.props)),
                );
              return e ? d().createPortal(a, e) : a;
            }),
            n
          );
        })(i.PureComponent);
      })(),
      a
    );
  })();
});
