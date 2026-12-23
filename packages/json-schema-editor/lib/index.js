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
        1: function () {},
        933: function () {},
        382: function () {},
        961: function () {},
        391: function () {},
        808: function () {},
        342: function (e, t, n) {
          var r = n(1);
          (r.__esModule && (r = r.default),
            'string' == typeof r && (r = [[e.id, r, '']]),
            r.locals && (e.exports = r.locals),
            (0, n(611).A)('6d46b345', r, !1, { sourceMap: !1 }));
        },
        584: function (e, t, n) {
          var r = n(933);
          (r.__esModule && (r = r.default),
            'string' == typeof r && (r = [[e.id, r, '']]),
            r.locals && (e.exports = r.locals),
            (0, n(611).A)('5afb9758', r, !1, { sourceMap: !1 }));
        },
        23: function (e, t, n) {
          var r = n(382);
          (r.__esModule && (r = r.default),
            'string' == typeof r && (r = [[e.id, r, '']]),
            r.locals && (e.exports = r.locals),
            (0, n(611).A)('adbe60da', r, !1, { sourceMap: !1 }));
        },
        40: function (e, t, n) {
          var r = n(961);
          (r.__esModule && (r = r.default),
            'string' == typeof r && (r = [[e.id, r, '']]),
            r.locals && (e.exports = r.locals),
            (0, n(611).A)('405d88dc', r, !1, { sourceMap: !1 }));
        },
        806: function (e, t, n) {
          var r = n(391);
          (r.__esModule && (r = r.default),
            'string' == typeof r && (r = [[e.id, r, '']]),
            r.locals && (e.exports = r.locals),
            (0, n(611).A)('71357e94', r, !1, { sourceMap: !1 }));
        },
        165: function (e, t, n) {
          var r = n(808);
          (r.__esModule && (r = r.default),
            'string' == typeof r && (r = [[e.id, r, '']]),
            r.locals && (e.exports = r.locals),
            (0, n(611).A)('15070749', r, !1, { sourceMap: !1 }));
        },
        611: function (e, t, n) {
          'use strict';
          function r(e, t) {
            for (var n = [], r = {}, a = 0; a < t.length; a++) {
              var o = t[a],
                i = o[0],
                l = {
                  id: e + ':' + a,
                  css: o[1],
                  media: o[2],
                  sourceMap: o[3],
                };
              r[i]
                ? r[i].parts.push(l)
                : n.push((r[i] = { id: i, parts: [l] }));
            }
            return n;
          }
          n.d(t, {
            A: function () {
              return h;
            },
          });
          var a = 'undefined' != typeof document;
          if ('undefined' != typeof DEBUG && DEBUG && !a)
            throw new Error(
              "vue-style-loader cannot be used in a non-browser environment. Use { target: 'node' } in your Webpack config to indicate a server-rendering environment.",
            );
          var o = {},
            i =
              a && (document.head || document.getElementsByTagName('head')[0]),
            l = null,
            s = 0,
            d = !1,
            u = function () {},
            p = null,
            c = 'data-vue-ssr-id',
            m =
              'undefined' != typeof navigator &&
              /msie [6-9]\b/.test(navigator.userAgent.toLowerCase());
          function h(e, t, n, a) {
            ((d = n), (p = a || {}));
            var i = r(e, t);
            return (
              y(i),
              function (t) {
                for (var n = [], a = 0; a < i.length; a++) {
                  var l = i[a];
                  ((s = o[l.id]).refs--, n.push(s));
                }
                for (
                  t ? y((i = r(e, t))) : (i = []), a = 0;
                  a < n.length;
                  a++
                ) {
                  var s;
                  if (0 === (s = n[a]).refs) {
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
                r = o[n.id];
              if (r) {
                r.refs++;
                for (var a = 0; a < r.parts.length; a++) r.parts[a](n.parts[a]);
                for (; a < n.parts.length; a++) r.parts.push(v(n.parts[a]));
                r.parts.length > n.parts.length &&
                  (r.parts.length = n.parts.length);
              } else {
                var i = [];
                for (a = 0; a < n.parts.length; a++) i.push(v(n.parts[a]));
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
              r = document.querySelector('style[' + c + '~="' + e.id + '"]');
            if (r) {
              if (d) return u;
              r.parentNode.removeChild(r);
            }
            if (m) {
              var a = s++;
              ((r = l || (l = f())),
                (t = S.bind(null, r, a, !1)),
                (n = S.bind(null, r, a, !0)));
            } else
              ((r = f()),
                (t = x.bind(null, r)),
                (n = function () {
                  r.parentNode.removeChild(r);
                }));
            return (
              t(e),
              function (r) {
                if (r) {
                  if (
                    r.css === e.css &&
                    r.media === e.media &&
                    r.sourceMap === e.sourceMap
                  )
                    return;
                  t((e = r));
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
          function S(e, t, n, r) {
            var a = n ? '' : r.css;
            if (e.styleSheet) e.styleSheet.cssText = g(t, a);
            else {
              var o = document.createTextNode(a),
                i = e.childNodes;
              (i[t] && e.removeChild(i[t]),
                i.length ? e.insertBefore(o, i[t]) : e.appendChild(o));
            }
          }
          function x(e, t) {
            var n = t.css,
              r = t.media,
              a = t.sourceMap;
            if (
              (r && e.setAttribute('media', r),
              p.ssrId && e.setAttribute(c, t.id),
              a &&
                ((n += '\n/*# sourceURL=' + a.sources[0] + ' */'),
                (n +=
                  '\n/*# sourceMappingURL=data:application/json;base64,' +
                  btoa(unescape(encodeURIComponent(JSON.stringify(a)))) +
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
    function n(r) {
      var a = t[r];
      if (void 0 !== a) return a.exports;
      var o = (t[r] = { id: r, exports: {} });
      return (e[r](o, o.exports, n), o.exports);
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
        for (var r in t)
          n.o(t, r) &&
            !n.o(e, r) &&
            Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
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
    var r = {};
    return (
      (function () {
        'use strict';
        (n.r(r),
          n.d(r, {
            buildPropsSchema: function () {
              return k;
            },
            default: function () {
              return ut;
            },
            registerSchema: function () {
              return O;
            },
            schemaRegistry: function () {
              return x;
            },
            setBrandColor: function () {
              return Y;
            },
            setPrimaryButtonColor: function () {
              return Q;
            },
          }));
        var e = require('@babel/runtime/helpers/extends'),
          t = n.n(e),
          a = require('@babel/runtime/helpers/inheritsLoose'),
          o = n.n(a),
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
        function b(e, t) {
          try {
            window.sessionStorage.setItem(e, t);
          } catch (e) {}
        }
        function g(e) {
          return 'string' == typeof e ? e.trim().toLowerCase() : '';
        }
        var S = (function () {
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
                n = g(e.type);
              n
                ? (0, m.runInAction)(function () {
                    return t.descriptors.set(n, e);
                  })
                : console.warn('[JSONSchemaEditor] 请设置有效的类型名。');
            }),
            (t.unregister = function (e) {
              var t = this;
              return (0, m.runInAction)(function () {
                return t.descriptors.delete(g(e));
              });
            }),
            (t.registerAll = function (e) {
              var t = this;
              e.forEach(function (e) {
                return t.register(e);
              });
            }),
            (t.get = function (e) {
              return this.descriptors.get(g(e));
            }),
            (t.getAllTypes = function () {
              return Array.from(this.descriptors.keys());
            }),
            (t.getAll = function () {
              return Array.from(this.descriptors.values());
            }),
            (t.has = function (e) {
              return this.descriptors.has(g(e));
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
        S.instance = void 0;
        var x = S.getInstance(),
          O = function (e, t) {
            (void 0 === t && (t = !1),
              !x.has(e.type) || t
                ? x.register(e)
                : console.warn(
                    '[JSONSchemaEditor] 已存在 ' + e.type + ' 类型的描述:',
                    e,
                  ));
          },
          E = new Set(['select', 'radio', 'checkboxes', 'button-group-select']),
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
        function k(e) {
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
          for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
          return r;
        }
        var I = c.TypeDataList.jsonschema;
        function _() {
          return x.getDefaultSchema('input');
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
                      r = n.propertyOrder,
                      a = [],
                      o = [],
                      i = [],
                      l = [],
                      s = [],
                      d = [],
                      u = [],
                      p = [],
                      m = 0,
                      h = r.length;
                    m < h;
                    m++
                  ) {
                    var y = r[m];
                    switch (n.properties[y].type) {
                      case 'input':
                      case 'url':
                        a.push(y);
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
                  ((n.propertyOrder = [].concat(a, o, i, l, d, s, u, p)),
                    e.jsonSchemaChange(!1));
                }
              }),
              (0, m.makeObservable)(this));
          }
          var n,
            r,
            a = e.prototype;
          return (
            (a.setLockStatus = function (e) {
              (void 0 === e && (e = !1), (this.lockStatus = e));
            }),
            (a.getEditableProperties = function (e, t) {
              if (!this.lockStatus) return t;
              var n = ['type', 'properties', 'propertyOrder', 'items'];
              return (E.has(e) && n.push('options'), (0, y.omit)(t, n));
            }),
            (a.triggerChangeAction = function () {
              this.triggerChange = !this.triggerChange;
            }),
            (a.initJSONSchemaData = function (e) {
              e && 0 !== Object.keys(e).length
                ? v()(e, this.jsonSchema) ||
                  (this.jsonSchema = (0, c.normalizeSchema)(e))
                : (this.jsonSchema = (0, c.objClone)(I));
            }),
            (n = a),
            ((r = { configurable: !0, enumerable: !0 }).get = function () {
              return (0, m.toJS)(this.jsonSchema);
            }),
            Object.defineProperty(n, 'JSONSchemaObj', r),
            (a.initOnChange = function (e) {
              this.onChange = 'function' == typeof e ? e : function () {};
            }),
            (a.schemaChange = function (e) {
              this.lockStatus ||
                (0, c.schemaError)(e) ||
                ((this.jsonSchema = (0, c.normalizeSchema)(e)),
                this.jsonSchemaChange(!1));
            }),
            (a.jsonSchemaChange = function (e) {
              ((this.jsonSchema.lastUpdateTime = new Date().getTime()),
                e || this.onChange(this.JSONSchemaObj));
            }),
            (a.indexRoute2keyRoute = function (e) {
              return (0, c.indexRoute2keyRoute)(e, this.jsonSchema);
            }),
            (a.keyRoute2indexRoute = function (e) {
              return (0, c.keyRoute2indexRoute)(e, this.jsonSchema);
            }),
            (a.getSchemaByIndexRoute = function (e) {
              return (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !0);
            }),
            (a.getSchemaByKeyRoute = function (e) {
              return (0, c.getSchemaByKeyRoute)(e, this.jsonSchema, !0);
            }),
            (a.getNewJsonKeyIndex = function (e, t) {
              var n = (t || 'field') + '_' + this.curJsonKeyIndex;
              return (
                e.propertyOrder.indexOf(n) >= 0 &&
                  ((this.curJsonKeyIndex += 1),
                  (n = this.getNewJsonKeyIndex(e, t))),
                (this.curJsonKeyIndex += 1),
                n
              );
            }),
            (a.isExitJsonKey = function (e, t) {
              var n = (0, c.getParentIndexRoute)(e),
                r = (0, c.getSchemaByIndexRoute)(n, this.jsonSchema);
              return (
                !!(r.propertyOrder && r.propertyOrder.indexOf(t) >= 0) ||
                (c.KeyWordList &&
                  c.KeyWordList.indexOf(t) >= 0 &&
                  h.message.warning(
                    t +
                      '是JSONSchema的关键字，建议您换一个，避免后续出现数据异常。',
                  ),
                !1)
              );
            }),
            (a.addChildJson = function (e, t) {
              if (!this.lockStatus) {
                var n = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1),
                  r = null == n ? void 0 : n.type,
                  a = r ? x.get(r) : void 0;
                if (null != a && a.isContainer) {
                  var o = this.getNewJsonKeyIndex(n);
                  (n.propertyOrder.push(o),
                    (n.properties[o] = _()),
                    this.jsonSchemaChange(t));
                } else h.message.warning('非对象类型字段不允许插入子元素');
              }
            }),
            (a.changeType = function (e, t, n, r, a) {
              if (!this.lockStatus) {
                var o = (0, c.getParentIndexRoute)(e),
                  i = (0, c.getSchemaByIndexRoute)(o, this.jsonSchema, !1),
                  l = Object.assign(
                    {},
                    n,
                    (0, y.pick)(r, [
                      'title',
                      'description',
                      'showKey',
                      'showCodeViewBtn',
                      'onShow',
                    ]),
                  );
                ('' !== e || t
                  ? i.properties && i.properties[t]
                    ? (i.properties[t] = (0, c.objClone)(l))
                    : i[t] && (i[t] = (0, c.objClone)(l))
                  : (this.jsonSchema = (0, c.objClone)(l)),
                  this.jsonSchemaChange(a));
              }
            }),
            (a.updateSchemaData = function (e, t, n) {
              var r = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              if (!this.lockStatus || r) {
                var a = this.getEditableProperties(r.type, t);
                (this.lockStatus && !Object.keys(a).length) ||
                  (Object.assign(r, (0, c.objClone)(a)),
                  this.jsonSchemaChange(n));
              }
            }),
            (a.editSchemaData = function (e, n, r, a) {
              var o;
              if ('' === e && !n) return this.updateSchemaData(e, r, a);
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
                  r,
                );
                (this.lockStatus && !Object.keys(d).length) ||
                  ((s[n] = t()({}, s[n], (0, c.objClone)(d))),
                  this.jsonSchemaChange(a));
              }
            }),
            (a.editJsonKey = function (e, t, n) {
              var r;
              if (null != t && t.trim() && !this.lockStatus) {
                var a = (0, c.getParentIndexRoute_CurIndex)(e),
                  o = a[0],
                  i = a[1],
                  l = (0, c.getSchemaByIndexRoute)(o, this.jsonSchema),
                  s =
                    null == l || null === (r = l.propertyOrder) || void 0 === r
                      ? void 0
                      : r[Number(i)];
                i &&
                  s &&
                  !Object.prototype.hasOwnProperty.call(l.properties, t) &&
                  ((l.properties[t] = l.properties[s]),
                  delete l.properties[s],
                  (l.propertyOrder[Number(i)] = t),
                  this.jsonSchemaChange(n));
              }
            }),
            (a.addNextJsonData = function (e) {
              if (!this.lockStatus) {
                var t = (0, c.getParentIndexRoute)(e),
                  n = (0, c.getSchemaByIndexRoute)(t, this.jsonSchema, !1),
                  r = this.getNewJsonKeyIndex(n);
                this.insertJsonData(e, r, _(), '', !1);
              }
            }),
            (a.insertJsonData = function (e, t, n, r, a) {
              if (null != t && t.trim() && !this.lockStatus) {
                var o = (0, c.getParentIndexRoute_CurIndex)(e),
                  i = o[0] || '',
                  l = o[1],
                  s = (0, c.getSchemaByIndexRoute)(i, this.jsonSchema, !1);
                s.properties[t] = n;
                var d = s.propertyOrder,
                  u = 'before' === r ? Number(l) : Number(l) + 1;
                (d.splice(u, 0, t), this.jsonSchemaChange(a));
              }
            }),
            (a.moveField = function (e, t, n) {
              var r,
                a = this;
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
                      r,
                      o = e.split('-').map(Number),
                      i = o.pop(),
                      l = a.jsonSchema,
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
                          var r = 0;
                          return function () {
                            return r >= e.length
                              ? { done: !0 }
                              : { done: !1, value: e[r++] };
                          };
                        }
                        throw new TypeError(
                          'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
                        );
                      })(o);
                    !(r = s()).done;
                  ) {
                    var d,
                      u,
                      p = r.value;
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
              if (null !== (r = x.get(s.type)) && void 0 !== r && r.isFixed)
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
            (a.deleteJsonByIndex_CurKey = function (e, t, n) {
              if (!this.lockStatus) {
                var r = (0, c.getParentIndexRoute)(e),
                  a = (0, c.getSchemaByIndexRoute)(r, this.jsonSchema, !1);
                delete a.properties[t];
                var o = a.propertyOrder.indexOf(t);
                (a.propertyOrder.splice(o, 1), this.jsonSchemaChange(n));
              }
            }),
            (a.deleteJsonByIndex = function (e, t) {
              if (!this.lockStatus) {
                var n = (0, c.getParentIndexRoute_CurIndex)(e),
                  r = n[0] || '',
                  a = n[1],
                  o = (0, c.getSchemaByIndexRoute)(r, this.jsonSchema, !1),
                  i = o.propertyOrder[a];
                delete o.properties[i];
                var l = o.propertyOrder.indexOf(i);
                (o.propertyOrder.splice(l, 1), this.jsonSchemaChange(t));
              }
            }),
            (a.updateOptionItem = function (e, t, n, r, a) {
              var o,
                i = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1),
                l =
                  null == i || null === (o = i.options) || void 0 === o
                    ? void 0
                    : o[t];
              l && ((l.label = n), (l.value = r), this.jsonSchemaChange(a));
            }),
            (a.isExitOptionLabel = function (e, t) {
              var n = !1,
                r = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              return (
                r.options &&
                  r.options.find(function (e) {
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
            (a.updateOptionLabel = function (e, t, n, r) {
              var a = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              (a.options && a.options[t] && (a.options[t].label = n),
                this.jsonSchemaChange(r));
            }),
            (a.updateOptionValue = function (e, t, n, r) {
              var a = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              if (a.options && a.options[t]) {
                if (v()(a.options[t].value, n)) return;
                a.options[t].value = n;
              }
              this.jsonSchemaChange(r);
            }),
            (a.deleteOptionItem = function (e, t, n) {
              var r = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              Array.isArray(null == r ? void 0 : r.options) &&
                r.options[t] &&
                (r.options.splice(t, 1), this.jsonSchemaChange(n));
            }),
            (a.insertOption = function (e, t, n, r, a, o) {
              var i = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
              if (
                (null == (null == i ? void 0 : i.options) &&
                  E.has(null == i ? void 0 : i.type) &&
                  (i.options = []),
                Array.isArray(null == i ? void 0 : i.options))
              ) {
                var l = 'before' === a ? Number(t) : Number(t) + 1;
                (i.options.splice(l, 0, { label: n, value: r }),
                  this.jsonSchemaChange(o));
              }
            }),
            (a.getNewOptionValue = function (e) {
              if (null == e || !e.length) return 'value1';
              for (
                var t = e[e.length - 1].value,
                  n = new Set(
                    e.map(function (e) {
                      return e.value;
                    }),
                  ),
                  r = e.length + 1;
                n.has(t + '_' + r);
              )
                r++;
              return t + '_' + r;
            }),
            (a.addOptionItem = function (e, t) {
              var n;
              void 0 === t && (t = -1);
              var r = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1),
                a =
                  null !== (n = null == r ? void 0 : r.options) && void 0 !== n
                    ? n
                    : [];
              if (Array.isArray(a)) {
                for (
                  var o = new Set(
                      a.map(function (e) {
                        return e.label;
                      }),
                    ),
                    i = a.length + 1;
                  o.has('选项' + i);
                )
                  i++;
                this.insertOption(e, t, '选项' + i, this.getNewOptionValue(a));
              }
            }),
            (a.copyOptionItem = function (e, t) {
              if (!this.lockStatus) {
                var n = (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !1);
                if (n.options) {
                  var r = n.options[t],
                    a = this.getNewOptionValue(n.options),
                    o = r.label + '_copy';
                  this.insertOption(e, t, o, a, '', !1);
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
        var w = { schemaStore: T },
          K = require('@ant-design/icons'),
          A = require('@babel/runtime/helpers/objectWithoutPropertiesLoose'),
          B = n.n(A),
          J = require('@wibetter/json-editor'),
          q = n.n(J),
          P = require('@ant-design/colors');
        function D(e) {
          var t = (0, c.parseColor)(e);
          return t
            ? '#' +
                [t.r, t.g, t.b]
                  .map(function (e) {
                    return e.toString(16).padStart(2, '0');
                  })
                  .join('')
                  .toUpperCase()
            : null;
        }
        function F(e, t) {
          void 0 === t && (t = 128);
          var n = (0, c.parseColor)(e);
          return n ? (299 * n.r + 587 * n.g + 114 * n.b) / 1e3 < t : null;
        }
        function L(e, t) {
          void 0 === t && (t = 175);
          var n = F(e, t);
          return null === n ? null : n ? '#ffffff' : '#333333';
        }
        function M(e) {
          var t = e / 255;
          return t <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
        }
        function V(e) {
          var t = (0, c.parseColor)(e);
          if (!t) return null;
          var n = t.r,
            r = t.g,
            a = t.b;
          return 0.2126 * M(n) + 0.7152 * M(r) + 0.0722 * M(a);
        }
        function G(e, t) {
          void 0 === t && (t = '#ffffff');
          var n = V(e),
            r = V(t);
          return null === n || null === r
            ? null
            : (Math.max(n, r) + 0.05) / (Math.min(n, r) + 0.05);
        }
        function U(e) {
          var t = D(e);
          return t ? (0, P.generate)(t) : null;
        }
        function z(e, t) {
          return 'undefined' == typeof document ||
            'undefined' == typeof getComputedStyle
            ? null
            : D(
                getComputedStyle(
                  t || document.documentElement,
                ).getPropertyValue(e),
              );
        }
        var W = 'json-editor:theme-change';
        function X(e, t, n) {
          var r, a;
          ((e[t] = n),
            (e[t + '-rgb'] =
              ((r = n),
              (a = (0, c.parseColor)(r)) && a.r + ', ' + a.g + ', ' + a.b)));
        }
        function H(e) {
          var t = U(e);
          if (!t) return null;
          var n = F(e) ? 5 : 7,
            r = {
              '--brand-color-hover': 'var(--brand-color-' + n + ')',
              '--brand-color-hover-rgb': 'var(--brand-color-' + n + '-rgb)',
              '--je-brand-contrast': L(t[5]),
            };
          return (
            t.forEach(function (e, t) {
              return X(r, '--brand-color-' + (t + 1), e);
            }),
            r
          );
        }
        function $(e) {
          var t = U(e);
          if (!t) return null;
          for (
            var n = L(t[5]),
              r = {
                '--color-button-primary-color': n,
                '--color-button-primary-color-hover': n,
              },
              a = {
                '': 6,
                '-hover': F(e) ? 5 : 7,
                '-active': 7,
                '-tint': 1,
                '-disabled': 3,
                '-secondary': 5,
                '-secondary-hover': 4,
                '-secondary-disabled': 2,
              },
              o = 0,
              i = Object.entries(a);
            o < i.length;
            o++
          ) {
            var l = i[o];
            X(r, '--color-button-primary' + l[0], t[l[1] - 1]);
          }
          return r;
        }
        function Z(e, t) {
          'undefined' != typeof document &&
            ((function (e, t, n) {
              if ('undefined' != typeof document && document.head) {
                var r = document.getElementById(e);
                if (!r || 'STYLE' === r.tagName) {
                  var a = r || document.createElement('style');
                  (n && !a.hasAttribute(n) && a.setAttribute(n, ''),
                    a.textContent !== t && (a.textContent = t),
                    r || ((a.id = e), document.head.appendChild(a)));
                }
              }
            })(
              e,
              ':root {\n' +
                Object.entries(t)
                  .map(function (e) {
                    return e[0] + ': ' + e[1] + ';';
                  })
                  .join('\n') +
                '\n}',
              'data-json-editor-theme',
            ),
            document.dispatchEvent(new Event(W)));
        }
        function Y(e) {
          var t = H(e);
          if (t) {
            var n = G(e);
            (null !== n &&
              n < 3 &&
              console.warn(
                '[ColorHelper] 品牌色 ' +
                  e +
                  ' 与白色的对比度为 ' +
                  n.toFixed(2) +
                  ':1，使用白字时可能难以辨认。',
              ),
              Z('json-editor-brand-vars', t));
          }
        }
        function Q(e) {
          var t = null === e ? {} : $(e);
          t && Z('json-editor-button-vars', t);
        }
        var ee = i.createContext({});
        function te(e) {
          var n = e.theme,
            r = e.darkMode,
            a = e.children,
            o = e.className,
            l = void 0 === o ? 'json-editor-container' : o,
            d = i.useMemo(
              function () {
                return { theme: n, darkMode: r };
              },
              [n, r],
            ),
            u = D(
              'string' == typeof n
                ? n
                : (null == n ? void 0 : n.brandColor) || '',
            ),
            p = D(
              ('object' == typeof n &&
                (null == n ? void 0 : n.primaryButtonColor)) ||
                '',
            ),
            c = i.useState(function () {
              return z('--brand-color');
            }),
            m = c[0],
            y = c[1];
          i.useEffect(function () {
            var e = function () {
              return y(z('--brand-color'));
            };
            return (
              e(),
              document.addEventListener(W, e),
              function () {
                return document.removeEventListener(W, e);
              }
            );
          }, []);
          var f = u || m,
            v = i.useMemo(
              function () {
                if (r) {
                  var e = U(f || '#1890ff');
                  return (
                    (null == e
                      ? void 0
                      : e
                          .slice(0, 6)
                          .reverse()
                          .find(function (e) {
                            var t;
                            return (
                              (null !== (t = G(e, '#30343e')) && void 0 !== t
                                ? t
                                : 0) >= 4.5
                            );
                          })) || '#f0f2f5'
                  );
                }
              },
              [r, f],
            ),
            b = i.useMemo(
              function () {
                return t()({}, u && H(u), p && $(p), v && { '--je-accent': v });
              },
              [u, p, v],
            ),
            g = [
              u && 'je-theme-brand',
              p && 'je-theme-button',
              r && 'je-theme-dark',
            ]
              .filter(Boolean)
              .join(' '),
            S = !!g || void 0 !== r,
            x = i.useRef(null),
            O = i.useCallback(function () {
              return x.current || document.body;
            }, []),
            E = i.useMemo(
              function () {
                return t()({}, r && { algorithm: h.theme.darkAlgorithm }, {
                  token: t()(
                    {},
                    f && { colorPrimary: f },
                    r && {
                      colorBgContainer: '#1b1d22',
                      colorBgElevated: '#252830',
                      colorBorder: '#434853',
                      colorPrimaryText: v,
                      colorLink: v,
                    },
                  ),
                  components: {
                    Button: {
                      colorPrimary: 'var(--color-button-primary)',
                      colorPrimaryHover: 'var(--color-button-primary-hover)',
                      colorPrimaryActive: 'var(--color-button-primary-active)',
                      primaryColor: 'var(--color-button-primary-color)',
                    },
                  },
                });
              },
              [f, r, v],
            );
          return i.createElement(
            h.ConfigProvider,
            { theme: E, getPopupContainer: S ? O : void 0 },
            S &&
              'undefined' != typeof document &&
              (0, s.createPortal)(
                i.createElement('div', { className: g, style: b, ref: x }),
                document.body,
              ),
            i.createElement(
              'div',
              { className: g ? l + ' ' + g : l, style: b },
              i.createElement(ee.Provider, { value: d }, a),
            ),
          );
        }
        var ne = ['options'];
        function re(e) {
          var n = e.options,
            r = B()(e, ne),
            a = i.useContext(ee);
          return i.createElement(q(), t()({}, r, { options: t()({}, n, a) }));
        }
        var ae = (function (e) {
            function n() {
              return e.apply(this, arguments) || this;
            }
            return (
              o()(n, e),
              (n.prototype.render = function () {
                var e,
                  n = this.props,
                  r = n.indexRoute,
                  a = n.jsonKey,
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
                var u = x.get(d),
                  p = null == u ? void 0 : u.propsSchema;
                if (null == p || !p.properties)
                  return i.createElement(
                    'div',
                    { className: 'advance-config-empty' },
                    '当前类型暂无高级配置',
                  );
                var h = r + '-' + a + '-' + d,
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
                          return null === (t = x.get(e)) || void 0 === t
                            ? void 0
                            : t.label;
                        },
                      })
                    );
                  })(null == o ? void 0 : o.jsonSchema, r),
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
                    O = l.options,
                    E = l.multiple;
                  y.default = t()({}, y.default, {
                    columns: S,
                    options: O,
                    multiple: E,
                  });
                }
                var j = t()({}, p, { properties: y, propertyOrder: f }),
                  C = (0, c.schema2json)(j, l);
                return i.createElement(
                  'div',
                  { className: 'advance-config-model' },
                  i.createElement(re, {
                    editorKey: h,
                    options: { formulaVariables: g, cache: !1, wideScreen: !0 },
                    schemaData: j,
                    jsonData: l,
                    onChange: function (e) {
                      if (e && s) {
                        var t = {};
                        if (
                          (Object.keys(j.properties || {}).forEach(
                            function (n) {
                              v()(e[n], C[n]) || (t[n] = e[n]);
                            },
                          ),
                          'input-table' === d &&
                            'multiple' in t &&
                            void 0 !== e.default)
                        ) {
                          var n,
                            o = e.default;
                          t.default = e.multiple
                            ? '' === o
                              ? []
                              : [o]
                            : null !== (n = o[0]) && void 0 !== n
                              ? n
                              : '';
                        }
                        if (!Object.keys(t).length) return;
                        s(r, a, t);
                      }
                    },
                  }),
                );
              }),
              n
            );
          })(i.PureComponent),
          oe = (0, u.inject)(function (e) {
            return { schemaStore: e.schemaStore };
          })((0, u.observer)(ae)),
          ie = (n(584), h.Select.Option),
          le = (function (e) {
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
                    r = n.props,
                    a = r.indexRoute,
                    o = r.jsonKey,
                    i = r.targetJsonSchema;
                  g(i.type) !== g(e) && t(a, o, x.getDefaultSchema(e), i);
                }),
                (n.handleJsonKeyChange = function (e) {
                  var t = n.props.schemaStore || {},
                    r = t.editJsonKey,
                    a = t.isExitJsonKey,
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
                    (a(l, o)
                      ? h.message.warning('当前key已存在，请换一个吧。')
                      : r(l, o));
                }),
                (n.handleTitleChange = function (e) {
                  var t,
                    r = (n.props.schemaStore || {}).editSchemaData,
                    a = e.target.value,
                    o = n.props,
                    i = o.indexRoute,
                    l = o.jsonKey;
                  (null !== (t = o.targetJsonSchema.title) && void 0 !== t
                    ? t
                    : '') !== a && r(i, l, { title: a });
                }),
                (n.getAllTypeList = function () {
                  return x.getAllTypes();
                }),
                (n.onAddBtnEvent = function () {
                  var e = n.props.schemaStore || {},
                    t = e.addChildJson,
                    r = e.addNextJsonData,
                    a = n.props,
                    o = a.indexRoute,
                    i = a.targetJsonSchema,
                    l = null == i ? void 0 : i.type,
                    s = l ? x.get(l) : void 0;
                  null != s && s.isContainer ? t(o) : r(o);
                }),
                (n.onCopyBtnEvent = function () {
                  if (!n.props.schemaStore.lockStatus) {
                    var e = n.props,
                      t = e.indexRoute,
                      r = e.targetJsonSchema,
                      a = e.jsonKey,
                      o = n.props.schemaStore || {},
                      i = o.indexRoute2keyRoute,
                      l = o.insertJsonData,
                      s = o.getNewJsonKeyIndex,
                      d = o.jsonSchema,
                      u = (0, c.objClone)(r),
                      p = (0, c.getParentIndexRoute)(t),
                      m = s((0, c.getSchemaByIndexRoute)(p, d), a),
                      h = r.type;
                    (b(i(p) + '-' + m + '-' + h, i(t)), l(t, m, u));
                  }
                }),
                (n.onDeleteBtnEvent = function (e) {
                  var t,
                    r = e.currentTarget.closest('.json-schema-container'),
                    a = Array.from(
                      null !==
                        (t =
                          null == r
                            ? void 0
                            : r.querySelectorAll('button.delete-operate')) &&
                        void 0 !== t
                        ? t
                        : [],
                    ).indexOf(e.currentTarget);
                  requestAnimationFrame(function () {
                    var e,
                      t,
                      n =
                        null == r
                          ? void 0
                          : r.querySelectorAll('button.delete-operate');
                    null ===
                      (e =
                        null !==
                          (t =
                            null == n
                              ? void 0
                              : n[Math.min(a, n.length - 1)]) && void 0 !== t
                          ? t
                          : null == r
                            ? void 0
                            : r.querySelector('button')) ||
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
                  r = this.props.schemaStore,
                  a = r.jsonSchema,
                  o = r.lockStatus,
                  l = this.props,
                  s = (l.parentType, l.indexRoute),
                  d = l.jsonKey,
                  u = l.nodeKey,
                  p = l.targetJsonSchema,
                  m = this.state.showAdvanceConfig,
                  y = s ? (0, c.getParentIndexRoute)(s) : '',
                  f = y ? (0, c.getSchemaByIndexRoute)(y, a) : {},
                  v = null === (e = f && f.isContainer) || void 0 === e || e,
                  b = null == p ? void 0 : p.type,
                  S = b ? x.get(b) : void 0,
                  O = (null == S ? void 0 : S.isFixed) || !1,
                  E =
                    (null == S || S.readOnly,
                    void 0 !== this.props.keyIsFixed
                      ? this.props.keyIsFixed
                      : void 0 !== (null == S ? void 0 : S.keyIsFixed)
                        ? S.keyIsFixed
                        : !v || O),
                  j =
                    void 0 !== this.props.typeIsFixed
                      ? this.props.typeIsFixed
                      : void 0 !== (null == S ? void 0 : S.typeIsFixed)
                        ? S.typeIsFixed
                        : O,
                  C =
                    void 0 !== this.props.titleIsFixed
                      ? this.props.titleIsFixed
                      : void 0 !== (null == S ? void 0 : S.titleIsFixed)
                        ? S.titleIsFixed
                        : O,
                  R =
                    void 0 !== this.props.hideOperaBtn
                      ? this.props.hideOperaBtn
                      : void 0 !== (null == S ? void 0 : S.hideOperaBtn)
                        ? S.hideOperaBtn
                        : !v,
                  k =
                    void 0 !== this.props.showAdvanceBtn
                      ? this.props.showAdvanceBtn
                      : void 0 === (null == S ? void 0 : S.showAdvanceBtn) ||
                        S.showAdvanceBtn,
                  N = this.getAllTypeList(),
                  I =
                    null !== (t = null == S ? void 0 : S.isContainer) &&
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
                          h.Select,
                          {
                            showSearch: !0,
                            value: S ? g(b) : b,
                            style: { width: 150 },
                            onChange: this.handleTypeChange,
                            disabled: o || j,
                            filterOption: function (e, t) {
                              return !!(
                                (t && t.value.includes(g(e))) ||
                                (t.children && t.children.indexOf(e) > -1)
                              );
                            },
                          },
                          N.map(function (e) {
                            var t;
                            return i.createElement(
                              ie,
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
                            !O &&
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
                                  i.createElement(K.CloseOutlined, {
                                    'aria-hidden': 'true',
                                  }),
                                ),
                              ),
                            i.createElement(
                              h.Tooltip,
                              { title: I ? '新增子元素' : '新增同级元素' },
                              i.createElement(
                                'button',
                                {
                                  type: 'button',
                                  className: 'je-tree-action operate-btn',
                                  'aria-label':
                                    '新增字段 ' + (d || p.title || '字段'),
                                  onClick: this.onAddBtnEvent,
                                },
                                i.createElement(K.PlusOutlined, {
                                  'aria-hidden': 'true',
                                }),
                              ),
                            ),
                            I &&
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
                                  i.createElement(K.SortAscendingOutlined, {
                                    'aria-hidden': 'true',
                                  }),
                                ),
                              ),
                            !O &&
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
                                    i.createElement(K.CopyOutlined, {
                                      'aria-hidden': 'true',
                                    }),
                                  ),
                                ),
                                i.createElement(
                                  h.Tooltip,
                                  { title: '按住进行拖拽' },
                                  i.createElement(K.DragOutlined, {
                                    className: 'operate-btn drag-btn',
                                  }),
                                ),
                              ),
                          ),
                        k &&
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
                              i.createElement(K.SettingOutlined, {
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
                          i.createElement(oe, {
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
          se = (0, u.inject)(function (e) {
            return { schemaStore: e.schemaStore };
          })((0, u.observer)(le)),
          de = h.Tree.TreeNode,
          ue = function (e) {
            return l().createElement(se, t()({}, e));
          },
          pe = function (e) {
            var t = e.jsonKey,
              n = e.indexRoute,
              r = e.nodeKey,
              a = e.targetJsonSchema.type;
            return l().createElement(de, {
              className: a + '-schema schema-item-form',
              id: r,
              key: r,
              'data-indexRoute': n,
              'data-jsonKey': t,
              title: ue(e),
            });
          },
          ce = function (e) {
            var t = e.targetJsonSchema,
              n = t.type,
              r = x.get(n);
            return r && r.renderer
              ? r.renderer(e)
              : t.properties && Object.keys(t.properties).length > 0
                ? fe(e)
                : pe(e);
          },
          me = [
            'propertyOrder',
            'properties',
            'parentIndexRoute',
            'parentNodeKey',
            'parentType',
            'isOnlyShowChild',
          ],
          he = h.Tree.TreeNode,
          ye = function (e) {
            return l().createElement(se, t()({}, e));
          },
          fe = function (e) {
            var n,
              r,
              a,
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
              f = x.get(y),
              v = null == f ? void 0 : f.isFixed,
              b =
                ((r = (n = t()({}, e, {
                  propertyOrder: m.propertyOrder,
                  properties: m.properties,
                  parentIndexRoute: p,
                  parentNodeKey: c,
                  parentType: y,
                  isOnlyShowChild: h,
                })).propertyOrder),
                (a = n.properties),
                (o = n.parentIndexRoute),
                (i = n.parentNodeKey),
                (s = n.parentType),
                n.isOnlyShowChild,
                (d = B()(n, me)),
                r.map(function (e, n) {
                  var r = o ? o + '-' + n : '' + n,
                    l = e,
                    u = a[l],
                    p = u.type,
                    c = (i ? i + '-' : '') + p + '-' + l;
                  return ce(
                    t()({}, d, {
                      parentType: s,
                      jsonKey: l,
                      indexRoute: r,
                      key: c,
                      nodeKey: c,
                      targetJsonSchema: u,
                    }),
                  );
                })),
              g = l().createElement(
                he,
                {
                  className: y + '-schema schema-item-form',
                  id: c,
                  key: c,
                  'data-indexRoute': p,
                  'data-jsonKey': u,
                  disabled: v,
                  title: ye(t()({}, e)),
                },
                b,
              );
            return h ? b : g;
          },
          ve = require('react-ace'),
          be = n.n(ve);
        function ge(e) {
          return JSON.stringify(void 0 === e ? {} : e, null, 2);
        }
        (require('ace-builds/src-noconflict/mode-json'),
          require('ace-builds/src-noconflict/theme-solarized_light'),
          require('ace-builds/src-noconflict/theme-monokai'),
          n(40));
        var Se = (function (e) {
          function n() {
            for (
              var t, n = arguments.length, r = new Array(n), a = 0;
              a < n;
              a++
            )
              r[a] = arguments[a];
            return (
              ((t = e.call.apply(e, [this].concat(r)) || this).state = {
                draft: ge(t.props.jsonData),
                error: '',
              }),
              (t.timer = void 0),
              (t.pending = void 0),
              (t.emitted = void 0),
              (t.hasEmitted = !1),
              (t.flush = function (e) {
                var n, r;
                (void 0 === e && (e = !0), clearTimeout(t.timer));
                var a = t.pending;
                if (((t.pending = void 0), void 0 !== a && !t.props.readOnly)) {
                  var o;
                  try {
                    o = JSON.parse(a);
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
                        return !!x.get(e);
                      });
                      if (l) throw new Error(l);
                    }
                  } catch (l) {
                    return void (e && t.setState({ error: l.message }));
                  }
                  ((t.emitted = o),
                    (t.hasEmitted = !0),
                    e && t.setState({ error: '' }),
                    null === (n = (r = t.props).onChange) ||
                      void 0 === n ||
                      n.call(r, o));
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
          var r = n.prototype;
          return (
            (r.componentDidUpdate = function (e) {
              if (
                !v()(e.jsonData, this.props.jsonData) ||
                e.readOnly !== this.props.readOnly
              ) {
                var n = this.props.jsonData,
                  r =
                    this.props.root &&
                    n &&
                    this.emitted &&
                    'object' == typeof this.emitted
                      ? t()({}, this.emitted, {
                          lastUpdateTime: n.lastUpdateTime,
                        })
                      : this.emitted;
                (!this.props.readOnly && this.hasEmitted && v()(n, r)) ||
                  (clearTimeout(this.timer),
                  (this.pending = void 0),
                  (this.hasEmitted = !1),
                  this.setState({ draft: ge(n), error: '' }));
              }
            }),
            (r.componentWillUnmount = function () {
              this.flush(!1);
            }),
            (r.render = function () {
              var e = this,
                t = this.props,
                n = t.readOnly,
                r = t.maxLines,
                a = this.state,
                o = a.error,
                l = a.draft;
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
                i.createElement(be(), {
                  key: 'json_area_ace',
                  value: l,
                  className: 'json-view-ace',
                  mode: 'json',
                  theme: this.context.darkMode ? 'monokai' : 'solarized_light',
                  name: 'JSON_CODE_EDIT',
                  fontSize: 14,
                  showPrintMargin: !0,
                  showGutter: !0,
                  highlightActiveLine: !0,
                  readOnly: n,
                  minLines: 5,
                  maxLines: r || 10,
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
        })(i.PureComponent);
        Se.contextType = ee;
        var xe = Se,
          Oe =
            (n(23),
            (function (e) {
              function n(t) {
                var n;
                (((n = e.call(this, t) || this).revision = 0),
                  (n.onDragStart = function (e) {
                    var t,
                      r = e.node,
                      a =
                        null !== (t = r.indexRoute) && void 0 !== t
                          ? t
                          : r['data-indexRoute'],
                      o = (0, c.getSchemaByIndexRoute)(
                        a,
                        n.props.schemaStore.jsonSchema,
                      );
                    if (o) {
                      var i = x.get(o.type);
                      null != i &&
                        i.isFixed &&
                        h.message.warning('当前元素不支持拖拽哦。');
                    }
                  }),
                  (n.onDrop = function (e) {
                    var t,
                      r,
                      a,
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
                            null !== (r = s.indexRoute) && void 0 !== r
                              ? r
                              : s['data-indexRoute']) && void 0 !== t
                          ? t
                          : '',
                      ),
                      v = String(
                        null !==
                          (a =
                            null !== (o = d.indexRoute) && void 0 !== o
                              ? o
                              : d['data-indexRoute']) && void 0 !== a
                          ? a
                          : '',
                      );
                    if (f && v && f !== v && !v.startsWith(f + '-')) {
                      var g =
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
                        O = S && y((0, c.getParentIndexRoute)(v)),
                        E = s.jsonKey || s['data-jsonKey'],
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
                      h(f, v, Boolean(g)) &&
                        S &&
                        b(
                          O + '-' + E + '-' + j,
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
                        e.propertyOrder.map(function (n, r) {
                          var a = n,
                            o = e.properties[a].type + '-' + a;
                          t.push(o);
                        }),
                      t
                    );
                  }));
                var r = t.schemaStore,
                  a = r.initJSONSchemaData,
                  o = r.initOnChange;
                return (
                  (0, r.setLockStatus)(t.lockStatus),
                  t.data && a(t.data),
                  t.onChange && o(t.onChange),
                  n
                );
              }
              o()(n, e);
              var r = n.prototype;
              return (
                (r.componentWillReceiveProps = function (e) {
                  var t = this.props.schemaStore,
                    n = t.initJSONSchemaData,
                    r = t.initOnChange,
                    a = t.setLockStatus;
                  ((v()(e.data, this.props.data) &&
                    !e.lockStatus &&
                    !0 !== e.jsonViewReadOnly) ||
                    this.revision++,
                    e.lockStatus !== this.props.lockStatus && a(e.lockStatus),
                    v()(e.data, this.props.data) || n(e.data),
                    v()(e.onChange, this.props.onChange) || r(e.onChange));
                }),
                (r.render = function () {
                  var e,
                    n,
                    r,
                    a,
                    o,
                    l = this,
                    s = this.revision,
                    d = this.props,
                    u = d.jsonView,
                    p = d.jsonViewReadOnly,
                    m = this.props.schemaStore,
                    y = m.jsonSchema,
                    f = m.schemaChange,
                    v = m.lockStatus,
                    b = (0, c.isEmptySchema)(y),
                    g = y.type;
                  return i.createElement(
                    te,
                    {
                      className: 'json-schema-container',
                      darkMode:
                        null !== (e = this.props.darkMode) && void 0 !== e
                          ? e
                          : null === (n = this.props.options) || void 0 === n
                            ? void 0
                            : n.darkMode,
                      theme:
                        null !== (r = this.props.theme) && void 0 !== r
                          ? r
                          : null === (a = this.props.options) || void 0 === a
                            ? void 0
                            : a.theme,
                    },
                    !u &&
                      'object' === g &&
                      !(
                        null !== (o = y.propertyOrder) &&
                        void 0 !== o &&
                        o.length
                      ) &&
                      !v &&
                      i.createElement(
                        h.Button,
                        {
                          icon: i.createElement(K.PlusOutlined, null),
                          onClick: function () {
                            return l.props.schemaStore.addChildJson('');
                          },
                        },
                        '新增字段',
                      ),
                    !b &&
                      !u &&
                      i.createElement(
                        i.Fragment,
                        null,
                        i.createElement(
                          h.Tree,
                          {
                            draggable: !v,
                            selectable: !1,
                            onDragStart: this.onDragStart,
                            onDrop: this.onDrop,
                            defaultExpandedKeys:
                              'object' !== g || b
                                ? []
                                : this.catchExpandedKeys(y),
                          },
                          'object' === g &&
                            fe(
                              t()({}, this.props, {
                                parentType: '',
                                jsonKey: '',
                                indexRoute: '',
                                nodeKey: '',
                                targetJsonSchema: y,
                                isOnlyShowChild: !0,
                              }),
                            ),
                          'object' !== g &&
                            ce(
                              t()({}, this.props, {
                                parentType: '',
                                jsonKey: '',
                                indexRoute: '',
                                nodeKey: 'first-schema',
                                targetJsonSchema: y,
                                key: 'schema',
                                isFirstSchema: !0,
                              }),
                            ),
                        ),
                      ),
                    !b &&
                      u &&
                      i.createElement(xe, {
                        root: !0,
                        kind: 'schema',
                        jsonData: this.props.schemaStore.JSONSchemaObj,
                        readOnly: v || null == p || p,
                        maxLines: 25,
                        onChange: function (e) {
                          s === l.revision && f(e);
                        },
                      }),
                    b &&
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
          Ee = (0, u.inject)(function (e) {
            return { schemaStore: e.schemaStore };
          })((0, u.observer)(Oe)),
          je = {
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
            renderer: pe,
            propsSchema: k(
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
        (x.register(je),
          x.register({
            type: 'input-formula',
            label: '公式编辑器',
            isContainer: !1,
            defaultSchema: c.TypeDataList['input-formula'],
            renderer: pe,
            propsSchema: k({
              readOnly: R.readOnly,
              isRequired: R.isRequired,
              default: { type: 'input-formula', title: '默认公式' },
              placeholder: { type: 'input', title: '输入提示' },
            }),
          }));
        var Ce = {
          type: 'boolean',
          label: 'Boolean/开关',
          isContainer: !1,
          defaultSchema: {
            type: 'boolean',
            title: '布尔值',
            default: !1,
            description: '',
          },
          renderer: pe,
          propsSchema: k({
            readOnly: R.readOnly,
            isRequired: R.isRequired,
            default: { type: 'boolean', title: '默认值' },
          }),
        };
        x.register(Ce);
        var Re = {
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
          renderer: pe,
          propsSchema: k({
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
        x.register(Re);
        var ke = {
          type: 'color',
          label: '颜色数值',
          isContainer: !1,
          defaultSchema: {
            type: 'color',
            title: '颜色color',
            default: '#ffffff',
            description: '',
          },
          renderer: pe,
          propsSchema: k({
            readOnly: R.readOnly,
            isRequired: R.isRequired,
            default: { type: 'color', title: '默认颜色值' },
          }),
        };
        x.register(ke);
        var Ne = {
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
          renderer: pe,
          propsSchema: k({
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
        x.register(Ne);
        var Ie = {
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
          renderer: pe,
          propsSchema: k({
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
        x.register(Ie);
        var _e = {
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
          renderer: pe,
          propsSchema: k({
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
        x.register(_e);
        var Te = function (e) {
            return (
              void 0 === e && (e = 'textarea'),
              k({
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
          we = {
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
            renderer: pe,
            propsSchema: Te('json'),
          },
          Ke = {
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
            renderer: pe,
            propsSchema: Te('codearea'),
          },
          Ae = {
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
            renderer: pe,
            propsSchema: Te('htmlarea'),
          };
        x.registerAll([we, Ke, Ae]);
        var Be = function (e) {
            return (
              void 0 === e && (e = 'date'),
              k({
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
          Je = {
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
            renderer: pe,
            propsSchema: Be(),
          },
          qe = {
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
            renderer: pe,
            propsSchema: Be('date-time'),
          },
          Pe = {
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
            renderer: pe,
            propsSchema: Be('time'),
          };
        x.registerAll([Je, qe, Pe]);
        var De = {
          type: 'input-image',
          label: '图片上传',
          isContainer: !1,
          defaultSchema: {
            type: 'input-image',
            title: '图片地址',
            default: '',
            description: '',
          },
          renderer: pe,
          propsSchema: k({
            readOnly: R.readOnly,
            isRequired: R.isRequired,
            default: {
              type: 'input',
              title: '默认图片URL',
              placeholder: '请输入默认图片地址',
            },
          }),
        };
        (x.register(De), n(806));
        var Fe = (function (e) {
            function t(t) {
              var n;
              return (
                ((n = e.call(this, t) || this).handleLabelChange = function (
                  e,
                ) {
                  var t = n.props.schemaStore || {},
                    r = t.isExitOptionLabel,
                    a = t.updateOptionLabel,
                    o = e.target.value,
                    i = n.props,
                    l = i.indexRoute,
                    s = i.optionIndex;
                  o !== i.optionLabel &&
                    (r(l, o)
                      ? h.message.warning(
                          '对不起，存在相同的Label值，请重新设置。',
                        )
                      : a(l, s, o));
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
                    r = t.indexRoute,
                    a = t.optionIndex,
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
                      i.updateOptionValue(r, a, d);
                    } catch (t) {
                      ((e.target.value = n.optionText(o)),
                        h.message.warning('请输入有效的 ' + s + ' 值'));
                    }
                  }
                }),
                (n.changeValueType = function (e) {
                  var t = n.props,
                    r = t.indexRoute,
                    a = t.optionIndex,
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
                  i.updateOptionValue(r, a, s);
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
                    r = e.optionIndex;
                  e.schemaStore.deleteOptionItem(t, r);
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
                  r = t.optionValue,
                  a = this.optionText(r);
                return i.createElement(
                  'div',
                  { className: 'option-schema-box', id: n },
                  i.createElement(
                    'div',
                    { className: 'key-input-item' },
                    i.createElement(h.Input, {
                      key: this.optionType(r) + a,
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
                      {
                        value: this.optionType(r),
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
                      i.createElement(K.CloseOutlined, {
                        'aria-label': '删除选项',
                        className: 'operate-btn delete-operate',
                        onClick: this.onDeleteBtnEvent,
                      }),
                    ),
                    i.createElement(
                      h.Tooltip,
                      { title: '新增可选项' },
                      i.createElement(K.PlusOutlined, {
                        'aria-label': '新增可选项',
                        className: 'operate-btn',
                        onClick: this.onAddBtnEvent,
                      }),
                    ),
                    !e &&
                      i.createElement(
                        h.Tooltip,
                        { title: '复制' },
                        i.createElement(K.CopyOutlined, {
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
          Le = (0, u.inject)(function (e) {
            return { schemaStore: e.schemaStore };
          })((0, u.observer)(Fe)),
          Me = h.Tree.TreeNode,
          Ve = function (e) {
            var n = e.indexRoute,
              r = e.nodeKey,
              a = e.targetJsonSchema,
              o = e.schemaStore,
              i = a.type,
              s = a.options;
            return null == s || Array.isArray(s)
              ? null != s && s.length
                ? s.map(function (a, o) {
                    var s = a.label,
                      d = '' + r + i + '-' + s;
                    return l().createElement(Me, {
                      className: 'enum-item-schema schema-item-form',
                      id: d,
                      key: d,
                      'data-indexRoute': n,
                      disabled: !0,
                      title: l().createElement(
                        Le,
                        t()({}, e, {
                          optionIndex: o,
                          optionLabel: s,
                          optionValue: a.value,
                          optionNodeKey: d,
                        }),
                      ),
                    });
                  })
                : l().createElement(Me, {
                    key: r + '-empty-options',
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
          Ge = function (e) {
            var n,
              r = e.jsonKey,
              a = e.indexRoute,
              o = e.nodeKey,
              i = e.targetJsonSchema.type;
            return l().createElement(
              Me,
              {
                className: i + '-schema schema-item-form',
                id: o,
                key: o,
                'data-indexRoute': a || '0',
                'data-jsonKey': r,
                title: ((n = t()({}, e)), l().createElement(se, t()({}, n))),
              },
              Ve(e),
            );
          },
          Ue = {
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
            renderer: Ge,
            propsSchema: k({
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
        x.register(Ue);
        var ze = {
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
          renderer: Ge,
          propsSchema: k({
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
        (x.register(ze),
          O({
            type: 'input-table',
            label: '表格选择',
            isContainer: !1,
            defaultSchema: c.TypeDataList['input-table'],
            propsSchema: k({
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
        var We = {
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
          renderer: pe,
          propsSchema: k({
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
        x.register(We);
        var Xe = {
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
          renderer: Ge,
          propsSchema: k({
            readOnly: R.readOnly,
            isRequired: R.isRequired,
            default: {
              type: 'json',
              title: '默认值',
              description: '默认选中的选项值数组，格式为 ["value1", "value2"]',
            },
          }),
        };
        (x.register(Xe), n(165));
        var He = h.Select.Option,
          $e = (function (e) {
            function t(t) {
              var n;
              return (
                ((n = e.call(this, t) || this).typeChange = function (e) {
                  var t = (n.props.schemaStore || {}).editSchemaData,
                    r = n.props,
                    a = r.indexRoute,
                    o = r.jsonKey;
                  r.targetJsonSchema.default !== e &&
                    t(a || '', o, { default: e });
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
                  r = n.type,
                  a = Array.isArray(n.options) ? n.options : [];
                return i.createElement(
                  'div',
                  { className: 'typeSelect-schema-box', id: t },
                  i.createElement(
                    'div',
                    { className: 'key-input-item' },
                    i.createElement(
                      h.Select,
                      { defaultValue: n.default, onChange: this.typeChange },
                      a.map(function (e, t) {
                        return i.createElement(
                          He,
                          { key: t, value: e.value },
                          e.label,
                        );
                      }),
                    ),
                  ),
                  i.createElement(
                    'div',
                    { className: 'type-select-item' },
                    i.createElement(
                      h.Select,
                      { defaultValue: r, style: { width: 120 }, disabled: !0 },
                      i.createElement(He, { key: r, value: r }, r),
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
          Ze = (0, u.inject)(function (e) {
            return { schemaStore: e.schemaStore };
          })((0, u.observer)($e)),
          Ye = h.Tree.TreeNode,
          Qe = function (e) {
            return l().createElement(se, t()({}, e));
          },
          et = {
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
                r = e.jsonKey,
                a = e.indexRoute,
                o = e.nodeKey,
                i = e.targetJsonSchema,
                s = i.type,
                d = i.propertyOrder[0],
                u = i.properties[d];
              return l().createElement(
                Ye,
                {
                  className: s + '-schema schema-item-form',
                  id: o,
                  key: o,
                  'data-indexRoute': a,
                  'data-jsonKey': r,
                  title: Qe(t()({}, e)),
                },
                l().createElement(Ye, {
                  className: 'quantity-unit-item-schema schema-item-form',
                  id: o + '-' + d,
                  key: o + '-' + d,
                  'data-indexRoute': a ? a + '-0' : '0',
                  'data-jsonKey': d,
                  disabled: !0,
                  title: Qe(
                    t()({}, e, {
                      indexRoute: a ? a + '-0' : '0',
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
                l().createElement(Ye, {
                  className: 'quantity-typeSelect-item-schema schema-item-form',
                  id: o + '-quantity',
                  key: o + '-quantity',
                  'data-indexRoute': a ? a + '-1' : '1',
                  'data-jsonKey': 'quantity',
                  disabled: !0,
                  title:
                    ((n = t()({}, e, {
                      indexRoute: a ? a + '-1' : '1',
                      jsonKey: 'quantity',
                      targetJsonSchema: i.properties.quantity,
                      parentType: s,
                      nodeKey: o + '-quantity',
                    })),
                    l().createElement(Ze, t()({}, n))),
                }),
              );
            },
            propsSchema: k({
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
        x.register(et);
        var tt = {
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
          propsSchema: k({
            autoComplete: {
              type: 'boolean',
              title: '开启可选项',
              description: '开启后支持添加可选项，并支持 autoComplete',
            },
          }),
          renderer: fe,
        };
        x.register(tt);
        var nt = {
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
          propsSchema: k({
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
          renderer: fe,
        };
        x.register(nt);
        var rt = h.Tree.TreeNode,
          at = function (e) {
            return l().createElement(se, t()({}, e));
          },
          ot = {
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
            propsSchema: k({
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
                r = e.indexRoute,
                a = e.nodeKey,
                o = e.targetJsonSchema,
                i = o.type,
                s = r ? r + '-0' : '0',
                d = 'items',
                u = a ? a + '-' + d : d,
                p = o[d] || {};
              return l().createElement(
                rt,
                {
                  className: i + '-schema schema-item-form',
                  id: a,
                  key: a,
                  'data-indexRoute': r,
                  'data-jsonKey': n,
                  title: at(t()({}, e)),
                },
                (function (e) {
                  var n = e.parentType,
                    r = e.jsonKey,
                    a = e.indexRoute,
                    o = e.nodeKey,
                    i = e.targetJsonSchema;
                  return l().createElement(
                    rt,
                    {
                      className: 'array-item-schema schema-item-form',
                      id: o,
                      key: o,
                      'data-jsonKey': r,
                      disabled: !0,
                      title: at(
                        t()({}, e, {
                          indexRoute: a,
                          jsonKey: r,
                          targetJsonSchema: i,
                          parentType: n,
                          nodeKey: o,
                          isFixed: !0,
                          typeIsFixed: !1,
                        }),
                      ),
                    },
                    E.has(i.type) && Ve(e),
                    'object' === i.type &&
                      (function (e) {
                        var n = e.propertyOrder,
                          r = e.properties,
                          a = e.parentIndexRoute,
                          o = e.parentNodeKey,
                          i = e.parentType;
                        return n.map(function (n, l) {
                          var s = a ? a + '-' + l : '' + l,
                            d = n,
                            u = r[d],
                            p = u.type,
                            c = (o ? o + '-' : '') + p + '-' + d;
                          return ce(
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
                          parentIndexRoute: a,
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
        x.register(ot);
        var it = h.Tree.TreeNode,
          lt = {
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
            propsSchema: k(),
            renderer: function (e) {
              var n = e.jsonKey,
                r = e.indexRoute,
                a = e.nodeKey,
                o = e.targetJsonSchema,
                i = o.type,
                s = o.properties.url || {},
                d = o.properties.method || {},
                u = o.properties.headers || {},
                p = o.properties.data || {};
              return l().createElement(
                it,
                {
                  className: i + '-schema schema-item-form',
                  id: a,
                  key: a,
                  'data-indexRoute': r,
                  'data-jsonKey': n,
                  title: l().createElement(se, t()({}, e)),
                },
                l().createElement(it, {
                  className: 'api-url-item-schema schema-item-form',
                  id: a + '-url',
                  key: a + '-url',
                  'data-indexRoute': r ? r + '-0' : '0',
                  'data-jsonKey': 'url',
                  title: l().createElement(
                    se,
                    t()({}, e, {
                      indexRoute: r ? r + '-0' : '0',
                      jsonKey: 'url',
                      targetJsonSchema: s,
                      parentType: i,
                      nodeKey: a + '-url',
                      hideOperaBtn: !0,
                      keyIsFixed: !0,
                      typeIsFixed: !0,
                    }),
                  ),
                }),
                l().createElement(it, {
                  className: 'api-method-item-schema schema-item-form',
                  id: a + '-method',
                  key: a + '-method',
                  'data-indexRoute': r ? r + '-1' : '1',
                  title: l().createElement(
                    se,
                    t()({}, e, {
                      indexRoute: r ? r + '-1' : '1',
                      jsonKey: 'method',
                      targetJsonSchema: d,
                      parentType: i,
                      nodeKey: a + '-method',
                      hideOperaBtn: !0,
                      keyIsFixed: !0,
                      typeIsFixed: !0,
                    }),
                  ),
                }),
                l().createElement(it, {
                  className: 'api-headers-item-schema schema-item-form',
                  id: a + '-headers',
                  key: a + '-headers',
                  'data-indexRoute': r ? r + '-2' : '2',
                  'data-jsonKey': 'headers',
                  title: l().createElement(
                    se,
                    t()({}, e, {
                      indexRoute: r ? r + '-2' : '2',
                      jsonKey: 'headers',
                      targetJsonSchema: u,
                      parentType: i,
                      nodeKey: a + '-headers',
                      hideOperaBtn: !0,
                      keyIsFixed: !0,
                      typeIsFixed: !0,
                    }),
                  ),
                }),
                l().createElement(it, {
                  className: 'api-data-item-schema schema-item-form',
                  id: a + '-data',
                  key: a + '-data',
                  'data-indexRoute': r ? r + '-3' : '3',
                  'data-jsonKey': 'data',
                  title: l().createElement(
                    se,
                    t()({}, e, {
                      indexRoute: r ? r + '-3' : '3',
                      jsonKey: 'data',
                      targetJsonSchema: p,
                      parentType: i,
                      nodeKey: a + '-data',
                      hideOperaBtn: !0,
                      keyIsFixed: !0,
                      typeIsFixed: !0,
                    }),
                  ),
                }),
              );
            },
          };
        x.register(lt);
        var st = {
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
          renderer: Ge,
          propsSchema: k({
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
        x.register(st);
        var dt = {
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
          renderer: pe,
          propsSchema: k({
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
        (x.register(dt),
          O({
            type: 'date-range',
            label: '日期范围',
            isContainer: !1,
            defaultSchema: c.TypeDataList['date-range'],
            propsSchema: k({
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
          O({
            type: 'slider',
            label: '数值滑块',
            isContainer: !1,
            defaultSchema: c.TypeDataList.slider,
            propsSchema: k({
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
            propsSchema: k({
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
            propsSchema: k({
              readOnly: R.readOnly,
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
            propsSchema: k({
              readOnly: R.readOnly,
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
            propsSchema: k({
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
          O({
            type: 'border-radius',
            label: '圆角样式',
            isContainer: !1,
            defaultSchema: {
              type: 'border-radius',
              title: '圆角样式',
              default: 0,
            },
            propsSchema: k({
              readOnly: R.readOnly,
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
            propsSchema: k({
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
          }),
          n(342));
        var ut = (function (e) {
          function n(t) {
            var n;
            return (
              ((n = e.call(this, t) || this).state = {
                schemaStore: new w.schemaStore(),
              }),
              n
            );
          }
          return (
            o()(n, e),
            (n.prototype.render = function () {
              var e = this.props.element,
                n = this.state.schemaStore,
                r = i.createElement(
                  u.Provider,
                  { schemaStore: n },
                  i.createElement(Ee, t()({}, this.props)),
                );
              return e ? d().createPortal(r, e) : r;
            }),
            n
          );
        })(i.PureComponent);
      })(),
      r
    );
  })();
});
