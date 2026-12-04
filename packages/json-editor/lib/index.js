/*! For license information please see index.js.LICENSE.txt */
!(function (e, t) {
  'object' == typeof exports && 'object' == typeof module
    ? (module.exports = t())
    : 'function' == typeof define && define.amd
      ? define([], t)
      : 'object' == typeof exports
        ? (exports.JSONEditor = t())
        : (e.JSONEditor = t());
})(this, function () {
  return (function () {
    var __webpack_modules__ = {
        881: function (e, t, n) {
          'use strict';
          n.d(t, {
            x: function () {
              return o;
            },
          });
          var a = n(3037);
          function o(e) {
            var t;
            if (
              !1 !==
              (null === (t = this.props.jsonStore) ||
              void 0 === t ||
              null === (t = t.options) ||
              void 0 === t
                ? void 0
                : t.cache)
            ) {
              var n = this.props.targetJsonSchema,
                o = this.props.jsonStore || {},
                l = o.editorKey,
                r = void 0 === l ? 'json-editor' : l,
                i = o.lastUpdateTime,
                s = void 0 === i ? 0 : i,
                c = o.getJSONDataByKeyRoute,
                u = o.getInitJsonDataByKeyRoute,
                p = o.updateFormValueData,
                d = n.type,
                m = e || this.props.keyRoute,
                y = (0, a.TA)(r + '-' + m + '-' + d);
              if (y && void 0 !== y.value && null !== y.value)
                if (y.timestamp > s) {
                  var h = c(m);
                  JSON.stringify(h) !== JSON.stringify(y.value) &&
                    p(m, y.value);
                } else {
                  var S = c(m);
                  (null == S && (S = u(m)), null == S && p(m, y.value));
                }
            }
          }
        },
        4940: function (
          __unused_webpack_module,
          __webpack_exports__,
          __webpack_require__,
        ) {
          'use strict';
          var _babel_runtime_helpers_inheritsLoose__WEBPACK_IMPORTED_MODULE_0__ =
              __webpack_require__(5820),
            _babel_runtime_helpers_inheritsLoose__WEBPACK_IMPORTED_MODULE_0___default =
              __webpack_require__.n(
                _babel_runtime_helpers_inheritsLoose__WEBPACK_IMPORTED_MODULE_0__,
              ),
            react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(2015),
            mobx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7222),
            antd__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(6375),
            react_ace__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(2813),
            react_ace__WEBPACK_IMPORTED_MODULE_4___default =
              __webpack_require__.n(react_ace__WEBPACK_IMPORTED_MODULE_4__),
            _ant_design_icons__WEBPACK_IMPORTED_MODULE_5__ =
              __webpack_require__(2347),
            _wibetter_json_utils__WEBPACK_IMPORTED_MODULE_6__ =
              __webpack_require__(5085),
            ace_builds_src_noconflict_mode_javascript__WEBPACK_IMPORTED_MODULE_7__ =
              __webpack_require__(8426),
            ace_builds_src_noconflict_theme_monokai__WEBPACK_IMPORTED_MODULE_8__ =
              __webpack_require__(6953),
            $utils_typeof__WEBPACK_IMPORTED_MODULE_9__ =
              __webpack_require__(3991),
            $mixins_index__WEBPACK_IMPORTED_MODULE_10__ =
              __webpack_require__(881),
            $utils_index__WEBPACK_IMPORTED_MODULE_11__ =
              __webpack_require__(3037),
            CodeAreaFormSchema = (function (_React$PureComponent) {
              function CodeAreaFormSchema(e) {
                var t;
                return (
                  ((t =
                    _React$PureComponent.call(this, e) ||
                    this).handleValueChange = function (e) {
                    var n = t.props,
                      a = n.keyRoute,
                      o = (n.jsonStore || {}).updateFormValueData;
                    o && a && o(a, e);
                  }),
                  (t.state = { isShowWarn: !1, warnText: '' }),
                  (t.handleValueChange = t.handleValueChange.bind(t)),
                  t
                );
              }
              _babel_runtime_helpers_inheritsLoose__WEBPACK_IMPORTED_MODULE_0___default()(
                CodeAreaFormSchema,
                _React$PureComponent,
              );
              var _proto = CodeAreaFormSchema.prototype;
              return (
                (_proto.componentWillMount = function () {
                  $mixins_index__WEBPACK_IMPORTED_MODULE_10__.x.call(this);
                }),
                (_proto.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    $mixins_index__WEBPACK_IMPORTED_MODULE_10__.x.call(
                      this,
                      e.keyRoute,
                    );
                }),
                (_proto.render = function render() {
                  var _this2 = this,
                    _this$props2 = this.props,
                    schemaStore = _this$props2.schemaStore,
                    jsonStore = _this$props2.jsonStore,
                    _ref2 = schemaStore || {},
                    pageScreen = _ref2.pageScreen,
                    _ref3 = jsonStore || {},
                    getJSONDataByKeyRoute = _ref3.getJSONDataByKeyRoute,
                    _this$props3 = this.props,
                    isReadOnly = _this$props3.isReadOnly,
                    jsonKey = _this$props3.jsonKey,
                    isIgnoreWarn = _this$props3.isIgnoreWarn,
                    nodeKey = _this$props3.nodeKey,
                    keyRoute = _this$props3.keyRoute,
                    targetJsonSchema = _this$props3.targetJsonSchema,
                    _this$state = this.state,
                    isShowWarn = _this$state.isShowWarn,
                    warnText = _this$state.warnText,
                    readOnly = isReadOnly || targetJsonSchema.readOnly || !1,
                    isRequired = targetJsonSchema.isRequired || !1,
                    curJsonData = getJSONDataByKeyRoute(keyRoute);
                  ((curJsonData =
                    void 0 !== curJsonData
                      ? curJsonData
                      : targetJsonSchema.default || '() => {}'),
                    (0, $utils_typeof__WEBPACK_IMPORTED_MODULE_9__.Gv)(
                      curJsonData,
                    ) && (curJsonData = JSON.stringify(curJsonData, null, 2)));
                  var style = targetJsonSchema.style
                      ? (0, $utils_index__WEBPACK_IMPORTED_MODULE_11__.K8)(
                          (0, mobx__WEBPACK_IMPORTED_MODULE_2__.toJS)(
                            targetJsonSchema.style,
                          ),
                        )
                      : {},
                    titleStyle = targetJsonSchema.titleStyle
                      ? (0, $utils_index__WEBPACK_IMPORTED_MODULE_11__.K8)(
                          (0, mobx__WEBPACK_IMPORTED_MODULE_2__.toJS)(
                            targetJsonSchema.titleStyle,
                          ),
                        )
                      : {},
                    contentStyle = targetJsonSchema.contentStyle
                      ? (0, $utils_index__WEBPACK_IMPORTED_MODULE_11__.K8)(
                          (0, mobx__WEBPACK_IMPORTED_MODULE_2__.toJS)(
                            targetJsonSchema.contentStyle,
                          ),
                        )
                      : {};
                  return react__WEBPACK_IMPORTED_MODULE_1__.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === pageScreen
                          ? 'wide-screen-element-warp container-warp'
                          : 'mobile-screen-element-warp',
                      id: nodeKey,
                      style: style,
                    },
                    react__WEBPACK_IMPORTED_MODULE_1__.createElement(
                      'div',
                      { className: 'element-title', style: titleStyle },
                      react__WEBPACK_IMPORTED_MODULE_1__.createElement(
                        antd__WEBPACK_IMPORTED_MODULE_3__.Tooltip,
                        {
                          title:
                            'wideScreen' === pageScreen
                              ? targetJsonSchema.description
                              : '',
                          placement: 'top',
                        },
                        react__WEBPACK_IMPORTED_MODULE_1__.createElement(
                          'span',
                          {
                            className: 'title-text',
                            title: targetJsonSchema.title,
                          },
                          targetJsonSchema.title,
                          targetJsonSchema.showKey &&
                            react__WEBPACK_IMPORTED_MODULE_1__.createElement(
                              'span',
                              null,
                              '（',
                              (0,
                              _wibetter_json_utils__WEBPACK_IMPORTED_MODULE_6__.truncate)(
                                jsonKey || '',
                                { length: 15 },
                              ),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === pageScreen &&
                        targetJsonSchema.description &&
                        react__WEBPACK_IMPORTED_MODULE_1__.createElement(
                          antd__WEBPACK_IMPORTED_MODULE_3__.Tooltip,
                          {
                            title: targetJsonSchema.description,
                            placement: 'top',
                          },
                          react__WEBPACK_IMPORTED_MODULE_1__.createElement(
                            _ant_design_icons__WEBPACK_IMPORTED_MODULE_5__.InfoCircleOutlined,
                            { className: 'info-icon' },
                          ),
                        ),
                    ),
                    react__WEBPACK_IMPORTED_MODULE_1__.createElement(
                      'div',
                      { className: 'content-item', style: contentStyle },
                      !isIgnoreWarn &&
                        isShowWarn &&
                        react__WEBPACK_IMPORTED_MODULE_1__.createElement(
                          'div',
                          { className: 'warning-box code-area-item' },
                          react__WEBPACK_IMPORTED_MODULE_1__.createElement(
                            'div',
                            { className: 'warning-img' },
                            'X',
                          ),
                          react__WEBPACK_IMPORTED_MODULE_1__.createElement(
                            'div',
                            { className: 'warning-text' },
                            warnText,
                          ),
                        ),
                      react__WEBPACK_IMPORTED_MODULE_1__.createElement(
                        react_ace__WEBPACK_IMPORTED_MODULE_4___default(),
                        {
                          key: nodeKey + '-ace',
                          className: 'code-area-item',
                          value: curJsonData,
                          mode: 'javascript',
                          theme: 'monokai',
                          name: 'JS_CODE_EDIT',
                          fontSize: 14,
                          showPrintMargin: !0,
                          showGutter: !0,
                          highlightActiveLine: !0,
                          readOnly: readOnly,
                          minLines: 5,
                          maxLines: 30,
                          width: '100%',
                          onChange: function onChange(newJsonData) {
                            try {
                              (eval(newJsonData),
                                _this2.handleValueChange(newJsonData),
                                _this2.setState({ isShowWarn: !1 }));
                            } catch (e) {
                              (_this2.handleValueChange(newJsonData),
                                _this2.setState({
                                  warnText: e.message,
                                  isShowWarn: !0,
                                }));
                            }
                          },
                          setOptions: {
                            useWorker: !1,
                            showLineNumbers: !0,
                            tabSize: 2,
                          },
                        },
                      ),
                    ),
                  );
                }),
                CodeAreaFormSchema
              );
            })(react__WEBPACK_IMPORTED_MODULE_1__.PureComponent);
          __webpack_exports__.A = CodeAreaFormSchema;
        },
        3037: function (e, t, n) {
          'use strict';
          n.d(t, {
            K8: function () {
              return i;
            },
            or: function () {
              return m;
            },
            TA: function () {
              return d;
            },
            GT: function () {
              return c;
            },
            y8: function () {
              return u;
            },
            bQ: function () {
              return s;
            },
            mq: function () {
              return p;
            },
          });
          var a = n(5085),
            o = require('lodash/camelCase'),
            l = n.n(o),
            r = n(5670);
          function i(e) {
            var t = {};
            return (
              e &&
                Object.keys(e).forEach(function (n) {
                  n.indexOf('-') > 0 ? (t[l()(n)] = e[n]) : (t[n] = e[n]);
                }),
              t
            );
          }
          function s(e) {
            return (0, a.objClone)(e);
          }
          function c(e) {
            var t = !1;
            return (null != e && (t = !0), t);
          }
          function u(e) {
            var t = !1;
            return (
              ('boolean' !== e &&
                'date' !== e &&
                'date-time' !== e &&
                'time' !== e &&
                'number' !== e &&
                'color' !== e &&
                'quantity' !== e &&
                'select' !== e) ||
                (t = !0),
              t
            );
          }
          function p(e, t) {
            (0, r.PM)(e, t, 'json-editor-formData');
          }
          function d(e) {
            return (0, r.Gz)(e, 'json-editor-formData');
          }
          function m(e) {
            var t = [],
              n = {};
            if ((0, a.isArray)(e))
              e.forEach(function (e) {
                if ((0, a.isObject)(e.value)) {
                  var o = JSON.stringify(e.value);
                  (t.push({ label: e.label || e.name, value: o }),
                    (n[o] = e.value));
                } else t.push(e);
              });
            else if ((0, a.isString)(e))
              try {
                var o = m((t = JSON.parse(e)));
                ((t = o.options), (n = o.optionValue));
              } catch (t) {
                console.warn('options 异常数据格式转换失败：', e);
              }
            return { options: t, optionValue: n };
          }
        },
        3991: function (e, t, n) {
          'use strict';
          function a(e) {
            return /^http[s]?:\/\/.*/.test(e);
          }
          function o(e) {
            return 'String' === Object.prototype.toString.call(e).slice(8, -1);
          }
          function l(e) {
            var t = !1;
            return (
              'Array' === Object.prototype.toString.call(e).slice(8, -1) &&
                (t = !0),
              t
            );
          }
          function r(e) {
            var t = !1;
            return (
              'Object' === Object.prototype.toString.call(e).slice(8, -1) &&
                (t = !0),
              t
            );
          }
          function i(e) {
            return /^#[0-9a-f]{3,6}$/.test(e);
          }
          (n.d(t, {
            Gv: function () {
              return r;
            },
            Kg: function () {
              return o;
            },
            _o: function () {
              return i;
            },
            cy: function () {
              return l;
            },
            mv: function () {
              return a;
            },
          }),
            n(5085));
        },
        5670: function (e, t, n) {
          'use strict';
          function a(e, t) {
            (null == t || t > e.length) && (t = e.length);
            for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
            return a;
          }
          n.d(t, {
            Gz: function () {
              return u;
            },
            OY: function () {
              return s;
            },
            PM: function () {
              return c;
            },
          });
          var o,
            l = new Map(),
            r = new Set();
          function i(e) {
            var t = l.get(e);
            if (!t) {
              t = Object.create(null);
              try {
                var n = window.sessionStorage.getItem(e);
                n && Object.assign(t, JSON.parse(n));
              } catch (e) {}
              l.set(e, t);
            }
            return t;
          }
          function s() {
            var e, t;
            if ((clearTimeout(o), (o = void 0), 'undefined' != typeof window)) {
              null === (e = (t = window).removeEventListener) ||
                void 0 === e ||
                e.call(t, 'pagehide', s);
              for (
                var n,
                  l = (function (e, t) {
                    var n =
                      ('undefined' != typeof Symbol && e[Symbol.iterator]) ||
                      e['@@iterator'];
                    if (n) return (n = n.call(e)).next.bind(n);
                    if (
                      Array.isArray(e) ||
                      (n = (function (e, t) {
                        if (e) {
                          if ('string' == typeof e) return a(e, t);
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
                                ? a(e, t)
                                : void 0
                          );
                        }
                      })(e)) ||
                      (t && e && 'number' == typeof e.length)
                    ) {
                      n && (e = n);
                      var o = 0;
                      return function () {
                        return o >= e.length
                          ? { done: !0 }
                          : { done: !1, value: e[o++] };
                      };
                    }
                    throw new TypeError(
                      'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
                    );
                  })(r);
                !(n = l()).done;
              ) {
                var c = n.value;
                try {
                  window.sessionStorage.setItem(c, JSON.stringify(i(c)));
                } catch (e) {}
              }
              r.clear();
            }
          }
          function c(e, t, n) {
            if (
              (void 0 === n && (n = 'json-editor-cache'),
              e && 'undefined' != typeof window)
            ) {
              var a = i(n);
              Object.is(a[e], t) ||
                ((a[e] = t),
                (function (e) {
                  var t, n;
                  (r.add(e),
                    void 0 === o &&
                      (null === (t = (n = window).addEventListener) ||
                        void 0 === t ||
                        t.call(n, 'pagehide', s),
                      (o = setTimeout(s, 150))));
                })(n));
            }
          }
          function u(e, t) {
            if (
              (void 0 === t && (t = 'json-editor-cache'),
              e && 'undefined' != typeof window)
            )
              return i(t)[e];
          }
        },
        641: function () {},
        2961: function () {},
        9815: function () {},
        3219: function () {},
        7551: function () {},
        3997: function () {},
        6088: function () {},
        4461: function () {},
        5262: function () {},
        4163: function () {},
        414: function () {},
        7378: function () {},
        5745: function () {},
        1485: function () {},
        7530: function () {},
        3558: function () {},
        2670: function () {},
        3628: function () {},
        8104: function (e, t, n) {
          var a = n(641);
          (a.__esModule && (a = a.default),
            'string' == typeof a && (a = [[e.id, a, '']]),
            a.locals && (e.exports = a.locals),
            (0, n(611).A)('1fb1d0ec', a, !1, { sourceMap: !1 }));
        },
        5040: function (e, t, n) {
          var a = n(2961);
          (a.__esModule && (a = a.default),
            'string' == typeof a && (a = [[e.id, a, '']]),
            a.locals && (e.exports = a.locals),
            (0, n(611).A)('5c4a563c', a, !1, { sourceMap: !1 }));
        },
        5096: function (e, t, n) {
          var a = n(9815);
          (a.__esModule && (a = a.default),
            'string' == typeof a && (a = [[e.id, a, '']]),
            a.locals && (e.exports = a.locals),
            (0, n(611).A)('139d163e', a, !1, { sourceMap: !1 }));
        },
        5584: function (e, t, n) {
          var a = n(3219);
          (a.__esModule && (a = a.default),
            'string' == typeof a && (a = [[e.id, a, '']]),
            a.locals && (e.exports = a.locals),
            (0, n(611).A)('8bb90504', a, !1, { sourceMap: !1 }));
        },
        8678: function (e, t, n) {
          var a = n(7551);
          (a.__esModule && (a = a.default),
            'string' == typeof a && (a = [[e.id, a, '']]),
            a.locals && (e.exports = a.locals),
            (0, n(611).A)('aed4b9b0', a, !1, { sourceMap: !1 }));
        },
        4410: function (e, t, n) {
          var a = n(3997);
          (a.__esModule && (a = a.default),
            'string' == typeof a && (a = [[e.id, a, '']]),
            a.locals && (e.exports = a.locals),
            (0, n(611).A)('220f768b', a, !1, { sourceMap: !1 }));
        },
        1417: function (e, t, n) {
          var a = n(6088);
          (a.__esModule && (a = a.default),
            'string' == typeof a && (a = [[e.id, a, '']]),
            a.locals && (e.exports = a.locals),
            (0, n(611).A)('e4d608f2', a, !1, { sourceMap: !1 }));
        },
        800: function (e, t, n) {
          var a = n(4461);
          (a.__esModule && (a = a.default),
            'string' == typeof a && (a = [[e.id, a, '']]),
            a.locals && (e.exports = a.locals),
            (0, n(611).A)('62f77730', a, !1, { sourceMap: !1 }));
        },
        3431: function (e, t, n) {
          var a = n(5262);
          (a.__esModule && (a = a.default),
            'string' == typeof a && (a = [[e.id, a, '']]),
            a.locals && (e.exports = a.locals),
            (0, n(611).A)('7e87eb55', a, !1, { sourceMap: !1 }));
        },
        3014: function (e, t, n) {
          var a = n(4163);
          (a.__esModule && (a = a.default),
            'string' == typeof a && (a = [[e.id, a, '']]),
            a.locals && (e.exports = a.locals),
            (0, n(611).A)('2cbf0410', a, !1, { sourceMap: !1 }));
        },
        2153: function (e, t, n) {
          var a = n(414);
          (a.__esModule && (a = a.default),
            'string' == typeof a && (a = [[e.id, a, '']]),
            a.locals && (e.exports = a.locals),
            (0, n(611).A)('46adb657', a, !1, { sourceMap: !1 }));
        },
        7995: function (e, t, n) {
          var a = n(7378);
          (a.__esModule && (a = a.default),
            'string' == typeof a && (a = [[e.id, a, '']]),
            a.locals && (e.exports = a.locals),
            (0, n(611).A)('28c48c86', a, !1, { sourceMap: !1 }));
        },
        978: function (e, t, n) {
          var a = n(5745);
          (a.__esModule && (a = a.default),
            'string' == typeof a && (a = [[e.id, a, '']]),
            a.locals && (e.exports = a.locals),
            (0, n(611).A)('cf5865f0', a, !1, { sourceMap: !1 }));
        },
        5654: function (e, t, n) {
          var a = n(1485);
          (a.__esModule && (a = a.default),
            'string' == typeof a && (a = [[e.id, a, '']]),
            a.locals && (e.exports = a.locals),
            (0, n(611).A)('0d61c736', a, !1, { sourceMap: !1 }));
        },
        1369: function (e, t, n) {
          var a = n(7530);
          (a.__esModule && (a = a.default),
            'string' == typeof a && (a = [[e.id, a, '']]),
            a.locals && (e.exports = a.locals),
            (0, n(611).A)('fd34e4fe', a, !1, { sourceMap: !1 }));
        },
        1621: function (e, t, n) {
          var a = n(3558);
          (a.__esModule && (a = a.default),
            'string' == typeof a && (a = [[e.id, a, '']]),
            a.locals && (e.exports = a.locals),
            (0, n(611).A)('cfeccdde', a, !1, { sourceMap: !1 }));
        },
        8849: function (e, t, n) {
          var a = n(2670);
          (a.__esModule && (a = a.default),
            'string' == typeof a && (a = [[e.id, a, '']]),
            a.locals && (e.exports = a.locals),
            (0, n(611).A)('af14a54e', a, !1, { sourceMap: !1 }));
        },
        1783: function (e, t, n) {
          var a = n(3628);
          (a.__esModule && (a = a.default),
            'string' == typeof a && (a = [[e.id, a, '']]),
            a.locals && (e.exports = a.locals),
            (0, n(611).A)('972404ca', a, !1, { sourceMap: !1 }));
        },
        611: function (e, t, n) {
          'use strict';
          function a(e, t) {
            for (var n = [], a = {}, o = 0; o < t.length; o++) {
              var l = t[o],
                r = l[0],
                i = {
                  id: e + ':' + o,
                  css: l[1],
                  media: l[2],
                  sourceMap: l[3],
                };
              a[r]
                ? a[r].parts.push(i)
                : n.push((a[r] = { id: r, parts: [i] }));
            }
            return n;
          }
          n.d(t, {
            A: function () {
              return y;
            },
          });
          var o = 'undefined' != typeof document;
          if ('undefined' != typeof DEBUG && DEBUG && !o)
            throw new Error(
              "vue-style-loader cannot be used in a non-browser environment. Use { target: 'node' } in your Webpack config to indicate a server-rendering environment.",
            );
          var l = {},
            r =
              o && (document.head || document.getElementsByTagName('head')[0]),
            i = null,
            s = 0,
            c = !1,
            u = function () {},
            p = null,
            d = 'data-vue-ssr-id',
            m =
              'undefined' != typeof navigator &&
              /msie [6-9]\b/.test(navigator.userAgent.toLowerCase());
          function y(e, t, n, o) {
            ((c = n), (p = o || {}));
            var r = a(e, t);
            return (
              h(r),
              function (t) {
                for (var n = [], o = 0; o < r.length; o++) {
                  var i = r[o];
                  ((s = l[i.id]).refs--, n.push(s));
                }
                for (
                  t ? h((r = a(e, t))) : (r = []), o = 0;
                  o < n.length;
                  o++
                ) {
                  var s;
                  if (0 === (s = n[o]).refs) {
                    for (var c = 0; c < s.parts.length; c++) s.parts[c]();
                    delete l[s.id];
                  }
                }
              }
            );
          }
          function h(e) {
            for (var t = 0; t < e.length; t++) {
              var n = e[t],
                a = l[n.id];
              if (a) {
                a.refs++;
                for (var o = 0; o < a.parts.length; o++) a.parts[o](n.parts[o]);
                for (; o < n.parts.length; o++) a.parts.push(f(n.parts[o]));
                a.parts.length > n.parts.length &&
                  (a.parts.length = n.parts.length);
              } else {
                var r = [];
                for (o = 0; o < n.parts.length; o++) r.push(f(n.parts[o]));
                l[n.id] = { id: n.id, refs: 1, parts: r };
              }
            }
          }
          function S() {
            var e = document.createElement('style');
            return ((e.type = 'text/css'), r.appendChild(e), e);
          }
          function f(e) {
            var t,
              n,
              a = document.querySelector('style[' + d + '~="' + e.id + '"]');
            if (a) {
              if (c) return u;
              a.parentNode.removeChild(a);
            }
            if (m) {
              var o = s++;
              ((a = i || (i = S())),
                (t = _.bind(null, a, o, !1)),
                (n = _.bind(null, a, o, !0)));
            } else
              ((a = S()),
                (t = b.bind(null, a)),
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
            v =
              ((g = []),
              function (e, t) {
                return ((g[e] = t), g.filter(Boolean).join('\n'));
              });
          function _(e, t, n, a) {
            var o = n ? '' : a.css;
            if (e.styleSheet) e.styleSheet.cssText = v(t, o);
            else {
              var l = document.createTextNode(o),
                r = e.childNodes;
              (r[t] && e.removeChild(r[t]),
                r.length ? e.insertBefore(l, r[t]) : e.appendChild(l));
            }
          }
          function b(e, t) {
            var n = t.css,
              a = t.media,
              o = t.sourceMap;
            if (
              (a && e.setAttribute('media', a),
              p.ssrId && e.setAttribute(d, t.id),
              o &&
                ((n += '\n/*# sourceURL=' + o.sources[0] + ' */'),
                (n +=
                  '\n/*# sourceMappingURL=data:application/json;base64,' +
                  btoa(unescape(encodeURIComponent(JSON.stringify(o)))) +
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
        2347: function (e) {
          'use strict';
          e.exports = require('@ant-design/icons');
        },
        5820: function (e) {
          'use strict';
          e.exports = require('@babel/runtime/helpers/inheritsLoose');
        },
        5085: function (e) {
          'use strict';
          e.exports = require('@wibetter/json-utils');
        },
        8426: function (e) {
          'use strict';
          e.exports = require('ace-builds/src-noconflict/mode-javascript');
        },
        6953: function (e) {
          'use strict';
          e.exports = require('ace-builds/src-noconflict/theme-monokai');
        },
        6375: function (e) {
          'use strict';
          e.exports = require('antd');
        },
        7222: function (e) {
          'use strict';
          e.exports = require('mobx');
        },
        2015: function (e) {
          'use strict';
          e.exports = require('react');
        },
        2813: function (e) {
          'use strict';
          e.exports = require('react-ace');
        },
      },
      __webpack_module_cache__ = {};
    function __webpack_require__(e) {
      var t = __webpack_module_cache__[e];
      if (void 0 !== t) return t.exports;
      var n = (__webpack_module_cache__[e] = { id: e, exports: {} });
      return (
        __webpack_modules__[e](n, n.exports, __webpack_require__),
        n.exports
      );
    }
    ((__webpack_require__.n = function (e) {
      var t =
        e && e.__esModule
          ? function () {
              return e.default;
            }
          : function () {
              return e;
            };
      return (__webpack_require__.d(t, { a: t }), t);
    }),
      (__webpack_require__.d = function (e, t) {
        for (var n in t)
          __webpack_require__.o(t, n) &&
            !__webpack_require__.o(e, n) &&
            Object.defineProperty(e, n, { enumerable: !0, get: t[n] });
      }),
      (__webpack_require__.o = function (e, t) {
        return Object.prototype.hasOwnProperty.call(e, t);
      }),
      (__webpack_require__.r = function (e) {
        ('undefined' != typeof Symbol &&
          Symbol.toStringTag &&
          Object.defineProperty(e, Symbol.toStringTag, { value: 'Module' }),
          Object.defineProperty(e, '__esModule', { value: !0 }));
      }));
    var __webpack_exports__ = {};
    return (
      (function () {
        'use strict';
        (__webpack_require__.r(__webpack_exports__),
          __webpack_require__.d(__webpack_exports__, {
            AddJSONCustomRenderer: function () {
              return Me;
            },
            Renderer: function () {
              return R;
            },
            default: function () {
              return Be;
            },
            getJSONCustomRenderer: function () {
              return Ve;
            },
            loadRenderer: function () {
              return J;
            },
            registerRenderer: function () {
              return K;
            },
            unRegisterRenderer: function () {
              return D;
            },
            withStore: function () {
              return k;
            },
          }));
        var e = require('@babel/runtime/helpers/extends'),
          t = __webpack_require__.n(e),
          n = __webpack_require__(5820),
          a = __webpack_require__.n(n),
          o = __webpack_require__(2015),
          l = __webpack_require__.n(o),
          r = require('react-dom'),
          i = __webpack_require__.n(r),
          s = require('mobx-react'),
          c = require('tslib'),
          u = __webpack_require__(7222),
          p = __webpack_require__(5085),
          d = require('lodash/isEqual'),
          m = __webpack_require__.n(d);
        function y(e, t, n, a) {
          var o = { configurable: !0, enumerable: !0 };
          return ((o[e] = a), Object.defineProperty(t, n, o));
        }
        var h = p.TypeDataList.jsonschema,
          S = (function () {
            function e(e) {
              ((this.state = void 0),
                (this.pageScreen = 'mobileScreen'),
                (this.jsonSchema = {}),
                (this.state = { rootJSONStore: e }),
                (0, u.makeObservable)(this));
            }
            var t = e.prototype;
            return (
              (t.setPageScreen = function (e) {
                this.pageScreen =
                  'wideScreen' === e || e ? 'wideScreen' : 'mobileScreen';
              }),
              (t.initJSONSchemaData = function (e) {
                if (e && '{}' !== JSON.stringify(e)) {
                  if (!m()(e, this.jsonSchema))
                    if (e && (0, p.isNewSchemaData)(e)) this.jsonSchema = e;
                    else {
                      var t = (0, p.oldSchemaToNewSchema)(e);
                      this.jsonSchema = t;
                    }
                } else this.jsonSchema = (0, p.objClone)(h);
              }),
              (t.JSONSchemaChange = function (e, t) {
                if (e && '{}' !== JSON.stringify(e))
                  if (e && (0, p.isNewSchemaData)(e)) this.jsonSchema = e;
                  else {
                    var n = (0, p.oldSchemaToNewSchema)(e);
                    this.jsonSchema = n;
                  }
                else this.jsonSchema = (0, p.objClone)(h);
                var a,
                  o = this.state.rootJSONStore.JSONEditorStore,
                  l = arguments.length > 1,
                  r = l ? t : null == o ? void 0 : o.JSONEditorObj;
                ((a =
                  this.jsonSchema.reset && !l
                    ? (0, p.schema2json)(this.jsonSchema, {})
                    : (0, p.schema2json)(this.jsonSchema, r)),
                  o &&
                    ((o.jsonData = l ? Object.assign({}, t, a) : a),
                    (o.initJsonData = (0, p.objClone)(r))));
              }),
              y('get', t, 'JSONSchemaObj', function () {
                return (0, u.toJS)(this.jsonSchema);
              }),
              y('get', t, 'lastUpdateTime', function () {
                var e = this.jsonSchema.lastUpdateTime;
                return e ? new Date(e).getTime() : new Date().getTime();
              }),
              (t.indexRoute2keyRoute = function (e) {
                return (0, p.indexRoute2keyRoute)(e, this.jsonSchema);
              }),
              (t.keyRoute2indexRoute = function (e) {
                return (0, p.keyRoute2indexRoute)(e, this.jsonSchema);
              }),
              (t.getSchemaByIndexRoute = function (e) {
                return (0, p.getSchemaByIndexRoute)(e, this.jsonSchema, !0);
              }),
              (t.getSchemaByKeyRoute = function (e) {
                var t = this.keyRoute2indexRoute(e);
                return (0, p.getSchemaByIndexRoute)(t, this.jsonSchema, !0);
              }),
              e
            );
          })();
        ((0, c.__decorate)([u.observable], S.prototype, 'pageScreen', void 0),
          (0, c.__decorate)([u.observable], S.prototype, 'jsonSchema', void 0),
          (0, c.__decorate)(
            [u.action.bound],
            S.prototype,
            'setPageScreen',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            S.prototype,
            'initJSONSchemaData',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            S.prototype,
            'JSONSchemaChange',
            null,
          ),
          (0, c.__decorate)([u.computed], S.prototype, 'JSONSchemaObj', null),
          (0, c.__decorate)([u.computed], S.prototype, 'lastUpdateTime', null),
          (0, c.__decorate)(
            [u.action.bound],
            S.prototype,
            'indexRoute2keyRoute',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            S.prototype,
            'keyRoute2indexRoute',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            S.prototype,
            'getSchemaByIndexRoute',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            S.prototype,
            'getSchemaByKeyRoute',
            null,
          ));
        var f = 100;
        function g(e, t) {
          var n = Math.max(1, Math.min(t, Math.ceil(e / f))),
            a = (n - 1) * f;
          return { page: n, start: a, end: a + f };
        }
        var v = new WeakMap(),
          _ = 1;
        function b(e) {
          var t = v.get(e);
          for (t || ((t = []), v.set(e, t)); t.length < e.length;) t.push(_++);
          return t;
        }
        var E = __webpack_require__(6375),
          w = __webpack_require__(3037),
          C = __webpack_require__(3991),
          x = (function () {
            function e(e) {
              var t = this;
              ((this.state = void 0),
                (this.rootJSONStore = {}),
                (this.editorKey = 'json-editor'),
                (this.triggerChange = !1),
                (this.lastUpdateTime = new Date().getTime()),
                (this.jsonData = null),
                (this.initJsonData = {}),
                (this.options = {}),
                (this.onChange = function () {}),
                (this.readField = function (e) {
                  return (0, p.getJsonDataByKeyRoute)(e, t.jsonData);
                }),
                (this.getJSONDataByKeyRoute = function (e, n) {
                  var a = n || t.jsonData;
                  return (0, p.getJsonDataByKeyRoute)(e, a, !0);
                }),
                (this.state = { rootJSONStore: e }),
                (0, u.makeObservable)(this));
            }
            var t,
              n,
              a = e.prototype;
            return (
              (a.initEditorKey = function (e) {
                this.editorKey = e ? 'json-editor-' + e : 'json-editor';
              }),
              (a.updateLastTime = function (e) {
                this.lastUpdateTime = e || new Date().getTime();
              }),
              (a.triggerChangeAction = function () {
                this.triggerChange = !this.triggerChange;
              }),
              (a.initJSONData = function (e) {
                var t,
                  n =
                    (null === (t = this.state.rootJSONStore.JSONSchemaStore) ||
                    void 0 === t
                      ? void 0
                      : t.jsonSchema) || {};
                if (
                  !m()(e, this.jsonData) &&
                  ((this.initJsonData = (0, w.bQ)(this.jsonData)),
                  n && !(0, p.isEmptySchema)(n))
                ) {
                  var a = (0, p.schema2json)(n, e || {});
                  ((this.jsonData = Object.assign({}, e, a)),
                    this.updateLastTime(this.jsonData.lastUpdateTime));
                }
              }),
              (a.initOnChange = function (e) {
                this.onChange = 'function' == typeof e ? e : function () {};
              }),
              (a.setOptions = function (e) {
                this.options = e || {};
              }),
              (t = a),
              ((n = { configurable: !0, enumerable: !0 }).get = function () {
                return (0, u.toJS)(this.jsonData);
              }),
              Object.defineProperty(t, 'JSONEditorObj', n),
              (a.jsonDataChange = function () {
                (this.jsonData &&
                  (this.jsonData.lastUpdateTime = new Date().getTime()),
                  this.onChange(this.JSONEditorObj));
              }),
              (a.jsonChange = function (e) {
                ((this.jsonData = e), this.jsonDataChange());
              }),
              (a.getInitJsonDataByKeyRoute = function (e, t) {
                var n = t || this.initJsonData;
                return (0, p.getJsonDataByKeyRoute)(e, n, !0);
              }),
              (a.updateFormValueData = function (e, t, n) {
                var a,
                  o = null;
                if (
                  (null !== (a = this.state.rootJSONStore.JSONSchemaStore) &&
                    void 0 !== a &&
                    a.getSchemaByKeyRoute &&
                    (o =
                      this.state.rootJSONStore.JSONSchemaStore.getSchemaByKeyRoute(
                        e,
                      )),
                  !1 !== this.options.cache &&
                    '' !== e &&
                    void 0 !== t &&
                    o &&
                    o &&
                    o.type &&
                    (0, w.mq)(this.editorKey + '-' + e + '-' + o.type, {
                      value: t,
                      timestamp: Date.now(),
                    }),
                  '' !== e)
                ) {
                  var l,
                    r = (0, p.getParentKeyRoute_CurKey)(e),
                    i = r[0],
                    s = r[1],
                    c = (0, p.getJsonDataByKeyRoute)(i, this.jsonData);
                  c
                    ? (c[s] = t)
                    : this.updateFormValueData(i, (((l = {})[s] = t), l), !0);
                } else this.jsonData = t;
                n || this.jsonDataChange();
              }),
              (a.deleteArrayIndex = function (e, t) {
                var n = (0, p.getJsonDataByKeyRoute)(e, this.jsonData);
                (0, C.cy)(n) &&
                  (n.length > 0
                    ? (b(n).splice(t, 1),
                      n.splice(t, 1),
                      this.triggerChangeAction(),
                      this.jsonDataChange())
                    : E.message.warning(
                        '删除失败，空数组对象暂无可删除子项。',
                      ));
              }),
              (a.addArrayItem = function (e, t) {
                var n = (0, p.getJsonDataByKeyRoute)(e, this.jsonData);
                if ((0, C.cy)(n)) {
                  var a = n[t || 0];
                  (0, C.Gv)(a) && (a = Object.assign({}, a));
                  var o = null == t ? n.length : Math.min(t + 1, n.length);
                  (!(function (e, t) {
                    b(e).splice(t, 0, _++);
                  })(n, o),
                    n.splice(o, 0, a),
                    this.triggerChangeAction(),
                    this.jsonDataChange());
                } else
                  E.message.warning('数据操作异常：当前元素不是数组类型。');
              }),
              (a.sortArrayItem = function (e, t, n) {
                var a = (0, p.getJsonDataByKeyRoute)(e, this.jsonData);
                if ((0, C.cy)(a)) {
                  var o = (0, w.bQ)(a[t || 0]),
                    l = t;
                  if ('up' === n && l > 0) l -= 1;
                  else {
                    if ('up' === n && 0 === l)
                      return void E.message.warning(
                        '数据操作异常：当前数组项已经是第一个元素了。',
                      );
                    if (
                      ('down' === n || !n) &&
                      ((l += 1), 'down' === n && l > a.length - 1)
                    )
                      return void E.message.warning(
                        '数据操作异常：当前数组项已经是最后一个元素了。',
                      );
                  }
                  var r = (0, w.bQ)(a[l]);
                  if (void 0 !== o && void 0 !== r) {
                    var i = b(a),
                      s = [i[l], i[t]];
                    ((i[t] = s[0]),
                      (i[l] = s[1]),
                      (a[t] = r),
                      (a[l] = o),
                      E.message.success(
                        '原有数据项' +
                          (t + 1) +
                          '对应的数据内容已' +
                          ('up' === n ? '向上' : '向下') +
                          '移动一级',
                        5,
                      ),
                      this.updateLastTime(),
                      this.triggerChangeAction(),
                      this.jsonDataChange());
                  }
                } else
                  E.message.warning('数据操作异常：当前元素不是数组类型。');
              }),
              e
            );
          })();
        ((0, c.__decorate)(
          [u.observable],
          x.prototype,
          'rootJSONStore',
          void 0,
        ),
          (0, c.__decorate)(
            [u.observable],
            x.prototype,
            'triggerChange',
            void 0,
          ),
          (0, c.__decorate)(
            [u.observable],
            x.prototype,
            'lastUpdateTime',
            void 0,
          ),
          (0, c.__decorate)([u.observable], x.prototype, 'jsonData', void 0),
          (0, c.__decorate)(
            [u.observable],
            x.prototype,
            'initJsonData',
            void 0,
          ),
          (0, c.__decorate)([u.observable], x.prototype, 'options', void 0),
          (0, c.__decorate)([u.observable], x.prototype, 'onChange', void 0),
          (0, c.__decorate)(
            [u.action.bound],
            x.prototype,
            'initEditorKey',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            x.prototype,
            'updateLastTime',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            x.prototype,
            'triggerChangeAction',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            x.prototype,
            'initJSONData',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            x.prototype,
            'initOnChange',
            null,
          ),
          (0, c.__decorate)([u.action.bound], x.prototype, 'setOptions', null),
          (0, c.__decorate)([u.computed], x.prototype, 'JSONEditorObj', null),
          (0, c.__decorate)(
            [u.action.bound],
            x.prototype,
            'jsonDataChange',
            null,
          ),
          (0, c.__decorate)([u.action.bound], x.prototype, 'jsonChange', null),
          (0, c.__decorate)(
            [u.action.bound],
            x.prototype,
            'getInitJsonDataByKeyRoute',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            x.prototype,
            'updateFormValueData',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            x.prototype,
            'deleteArrayIndex',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            x.prototype,
            'addArrayItem',
            null,
          ),
          (0, c.__decorate)(
            [u.action.bound],
            x.prototype,
            'sortArrayItem',
            null,
          ));
        var O = function () {
            ((this.JSONSchemaStore = void 0),
              (this.JSONEditorStore = void 0),
              (this.JSONSchemaStore = new S(this)),
              (this.JSONEditorStore = new x(this)));
          },
          N = function (e, t) {
            return (
              null != e && Object.prototype.propertyIsEnumerable.call(e, t)
            );
          };
        function k(e) {
          return (0, s.inject)(function (e) {
            return {
              schemaStore: e.JSONSchemaStore,
              jsonStore: e.JSONEditorStore,
            };
          })((0, s.observer)(e));
        }
        var j = {};
        function R(e) {
          return function (n) {
            var a = K(t()({}, e, { component: n }));
            return null == a ? void 0 : a.component;
          };
        }
        function K(e) {
          if (e.type)
            if (e.component) {
              if (
                (e.type &&
                  'string' == typeof e.type &&
                  (e.type = e.type.toLowerCase()),
                !j[e.type])
              ) {
                var t = k(e.component);
                return ((j[e.type] = t), e);
              }
              console.warn(
                '[json-editor]：注册渲染器失败，当前存在重名渲染器（' +
                  e.type +
                  '），请尝试换一个 type。',
              );
            } else
              console.warn(
                '[json-editor]：注册渲染器失败，请设置渲染器对应的 component。',
              );
          else
            console.warn(
              '[json-editor]：注册渲染器失败，请设置渲染器对应的 type。',
            );
        }
        function D(e) {
          var t = (0, C.Gv)(e) ? e.type : 'string' == typeof e ? e : '';
          t && 'string' == typeof t && delete j[t];
        }
        function J(e, t) {
          return o.createElement(
            'div',
            { className: 'RuntimeError' },
            o.createElement('p', null, 'Error: 找不到对应的渲染器'),
            o.createElement('p', null, 'Path: ', t),
            o.createElement(
              'pre',
              null,
              o.createElement('code', null, JSON.stringify(e, null, 2)),
            ),
          );
        }
        var P = __webpack_require__(2347),
          T = __webpack_require__(5670),
          A = __webpack_require__(2813),
          M = __webpack_require__.n(A);
        function V(e) {
          return JSON.stringify(void 0 === e ? {} : e, null, 2);
        }
        (require('ace-builds/src-noconflict/mode-json'),
          require('ace-builds/src-noconflict/theme-solarized_light'),
          __webpack_require__(5040));
        var B,
          I = (function (e) {
            function n() {
              for (
                var t, n = arguments.length, a = new Array(n), o = 0;
                o < n;
                o++
              )
                a[o] = arguments[o];
              return (
                ((t = e.call.apply(e, [this].concat(a)) || this).state = {
                  draft: V(t.props.jsonData),
                  error: '',
                }),
                (t.timer = void 0),
                (t.pending = void 0),
                (t.emitted = void 0),
                (t.hasEmitted = !1),
                (t.flush = function (e) {
                  var n, a;
                  (void 0 === e && (e = !0), clearTimeout(t.timer));
                  var o = t.pending;
                  if (
                    ((t.pending = void 0), void 0 !== o && !t.props.readOnly)
                  ) {
                    var l;
                    try {
                      l = JSON.parse(o);
                      var r = t.props.kind;
                      if ('array' === r && !Array.isArray(l))
                        throw new Error('请输入 JSON 数组');
                      if (
                        ('object' === r || 'schema' === r) &&
                        (!l || 'object' != typeof l || Array.isArray(l))
                      )
                        throw new Error('请输入 JSON 对象');
                      if ('schema' === r && 'string' != typeof l.type)
                        throw new Error('Schema 缺少 type 字段');
                    } catch (n) {
                      return void (e && t.setState({ error: n.message }));
                    }
                    ((t.emitted = l),
                      (t.hasEmitted = !0),
                      e && t.setState({ error: '' }),
                      null === (n = (a = t.props).onChange) ||
                        void 0 === n ||
                        n.call(a, l));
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
            a()(n, e);
            var l = n.prototype;
            return (
              (l.componentDidUpdate = function (e) {
                if (
                  !m()(e.jsonData, this.props.jsonData) ||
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
                  (!this.props.readOnly && this.hasEmitted && m()(n, a)) ||
                    (clearTimeout(this.timer),
                    (this.pending = void 0),
                    (this.hasEmitted = !1),
                    this.setState({ draft: V(n), error: '' }));
                }
              }),
              (l.componentWillUnmount = function () {
                this.flush(!1);
              }),
              (l.render = function () {
                var e = this,
                  t = this.props,
                  n = t.readOnly,
                  a = t.maxLines,
                  l = this.state,
                  r = l.error,
                  i = l.draft;
                return o.createElement(
                  'div',
                  { className: 'json-view-box' },
                  n &&
                    o.createElement(
                      'div',
                      { className: 'readOnly-btn' },
                      '[只读]',
                    ),
                  r &&
                    o.createElement(
                      'div',
                      { className: 'warning-box code-area-item' },
                      o.createElement('div', { className: 'warning-img' }, 'X'),
                      o.createElement('div', { className: 'warning-text' }, r),
                    ),
                  o.createElement(M(), {
                    value: i,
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
                    maxLines: a || 33,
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
          })(o.PureComponent),
          q = I,
          L = __webpack_require__(881);
        function W() {
          return (
            (W = Object.assign
              ? Object.assign.bind()
              : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                    var n = arguments[t];
                    for (var a in n)
                      ({}).hasOwnProperty.call(n, a) && (e[a] = n[a]);
                  }
                  return e;
                }),
            W.apply(null, arguments)
          );
        }
        __webpack_require__(800);
        var F,
          U = function (e) {
            return o.createElement(
              'svg',
              W(
                { width: 16, height: 16, xmlns: 'http://www.w3.org/2000/svg' },
                e,
              ),
              B ||
                (B = o.createElement('path', {
                  d: 'M15.5 2a.5.5 0 0 1 .09.992L15.5 3H14v10.6a2.4 2.4 0 0 1-2.4 2.4H4.4A2.4 2.4 0 0 1 2 13.6V3H.5a.5.5 0 0 1-.09-.992L.5 2h15ZM13 3H3v10.6a1.4 1.4 0 0 0 1.265 1.394L4.4 15h7.2a1.4 1.4 0 0 0 1.394-1.265L13 13.6V3ZM6 6a.5.5 0 0 1 .492.41l.008.09v5a.5.5 0 0 1-.992.09L5.5 11.5v-5A.5.5 0 0 1 6 6Zm4 0a.5.5 0 0 1 .492.41l.008.09v5a.5.5 0 0 1-.992.09L9.5 11.5v-5A.5.5 0 0 1 10 6Zm.5-6a.5.5 0 0 1 .09.992L10.5 1h-5a.5.5 0 0 1-.09-.992L5.5 0h5Z',
                  fill: 'currentColor',
                  fillRule: 'evenodd',
                })),
            );
          };
        function z() {
          return (
            (z = Object.assign
              ? Object.assign.bind()
              : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                    var n = arguments[t];
                    for (var a in n)
                      ({}).hasOwnProperty.call(n, a) && (e[a] = n[a]);
                  }
                  return e;
                }),
            z.apply(null, arguments)
          );
        }
        var G,
          H = function (e) {
            return o.createElement(
              'svg',
              z(
                { width: 16, height: 16, xmlns: 'http://www.w3.org/2000/svg' },
                e,
              ),
              F ||
                (F = o.createElement('path', {
                  d: 'M10.286 4C11.232 4 12 4.768 12 5.714v8.572c0 .946-.768 1.714-1.714 1.714H1.714A1.714 1.714 0 0 1 0 14.286V5.714C0 4.768.768 4 1.714 4h8.572Zm-.12 1H1.834A.833.833 0 0 0 1 5.833v8.334c0 .46.373.833.833.833h8.334c.46 0 .833-.373.833-.833V5.833A.833.833 0 0 0 10.167 5ZM6 7.429c.237 0 .429.191.429.428l-.001 1.714h1.715a.429.429 0 0 1 0 .858H6.428v1.714a.429.429 0 1 1-.857 0v-1.714H3.857a.429.429 0 1 1 0-.858h1.714V7.857c0-.237.192-.428.429-.428ZM14.286 0C15.232 0 16 .768 16 1.714v8.572c0 .946-.768 1.714-1.714 1.714H13v-1h1.167c.46 0 .833-.373.833-.833V1.833A.833.833 0 0 0 14.167 1H5.833A.833.833 0 0 0 5 1.833V3H4V1.714C4 .768 4.768 0 5.714 0h8.572Z',
                  fill: 'currentColor',
                  fillRule: 'evenodd',
                })),
            );
          };
        function $() {
          return (
            ($ = Object.assign
              ? Object.assign.bind()
              : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                    var n = arguments[t];
                    for (var a in n)
                      ({}).hasOwnProperty.call(n, a) && (e[a] = n[a]);
                  }
                  return e;
                }),
            $.apply(null, arguments)
          );
        }
        var Q = function (e) {
            return o.createElement(
              'svg',
              $(
                {
                  viewBox: '0 0 1025 1024',
                  xmlns: 'http://www.w3.org/2000/svg',
                },
                e,
              ),
              G ||
                (G = o.createElement('path', {
                  d: 'M293.069 755.2c-12.083 0-24.269-4.25-33.997-12.902L0 512l273.46-243.098c21.094-18.688 53.452-16.896 72.242 4.25 18.79 21.146 16.896 53.504-4.25 72.294L154.113 512l172.954 153.702c21.145 18.79 23.04 51.15 4.25 72.295-10.087 11.417-24.167 17.203-38.247 17.203zm457.984-.102L1024.512 512 765.44 281.702c-21.146-18.79-53.504-16.896-72.243 4.25-18.79 21.146-16.896 53.504 4.25 72.294L870.4 512 683.06 678.502c-21.146 18.79-23.04 51.15-4.25 72.295C688.896 762.214 702.976 768 717.056 768c12.083 0 24.269-4.25 33.997-12.902zm-239.514 72.55 102.4-614.4c4.66-27.904-14.182-54.272-42.086-58.931-28.007-4.71-54.323 14.182-58.88 42.086l-102.4 614.4c-4.66 27.904 14.182 54.272 42.086 58.931a52.65 52.65 0 0 0 8.448.666c24.576 0 46.285-17.766 50.432-42.752z',
                  fill: 'currentColor',
                })),
            );
          },
          Y = [{}];
        K({
          type: 'array',
          component: (function (e) {
            function t(t) {
              var n;
              return (
                ((n = e.call(this, t) || this).addArrayItem = function (
                  e,
                  t,
                  a,
                ) {
                  var o = (n.props.jsonStore || {}).addArrayItem,
                    l = n.props.targetJsonSchema['maximum-child'];
                  t && l && t.length >= l
                    ? E.message.warning('添加失败，最多可添加' + l + '个子项')
                    : o(e, a);
                }),
                (n.deleteArrItem = function (e, t, a) {
                  var o = (n.props.jsonStore || {}).deleteArrayIndex,
                    l = n.props.targetJsonSchema['minimum-child'];
                  a && l && a.length <= l
                    ? E.message.warning('删除失败，至少需要保留' + l + '个子项')
                    : o(e, t);
                }),
                (n.elemHoverEnterEvent = function (e, t) {
                  (e.stopPropagation(),
                    t !== n.state.hoverIndex && n.setState({ hoverIndex: t }));
                }),
                (n.elemHoverLeaveEvent = function (e, t) {
                  (e.stopPropagation(),
                    t === n.state.hoverIndex && n.setState({ hoverIndex: -1 }));
                }),
                (n.getArrItemTitle = function (e) {
                  if (!e || !(0, C.Gv)(e)) return e;
                  for (
                    var t = Object.keys(e), n = 0, a = t.length;
                    n < a;
                    n++
                  ) {
                    var o = e[t[n]];
                    if (o && (0, C.Kg)(o) && !(0, C.mv)(o) && !(0, C._o)(o))
                      return o;
                  }
                  return '';
                }),
                (n.state = {
                  currentActiveArrIndex: -1,
                  page: 1,
                  jsonView: !1,
                  isClosed: !1,
                  hoverIndex: -1,
                }),
                (n.addArrayItem = n.addArrayItem.bind(n)),
                (n.deleteArrItem = n.deleteArrItem.bind(n)),
                (n.elemHoverEnterEvent = n.elemHoverEnterEvent.bind(n)),
                (n.elemHoverLeaveEvent = n.elemHoverLeaveEvent.bind(n)),
                (n.collapseChange = n.collapseChange.bind(n)),
                (n.arrayCollapseChange = n.arrayCollapseChange.bind(n)),
                n
              );
            }
            a()(t, e);
            var n = t.prototype;
            return (
              (n.componentWillMount = function () {
                L.x.call(this);
              }),
              (n.componentWillReceiveProps = function (e) {
                e.keyRoute !== this.props.keyRoute &&
                  L.x.call(this, e.keyRoute);
              }),
              (n.collapseChange = function (e) {
                var t,
                  n = this.props.keyRoute,
                  a = this.state.isClosed;
                (this.setState({ isClosed: !a }),
                  e.preventDefault(),
                  e.stopPropagation(),
                  !1 !==
                    (null === (t = this.props.jsonStore) ||
                    void 0 === t ||
                    null === (t = t.options) ||
                    void 0 === t
                      ? void 0
                      : t.cache) && (0, T.PM)(n, !a));
              }),
              (n.arrayCollapseChange = function (e, t, n, a) {
                var o,
                  l = this.props.keyRoute,
                  r = a ? -1 : t;
                (this.setState({
                  activeRowId: a ? null : n,
                  currentActiveArrIndex: r,
                }),
                  e.preventDefault(),
                  e.stopPropagation(),
                  !1 !==
                    (null === (o = this.props.jsonStore) ||
                    void 0 === o ||
                    null === (o = o.options) ||
                    void 0 === o
                      ? void 0
                      : o.cache) && (0, T.PM)(l + '-activeArrIndex', r));
              }),
              (n.render = function () {
                var e,
                  t,
                  n,
                  a,
                  l = this,
                  r = this.props,
                  i = r.schemaStore,
                  s = r.jsonStore,
                  c = (i || {}).pageScreen,
                  d = s || {},
                  m = d.getJSONDataByKeyRoute,
                  y = d.sortArrayItem,
                  h = this.props,
                  S = h.keyRoute,
                  v = h.jsonKey,
                  _ = h.nodeKey,
                  x = h.indexRoute,
                  O = h.targetJsonSchema,
                  N = h.renderChild,
                  k = this.state,
                  j = k.jsonView,
                  R = k.isClosed,
                  K = k.currentActiveArrIndex,
                  D = O.type,
                  J = null === (e = O.showCodeViewBtn) || void 0 === e || e,
                  A = (s.readField || m)(S);
                (A && 0 !== A.length && (0, C.cy)(A)) || (A = Y);
                var M = b(A),
                  V = g(A.length, this.state.page),
                  B = V.page,
                  I = V.start,
                  L = V.end,
                  W = O.items,
                  F = R,
                  z =
                    !1 ===
                    (null === (t = this.props.jsonStore) ||
                    void 0 === t ||
                    null === (t = t.options) ||
                    void 0 === t
                      ? void 0
                      : t.cache)
                      ? void 0
                      : (0, T.Gz)(S);
                void 0 !== z && (F = z);
                var G = K,
                  $ =
                    !1 ===
                    (null === (n = this.props.jsonStore) ||
                    void 0 === n ||
                    null === (n = n.options) ||
                    void 0 === n
                      ? void 0
                      : n.cache)
                      ? void 0
                      : (0, T.Gz)(S + '-activeArrIndex');
                void 0 !== $ && (G = $);
                var Z = this.state.activeRowId,
                  X = void 0 === Z ? M[G] : Z,
                  ee =
                    null !== (a = O.boxTitle) && void 0 !== a ? a : '数据配置',
                  te = O.style ? (0, w.K8)((0, u.toJS)(O.style)) : {},
                  ne = O.titleStyle ? (0, w.K8)((0, u.toJS)(O.titleStyle)) : {},
                  ae = O.contentStyle
                    ? (0, w.K8)((0, u.toJS)(O.contentStyle))
                    : {};
                return o.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === c
                        ? 'wide-screen-element-warp'
                        : 'mobile-screen-element-warp',
                    id: _,
                    style: te,
                  },
                  o.createElement(
                    'div',
                    { className: 'element-title', style: ne },
                    o.createElement(
                      E.Tooltip,
                      {
                        title: 'wideScreen' === c ? O.description : '',
                        placement: 'top',
                      },
                      o.createElement(
                        'span',
                        { className: 'title-text', title: O.title },
                        O.title,
                        O.showKey &&
                          o.createElement(
                            'span',
                            null,
                            '（',
                            (0, p.truncate)(v, { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === c &&
                      O.description &&
                      o.createElement(
                        E.Tooltip,
                        { title: O.description, placement: 'top' },
                        o.createElement(P.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  o.createElement(
                    'div',
                    { className: 'array-schema-box content-item', style: ae },
                    o.createElement(
                      'div',
                      {
                        className: 'element-title',
                        onClick: this.collapseChange,
                      },
                      o.createElement(
                        'span',
                        { className: 'title-text' },
                        ee,
                        ' ',
                      ),
                      F
                        ? o.createElement(P.RightOutlined, {
                            className: 'close-operate-btn',
                          })
                        : o.createElement(P.DownOutlined, {
                            className: 'close-operate-btn',
                          }),
                      J &&
                        o.createElement(
                          'div',
                          {
                            className: 'display-source-btn',
                            onClick: function (e) {
                              (l.setState({ jsonView: !j }),
                                e.preventDefault(),
                                e.stopPropagation());
                            },
                          },
                          o.createElement(
                            E.Tooltip,
                            { title: j ? '关闭源码模式' : '开启源码模式' },
                            o.createElement(Q, {
                              className: j ? 'info-icon active' : 'info-icon',
                            }),
                          ),
                        ),
                      o.createElement(
                        E.Tooltip,
                        { title: '添加数据项' },
                        o.createElement(P.PlusOutlined, {
                          className: 'array-add-child-btn',
                          onClick: function (e) {
                            (l.addArrayItem(S, A, A.length),
                              e.preventDefault(),
                              e.stopPropagation());
                          },
                        }),
                      ),
                    ),
                    o.createElement(
                      'div',
                      {
                        className:
                          'array-content ' +
                          (j ? 'json-view-array' : '') +
                          ' ' +
                          (F ? 'closed' : ''),
                      },
                      !j &&
                        (0, C.cy)(A) &&
                        A.slice(I, L).map(function (e, t) {
                          var n = I + t,
                            a = _ + '-array-items-' + M[n],
                            r = x ? x + '-0' : '0',
                            i = S ? S + '-' + n : '' + n;
                          return o.createElement(
                            'div',
                            { className: 'array-item', key: a },
                            o.createElement(
                              'div',
                              {
                                className: 'array-item-header',
                                onClick: function (e) {
                                  l.arrayCollapseChange(e, n, M[n], X === M[n]);
                                },
                                onMouseMove: function (e) {
                                  l.elemHoverEnterEvent(e, n);
                                },
                                onMouseLeave: function (e) {
                                  l.elemHoverLeaveEvent(e, n);
                                },
                              },
                              o.createElement(
                                'div',
                                { className: 'array-title-text' },
                                W.title,
                                '/',
                                n + 1,
                              ),
                              o.createElement(
                                'div',
                                { className: 'array-operate-box' },
                                X !== M[n]
                                  ? o.createElement(P.RightOutlined, {
                                      className:
                                        'close-operate-btn array-operate-btn',
                                    })
                                  : o.createElement(P.DownOutlined, {
                                      className:
                                        'close-operate-btn array-operate-btn',
                                    }),
                                o.createElement(
                                  E.Tooltip,
                                  { title: '删除' + W.title + '/' + (n + 1) },
                                  o.createElement(
                                    E.Popconfirm,
                                    {
                                      placement: 'top',
                                      title:
                                        '确定要删除' +
                                        W.title +
                                        '/' +
                                        (n + 1) +
                                        '吗？',
                                      onCancel: function (e) {
                                        (null == e || e.preventDefault(),
                                          null == e || e.stopPropagation());
                                      },
                                      onConfirm: function (e) {
                                        (l.deleteArrItem(S, n, A),
                                          null == e || e.preventDefault(),
                                          null == e || e.stopPropagation());
                                      },
                                      okText: '确定',
                                      cancelText: '取消',
                                    },
                                    o.createElement(U, {
                                      className:
                                        'delete-operate-btn array-operate-btn',
                                      onClick: function (e) {
                                        (null == e || e.preventDefault(),
                                          null == e || e.stopPropagation());
                                      },
                                    }),
                                  ),
                                ),
                                o.createElement(
                                  E.Tooltip,
                                  { title: '复制' + W.title + '/' + (n + 1) },
                                  o.createElement(H, {
                                    className: 'array-operate-btn',
                                    onClick: function (e) {
                                      (l.addArrayItem(S, A, n),
                                        e.preventDefault(),
                                        e.stopPropagation());
                                    },
                                  }),
                                ),
                                0 !== n &&
                                  o.createElement(
                                    E.Tooltip,
                                    { title: '向上移动' },
                                    o.createElement(P.ArrowUpOutlined, {
                                      className: 'array-operate-btn',
                                      onClick: function (e) {
                                        (y(S, n, 'up'),
                                          null == e || e.preventDefault(),
                                          null == e || e.stopPropagation());
                                      },
                                    }),
                                  ),
                                n !== A.length - 1 &&
                                  o.createElement(
                                    E.Tooltip,
                                    { title: '向下移动' },
                                    o.createElement(P.ArrowDownOutlined, {
                                      className: 'array-operate-btn',
                                      onClick: function (e) {
                                        (S && (null == y || y(S, n, 'down')),
                                          null == e || e.preventDefault(),
                                          null == e || e.stopPropagation());
                                      },
                                    }),
                                  ),
                              ),
                            ),
                            o.createElement(
                              'div',
                              {
                                className:
                                  'array-item-content ' +
                                  (X === M[n] ? 'open' : 'closed'),
                              },
                              N({
                                parentType: D,
                                jsonKey: 'items',
                                indexRoute: r,
                                keyRoute: i,
                                nodeKey: a,
                                targetJsonSchema: W,
                                isArrayItem: !0,
                                arrIndex: n,
                              }),
                            ),
                          );
                        }),
                      !j &&
                        A.length > f &&
                        o.createElement(E.Pagination, {
                          current: B,
                          pageSize: f,
                          total: A.length,
                          showSizeChanger: !1,
                          onChange: function (e) {
                            return l.setState({ page: e });
                          },
                        }),
                      j &&
                        o.createElement(q, {
                          kind: 'array',
                          jsonData: s.getJSONDataByKeyRoute(S),
                          readOnly: O.readOnly,
                          onChange: function (e) {
                            return S
                              ? s.updateFormValueData(S, e)
                              : s.jsonChange(e);
                          },
                          maxLines: 33,
                        }),
                    ),
                  ),
                );
              }),
              t
            );
          })(o.PureComponent),
        });
        var Z = require('lodash');
        K({
          type: 'object',
          component:
            (__webpack_require__(5654),
            (function (e) {
              function n(t) {
                var n;
                return (
                  ((n = e.call(this, t) || this).state = {
                    page: 1,
                    jsonView: !1,
                    isClosed: !1,
                  }),
                  (n.collapseChange = n.collapseChange.bind(n)),
                  n
                );
              }
              a()(n, e);
              var l = n.prototype;
              return (
                (l.componentWillMount = function () {
                  L.x.call(this);
                }),
                (l.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (l.collapseChange = function (e) {
                  var t,
                    n = this.props.keyRoute,
                    a = this.state.isClosed;
                  (this.setState({ isClosed: !a }),
                    e.preventDefault(),
                    e.stopPropagation(),
                    !1 !==
                      (null === (t = this.props.jsonStore) ||
                      void 0 === t ||
                      null === (t = t.options) ||
                      void 0 === t
                        ? void 0
                        : t.cache) && (0, T.PM)(n, !a));
                }),
                (l.render = function () {
                  var e,
                    n,
                    a,
                    l,
                    r,
                    i,
                    s = this,
                    c = this.props,
                    d = c.schemaStore,
                    m = c.jsonStore,
                    y = (d || {}).pageScreen,
                    h = ((m || {}).getJSONDataByKeyRoute, this.props),
                    S = h.indexRoute,
                    v = h.jsonKey,
                    _ = h.nodeKey,
                    b = h.keyRoute,
                    C = h.targetJsonSchema,
                    x = h.isArrayItem,
                    O = h.renderChild,
                    N = this.state,
                    k = N.jsonView,
                    j = N.isClosed,
                    R = null === (e = C.showCodeViewBtn) || void 0 === e || e,
                    K =
                      null ===
                        (n =
                          null !== (a = this.props.wrapWithPanel) &&
                          void 0 !== a
                            ? a
                            : C.wrapWithPanel) ||
                      void 0 === n ||
                      n,
                    D = j,
                    J =
                      !1 ===
                      (null === (l = this.props.jsonStore) ||
                      void 0 === l ||
                      null === (l = l.options) ||
                      void 0 === l
                        ? void 0
                        : l.cache)
                        ? void 0
                        : (0, T.Gz)(b);
                  void 0 !== J && (D = J);
                  var A =
                      null !== (r = C.boxTitle) && void 0 !== r
                        ? r
                        : '对象配置',
                    M =
                      (null === (i = C.propertyOrder) || void 0 === i
                        ? void 0
                        : i.length) || 0,
                    V = g(M, this.state.page),
                    B = V.page,
                    I = V.start,
                    L = V.end,
                    W = C.style ? (0, w.K8)((0, u.toJS)(C.style)) : {},
                    F = C.titleStyle
                      ? (0, w.K8)((0, u.toJS)(C.titleStyle))
                      : {},
                    U = C.contentStyle
                      ? (0, w.K8)((0, u.toJS)(C.contentStyle))
                      : {};
                  return o.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === y
                          ? 'object-schema-warp wide-screen-element-warp'
                          : 'object-schema-warp mobile-screen-element-warp',
                      id: _,
                      style: W,
                    },
                    !x &&
                      K &&
                      o.createElement(
                        'div',
                        { className: 'element-title', style: F },
                        o.createElement(
                          E.Tooltip,
                          {
                            title: 'wideScreen' === y ? C.description : '',
                            placement: 'top',
                          },
                          o.createElement(
                            'span',
                            { className: 'title-text', title: C.title },
                            C.title,
                            C.showKey &&
                              o.createElement(
                                'span',
                                null,
                                '（',
                                (0, p.truncate)(v || '', { length: 15 }),
                                '）',
                              ),
                          ),
                        ),
                        'mobileScreen' === y &&
                          C.description &&
                          o.createElement(
                            E.Tooltip,
                            { title: C.description, placement: 'top' },
                            o.createElement(P.InfoCircleOutlined, {
                              className: 'info-icon',
                            }),
                          ),
                      ),
                    o.createElement(
                      'div',
                      {
                        className: 'element-title-card-warp content-item',
                        style: U,
                      },
                      !x &&
                        K &&
                        o.createElement(
                          'div',
                          {
                            className: 'element-title',
                            onClick: this.collapseChange,
                          },
                          o.createElement(
                            'span',
                            { className: 'title-text' },
                            A,
                            ' ',
                          ),
                          D
                            ? o.createElement(P.RightOutlined, {
                                className: 'close-operate-btn',
                              })
                            : o.createElement(P.DownOutlined, {
                                className: 'close-operate-btn',
                              }),
                          R &&
                            o.createElement(
                              'div',
                              {
                                className: 'display-source-btn',
                                onClick: function (e) {
                                  (s.setState({ jsonView: !k }),
                                    e.preventDefault(),
                                    e.stopPropagation());
                                },
                              },
                              o.createElement(
                                E.Tooltip,
                                { title: k ? '关闭源码模式' : '开启源码模式' },
                                o.createElement(Q, {
                                  className: k
                                    ? 'info-icon active'
                                    : 'info-icon',
                                }),
                              ),
                            ),
                        ),
                      o.createElement(
                        'div',
                        {
                          className:
                            'content-item ' +
                            (!x && K ? 'object-content' : '') +
                            ' ' +
                            (k ? 'json-view-array' : '') +
                            ' ' +
                            (D ? 'closed' : ''),
                        },
                        !k &&
                          C.propertyOrder &&
                          C.propertyOrder.slice(I, L).map(function (e, n) {
                            var a = I + n,
                              o = S ? S + '-' + a : '' + a,
                              l = b ? b + '-' + e : '' + e,
                              r = e,
                              i = C.properties[r],
                              c = i.type,
                              u = _ + '-' + c + '-' + r;
                            return O(
                              t()({}, (0, Z.omit)(s.props, ['wrapWithPanel']), {
                                parentType: c,
                                jsonKey: r,
                                indexRoute: o,
                                keyRoute: l,
                                nodeKey: u,
                                targetJsonSchema: i,
                              }),
                            );
                          }),
                        !k &&
                          M > f &&
                          o.createElement(E.Pagination, {
                            current: B,
                            pageSize: f,
                            total: M,
                            showSizeChanger: !1,
                            onChange: function (e) {
                              return s.setState({ page: e });
                            },
                          }),
                        k &&
                          o.createElement(q, {
                            kind: 'object',
                            jsonData: m.getJSONDataByKeyRoute(b),
                            readOnly: C.readOnly,
                            onChange: function (e) {
                              return b
                                ? m.updateFormValueData(b, e)
                                : m.jsonChange(e);
                            },
                            maxLines: 10,
                          }),
                      ),
                    ),
                  );
                }),
                n
              );
            })(o.PureComponent)),
        });
        var X = E.Select.Option,
          ee = function (e, t) {
            if (
              (void 0 === t && (t = 'px'), null !== e && 'object' == typeof e)
            )
              return {
                num: void 0 !== e.unit && null !== e.unit ? String(e.unit) : '',
                unit:
                  void 0 !== e.quantity && null !== e.quantity
                    ? String(e.quantity)
                    : t,
              };
            if (null == e || '' === e) return { num: '', unit: t };
            var n = String(e).match(/^(-?\d*\.?\d+)([a-zA-Z%]*)$/);
            return n
              ? { num: n[1], unit: n[2] || t }
              : { num: String(e), unit: t };
          },
          te = (function (e) {
            function t() {
              for (
                var t, n = arguments.length, a = new Array(n), l = 0;
                l < n;
                l++
              )
                a[l] = arguments[l];
              return (
                ((t =
                  e.call.apply(e, [this].concat(a)) || this).getDefaultUnit =
                  function () {
                    var e = t.props.targetJsonSchema.properties.quantity;
                    return (e && e.default) || 'px';
                  }),
                (t.getCurQuantityString = function () {
                  var e = t.props,
                    n = e.keyRoute,
                    a = (e.jsonStore || {}).getJSONDataByKeyRoute;
                  return (a && n && a(n)) || '';
                }),
                (t.handleInputChange = function (e) {
                  var n = e.target.value;
                  t.handleValueChange(n);
                }),
                (t.handleValueChange = function (e) {
                  var n = t.props,
                    a = n.keyRoute,
                    o = (n.jsonStore || {}).updateFormValueData,
                    l =
                      '' +
                      e +
                      ee(t.getCurQuantityString(), t.getDefaultUnit()).unit;
                  t.props.onChange ? t.props.onChange(l) : o(a, l);
                }),
                (t.handleUnitChange = function (e) {
                  var n = t.props,
                    a = n.keyRoute,
                    o = (n.jsonStore || {}).updateFormValueData,
                    l =
                      '' +
                      ee(t.getCurQuantityString(), t.getDefaultUnit()).num +
                      e;
                  t.props.onChange ? t.props.onChange(l) : o(a, l);
                }),
                (t.getUnitSelect = function (e) {
                  var n = t.props.targetJsonSchema.properties.quantity,
                    a = [{ label: 'px', value: 'px' }];
                  return (
                    n && n.options && (a = n.options),
                    o.createElement(
                      E.Select,
                      {
                        className: 'autoComplete-unit-suffix',
                        style: { display: 'inline-block' },
                        value: e,
                        onChange: t.handleUnitChange,
                      },
                      a.map(function (e) {
                        return o.createElement(
                          X,
                          { value: e.value, key: e.value },
                          e.label,
                        );
                      }),
                    )
                  );
                }),
                t
              );
            }
            a()(t, e);
            var n = t.prototype;
            return (
              (n.componentWillMount = function () {
                L.x.call(this);
              }),
              (n.componentWillReceiveProps = function (e) {
                e.keyRoute !== this.props.keyRoute &&
                  L.x.call(this, e.keyRoute);
              }),
              (n.render = function () {
                var e = this.props,
                  t = e.schemaStore,
                  n = e.jsonStore,
                  a = (t || {}).pageScreen,
                  l = (n || {}).options,
                  r = this.props,
                  i = (r.keyRoute, r.jsonKey),
                  s = r.nodeKey,
                  c = r.targetJsonSchema,
                  d = c.readOnly || !1,
                  m = c.properties.unit,
                  y = this.getDefaultUnit(),
                  h = this.getCurQuantityString(),
                  S = ee(h, y),
                  f = S.num,
                  g = S.unit,
                  v = (0, w.y8)(c.type),
                  _ = c.autoComplete || !1,
                  b = l || {},
                  C = [];
                b.GlobalOptions &&
                  (0, p.isArray)(b.GlobalOptions) &&
                  (C = b.GlobalOptions);
                var x = c.options || C,
                  O = c.style ? (0, w.K8)((0, u.toJS)(c.style)) : {},
                  N = c.titleStyle ? (0, w.K8)((0, u.toJS)(c.titleStyle)) : {},
                  k = c.contentStyle
                    ? (0, w.K8)((0, u.toJS)(c.contentStyle))
                    : {};
                return o.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === a
                        ? 'wide-screen-element-warp'
                        : 'mobile-screen-element-warp ' +
                          (v ? 'two-col-element-warp' : ''),
                    id: s,
                    style: O,
                  },
                  o.createElement(
                    'div',
                    { className: 'element-title', style: N },
                    o.createElement(
                      E.Tooltip,
                      {
                        title: 'wideScreen' === a ? c.description : '',
                        placement: 'top',
                      },
                      o.createElement(
                        'span',
                        { className: 'title-text', title: c.title },
                        c.title,
                        c.showKey &&
                          o.createElement(
                            'span',
                            null,
                            '（',
                            (0, p.truncate)(i || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === a &&
                      c.description &&
                      o.createElement(
                        E.Tooltip,
                        { title: c.description, placement: 'top' },
                        o.createElement(P.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  o.createElement(
                    'div',
                    { className: 'content-item', style: k },
                    o.createElement(
                      'div',
                      { className: 'form-item-box' },
                      _ &&
                        o.createElement(
                          o.Fragment,
                          null,
                          o.createElement(E.AutoComplete, {
                            className: 'ant-input autoComplete-unit',
                            style: { display: 'inline-block' },
                            options: x,
                            disabled: d,
                            allowClear: !0,
                            placeholder:
                              m.placeholder ||
                              c.placeholder ||
                              '请输入' + m.title ||
                              0,
                            value: f || m.default,
                            onChange: this.handleValueChange,
                          }),
                          this.getUnitSelect(g),
                        ),
                      !_ &&
                        o.createElement(E.InputNumber, {
                          style: { display: 'inline-block', width: '120px' },
                          addonAfter: this.getUnitSelect(g),
                          disabled: d,
                          placeholder:
                            m.placeholder ||
                            c.placeholder ||
                            '请输入' + m.title ||
                            0,
                          value: '' !== f ? Number(f) : void 0,
                          onPressEnter: this.handleInputChange,
                          onBlur: this.handleInputChange,
                        }),
                    ),
                  ),
                );
              }),
              t
            );
          })(o.PureComponent);
        (K({ type: 'quantity', component: te }), __webpack_require__(1369));
        var ne = E.Select.Option;
        (K({
          type: 'padding-margin',
          component: (function (e) {
            function t(t) {
              var n;
              return (
                ((n = e.call(this, t) || this).boxStyle = {
                  margin: { top: '', right: '', bottom: '', left: '' },
                  padding: { top: '', right: '', bottom: '', left: '' },
                  quantity: 'px',
                }),
                (n.initBoxStyle = function () {
                  var e = (n.props.jsonStore || {}).getJSONDataByKeyRoute,
                    t = n.props,
                    a = t.keyRoute,
                    o = t.targetJsonSchema,
                    l = e && a && e(a),
                    r = o.properties.margin,
                    i = o.properties.padding,
                    s = o.properties.quantity,
                    c = l.quantity || s.default,
                    u = l.margin || r.default,
                    d = l.padding || i.default;
                  ((u = (0, p.isNumber)(u) ? u.toString() : u || 'auto'),
                    (d = (0, p.isNumber)(d) ? d.toString() : d || 'auto'),
                    (n.boxStyle.quantity = c));
                  var m = u.split(' ');
                  ((n.boxStyle.margin.top = n.getStyleValText(m[0])),
                    (n.boxStyle.margin.right = n.getStyleValText(m[1], d)),
                    (n.boxStyle.margin.bottom = n.getStyleValText(
                      m[2] || m[0],
                    )),
                    (n.boxStyle.margin.left = n.getStyleValText(
                      m[3] || m[1],
                      d,
                    )));
                  var y = d.split(' ');
                  ((n.boxStyle.padding.top = n.getStyleValText(y[0])),
                    (n.boxStyle.padding.right = n.getStyleValText(y[1], d)),
                    (n.boxStyle.padding.bottom = n.getStyleValText(
                      y[2] || y[0],
                    )),
                    (n.boxStyle.padding.left = n.getStyleValText(
                      y[3] || y[1],
                      d,
                    )));
                }),
                (n.getStyleValText = function (e, t) {
                  var n = 'auto';
                  return (
                    'auto' === e ||
                    0 === e ||
                    '' === e ||
                    '0' === e ||
                    /^\$/.test(e)
                      ? (n = e)
                      : e
                        ? ((n = parseInt(e)),
                          (n = (0, p.isNumber)(n) ? n : 'auto'))
                        : void 0 !== t && (n = t),
                    n
                  );
                }),
                (n.getStyleVal = function (e) {
                  var t = '';
                  if ('auto' === e || 0 === e) t = e;
                  else {
                    if (/^\$/.test(e)) return e;
                    '' === e
                      ? (t = 'auto')
                      : e &&
                        ((t = parseInt(e)),
                        (t = (0, p.isNumber)(t) ? t : 'auto'));
                  }
                  return 'auto' === t || 0 === t
                    ? t
                    : '' + t + n.boxStyle.quantity;
                }),
                (n.setLayoutBoxStyle = function (e, t, a, o) {
                  if (t) n.linkLayoutBoxStyle(e, a);
                  else {
                    var l = n.getStyleValText(e);
                    ((n.boxStyle[a][o] = void 0 !== l ? l : ''),
                      n.updateBoxStyleState());
                  }
                }),
                (n.linkLayoutBoxStyle = function (e, t) {
                  var a = n.getStyleValText(e);
                  (void 0 !== a
                    ? ((n.boxStyle[t].top = a),
                      (n.boxStyle[t].right = a),
                      (n.boxStyle[t].bottom = a),
                      (n.boxStyle[t].left = a))
                    : ((n.boxStyle[t].top = ''),
                      (n.boxStyle[t].right = ''),
                      (n.boxStyle[t].bottom = ''),
                      (n.boxStyle[t].left = '')),
                    n.updateBoxStyleState());
                }),
                (n.updateBoxStyleState = function () {
                  var e = n.props,
                    t = e.keyRoute,
                    a = (e.jsonStore || {}).updateFormValueData,
                    o = n.state.renderAction,
                    l = {
                      margin: n.getMarginValue(),
                      padding: n.getPaddingValue(),
                      quantity: n.boxStyle.quantity,
                    };
                  (a && t && a(t, l), n.setState({ renderAction: !o }));
                }),
                (n.getQuantity = function (e) {
                  var t = n.props.targetJsonSchema.properties.quantity;
                  return e.quantity || t.default;
                }),
                (n.getSelectAfter = function (e) {
                  return o.createElement('span', null, n.getQuantity(e));
                }),
                (n.quantityChange = function (e) {
                  var t = n.props,
                    a = t.keyRoute,
                    o = (t.jsonStore || {}).updateFormValueData,
                    l = {
                      margin: n.getMarginValue(),
                      padding: n.getPaddingValue(),
                      quantity: e,
                    };
                  o && a && o(a, l);
                }),
                (n.setType = function (e) {
                  n.setState({ type: e });
                }),
                (n.getMarginValue = function () {
                  return (
                    n.getStyleVal(n.boxStyle.margin.top) +
                    ' ' +
                    n.getStyleVal(n.boxStyle.margin.right) +
                    ' ' +
                    n.getStyleVal(n.boxStyle.margin.bottom) +
                    ' ' +
                    n.getStyleVal(n.boxStyle.margin.left)
                  );
                }),
                (n.getPaddingValue = function () {
                  return (
                    n.getStyleVal(n.boxStyle.padding.top) +
                    ' ' +
                    n.getStyleVal(n.boxStyle.padding.right) +
                    ' ' +
                    n.getStyleVal(n.boxStyle.padding.bottom) +
                    ' ' +
                    n.getStyleVal(n.boxStyle.padding.left)
                  );
                }),
                (n.state = { type: 'all', renderAction: !1 }),
                (n.updateBoxStyleState = n.updateBoxStyleState.bind(n)),
                (n.initBoxStyle = n.initBoxStyle.bind(n)),
                (n.getStyleValText = n.getStyleValText.bind(n)),
                (n.getSelectAfter = n.getSelectAfter.bind(n)),
                (n.setLayoutBoxStyle = n.setLayoutBoxStyle.bind(n)),
                (n.linkLayoutBoxStyle = n.linkLayoutBoxStyle.bind(n)),
                (n.getSelectAfter = n.getSelectAfter.bind(n)),
                (n.quantityChange = n.quantityChange.bind(n)),
                n
              );
            }
            a()(t, e);
            var n = t.prototype;
            return (
              (n.componentWillMount = function () {
                this.initBoxStyle();
              }),
              (n.componentWillReceiveProps = function (e) {
                this.initBoxStyle();
              }),
              (n.render = function () {
                var e = this,
                  t = this.props,
                  n = t.nodeKey,
                  a = t.jsonKey,
                  l = t.targetJsonSchema,
                  r = t.keyRoute,
                  i = this.props,
                  s = i.schemaStore,
                  c = i.jsonStore,
                  d = (s || {}).pageScreen,
                  m = c || {},
                  y = m.options,
                  h = m.getJSONDataByKeyRoute,
                  S = this.state,
                  f = S.renderAction,
                  g = S.type,
                  v = h(r) || {},
                  _ = l.autoComplete || !1,
                  b = this.getQuantity(v),
                  C = y || {},
                  x = [];
                C.GlobalOptions &&
                  (0, p.isArray)(C.GlobalOptions) &&
                  (x = C.GlobalOptions);
                var O = l.options || x,
                  N = l.style ? (0, w.K8)((0, u.toJS)(l.style)) : {},
                  k = l.titleStyle ? (0, w.K8)((0, u.toJS)(l.titleStyle)) : {},
                  j = l.contentStyle
                    ? (0, w.K8)((0, u.toJS)(l.contentStyle))
                    : {};
                return o.createElement(
                  'div',
                  {
                    className:
                      ('wideScreen' === d
                        ? 'wide-screen-element-warp'
                        : 'mobile-screen-element-warp') +
                      ' ' +
                      (f ? 'render-mark' : ''),
                    id: n,
                    style: N,
                  },
                  o.createElement(
                    'div',
                    { className: 'element-title', style: k },
                    o.createElement(
                      E.Tooltip,
                      {
                        title: 'wideScreen' === d ? l.description : '',
                        placement: 'top',
                      },
                      o.createElement(
                        'span',
                        { className: 'title-text', title: l.title },
                        l.title,
                        l.showKey &&
                          o.createElement(
                            'span',
                            null,
                            '（',
                            (0, p.truncate)(a || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === d &&
                      l.description &&
                      o.createElement(
                        E.Tooltip,
                        { title: l.description, placement: 'top' },
                        o.createElement(P.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  o.createElement(
                    'div',
                    {
                      className: 'content-item Style-PaddingAndMargin',
                      style: j,
                    },
                    o.createElement(
                      'div',
                      { className: 'Style-PaddingAndMargin-inner' },
                      o.createElement(
                        'div',
                        {
                          className:
                            'Style-PaddingAndMargin-label Style-PaddingAndMargin-label--custom',
                        },
                        o.createElement('div', {
                          className:
                            '\n                  Style-PaddingAndMargin-label-all\n                  ' +
                            ('all' === g
                              ? 'Style-PaddingAndMargin-label-all--active'
                              : ''),
                          onClick: function (t) {
                            return e.setType('all');
                          },
                        }),
                        o.createElement(
                          'div',
                          {
                            className:
                              '\n                Style-PaddingAndMargin-label-custom\n                ' +
                              ('custom' === g
                                ? 'Style-PaddingAndMargin-label-custom--active'
                                : ''),
                            onClick: function (t) {
                              return e.setType('custom');
                            },
                          },
                          o.createElement('div', null),
                          o.createElement('div', null),
                        ),
                      ),
                      'all' === g &&
                        o.createElement(
                          'div',
                          { style: { display: 'flex', marginTop: '5px' } },
                          o.createElement(
                            'div',
                            { className: 'Style-PaddingAndMargin-input' },
                            _ &&
                              o.createElement(
                                'div',
                                { style: { display: 'flex' } },
                                o.createElement(E.AutoComplete, {
                                  className:
                                    'ant-input layout-item-margin autoComplete-unit',
                                  style: { display: 'inline-block' },
                                  options: O,
                                  allowClear: !0,
                                  defaultValue: this.boxStyle.margin.top,
                                  onChange: function (t) {
                                    e.linkLayoutBoxStyle(t, 'margin');
                                  },
                                }),
                                o.createElement(
                                  E.Select,
                                  {
                                    className: 'autoComplete-unit-suffix',
                                    style: { display: 'inline-block' },
                                    defaultValue: b || 'px',
                                  },
                                  o.createElement(ne, { value: b }, b),
                                ),
                              ),
                            !_ &&
                              o.createElement(E.Input, {
                                name: 'layoutMargin',
                                addonAfter: this.getSelectAfter(v),
                                className: 'layout-item-margin',
                                size: 'small',
                                defaultValue: this.boxStyle.margin.top,
                                onChange: function (t) {
                                  var n = t.target.value;
                                  e.linkLayoutBoxStyle(n, 'margin');
                                },
                              }),
                            o.createElement(
                              'div',
                              {
                                className: 'Style-PaddingAndMargin-input-label',
                              },
                              '外边距',
                            ),
                          ),
                          o.createElement(
                            'div',
                            { className: 'Style-PaddingAndMargin-input' },
                            _ &&
                              o.createElement(
                                'div',
                                { style: { display: 'flex' } },
                                o.createElement(E.AutoComplete, {
                                  className:
                                    'ant-input layout-item-padding autoComplete-unit',
                                  style: { display: 'inline-block' },
                                  options: O,
                                  allowClear: !0,
                                  defaultValue: this.boxStyle.padding.top,
                                  onChange: function (t) {
                                    e.linkLayoutBoxStyle(t, 'padding');
                                  },
                                }),
                                o.createElement(
                                  E.Select,
                                  {
                                    className: 'autoComplete-unit-suffix',
                                    style: { display: 'inline-block' },
                                    defaultValue: b || 'px',
                                  },
                                  o.createElement(ne, { value: b }, b),
                                ),
                              ),
                            !_ &&
                              o.createElement(E.Input, {
                                name: 'layoutPadding',
                                addonAfter: this.getSelectAfter(v),
                                className: 'layout-item-padding',
                                size: 'small',
                                defaultValue: this.boxStyle.padding.top,
                                onChange: function (t) {
                                  var n = t.target.value;
                                  e.linkLayoutBoxStyle(n, 'padding');
                                },
                              }),
                            o.createElement(
                              'div',
                              {
                                className: 'Style-PaddingAndMargin-input-label',
                              },
                              '内边距',
                            ),
                          ),
                        ),
                    ),
                    'all' !== g &&
                      o.createElement(
                        'div',
                        {
                          className:
                            'Style-PaddingAndMargin-custom Style-PaddingAndMargin-custom--padding Style-PaddingAndMargin-custom--margin',
                        },
                        o.createElement(
                          E.Popover,
                          {
                            content: function () {
                              return o.createElement(
                                o.Fragment,
                                null,
                                _ &&
                                  o.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    o.createElement(E.AutoComplete, {
                                      className:
                                        'ant-input layout-item-padding autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: O,
                                      allowClear: !0,
                                      defaultValue: e.boxStyle.padding.top,
                                      onChange: function (t) {
                                        e.setLayoutBoxStyle(
                                          t,
                                          !1,
                                          'padding',
                                          'top',
                                        );
                                      },
                                    }),
                                    o.createElement(
                                      E.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: b || 'px',
                                      },
                                      o.createElement(ne, { value: b }, b),
                                    ),
                                  ),
                                !_ &&
                                  o.createElement(E.Input, {
                                    name: 'layoutPaddingTop',
                                    addonAfter: e.getSelectAfter(v),
                                    className: 'layout-item-padding',
                                    size: 'small',
                                    defaultValue: e.boxStyle.padding.top,
                                    onChange: function (t) {
                                      var n = t.target.value;
                                      e.setLayoutBoxStyle(
                                        n,
                                        !1,
                                        'padding',
                                        'top',
                                      );
                                    },
                                  }),
                              );
                            },
                            title: '',
                          },
                          o.createElement(
                            'div',
                            {
                              className:
                                'Style-PaddingAndMargin-custom-paddingTop',
                            },
                            o.createElement(
                              'div',
                              { className: 'Style-PaddingAndMargin-value' },
                              this.getStyleVal(this.boxStyle.padding.top) ||
                                '-',
                            ),
                          ),
                        ),
                        o.createElement(
                          E.Popover,
                          {
                            content: function () {
                              return o.createElement(
                                o.Fragment,
                                null,
                                _ &&
                                  o.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    o.createElement(E.AutoComplete, {
                                      className:
                                        'ant-input layout-item-padding autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: O,
                                      allowClear: !0,
                                      defaultValue: e.boxStyle.padding.right,
                                      onChange: function (t) {
                                        e.setLayoutBoxStyle(
                                          t,
                                          !1,
                                          'padding',
                                          'right',
                                        );
                                      },
                                    }),
                                    o.createElement(
                                      E.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: b || 'px',
                                      },
                                      o.createElement(ne, { value: b }, b),
                                    ),
                                  ),
                                !_ &&
                                  o.createElement(E.Input, {
                                    name: 'layoutPaddingTop',
                                    addonAfter: e.getSelectAfter(v),
                                    className: 'layout-item-padding',
                                    size: 'small',
                                    defaultValue: e.boxStyle.padding.right,
                                    onChange: function (t) {
                                      var n = t.target.value;
                                      e.setLayoutBoxStyle(
                                        n,
                                        !1,
                                        'padding',
                                        'right',
                                      );
                                    },
                                  }),
                              );
                            },
                            title: '',
                          },
                          o.createElement(
                            'div',
                            {
                              className:
                                'Style-PaddingAndMargin-custom-paddingRight',
                            },
                            o.createElement(
                              'div',
                              { className: 'Style-PaddingAndMargin-value' },
                              this.getStyleVal(this.boxStyle.padding.right) ||
                                '-',
                            ),
                          ),
                        ),
                        o.createElement(
                          E.Popover,
                          {
                            content: function () {
                              return o.createElement(
                                o.Fragment,
                                null,
                                _ &&
                                  o.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    o.createElement(E.AutoComplete, {
                                      className:
                                        'ant-input layout-item-padding autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: O,
                                      allowClear: !0,
                                      defaultValue: e.boxStyle.padding.bottom,
                                      onChange: function (t) {
                                        e.setLayoutBoxStyle(
                                          t,
                                          !1,
                                          'padding',
                                          'bottom',
                                        );
                                      },
                                    }),
                                    o.createElement(
                                      E.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: b || 'px',
                                      },
                                      o.createElement(ne, { value: b }, b),
                                    ),
                                  ),
                                !_ &&
                                  o.createElement(E.Input, {
                                    name: 'layoutPaddingBottom',
                                    addonAfter: e.getSelectAfter(v),
                                    className: 'layout-item-padding',
                                    size: 'small',
                                    defaultValue: e.boxStyle.padding.bottom,
                                    onChange: function (t) {
                                      var n = t.target.value;
                                      e.setLayoutBoxStyle(
                                        n,
                                        !1,
                                        'padding',
                                        'bottom',
                                      );
                                    },
                                  }),
                              );
                            },
                            title: '',
                          },
                          o.createElement(
                            'div',
                            {
                              className:
                                'Style-PaddingAndMargin-custom-paddingBottom',
                            },
                            o.createElement(
                              'div',
                              { className: 'Style-PaddingAndMargin-value' },
                              this.getStyleVal(this.boxStyle.padding.bottom) ||
                                '-',
                            ),
                          ),
                        ),
                        o.createElement(
                          E.Popover,
                          {
                            content: function () {
                              return o.createElement(
                                o.Fragment,
                                null,
                                _ &&
                                  o.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    o.createElement(E.AutoComplete, {
                                      className:
                                        'ant-input layout-item-padding autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: O,
                                      allowClear: !0,
                                      defaultValue: e.boxStyle.padding.left,
                                      onChange: function (t) {
                                        e.setLayoutBoxStyle(
                                          t,
                                          !1,
                                          'padding',
                                          'left',
                                        );
                                      },
                                    }),
                                    o.createElement(
                                      E.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: b || 'px',
                                      },
                                      o.createElement(ne, { value: b }, b),
                                    ),
                                  ),
                                !_ &&
                                  o.createElement(E.Input, {
                                    name: 'layoutPaddingLeft',
                                    addonAfter: e.getSelectAfter(v),
                                    className: 'layout-item-padding',
                                    size: 'small',
                                    defaultValue: e.boxStyle.padding.left,
                                    onChange: function (t) {
                                      var n = t.target.value;
                                      e.setLayoutBoxStyle(
                                        n,
                                        !1,
                                        'padding',
                                        'left',
                                      );
                                    },
                                  }),
                              );
                            },
                            title: '',
                          },
                          o.createElement(
                            'div',
                            {
                              className:
                                'Style-PaddingAndMargin-custom-paddingLeft',
                            },
                            o.createElement(
                              'div',
                              { className: 'Style-PaddingAndMargin-value' },
                              this.getStyleVal(this.boxStyle.padding.left) ||
                                '-',
                            ),
                          ),
                        ),
                        o.createElement(
                          E.Popover,
                          {
                            content: function () {
                              return o.createElement(
                                o.Fragment,
                                null,
                                _ &&
                                  o.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    o.createElement(E.AutoComplete, {
                                      className:
                                        'ant-input layout-item-margin autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: O,
                                      allowClear: !0,
                                      defaultValue: e.boxStyle.margin.top,
                                      onChange: function (t) {
                                        e.setLayoutBoxStyle(
                                          t,
                                          !1,
                                          'margin',
                                          'top',
                                        );
                                      },
                                    }),
                                    o.createElement(
                                      E.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: b || 'px',
                                      },
                                      o.createElement(ne, { value: b }, b),
                                    ),
                                  ),
                                !_ &&
                                  o.createElement(E.Input, {
                                    name: 'layoutMarginTop',
                                    addonAfter: e.getSelectAfter(v),
                                    className: 'layout-item-margin',
                                    size: 'small',
                                    defaultValue: e.boxStyle.margin.top,
                                    onChange: function (t) {
                                      var n = t.target.value;
                                      e.setLayoutBoxStyle(
                                        n,
                                        !1,
                                        'margin',
                                        'top',
                                      );
                                    },
                                  }),
                              );
                            },
                            title: '',
                          },
                          o.createElement(
                            'div',
                            {
                              className:
                                'Style-PaddingAndMargin-custom-marginTop',
                            },
                            o.createElement(
                              'div',
                              { className: 'Style-PaddingAndMargin-value' },
                              this.getStyleVal(this.boxStyle.margin.top) || '-',
                            ),
                          ),
                        ),
                        o.createElement(
                          E.Popover,
                          {
                            content: function () {
                              return o.createElement(
                                o.Fragment,
                                null,
                                _ &&
                                  o.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    o.createElement(E.AutoComplete, {
                                      className:
                                        'ant-input layout-item-margin autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: O,
                                      allowClear: !0,
                                      defaultValue: e.boxStyle.margin.right,
                                      onChange: function (t) {
                                        e.setLayoutBoxStyle(
                                          t,
                                          !1,
                                          'margin',
                                          'right',
                                        );
                                      },
                                    }),
                                    o.createElement(
                                      E.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: b || 'px',
                                      },
                                      o.createElement(ne, { value: b }, b),
                                    ),
                                  ),
                                !_ &&
                                  o.createElement(E.Input, {
                                    name: 'layoutMarginRight',
                                    addonAfter: e.getSelectAfter(v),
                                    className: 'layout-item-margin',
                                    size: 'small',
                                    defaultValue: e.boxStyle.margin.right,
                                    onChange: function (t) {
                                      var n = t.target.value;
                                      e.setLayoutBoxStyle(
                                        n,
                                        !1,
                                        'margin',
                                        'right',
                                      );
                                    },
                                  }),
                              );
                            },
                            title: '',
                          },
                          o.createElement(
                            'div',
                            {
                              className:
                                'Style-PaddingAndMargin-custom-marginRight',
                            },
                            o.createElement(
                              'div',
                              { className: 'Style-PaddingAndMargin-value' },
                              this.getStyleVal(this.boxStyle.margin.right) ||
                                '-',
                            ),
                          ),
                        ),
                        o.createElement(
                          E.Popover,
                          {
                            content: function () {
                              return o.createElement(
                                o.Fragment,
                                null,
                                _ &&
                                  o.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    o.createElement(E.AutoComplete, {
                                      className:
                                        'ant-input layout-item-margin autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: O,
                                      allowClear: !0,
                                      defaultValue: e.boxStyle.margin.bottom,
                                      onChange: function (t) {
                                        e.setLayoutBoxStyle(
                                          t,
                                          !1,
                                          'margin',
                                          'bottom',
                                        );
                                      },
                                    }),
                                    o.createElement(
                                      E.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: b || 'px',
                                      },
                                      o.createElement(ne, { value: b }, b),
                                    ),
                                  ),
                                !_ &&
                                  o.createElement(E.Input, {
                                    name: 'layoutMarginBottom',
                                    addonAfter: e.getSelectAfter(v),
                                    className: 'layout-item-margin',
                                    size: 'small',
                                    defaultValue: e.boxStyle.margin.bottom,
                                    onChange: function (t) {
                                      var n = t.target.value;
                                      e.setLayoutBoxStyle(
                                        n,
                                        !1,
                                        'margin',
                                        'bottom',
                                      );
                                    },
                                  }),
                              );
                            },
                            title: '',
                          },
                          o.createElement(
                            'div',
                            {
                              className:
                                'Style-PaddingAndMargin-custom-marginBottom',
                            },
                            o.createElement(
                              'div',
                              { className: 'Style-PaddingAndMargin-value' },
                              this.getStyleVal(this.boxStyle.margin.bottom) ||
                                '-',
                            ),
                          ),
                        ),
                        o.createElement(
                          E.Popover,
                          {
                            content: function () {
                              return o.createElement(
                                o.Fragment,
                                null,
                                _ &&
                                  o.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    o.createElement(E.AutoComplete, {
                                      className:
                                        'ant-input layout-item-margin autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: O,
                                      allowClear: !0,
                                      defaultValue: e.boxStyle.margin.left,
                                      onChange: function (t) {
                                        e.setLayoutBoxStyle(
                                          t,
                                          !1,
                                          'margin',
                                          'left',
                                        );
                                      },
                                    }),
                                    o.createElement(
                                      E.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: b || 'px',
                                      },
                                      o.createElement(ne, { value: b }, b),
                                    ),
                                  ),
                                !_ &&
                                  o.createElement(E.Input, {
                                    name: 'layoutMarginLeft',
                                    addonAfter: e.getSelectAfter(v),
                                    className: 'layout-item-margin',
                                    size: 'small',
                                    defaultValue: e.boxStyle.margin.left,
                                    onChange: function (t) {
                                      var n = t.target.value;
                                      e.setLayoutBoxStyle(
                                        n,
                                        !1,
                                        'margin',
                                        'left',
                                      );
                                    },
                                  }),
                              );
                            },
                            title: '',
                          },
                          o.createElement(
                            'div',
                            {
                              className:
                                'Style-PaddingAndMargin-custom-marginLeft',
                            },
                            o.createElement(
                              'div',
                              { className: 'Style-PaddingAndMargin-value' },
                              this.getStyleVal(this.boxStyle.margin.left) ||
                                '-',
                            ),
                          ),
                        ),
                      ),
                  ),
                );
              }),
              t
            );
          })(o.PureComponent),
        }),
          K({
            type: 'radio',
            component: (function (e) {
              function t(t) {
                var n;
                return (
                  ((n = e.call(this, t) || this).handleValueChange = function (
                    e,
                  ) {
                    var t = n.props,
                      a = t.keyRoute,
                      o = (t.jsonStore || {}).updateFormValueData,
                      l = e.target.value;
                    o && a && o(a, l);
                  }),
                  (n.handleValueChange = n.handleValueChange.bind(n)),
                  n
                );
              }
              a()(t, e);
              var n = t.prototype;
              return (
                (n.componentWillMount = function () {
                  L.x.call(this);
                }),
                (n.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (n.render = function () {
                  var e = this.props,
                    t = e.schemaStore,
                    n = e.jsonStore,
                    a = (t || {}).pageScreen,
                    l = (n || {}).getJSONDataByKeyRoute,
                    r = this.props,
                    i = r.nodeKey,
                    s = r.jsonKey,
                    c = r.keyRoute,
                    d = r.targetJsonSchema,
                    m = l && c && l(c),
                    y = d.options,
                    h = d.style ? (0, w.K8)((0, u.toJS)(d.style)) : {},
                    S = d.titleStyle
                      ? (0, w.K8)((0, u.toJS)(d.titleStyle))
                      : {},
                    f = d.contentStyle
                      ? (0, w.K8)((0, u.toJS)(d.contentStyle))
                      : {};
                  return o.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === a
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: i,
                      style: h,
                    },
                    o.createElement(
                      'div',
                      { className: 'element-title', style: S },
                      o.createElement(
                        E.Tooltip,
                        {
                          title: 'wideScreen' === a ? d.description : '',
                          placement: 'top',
                        },
                        o.createElement(
                          'span',
                          { className: 'title-text', title: d.title },
                          d.title,
                          d.showKey &&
                            o.createElement(
                              'span',
                              null,
                              '（',
                              (0, p.truncate)(s || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === a &&
                        d.description &&
                        o.createElement(
                          E.Tooltip,
                          { title: d.description, placement: 'top' },
                          o.createElement(P.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    o.createElement(
                      'div',
                      { className: 'content-item', style: f },
                      o.createElement(
                        'div',
                        { className: 'form-item-box' },
                        o.createElement(
                          E.Radio.Group,
                          {
                            style: { display: 'inline-block' },
                            onChange: this.handleValueChange,
                            defaultValue: null != m ? m : d.default,
                            disabled: d.readOnly,
                          },
                          y &&
                            y.length > 0 &&
                            y.map(function (e, t) {
                              var n = 'radio-' + t + '-' + (e.label || e.name);
                              return o.createElement(
                                E.Radio,
                                { value: e.value, key: n },
                                e.label,
                              );
                            }),
                        ),
                      ),
                    ),
                  );
                }),
                t
              );
            })(o.PureComponent),
          }),
          __webpack_require__(3014),
          K({
            type: 'button-group-select',
            component: (function (e) {
              function t(t) {
                var n;
                return (
                  ((n = e.call(this, t) || this).handleValueChange = function (
                    e,
                  ) {
                    var t = n.props,
                      a = t.keyRoute,
                      o = (t.jsonStore || {}).updateFormValueData,
                      l = e.target.value;
                    o && a && o(a, l);
                  }),
                  (n.handleValueChange = n.handleValueChange.bind(n)),
                  n
                );
              }
              a()(t, e);
              var n = t.prototype;
              return (
                (n.componentWillMount = function () {
                  L.x.call(this);
                }),
                (n.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (n.render = function () {
                  var e = this.props,
                    t = e.schemaStore,
                    n = e.jsonStore,
                    a = (t || {}).pageScreen,
                    l = (n || {}).getJSONDataByKeyRoute,
                    r = this.props,
                    i = r.nodeKey,
                    s = r.jsonKey,
                    c = r.keyRoute,
                    d = r.targetJsonSchema,
                    m = l && c && l(c),
                    y = d.options,
                    h = d.vertical || !1,
                    S = d.defaultActiveFirstOption || !1,
                    f = null != m ? m : d.default;
                  S &&
                    (null == f || '' === f) &&
                    y &&
                    y.length > 0 &&
                    (f = y[0].value);
                  var g = d.style ? (0, w.K8)((0, u.toJS)(d.style)) : {},
                    v = d.titleStyle
                      ? (0, w.K8)((0, u.toJS)(d.titleStyle))
                      : {},
                    _ = d.contentStyle
                      ? (0, w.K8)((0, u.toJS)(d.contentStyle))
                      : {};
                  return o.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === a
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: i,
                      style: g,
                    },
                    o.createElement(
                      'div',
                      { className: 'element-title', style: v },
                      o.createElement(
                        E.Tooltip,
                        {
                          title: 'wideScreen' === a ? d.description : '',
                          placement: 'top',
                        },
                        o.createElement(
                          'span',
                          { className: 'title-text', title: d.title },
                          d.title,
                          d.showKey &&
                            o.createElement(
                              'span',
                              null,
                              '（',
                              (0, p.truncate)(s || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === a &&
                        d.description &&
                        o.createElement(
                          E.Tooltip,
                          { title: d.description, placement: 'top' },
                          o.createElement(P.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    o.createElement(
                      'div',
                      { className: 'content-item', style: _ },
                      o.createElement(
                        'div',
                        {
                          className:
                            'form-item-box button-group-select-box' +
                            (h ? ' vertical' : ''),
                        },
                        o.createElement(
                          E.Radio.Group,
                          {
                            onChange: this.handleValueChange,
                            defaultValue: f,
                            disabled: d.readOnly,
                          },
                          y &&
                            y.length > 0 &&
                            y.map(function (e, t) {
                              var n = e.label || e.name,
                                a = 'btn-group-' + t + '-' + n;
                              return o.createElement(
                                E.Radio.Button,
                                { value: e.value, key: a },
                                n,
                              );
                            }),
                        ),
                      ),
                    ),
                  );
                }),
                t
              );
            })(o.PureComponent),
          }),
          K({
            type: 'checkboxes',
            component: (function (e) {
              function t(t) {
                var n;
                return (
                  ((n = e.call(this, t) || this).handleValueChange = function (
                    e,
                  ) {
                    var t = n.props,
                      a = t.keyRoute,
                      o = (t.jsonStore || {}).updateFormValueData;
                    o && a && o(a, e);
                  }),
                  (n.handleValueChange = n.handleValueChange.bind(n)),
                  n
                );
              }
              a()(t, e);
              var n = t.prototype;
              return (
                (n.componentWillMount = function () {
                  L.x.call(this);
                }),
                (n.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (n.render = function () {
                  var e = this.props,
                    t = e.schemaStore,
                    n = e.jsonStore,
                    a = (t || {}).pageScreen,
                    l = (n || {}).getJSONDataByKeyRoute,
                    r = this.props,
                    i = r.nodeKey,
                    s = r.jsonKey,
                    c = r.keyRoute,
                    d = r.targetJsonSchema,
                    m = (d.readOnly, l && c && l(c)),
                    y = d.options,
                    h = d.style ? (0, w.K8)((0, u.toJS)(d.style)) : {},
                    S = d.titleStyle
                      ? (0, w.K8)((0, u.toJS)(d.titleStyle))
                      : {},
                    f = d.contentStyle
                      ? (0, w.K8)((0, u.toJS)(d.contentStyle))
                      : {};
                  return o.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === a
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: i,
                      style: h,
                    },
                    o.createElement(
                      'div',
                      { className: 'element-title', style: S },
                      o.createElement(
                        E.Tooltip,
                        {
                          title: 'wideScreen' === a ? d.description : '',
                          placement: 'top',
                        },
                        o.createElement(
                          'span',
                          { className: 'title-text', title: d.title },
                          d.title,
                          d.showKey &&
                            o.createElement(
                              'span',
                              null,
                              '（',
                              (0, p.truncate)(s || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === a &&
                        d.description &&
                        o.createElement(
                          E.Tooltip,
                          { title: d.description, placement: 'top' },
                          o.createElement(P.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    o.createElement(
                      'div',
                      { className: 'content-item', style: f },
                      o.createElement(
                        'div',
                        { className: 'form-item-box' },
                        o.createElement(
                          E.Checkbox.Group,
                          {
                            style: { display: 'inline-block' },
                            onChange: this.handleValueChange,
                            defaultValue: null != m ? m : d.default,
                            disabled: d.readOnly,
                          },
                          y &&
                            y.length > 0 &&
                            y.map(function (e, t) {
                              var n = e.label || e.name,
                                a = 'select-' + t + '-' + n;
                              return o.createElement(
                                E.Checkbox,
                                { value: e.value, key: a },
                                n,
                              );
                            }),
                        ),
                      ),
                    ),
                  );
                }),
                t
              );
            })(o.PureComponent),
          }));
        var ae = (function (e) {
          function t(t) {
            var n;
            return (
              ((n = e.call(this, t) || this).handleInputChange = function (e) {
                var t = e.target.value;
                n.handleValueChange(t);
              }),
              (n.handleValueChange = function (e) {
                var t = n.props,
                  a = t.keyRoute,
                  o = (t.jsonStore || {}).updateFormValueData;
                n.props.onChange ? n.props.onChange(e) : o(a, e);
              }),
              (n.handleInputChange = n.handleInputChange.bind(n)),
              (n.handleValueChange = n.handleValueChange.bind(n)),
              n
            );
          }
          a()(t, e);
          var n = t.prototype;
          return (
            (n.componentWillMount = function () {
              L.x.call(this);
            }),
            (n.componentWillReceiveProps = function (e) {
              e.keyRoute !== this.props.keyRoute && L.x.call(this, e.keyRoute);
            }),
            (n.render = function () {
              var e = this.props,
                t = e.schemaStore,
                n = e.jsonStore,
                a = (t || {}).pageScreen,
                l = n || {},
                r = l.options,
                i = l.readField,
                s =
                  void 0 === i
                    ? null == n
                      ? void 0
                      : n.getJSONDataByKeyRoute
                    : i,
                c = this.props,
                d = c.nodeKey,
                m = c.jsonKey,
                y = c.keyRoute,
                h = c.targetJsonSchema,
                S = y && s(y),
                f = h.readOnly || !1,
                g = h.isRequired || !1,
                v = h.autoComplete || !1,
                _ = r || {},
                b = [];
              _.GlobalOptions &&
                (0, p.isArray)(_.GlobalOptions) &&
                (b = _.GlobalOptions);
              var C = h.options || b,
                x = h.style ? (0, w.K8)((0, u.toJS)(h.style)) : {},
                O = h.titleStyle ? (0, w.K8)((0, u.toJS)(h.titleStyle)) : {},
                N = h.contentStyle
                  ? (0, w.K8)((0, u.toJS)(h.contentStyle))
                  : {};
              return o.createElement(
                'div',
                {
                  className:
                    'wideScreen' === a
                      ? 'wide-screen-element-warp'
                      : 'mobile-screen-element-warp',
                  id: d,
                  style: x,
                },
                o.createElement(
                  'div',
                  { className: 'element-title', style: O },
                  o.createElement(
                    E.Tooltip,
                    {
                      title: 'wideScreen' === a ? h.description : '',
                      placement: 'top',
                    },
                    o.createElement(
                      'span',
                      { className: 'title-text', title: h.title },
                      h.title,
                      h.showKey &&
                        o.createElement(
                          'span',
                          null,
                          '（',
                          (0, p.truncate)(m || '', { length: 15 }),
                          '）',
                        ),
                    ),
                  ),
                  'mobileScreen' === a &&
                    h.description &&
                    o.createElement(
                      E.Tooltip,
                      { title: h.description, placement: 'top' },
                      o.createElement(P.InfoCircleOutlined, {
                        className: 'info-icon',
                      }),
                    ),
                ),
                o.createElement(
                  'div',
                  { className: 'content-item', style: N },
                  o.createElement(
                    'div',
                    { className: 'form-item-box' },
                    v &&
                      o.createElement(E.AutoComplete, {
                        className: 'ant-input',
                        style: { display: 'inline-block' },
                        options: C,
                        disabled: f,
                        allowClear: !0,
                        placeholder: h.placeholder || '请输入' + h.title,
                        defaultValue: null != S ? S : h.default,
                        onChange: this.handleValueChange,
                      }),
                    !v &&
                      o.createElement(E.Input, {
                        style: { display: 'inline-flex' },
                        disabled: f,
                        required: g,
                        allowClear: !0,
                        placeholder: h.placeholder || '请输入' + h.title,
                        defaultValue: null != S ? S : h.default,
                        onPressEnter: this.handleInputChange,
                        onBlur: this.handleInputChange,
                      }),
                  ),
                ),
              );
            }),
            t
          );
        })(o.PureComponent);
        K({ type: 'input', component: ae });
        var oe = ae,
          le = E.Input.TextArea;
        (K({
          type: 'textarea',
          component: (function (e) {
            function t(t) {
              var n;
              return (
                ((n = e.call(this, t) || this).handleValueChange = function (
                  e,
                ) {
                  var t = n.props,
                    a = t.keyRoute,
                    o = (t.jsonStore || {}).updateFormValueData,
                    l = e.target.value;
                  o && a && o(a, l);
                }),
                (n.handleValueChange = n.handleValueChange.bind(n)),
                n
              );
            }
            a()(t, e);
            var n = t.prototype;
            return (
              (n.componentWillMount = function () {
                L.x.call(this);
              }),
              (n.componentWillReceiveProps = function (e) {
                e.keyRoute !== this.props.keyRoute &&
                  L.x.call(this, e.keyRoute);
              }),
              (n.render = function () {
                var e = this.props,
                  t = e.schemaStore,
                  n = e.jsonStore,
                  a = (t || {}).pageScreen,
                  l = (n || {}).readField,
                  r =
                    void 0 === l
                      ? null == n
                        ? void 0
                        : n.getJSONDataByKeyRoute
                      : l,
                  i = this.props,
                  s = i.keyRoute,
                  c = i.jsonKey,
                  d = i.nodeKey,
                  m = i.targetJsonSchema,
                  y = r && s && r(s),
                  h = m.readOnly || !1,
                  S = m.isRequired || !1,
                  f = m.style ? (0, w.K8)((0, u.toJS)(m.style)) : {},
                  g = m.titleStyle ? (0, w.K8)((0, u.toJS)(m.titleStyle)) : {},
                  v = m.contentStyle
                    ? (0, w.K8)((0, u.toJS)(m.contentStyle))
                    : {};
                return o.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === a
                        ? 'wide-screen-element-warp container-warp'
                        : 'mobile-screen-element-warp',
                    id: d,
                    style: f,
                  },
                  o.createElement(
                    'div',
                    { className: 'element-title', style: g },
                    o.createElement(
                      E.Tooltip,
                      {
                        title: 'wideScreen' === a ? m.description : '',
                        placement: 'top',
                      },
                      o.createElement(
                        'span',
                        { className: 'title-text', title: m.title },
                        m.title,
                        m.showKey &&
                          o.createElement(
                            'span',
                            null,
                            '（',
                            (0, p.truncate)(c || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === a &&
                      m.description &&
                      o.createElement(
                        E.Tooltip,
                        { title: m.description, placement: 'top' },
                        o.createElement(P.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  o.createElement(
                    'div',
                    { className: 'content-item', style: v },
                    o.createElement(
                      'div',
                      { className: 'form-item-box' },
                      o.createElement(le, {
                        style: { display: 'inline-block' },
                        rows: 4,
                        disabled: h,
                        required: S,
                        placeholder: m.placeholder || '请输入' + m.title,
                        defaultValue: null != y ? y : m.default,
                        onPressEnter: this.handleValueChange,
                        onBlur: this.handleValueChange,
                      }),
                    ),
                  ),
                );
              }),
              t
            );
          })(o.PureComponent),
        }),
          __webpack_require__(978),
          K({
            type: 'number',
            component: (function (e) {
              function t(t) {
                var n;
                return (
                  ((n = e.call(this, t) || this).handleValueChange = function (
                    e,
                  ) {
                    var t = n.props,
                      a = t.keyRoute,
                      o = t.jsonStore,
                      l = t.targetJsonSchema,
                      r = (o || {}).updateFormValueData;
                    e && e < l.minimum
                      ? E.message.warning(
                          '小于设定的最小数值' + l.minimum + '，请重新输入。',
                        )
                      : e && e > l.maximum
                        ? E.message.warning(
                            '超过设定的最大数值' + l.maximum + '，请重新输入。',
                          )
                        : r && a && r(a, e);
                  }),
                  (n.numberChange = function (e, t) {
                    var a = n.props.keyRoute,
                      o = 0;
                    (t && (o = t),
                      'plus' === e ? (o += 1) : 'minus' === e && (o -= 1),
                      n.handleValueChange(o),
                      n.setState({ renderTime: new Date().getTime() }));
                    var l = document.getElementById('inputNumber-' + a);
                    l && (l.value = o);
                  }),
                  (n.state = { renderTime: new Date().getTime() }),
                  (n.handleValueChange = n.handleValueChange.bind(n)),
                  n
                );
              }
              a()(t, e);
              var n = t.prototype;
              return (
                (n.componentWillMount = function () {
                  L.x.call(this);
                }),
                (n.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (n.render = function () {
                  var e = this,
                    t = this.props,
                    n = t.schemaStore,
                    a = t.jsonStore,
                    l = (n || {}).pageScreen,
                    r = (a || {}).readField,
                    i =
                      void 0 === r
                        ? null == a
                          ? void 0
                          : a.getJSONDataByKeyRoute
                        : r,
                    s = this.props,
                    c = s.keyRoute,
                    d = s.jsonKey,
                    m = s.targetJsonSchema,
                    y = this.state.renderTime,
                    h = i && c && i(c),
                    S = m.readOnly || !1,
                    f = m.isRequired || !1,
                    g = (0, w.y8)(m.type),
                    v = m.style ? (0, w.K8)((0, u.toJS)(m.style)) : {},
                    _ = m.titleStyle
                      ? (0, w.K8)((0, u.toJS)(m.titleStyle))
                      : {},
                    b = m.contentStyle
                      ? (0, w.K8)((0, u.toJS)(m.contentStyle))
                      : {};
                  return o.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === l
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp ' +
                            (g ? 'two-col-element-warp' : ''),
                      style: v,
                    },
                    o.createElement(
                      'div',
                      { className: 'element-title', style: _ },
                      o.createElement(
                        E.Tooltip,
                        {
                          title: 'wideScreen' === l ? m.description : '',
                          placement: 'top',
                        },
                        o.createElement(
                          'span',
                          { className: 'title-text', title: m.title },
                          m.title,
                          m.showKey &&
                            o.createElement(
                              'span',
                              null,
                              '（',
                              (0, p.truncate)(d || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === l &&
                        m.description &&
                        o.createElement(
                          E.Tooltip,
                          { title: m.description, placement: 'top' },
                          o.createElement(P.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    o.createElement(
                      'div',
                      { className: 'content-item', style: b },
                      o.createElement(
                        'div',
                        { className: 'form-item-box' },
                        o.createElement(
                          'div',
                          { className: 'input-number-wrap' },
                          o.createElement(
                            'div',
                            {
                              className: 'number-btn minus',
                              title: '点击减1',
                              onClick: function (t) {
                                e.numberChange(
                                  'minus',
                                  (0, w.GT)(h) ? h : m.default,
                                );
                              },
                            },
                            '-',
                          ),
                          o.createElement(E.InputNumber, {
                            key: 'inputNumber-' + y,
                            id: 'inputNumber-' + c,
                            className: 'number-cont',
                            style: { display: 'inline-block' },
                            disabled: S,
                            required: f,
                            placeholder: m.placeholder || '请输入' + m.title,
                            min: m.minimum || 0,
                            max: m.maximum || 1e6,
                            defaultValue: (0, w.GT)(h) ? h : m.default,
                            onChange: this.handleValueChange,
                          }),
                          o.createElement(
                            'div',
                            {
                              className: 'number-btn plus',
                              title: '点击加1',
                              onClick: function (t) {
                                e.numberChange(
                                  'plus',
                                  (0, w.GT)(h) ? h : m.default,
                                );
                              },
                            },
                            '+',
                          ),
                        ),
                      ),
                    ),
                  );
                }),
                t
              );
            })(o.PureComponent),
          }));
        var re = require('rc-switch'),
          ie = __webpack_require__.n(re);
        (K({
          type: 'boolean',
          component:
            (require('rc-switch/assets/index.css'),
            __webpack_require__(3431),
            (function (e) {
              function t(t) {
                var n;
                return (
                  ((n = e.call(this, t) || this).handleValueChange = function (
                    e,
                  ) {
                    var t = n.props,
                      a = t.keyRoute,
                      o = (t.jsonStore || {}).updateFormValueData;
                    o && a && o(a, e);
                  }),
                  (n.handleValueChange = n.handleValueChange.bind(n)),
                  n
                );
              }
              a()(t, e);
              var n = t.prototype;
              return (
                (n.componentWillMount = function () {
                  L.x.call(this);
                }),
                (n.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (n.render = function () {
                  var e = this.props,
                    t = e.schemaStore,
                    n = e.jsonStore,
                    a = (t || {}).pageScreen,
                    l = (n || {}).readField,
                    r =
                      void 0 === l
                        ? null == n
                          ? void 0
                          : n.getJSONDataByKeyRoute
                        : l,
                    i = this.props,
                    s = i.keyRoute,
                    c = i.jsonKey,
                    d = i.nodeKey,
                    m = i.targetJsonSchema,
                    y = r && s && r(s),
                    h = (0, w.y8)(m.type),
                    S = m.style ? (0, w.K8)((0, u.toJS)(m.style)) : {},
                    f = m.titleStyle
                      ? (0, w.K8)((0, u.toJS)(m.titleStyle))
                      : {},
                    g = m.contentStyle
                      ? (0, w.K8)((0, u.toJS)(m.contentStyle))
                      : {};
                  return o.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === a
                          ? 'boolean-form-item wide-screen-element-warp'
                          : 'boolean-form-item mobile-screen-element-warp ' +
                            (h ? 'two-col-element-warp' : ''),
                      id: d,
                      style: S,
                    },
                    o.createElement(
                      'div',
                      { className: 'element-title', style: f },
                      o.createElement(
                        E.Tooltip,
                        {
                          title: 'wideScreen' === a ? m.description : '',
                          placement: 'top',
                        },
                        o.createElement(
                          'span',
                          { className: 'title-text', title: m.title },
                          m.title,
                          m.showKey &&
                            o.createElement(
                              'span',
                              null,
                              '（',
                              (0, p.truncate)(c || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === a &&
                        m.description &&
                        o.createElement(
                          E.Tooltip,
                          { title: m.description, placement: 'top' },
                          o.createElement(P.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    o.createElement(
                      'div',
                      { className: 'content-item', style: g },
                      o.createElement(
                        'div',
                        { className: 'form-item-box' },
                        o.createElement(ie(), {
                          style: { display: 'inline-block' },
                          defaultChecked: void 0 !== y ? y : m.default,
                          checkedChildren: 'true',
                          unCheckedChildren: 'false',
                          onChange: this.handleValueChange,
                          disabled: m.readOnly,
                        }),
                      ),
                    ),
                  );
                }),
                t
              );
            })(o.PureComponent)),
        }),
          __webpack_require__(8849));
        var se = E.Select.Option;
        (K({
          type: 'select',
          component: (function (e) {
            function t(t) {
              var n;
              return (
                ((n = e.call(this, t) || this).optionValue = {}),
                (n.handleValueChange = function (e, t) {
                  var a = n.props,
                    o = a.keyRoute,
                    l = a.jsonStore,
                    r = a.targetJsonSchema,
                    i = (l || {}).updateFormValueData,
                    s = e,
                    c = r.withLabel;
                  if ((0, p.isArray)(e)) {
                    var u = [];
                    (e.forEach(function (e, a) {
                      var o,
                        l = e;
                      (0, p.isObject)(l) &&
                        (l = JSON.stringify(e)).replaceAll(' ', '');
                      var r =
                        null !== (o = n.optionValue[l]) && void 0 !== o ? o : e;
                      (c &&
                        t &&
                        (0, p.isArray)(t) &&
                        (r = { value: r, label: t[a].children || t[a].label }),
                        u.push(r));
                    }),
                      (s = u));
                  } else {
                    var d;
                    ((s =
                      null !== (d = n.optionValue[e]) && void 0 !== d ? d : e),
                      c &&
                        t &&
                        (s = { value: s, label: t.children || t.label }));
                  }
                  i && o && i(o, s);
                }),
                (n.handleValueChange = n.handleValueChange.bind(n)),
                n
              );
            }
            a()(t, e);
            var n = t.prototype;
            return (
              (n.componentWillMount = function () {
                L.x.call(this);
              }),
              (n.componentWillReceiveProps = function (e) {
                e.keyRoute !== this.props.keyRoute &&
                  L.x.call(this, e.keyRoute);
              }),
              (n.render = function () {
                var e,
                  t,
                  n,
                  a = this.props,
                  l = a.schemaStore,
                  r = a.jsonStore,
                  i = (l || {}).pageScreen,
                  s = (r || {}).getJSONDataByKeyRoute,
                  c = this.props,
                  d = c.nodeKey,
                  m = c.jsonKey,
                  y = c.keyRoute,
                  h = c.targetJsonSchema,
                  S = h.readOnly || !1,
                  f = s(y),
                  g = h.options,
                  v = (0, w.y8)(h.type),
                  _ = (0, w.or)((0, u.toJS)(g));
                if (
                  ((g = _.options),
                  (this.optionValue = _.optionValue),
                  (0, p.isArray)(f))
                ) {
                  var b = [];
                  (f.forEach(function (e) {
                    var t = e;
                    ((0, p.isObject)(t) && (t = JSON.stringify(e)), b.push(t));
                  }),
                    (f = b));
                }
                var C = null != f ? f : h.default;
                (0, p.isObject)(C) && (C = JSON.stringify(C));
                var x = h.style ? (0, w.K8)((0, u.toJS)(h.style)) : {},
                  O = h.titleStyle ? (0, w.K8)((0, u.toJS)(h.titleStyle)) : {},
                  N = h.contentStyle
                    ? (0, w.K8)((0, u.toJS)(h.contentStyle))
                    : {};
                return o.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === i
                        ? 'wide-screen-element-warp'
                        : 'mobile-screen-element-warp ' +
                          (v ? 'two-col-element-warp' : ''),
                    id: d,
                    style: x,
                  },
                  o.createElement(
                    'div',
                    { className: 'element-title', style: O },
                    o.createElement(
                      E.Tooltip,
                      {
                        title: 'wideScreen' === i ? h.description : '',
                        placement: 'top',
                      },
                      o.createElement(
                        'span',
                        { className: 'title-text', title: h.title },
                        h.title,
                        h.showKey &&
                          o.createElement(
                            'span',
                            null,
                            '（',
                            (0, p.truncate)(m || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === i &&
                      h.description &&
                      o.createElement(
                        E.Tooltip,
                        { title: h.description, placement: 'top' },
                        o.createElement(P.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  o.createElement(
                    'div',
                    { className: 'content-item', style: N },
                    o.createElement(
                      'div',
                      { className: 'form-item-box select-box' },
                      o.createElement(
                        E.Select,
                        {
                          showSearch:
                            null === (e = h.showSearch) || void 0 === e || e,
                          mode: h.multiple ? 'multiple' : void 0,
                          defaultActiveFirstOption:
                            null !== (t = h.defaultActiveFirstOption) &&
                            void 0 !== t &&
                            t,
                          style: { display: 'inline-block', minWidth: '120px' },
                          onChange: this.handleValueChange,
                          defaultValue: C,
                          disabled: S,
                          allowClear:
                            null === (n = h.allowClear) || void 0 === n || n,
                        },
                        g &&
                          g.length > 0 &&
                          g.map(function (e, t) {
                            var n = e.label || e.name,
                              a = d + '-select-' + n;
                            return o.createElement(
                              se,
                              { value: e.value, key: a },
                              n,
                            );
                          }),
                      ),
                    ),
                  ),
                );
              }),
              t
            );
          })(o.PureComponent),
        }),
          __webpack_require__(2153),
          K({
            type: 'cascader',
            component: (function (e) {
              function t(t) {
                var n;
                return (
                  ((n = e.call(this, t) || this).handleValueChange = function (
                    e,
                  ) {
                    var t = n.props,
                      a = t.keyRoute,
                      o = (t.jsonStore || {}).updateFormValueData;
                    o && a && o(a, e);
                  }),
                  (n.handleValueChange = n.handleValueChange.bind(n)),
                  n
                );
              }
              a()(t, e);
              var n = t.prototype;
              return (
                (n.componentWillMount = function () {
                  L.x.call(this);
                }),
                (n.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (n.render = function () {
                  var e,
                    t,
                    n,
                    a = this.props,
                    l = a.schemaStore,
                    r = a.jsonStore,
                    i = (l || {}).pageScreen,
                    s = (r || {}).getJSONDataByKeyRoute,
                    c = this.props,
                    d = c.nodeKey,
                    m = c.jsonKey,
                    y = c.keyRoute,
                    h = c.targetJsonSchema,
                    S = s && y && s(y),
                    f = h.options || [],
                    g = (0, w.y8)(h.type),
                    v =
                      (h.readOnly,
                      h.style ? (0, w.K8)((0, u.toJS)(h.style)) : {}),
                    _ = h.titleStyle
                      ? (0, w.K8)((0, u.toJS)(h.titleStyle))
                      : {},
                    b = h.contentStyle
                      ? (0, w.K8)((0, u.toJS)(h.contentStyle))
                      : {};
                  return o.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === i
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp ' +
                            (g ? 'two-col-element-warp' : ''),
                      id: d,
                      style: v,
                    },
                    o.createElement(
                      'div',
                      { className: 'element-title', style: _ },
                      o.createElement(
                        E.Tooltip,
                        {
                          title: 'wideScreen' === i ? h.description : '',
                          placement: 'top',
                        },
                        o.createElement(
                          'span',
                          { className: 'title-text', title: h.title },
                          h.title,
                          h.showKey &&
                            o.createElement(
                              'span',
                              null,
                              '（',
                              (0, p.truncate)(m || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === i &&
                        h.description &&
                        o.createElement(
                          E.Tooltip,
                          { title: h.description, placement: 'top' },
                          o.createElement(P.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    o.createElement(
                      'div',
                      { className: 'content-item', style: b },
                      o.createElement(
                        'div',
                        { className: 'form-item-box select-box' },
                        o.createElement(E.Cascader, {
                          showSearch:
                            null === (e = h.showSearch) || void 0 === e || e,
                          style: { display: 'inline-block', minWidth: '120px' },
                          options: f,
                          onChange: this.handleValueChange,
                          defaultValue: null != S ? S : h.default,
                          disabled: h.readOnly,
                          allowClear:
                            null === (t = h.allowClear) || void 0 === t || t,
                          multiple:
                            null !== (n = h.multiple) && void 0 !== n && n,
                        }),
                      ),
                    ),
                  );
                }),
                t
              );
            })(o.PureComponent),
          }),
          K({
            type: 'input-image',
            component: (function (e) {
              function n(t) {
                var n;
                return (
                  ((n = e.call(this, t) || this).handleImageChange = function (
                    e,
                  ) {
                    var t = n.props,
                      a = t.keyRoute,
                      o = (t.jsonStore || {}).updateFormValueData;
                    if ('uploading' !== e.file.status) {
                      if ('done' === e.file.status) {
                        var l = e.file.response || {};
                        l.url && o && a && o(a, l.url);
                      } else
                        'error' === e.file.status &&
                          E.message.error(e.file.name + ' 图片上传失败。');
                      n.setState({ loading: !1 });
                    } else n.setState({ loading: !0 });
                  }),
                  (n.handleDeleteChange = function () {
                    var e = n.props,
                      t = e.keyRoute,
                      a = (e.jsonStore || {}).updateFormValueData;
                    a && t && a(t, '');
                  }),
                  (n.state = { loading: !1 }),
                  (n.handleImageChange = n.handleImageChange.bind(n)),
                  (n.handleDeleteChange = n.handleDeleteChange.bind(n)),
                  n
                );
              }
              a()(n, e);
              var l = n.prototype;
              return (
                (l.componentWillMount = function () {
                  L.x.call(this);
                }),
                (l.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (l.render = function () {
                  var e,
                    n = this.props,
                    a = n.schemaStore,
                    l = n.jsonStore,
                    r = (a || {}).pageScreen,
                    i = l || {},
                    s = i.getJSONDataByKeyRoute,
                    c = i.options,
                    d = this.props,
                    m = d.nodeKey,
                    y = d.jsonKey,
                    h = d.keyRoute,
                    S = d.targetJsonSchema,
                    f = c || {},
                    g = this.state.loading,
                    v = h && s(h),
                    _ = S.readOnly || !1,
                    b = [];
                  v && (0, p.isArray)(v)
                    ? (b = v)
                    : v && (0, p.isString)(v) && b.push(v);
                  var C = {
                      name: 'file',
                      action: S.uploadAction || f.uploadAction,
                      accept: S.accept || f.uploadAccept || '.jpeg,.jpg,.png',
                      maxCount: (S.multiple && S.maxCount) || 1,
                      defaultFileList: b,
                      listType:
                        null !== (e = S.listType) && void 0 !== e
                          ? e
                          : 'picture-card',
                      withCredentials: !0,
                      method: S.uploadMethod || f.uploadMethod || 'POST',
                      headers: {},
                      onChange: this.handleImageChange,
                      onRemove: this.handleDeleteChange,
                    },
                    x = S.style ? (0, w.K8)((0, u.toJS)(S.style)) : {},
                    O = S.titleStyle
                      ? (0, w.K8)((0, u.toJS)(S.titleStyle))
                      : {},
                    N = S.contentStyle
                      ? (0, w.K8)((0, u.toJS)(S.contentStyle))
                      : {};
                  return o.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === r
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: m,
                      style: x,
                    },
                    o.createElement(
                      'div',
                      { className: 'element-title', style: O },
                      o.createElement(
                        E.Tooltip,
                        {
                          title: 'wideScreen' === r ? S.description : '',
                          placement: 'top',
                        },
                        o.createElement(
                          'span',
                          { className: 'title-text', title: S.title },
                          S.title,
                          S.showKey &&
                            o.createElement(
                              'span',
                              null,
                              '（',
                              (0, p.truncate)(y || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === r &&
                        S.description &&
                        o.createElement(
                          E.Tooltip,
                          { title: S.description, placement: 'top' },
                          o.createElement(P.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    o.createElement(
                      'div',
                      { className: 'content-item', style: N },
                      o.createElement(
                        'div',
                        { className: 'form-item-box' },
                        o.createElement(
                          E.Upload,
                          t()({}, C, { disabled: _ }),
                          o.createElement(
                            'button',
                            {
                              style: {
                                border: 0,
                                background: 'none',
                                cursor: 'pointer',
                              },
                              type: 'button',
                            },
                            g
                              ? o.createElement(P.LoadingOutlined, null)
                              : o.createElement(P.PlusOutlined, null),
                            o.createElement(
                              'div',
                              { style: { marginTop: 8 } },
                              '上传图片',
                            ),
                          ),
                        ),
                      ),
                    ),
                  );
                }),
                n
              );
            })(o.PureComponent),
          }));
        var ce = require('moment'),
          ue = __webpack_require__.n(ce),
          pe = {
            'date-time': 'YYYY-MM-DD HH:mm',
            date: 'YYYY-MM-DD',
            time: 'HH:mm',
          },
          de = (function (e) {
            function t(t) {
              var n;
              return (
                ((n = e.call(this, t) || this).handleValueChange = function (
                  e,
                  t,
                ) {
                  var a = n.props,
                    o = a.keyRoute,
                    l = (a.jsonStore || {}).updateFormValueData;
                  l && o && l(o, t);
                }),
                (n.handleValueChange = n.handleValueChange.bind(n)),
                n
              );
            }
            a()(t, e);
            var n = t.prototype;
            return (
              (n.componentWillMount = function () {
                L.x.call(this);
              }),
              (n.componentWillReceiveProps = function (e) {
                e.keyRoute !== this.props.keyRoute &&
                  L.x.call(this, e.keyRoute);
              }),
              (n.render = function () {
                var e = this.props,
                  t = e.schemaStore,
                  n = e.jsonStore,
                  a = (t || {}).pageScreen,
                  l = (n || {}).readField,
                  r =
                    void 0 === l
                      ? null == n
                        ? void 0
                        : n.getJSONDataByKeyRoute
                      : l,
                  i = this.props,
                  s = i.keyRoute,
                  c = i.jsonKey,
                  d = i.nodeKey,
                  m = i.targetJsonSchema,
                  y = m.type,
                  h = m.readOnly || !1,
                  S = m.isRequired || !1,
                  f = pe[y] || pe[0],
                  g = r && s && r(s),
                  v = null != g ? g : m.default,
                  _ = (0, w.y8)(y),
                  b = m.style ? (0, w.K8)((0, u.toJS)(m.style)) : {},
                  C = m.titleStyle ? (0, w.K8)((0, u.toJS)(m.titleStyle)) : {},
                  x = m.contentStyle
                    ? (0, w.K8)((0, u.toJS)(m.contentStyle))
                    : {};
                return o.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === a
                        ? 'wide-screen-element-warp'
                        : 'mobile-screen-element-warp ' +
                          (_ ? 'two-col-element-warp' : ''),
                    id: d,
                    style: b,
                  },
                  o.createElement(
                    'div',
                    { className: 'element-title', style: C },
                    o.createElement(
                      E.Tooltip,
                      {
                        title: 'wideScreen' === a ? m.description : '',
                        placement: 'top',
                      },
                      o.createElement(
                        'span',
                        { className: 'title-text', title: m.title },
                        m.title,
                        m.showKey &&
                          o.createElement(
                            'span',
                            null,
                            '（',
                            (0, p.truncate)(c || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === a &&
                      m.description &&
                      o.createElement(
                        E.Tooltip,
                        { title: m.description, placement: 'top' },
                        o.createElement(P.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  o.createElement(
                    'div',
                    { className: 'content-item', style: x },
                    o.createElement(
                      'div',
                      { className: 'form-item-box' },
                      o.createElement(E.DatePicker, {
                        style: { display: 'inline-block' },
                        disabled: h,
                        required: S,
                        showTime: 'date-time' === y,
                        format: f,
                        placeholder: m.placeholder || '请输入' + m.title,
                        defaultValue: v && ue()(v, f),
                        onChange: this.handleValueChange,
                      }),
                    ),
                  ),
                );
              }),
              t
            );
          })(o.PureComponent);
        (K({ type: 'date', component: de }),
          K({ type: 'date-time', component: de }),
          K({
            type: 'time',
            component: (function (e) {
              function t(t) {
                var n;
                return (
                  ((n = e.call(this, t) || this).handleValueChange = function (
                    e,
                    t,
                  ) {
                    var a = n.props,
                      o = a.keyRoute,
                      l = (a.jsonStore || {}).updateFormValueData;
                    l && o && l(o, t);
                  }),
                  (n.handleValueChange = n.handleValueChange.bind(n)),
                  n
                );
              }
              a()(t, e);
              var n = t.prototype;
              return (
                (n.componentWillMount = function () {
                  L.x.call(this);
                }),
                (n.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (n.render = function () {
                  var e = this.props,
                    t = e.schemaStore,
                    n = e.jsonStore,
                    a = (t || {}).pageScreen,
                    l = (n || {}).readField,
                    r =
                      void 0 === l
                        ? null == n
                          ? void 0
                          : n.getJSONDataByKeyRoute
                        : l,
                    i = this.props,
                    s = i.nodeKey,
                    c = i.jsonKey,
                    d = i.keyRoute,
                    m = i.targetJsonSchema,
                    y = r && d && r(d),
                    h = null != y ? y : m.default,
                    S = m.readOnly || !1,
                    f = m.isRequired || !1,
                    g = (0, w.y8)(m.type),
                    v = m.style ? (0, w.K8)((0, u.toJS)(m.style)) : {},
                    _ = m.titleStyle
                      ? (0, w.K8)((0, u.toJS)(m.titleStyle))
                      : {},
                    b = m.contentStyle
                      ? (0, w.K8)((0, u.toJS)(m.contentStyle))
                      : {};
                  return o.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === a
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp ' +
                            (g ? 'two-col-element-warp' : ''),
                      id: s,
                      style: v,
                    },
                    o.createElement(
                      'div',
                      { className: 'element-title', style: _ },
                      o.createElement(
                        E.Tooltip,
                        {
                          title: 'wideScreen' === a ? m.description : '',
                          placement: 'top',
                        },
                        o.createElement(
                          'span',
                          { className: 'title-text', title: m.title },
                          m.title,
                          m.showKey &&
                            o.createElement(
                              'span',
                              null,
                              '（',
                              (0, p.truncate)(c || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === a &&
                        m.description &&
                        o.createElement(
                          E.Tooltip,
                          { title: m.description, placement: 'top' },
                          o.createElement(P.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    o.createElement(
                      'div',
                      { className: 'content-item', style: b },
                      o.createElement(
                        'div',
                        { className: 'form-item-box' },
                        o.createElement(E.TimePicker, {
                          style: { display: 'inline-block' },
                          disabled: S,
                          required: f,
                          placeholder: m.placeholder || '请输入' + m.title,
                          defaultValue: h && ue()(h, 'HH:mm'),
                          onChange: this.handleValueChange,
                        }),
                      ),
                    ),
                  );
                }),
                t
              );
            })(o.PureComponent),
          }),
          K({
            type: 'url',
            component: (function (e) {
              function t(t) {
                var n;
                return (
                  ((n = e.call(this, t) || this).handleValueChange = function (
                    e,
                  ) {
                    var t = n.props,
                      a = t.keyRoute,
                      o = (t.jsonStore || {}).updateFormValueData,
                      l = e.target.value;
                    o && a && o(a, l);
                  }),
                  (n.handleValueChange = n.handleValueChange.bind(n)),
                  n
                );
              }
              a()(t, e);
              var n = t.prototype;
              return (
                (n.componentWillMount = function () {
                  L.x.call(this);
                }),
                (n.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (n.render = function () {
                  var e = this.props,
                    t = e.schemaStore,
                    n = e.jsonStore,
                    a = (t || {}).pageScreen,
                    l = (n || {}).readField,
                    r =
                      void 0 === l
                        ? null == n
                          ? void 0
                          : n.getJSONDataByKeyRoute
                        : l,
                    i = this.props,
                    s = i.keyRoute,
                    c = i.jsonKey,
                    d = i.nodeKey,
                    m = i.targetJsonSchema,
                    y = r && s && r(s),
                    h = m.readOnly || !1,
                    S = m.isRequired || !1,
                    f = m.style ? (0, w.K8)((0, u.toJS)(m.style)) : {},
                    g = m.titleStyle
                      ? (0, w.K8)((0, u.toJS)(m.titleStyle))
                      : {},
                    v = m.contentStyle
                      ? (0, w.K8)((0, u.toJS)(m.contentStyle))
                      : {};
                  return o.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === a
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: d,
                      style: f,
                    },
                    o.createElement(
                      'div',
                      { className: 'element-title', style: g },
                      o.createElement(
                        E.Tooltip,
                        {
                          title: 'wideScreen' === a ? m.description : '',
                          placement: 'top',
                        },
                        o.createElement(
                          'span',
                          { className: 'title-text', title: m.title },
                          m.title,
                          m.showKey &&
                            o.createElement(
                              'span',
                              null,
                              '（',
                              (0, p.truncate)(c || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === a &&
                        m.description &&
                        o.createElement(
                          E.Tooltip,
                          { title: m.description, placement: 'top' },
                          o.createElement(P.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    o.createElement(
                      'div',
                      { className: 'content-item', style: v },
                      o.createElement(
                        'div',
                        { className: 'form-item-box' },
                        o.createElement(E.Input, {
                          style: { display: 'inline-block' },
                          disabled: h,
                          required: S,
                          placeholder: m.placeholder || '请输入' + m.title,
                          defaultValue: null != y ? y : m.default,
                          onPressEnter: this.handleValueChange,
                          onBlur: this.handleValueChange,
                        }),
                      ),
                    ),
                  );
                }),
                t
              );
            })(o.PureComponent),
          }));
        var me = require('@babel/runtime/helpers/objectWithoutPropertiesLoose'),
          ye = __webpack_require__.n(me),
          he = (__webpack_require__(1417), ['key', 'name']),
          Se = ['key', 'name'],
          fe = E.Tabs.TabPane;
        (K({
          type: 'api',
          component: (function (e) {
            function n(t) {
              var n;
              return (
                ((n = e.call(this, t) || this).form = void 0),
                (n.showModal = function () {
                  n.setState({ visible: !0 });
                }),
                (n.handleOk = function () {
                  n.form.validateFields().then(function (e) {
                    var t = n.props,
                      a = t.keyRoute,
                      o = t.jsonStore;
                    if (e.headers && Array.isArray(e.headers)) {
                      var l = {};
                      (e.headers.forEach(function (e) {
                        e.key && (l[e.key] = e.value || '');
                      }),
                        (e.headers = l));
                    } else if ('string' == typeof e.headers)
                      try {
                        e.headers = JSON.parse(e.headers || '{}');
                      } catch (t) {
                        e.headers = {};
                      }
                    if (e.data && Array.isArray(e.data)) {
                      var r = {};
                      (e.data.forEach(function (e) {
                        if (e.key)
                          try {
                            r[e.key] = JSON.parse(e.value);
                          } catch (t) {
                            r[e.key] = e.value;
                          }
                      }),
                        (e.data = r));
                    } else if ('string' == typeof e.data)
                      try {
                        e.data = JSON.parse(e.data || '{}');
                      } catch (t) {
                        e.data = {};
                      }
                    (e.cache ? (e.cache = e.cacheTime || 3e3) : delete e.cache,
                      delete e.cacheTime,
                      e.headers &&
                        0 === Object.keys(e.headers).length &&
                        delete e.headers,
                      e.data &&
                        0 === Object.keys(e.data).length &&
                        delete e.data,
                      n.props.onChange
                        ? n.props.onChange(e)
                        : o.updateFormValueData(a, e),
                      n.setState({ visible: !1 }));
                  });
                }),
                (n.handleCancel = function () {
                  n.setState({ visible: !1 });
                }),
                (n.showModal = n.showModal.bind(n)),
                (n.handleOk = n.handleOk.bind(n)),
                (n.handleCancel = n.handleCancel.bind(n)),
                n
              );
            }
            return (
              a()(n, e),
              (n.prototype.render = function () {
                var e,
                  n,
                  a,
                  o,
                  r = this,
                  i = this.props,
                  s = i.schemaStore,
                  c = i.jsonStore,
                  p = (s || {}).pageScreen,
                  d = this.props,
                  m = d.keyRoute,
                  y = d.targetJsonSchema,
                  h = d.nodeKey,
                  S = (this.state || {}).visible;
                if (!y) return null;
                var f,
                  g,
                  v =
                    (m && c
                      ? null === (e = c.getJSONDataByKeyRoute) || void 0 === e
                        ? void 0
                        : e.call(c, m)
                      : {}) || {},
                  _ = y.properties || {},
                  b = _.url || {},
                  C = _.method || {},
                  x = _.headers || {},
                  O = _.data || {},
                  N = _.dataType || {},
                  k = _.cache || {},
                  j = _.cacheTime || {},
                  R = y.style ? (0, w.K8)((0, u.toJS)(y.style)) : {},
                  K = y.titleStyle ? (0, w.K8)((0, u.toJS)(y.titleStyle)) : {},
                  D = y.contentStyle
                    ? (0, w.K8)((0, u.toJS)(y.contentStyle))
                    : {},
                  J =
                    (null === (n = v.method) || void 0 === n
                      ? void 0
                      : n.toUpperCase()) || 'GET',
                  T = ('GET' !== J ? J + ': ' : '') + (v.url || '');
                return l().createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === p
                        ? 'wide-screen-element-warp'
                        : 'mobile-screen-element-warp',
                    id: h,
                    style: R,
                  },
                  l().createElement(
                    'div',
                    { className: 'element-title', style: K },
                    l().createElement(
                      'span',
                      { className: 'title-text', title: y.title },
                      y.title,
                      y.showKey &&
                        l().createElement('span', null, '（', y.jsonKey, '）'),
                    ),
                  ),
                  l().createElement(
                    'div',
                    { className: 'content-item', style: D },
                    l().createElement(E.Input, {
                      className: 'api-schema-input',
                      value: T,
                      placeholder: '点击右侧设置图标配置 API 接口',
                      readOnly: !0,
                      addonAfter: l().createElement(P.SettingOutlined, {
                        onClick: this.showModal,
                      }),
                    }),
                  ),
                  l().createElement(
                    E.Modal,
                    {
                      title: y.title || 'API 配置',
                      visible: S,
                      onOk: this.handleOk,
                      onCancel: this.handleCancel,
                      width: 800,
                      okText: '确定',
                      cancelText: '取消',
                    },
                    l().createElement(
                      E.Form,
                      {
                        ref: function (e) {
                          return (r.form = e);
                        },
                        initialValues: {
                          url: v.url || '',
                          method: v.method || 'get',
                          dataType: v.dataType || 'json',
                          cache: !!v.cache,
                          cacheTime: 'number' == typeof v.cache ? v.cache : 3e3,
                          headers:
                            ((g = v.headers),
                            g && 'object' == typeof g
                              ? Object.keys(g).map(function (e) {
                                  return {
                                    key: e,
                                    value:
                                      'string' == typeof g[e]
                                        ? g[e]
                                        : JSON.stringify(g[e]),
                                  };
                                })
                              : []),
                          data:
                            ((f = v.data),
                            f && 'object' == typeof f
                              ? Object.keys(f).map(function (e) {
                                  return {
                                    key: e,
                                    value:
                                      'string' == typeof f[e]
                                        ? f[e]
                                        : JSON.stringify(f[e]),
                                  };
                                })
                              : []),
                        },
                        layout: 'vertical',
                      },
                      l().createElement(
                        E.Tabs,
                        { defaultActiveKey: '1' },
                        l().createElement(
                          fe,
                          {
                            tab:
                              (null === (a = y.tabTitles) || void 0 === a
                                ? void 0
                                : a.basic) || '接口设置',
                            key: '1',
                          },
                          l().createElement(
                            E.Form.Item,
                            {
                              name: 'method',
                              label: C.title || '发送方式',
                              rules: [{ required: !1 !== C.isRequired }],
                            },
                            l().createElement(
                              E.Select,
                              null,
                              l().createElement(
                                E.Select.Option,
                                { value: 'get' },
                                'GET',
                              ),
                              l().createElement(
                                E.Select.Option,
                                { value: 'post' },
                                'POST',
                              ),
                              l().createElement(
                                E.Select.Option,
                                { value: 'put' },
                                'PUT',
                              ),
                              l().createElement(
                                E.Select.Option,
                                { value: 'patch' },
                                'PATCH',
                              ),
                              l().createElement(
                                E.Select.Option,
                                { value: 'delete' },
                                'DELETE',
                              ),
                            ),
                          ),
                          l().createElement(
                            E.Form.Item,
                            {
                              name: 'url',
                              label: b.title || '接口地址',
                              rules: [{ required: !1 !== b.isRequired }],
                            },
                            l().createElement(E.Input, {
                              placeholder: b.placeholder || 'http://',
                            }),
                          ),
                          l().createElement(
                            E.Form.Item,
                            { name: 'dataType', label: N.title || '数据格式' },
                            l().createElement(
                              E.Select,
                              null,
                              l().createElement(
                                E.Select.Option,
                                { value: 'json' },
                                'JSON',
                              ),
                              l().createElement(
                                E.Select.Option,
                                { value: 'form-data' },
                                'FormData',
                              ),
                              l().createElement(
                                E.Select.Option,
                                { value: 'form' },
                                'Form',
                              ),
                            ),
                            l().createElement(
                              E.Form.Item,
                              {
                                noStyle: !0,
                                shouldUpdate: function (e, t) {
                                  return e.dataType !== t.dataType;
                                },
                              },
                              function (e) {
                                var t =
                                  (0, e.getFieldValue)('dataType') || 'json';
                                return l().createElement(
                                  'div',
                                  {
                                    style: {
                                      fontSize: '12px',
                                      color: '#999',
                                      marginTop: '4px',
                                    },
                                  },
                                  N.description ||
                                    '发送体格式为：' +
                                      ({
                                        json: 'application/json',
                                        'form-data': 'multipart/form-data',
                                        form: 'application/x-www-form-urlencoded',
                                      }[t] || 'application/json') +
                                      '，当发送内容中存在文件时会自动使用 form-data 格式。',
                                );
                              },
                            ),
                          ),
                          l().createElement(
                            E.Form.Item,
                            {
                              name: 'cache',
                              label: k.title || '是否设置缓存',
                              valuePropName: 'checked',
                            },
                            l().createElement(E.Switch, null),
                          ),
                          l().createElement(
                            E.Form.Item,
                            {
                              noStyle: !0,
                              shouldUpdate: function (e, t) {
                                return e.cache !== t.cache;
                              },
                            },
                            function (e) {
                              return (0, e.getFieldValue)('cache')
                                ? l().createElement(
                                    E.Form.Item,
                                    {
                                      name: 'cacheTime',
                                      label: j.title || '缓存时间（ms）',
                                    },
                                    l().createElement(E.InputNumber, {
                                      min: 0,
                                      step: 500,
                                      style: { width: '100%' },
                                    }),
                                    l().createElement(
                                      'div',
                                      {
                                        style: {
                                          fontSize: '12px',
                                          color: '#999',
                                          marginTop: '4px',
                                        },
                                      },
                                      j.description ||
                                        '设置该请求缓存有效时间，单位 ms',
                                    ),
                                  )
                                : null;
                            },
                          ),
                        ),
                        l().createElement(
                          fe,
                          {
                            tab:
                              (null === (o = y.tabTitles) || void 0 === o
                                ? void 0
                                : o.http) || 'HTTP配置',
                            key: '2',
                          },
                          l().createElement(
                            'div',
                            { style: { marginBottom: '16px' } },
                            l().createElement(
                              'h4',
                              { style: { marginBottom: '12px' } },
                              x.title || '请求头 (Headers)',
                            ),
                            l().createElement(
                              E.Form.List,
                              { name: 'headers' },
                              function (e, n) {
                                var a = n.add,
                                  o = n.remove;
                                return l().createElement(
                                  l().Fragment,
                                  null,
                                  e.map(function (e) {
                                    var n = e.key,
                                      a = e.name,
                                      r = ye()(e, he);
                                    return l().createElement(
                                      E.Space,
                                      {
                                        key: n,
                                        style: {
                                          display: 'flex',
                                          marginBottom: 8,
                                        },
                                        align: 'baseline',
                                      },
                                      l().createElement(
                                        E.Form.Item,
                                        t()({}, r, {
                                          name: [a, 'key'],
                                          rules: [
                                            {
                                              required: !0,
                                              message: '请输入Key',
                                            },
                                          ],
                                          style: { flex: 1 },
                                        }),
                                        l().createElement(E.Input, {
                                          placeholder: 'Key',
                                        }),
                                      ),
                                      l().createElement(
                                        E.Form.Item,
                                        t()({}, r, {
                                          name: [a, 'value'],
                                          style: { flex: 1 },
                                        }),
                                        l().createElement(E.Input, {
                                          placeholder: 'Value',
                                        }),
                                      ),
                                      l().createElement(P.MinusCircleOutlined, {
                                        onClick: function (e) {
                                          return o(a);
                                        },
                                      }),
                                    );
                                  }),
                                  l().createElement(
                                    E.Form.Item,
                                    null,
                                    l().createElement(
                                      E.Button,
                                      {
                                        type: 'dashed',
                                        onClick: function (e) {
                                          return a();
                                        },
                                        block: !0,
                                        icon: l().createElement(
                                          P.PlusOutlined,
                                          null,
                                        ),
                                      },
                                      '添加请求头',
                                    ),
                                  ),
                                );
                              },
                            ),
                          ),
                          l().createElement(
                            'div',
                            { style: { marginBottom: '16px' } },
                            l().createElement(
                              'h4',
                              { style: { marginBottom: '12px' } },
                              O.title || '发送数据 (Data)',
                            ),
                            l().createElement(
                              E.Form.List,
                              { name: 'data' },
                              function (e, n) {
                                var a = n.add,
                                  o = n.remove;
                                return l().createElement(
                                  l().Fragment,
                                  null,
                                  e.map(function (e) {
                                    var n = e.key,
                                      a = e.name,
                                      r = ye()(e, Se);
                                    return l().createElement(
                                      E.Space,
                                      {
                                        key: n,
                                        style: {
                                          display: 'flex',
                                          marginBottom: 8,
                                        },
                                        align: 'baseline',
                                      },
                                      l().createElement(
                                        E.Form.Item,
                                        t()({}, r, {
                                          name: [a, 'key'],
                                          rules: [
                                            {
                                              required: !0,
                                              message: '请输入Key',
                                            },
                                          ],
                                          style: { flex: 1 },
                                        }),
                                        l().createElement(E.Input, {
                                          placeholder: 'Key',
                                        }),
                                      ),
                                      l().createElement(
                                        E.Form.Item,
                                        t()({}, r, {
                                          name: [a, 'value'],
                                          style: { flex: 1 },
                                        }),
                                        l().createElement(E.Input, {
                                          placeholder: 'Value (支持JSON)',
                                        }),
                                      ),
                                      l().createElement(P.MinusCircleOutlined, {
                                        onClick: function (e) {
                                          return o(a);
                                        },
                                      }),
                                    );
                                  }),
                                  l().createElement(
                                    E.Form.Item,
                                    null,
                                    l().createElement(
                                      E.Button,
                                      {
                                        type: 'dashed',
                                        onClick: function (e) {
                                          return a();
                                        },
                                        block: !0,
                                        icon: l().createElement(
                                          P.PlusOutlined,
                                          null,
                                        ),
                                      },
                                      '添加发送数据',
                                    ),
                                  ),
                                  O.description &&
                                    l().createElement(
                                      'div',
                                      {
                                        style: {
                                          fontSize: '12px',
                                          color: '#999',
                                          marginTop: '8px',
                                        },
                                      },
                                      O.description,
                                    ),
                                );
                              },
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                );
              }),
              n
            );
          })(l().PureComponent),
        }),
          __webpack_require__(1621),
          K({
            type: 'input-rate',
            component: (function (e) {
              function t(t) {
                var n;
                return (
                  ((n = e.call(this, t) || this).handleValueChange = function (
                    e,
                  ) {
                    var t = n.props,
                      a = t.keyRoute,
                      o = (t.jsonStore || {}).updateFormValueData;
                    o && a && o(a, e);
                  }),
                  (n.handleValueChange = n.handleValueChange.bind(n)),
                  n
                );
              }
              a()(t, e);
              var n = t.prototype;
              return (
                (n.componentWillMount = function () {
                  L.x.call(this);
                }),
                (n.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (n.render = function () {
                  var e = this.props,
                    t = e.schemaStore,
                    n = e.jsonStore,
                    a = (t || {}).pageScreen,
                    l = (n || {}).readField,
                    r =
                      void 0 === l
                        ? null == n
                          ? void 0
                          : n.getJSONDataByKeyRoute
                        : l,
                    i = this.props,
                    s = i.keyRoute,
                    c = i.jsonKey,
                    d = i.nodeKey,
                    m = i.targetJsonSchema,
                    y = r && s && r(s),
                    h = (0, w.y8)(m.type),
                    S = m.style ? (0, w.K8)((0, u.toJS)(m.style)) : {},
                    f = m.titleStyle
                      ? (0, w.K8)((0, u.toJS)(m.titleStyle))
                      : {},
                    g = m.contentStyle
                      ? (0, w.K8)((0, u.toJS)(m.contentStyle))
                      : {},
                    v = m.readOnly || !1,
                    _ = m.isRequired || !1,
                    b = m.count || 5,
                    C = m.allowHalf || !1,
                    x = void 0 === m.allowClear || m.allowClear,
                    O = m.size || 'default',
                    N = m.tooltips,
                    k =
                      N && 'string' == typeof N
                        ? N.split(',').map(function (e) {
                            return e.trim();
                          })
                        : void 0,
                    j = null != y ? y : m.default;
                  return o.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === a
                          ? 'rate-form-item wide-screen-element-warp'
                          : 'rate-form-item mobile-screen-element-warp ' +
                            (h ? 'two-col-element-warp' : ''),
                      id: d,
                      style: S,
                    },
                    o.createElement(
                      'div',
                      { className: 'element-title', style: f },
                      o.createElement(
                        E.Tooltip,
                        {
                          title: 'wideScreen' === a ? m.description : '',
                          placement: 'top',
                        },
                        o.createElement(
                          'span',
                          { className: 'title-text', title: m.title },
                          m.title,
                          _ &&
                            o.createElement(
                              'span',
                              { className: 'required-mark' },
                              '*',
                            ),
                          m.showKey &&
                            o.createElement(
                              'span',
                              null,
                              '（',
                              (0, p.truncate)(c || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === a &&
                        m.description &&
                        o.createElement(
                          E.Tooltip,
                          { title: m.description, placement: 'top' },
                          o.createElement(P.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    o.createElement(
                      'div',
                      { className: 'content-item', style: g },
                      o.createElement(
                        'div',
                        { className: 'form-item-box rate-form-box' },
                        o.createElement(E.Rate, {
                          count: b,
                          allowHalf: C,
                          allowClear: x,
                          disabled: v,
                          value: j,
                          tooltips: k,
                          className: 'rate-input rate-size-' + O,
                          onChange: this.handleValueChange,
                        }),
                        null != j &&
                          o.createElement(
                            'span',
                            { className: 'rate-value-text' },
                            j,
                            ' 分',
                          ),
                      ),
                    ),
                  );
                }),
                t
              );
            })(o.PureComponent),
          }));
        var ge = require('braft-editor'),
          ve = __webpack_require__.n(ge),
          _e = require('braft-extensions/dist/color-picker'),
          be = __webpack_require__.n(_e),
          Ee =
            (require('braft-extensions/dist/color-picker.css'),
            require('braft-extensions/dist/table')),
          we = __webpack_require__.n(Ee);
        (require('braft-extensions/dist/table.css'),
          require('braft-editor/dist/index.css'),
          __webpack_require__(1783),
          ve().use([be()({ theme: 'light' })]),
          ve().use(
            we()({
              defaultColumns: 3,
              defaultRows: 3,
              withDropdown: !1,
              columnResizable: !1,
              exportAttrString: 'border="1" style="border-collapse: collapse"',
            }),
          ));
        var Ce = (function (e) {
            function t(t) {
              var n;
              return (
                ((n = e.call(this, t) || this).editorState = void 0),
                (n.html = void 0),
                (n.handleEditorChange = function (e) {
                  var t,
                    a = n.props,
                    o = a.keyRoute,
                    l = (a.jsonStore || {}).updateFormValueData,
                    r =
                      (null === (t = n.editorState) || void 0 === t
                        ? void 0
                        : t.getCurrentContent()) !== e.getCurrentContent();
                  if (((n.editorState = e), r)) {
                    var i = e.toHTML();
                    i !== n.html && ((n.html = i), o && (null == l || l(o, i)));
                  }
                  n.forceUpdate();
                }),
                (n.state = {
                  isClosed: !0,
                  allControls: [
                    'undo',
                    'redo',
                    'separator',
                    'headings',
                    'font-size',
                    'line-height',
                    'letter-spacing',
                    'separator',
                    'text-color',
                    'bold',
                    'italic',
                    'underline',
                    'strike-through',
                    'separator',
                    'superscript',
                    'subscript',
                    'remove-styles',
                    'separator',
                    'text-indent',
                    'text-align',
                    'separator',
                    'list-ul',
                    'list-ol',
                    'blockquote',
                    'code',
                    'separator',
                    'link',
                    'separator',
                    'media',
                    'table',
                    'hr',
                    'separator',
                    'fullscreen',
                  ],
                  baseControls: [
                    'font-size',
                    'text-color',
                    'bold',
                    'italic',
                    'fullscreen',
                  ],
                }),
                (n.handleEditorChange = n.handleEditorChange.bind(n)),
                n
              );
            }
            a()(t, e);
            var n = t.prototype;
            return (
              (n.componentWillMount = function () {
                var e = (this.props.schemaStore || {}).pageScreen;
                (L.x.call(this),
                  e && 'wideScreen' === e && this.setState({ isClosed: !1 }));
              }),
              (n.componentWillReceiveProps = function (e) {
                e.keyRoute !== this.props.keyRoute
                  ? L.x.call(this, e.keyRoute)
                  : e.schemaStore.pageScreen !==
                      this.props.schemaStore.pageScreen &&
                    e.schemaStore.pageScreen &&
                    'wideScreen' === e.schemaStore.pageScreen &&
                    this.setState({ isClosed: !1 });
              }),
              (n.render = function () {
                var e = this,
                  t = this.props,
                  n = t.schemaStore,
                  a = t.jsonStore,
                  l = (n || {}).pageScreen,
                  r = (a || {}).getJSONDataByKeyRoute,
                  i = this.props,
                  s = i.keyRoute,
                  c = i.jsonKey,
                  d = i.nodeKey,
                  m = i.targetJsonSchema,
                  y = this.state.isClosed,
                  h = r && s && r(s);
                y ||
                  (this.editorState && h === this.html) ||
                  ((this.html = h),
                  (this.editorState = ve().createEditorState(h)));
                var S = m.readOnly || !1,
                  f = m.style ? (0, w.K8)((0, u.toJS)(m.style)) : {},
                  g = m.titleStyle ? (0, w.K8)((0, u.toJS)(m.titleStyle)) : {},
                  v = m.contentStyle
                    ? (0, w.K8)((0, u.toJS)(m.contentStyle))
                    : {};
                return o.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === l
                        ? 'text-editor-box wide-screen-element-warp'
                        : 'text-editor-box mobile-screen-element-warp',
                    id: d,
                    style: f,
                  },
                  o.createElement(
                    'div',
                    {
                      className: 'element-title',
                      onClick: function (t) {
                        (e.setState({ isClosed: !y }),
                          t.preventDefault(),
                          t.stopPropagation());
                      },
                      style: g,
                    },
                    o.createElement(
                      E.Tooltip,
                      {
                        title: 'wideScreen' === l ? m.description : '',
                        placement: 'top',
                      },
                      o.createElement(
                        'span',
                        { className: 'title-text', title: m.title },
                        m.title,
                        m.showKey &&
                          o.createElement(
                            'span',
                            null,
                            '（',
                            (0, p.truncate)(c || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === l &&
                      m.description &&
                      o.createElement(
                        E.Tooltip,
                        { title: m.description, placement: 'top' },
                        o.createElement(P.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                    y
                      ? o.createElement(P.RightOutlined, {
                          className: 'close-operate-btn',
                        })
                      : o.createElement(P.DownOutlined, {
                          className: 'close-operate-btn',
                        }),
                  ),
                  o.createElement(
                    'div',
                    {
                      className: 'content-item ' + (y ? 'closed' : ''),
                      style: v,
                    },
                    o.createElement(
                      'div',
                      { className: 'form-item-box' },
                      !y &&
                        o.createElement(ve(), {
                          key: d + '-textEditor',
                          controls:
                            'wideScreen' === l
                              ? this.state.allControls
                              : this.state.baseControls,
                          media: {
                            accepts: {
                              image:
                                'image/png,image/jpeg,image/gif,image/webp,image/apng,image/svg',
                              video: !1,
                              audio: !1,
                            },
                            pasteImage: !0,
                          },
                          value: this.editorState,
                          readOnly: S,
                          placeholder: m.placeholder || '请输入' + m.title,
                          lineHeights: [1, 1.2, 1.5, 1.75, 2, 2.5, 3, 4],
                          onChange: this.handleEditorChange,
                          onSave: this.handleEditorChange,
                        }),
                    ),
                  ),
                );
              }),
              t
            );
          })(o.PureComponent),
          xe = require('react-color'),
          Oe =
            (__webpack_require__(7995),
            (function (e) {
              function t(t) {
                var n;
                return (
                  ((n = e.call(this, t) || this).handleValueChange = function (
                    e,
                  ) {
                    var t = n.props,
                      a = t.keyRoute,
                      o = (t.jsonStore || {}).updateFormValueData,
                      l = e.rgb,
                      r =
                        'rgba(' + l.r + ',' + l.g + ',' + l.b + ',' + l.a + ')';
                    (o && a && o(a, r),
                      n.setState({ renderState: !n.state.renderState }));
                  }),
                  (n.deleteColor = function () {
                    var e = n.props,
                      t = e.keyRoute,
                      a = (e.jsonStore || {}).updateFormValueData;
                    (a && t && a(t, 'initial'),
                      E.message.success('已移除当前设置的颜色值'),
                      n.setState({ renderState: !n.state.renderState }));
                  }),
                  (n.state = { renderState: !1, displayColorPicker: !1 }),
                  (n.handleValueChange = n.handleValueChange.bind(n)),
                  n
                );
              }
              a()(t, e);
              var n = t.prototype;
              return (
                (n.componentWillMount = function () {
                  L.x.call(this);
                }),
                (n.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (n.render = function () {
                  var e = this,
                    t = this.props,
                    n = t.schemaStore,
                    a = t.jsonStore,
                    l = (n || {}).pageScreen,
                    r = (a || {}).getJSONDataByKeyRoute,
                    i = this.props,
                    s = i.keyRoute,
                    c = i.jsonKey,
                    d = i.nodeKey,
                    m = i.targetJsonSchema,
                    y = this.state,
                    h = y.renderState,
                    S = y.displayColorPicker,
                    f = m.readOnly || !1,
                    g = r && s && r(s),
                    v = (0, w.y8)(m.type),
                    _ = m.style ? (0, w.K8)((0, u.toJS)(m.style)) : {},
                    b = m.titleStyle
                      ? (0, w.K8)((0, u.toJS)(m.titleStyle))
                      : {},
                    C = m.contentStyle
                      ? (0, w.K8)((0, u.toJS)(m.contentStyle))
                      : {},
                    x = o.createElement(xe.SketchPicker, {
                      className: 'color-sketch-picker',
                      key: d + '-SketchPicker',
                      color: null != g ? g : m.default,
                      onChange: this.handleValueChange,
                    });
                  return o.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === l
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp ' +
                            (v ? 'two-col-element-warp' : ''),
                      id: d,
                      style: _,
                    },
                    o.createElement(
                      'div',
                      { className: 'element-title', style: b },
                      o.createElement(
                        E.Tooltip,
                        {
                          title: 'wideScreen' === l ? m.description : '',
                          placement: 'top',
                        },
                        o.createElement(
                          'span',
                          { className: 'title-text', title: m.title },
                          m.title,
                          m.showKey &&
                            o.createElement(
                              'span',
                              null,
                              '（',
                              (0, p.truncate)(c || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === l &&
                        m.description &&
                        o.createElement(
                          E.Tooltip,
                          { title: m.description, placement: 'top' },
                          o.createElement(P.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    o.createElement(
                      'div',
                      { className: 'content-item', style: C },
                      o.createElement(
                        'div',
                        { className: 'form-item-box render-dom-' + h },
                        o.createElement(
                          'div',
                          {
                            className:
                              'color-btn-wrap color-item-form ' +
                              (S ? 'selected' : '') +
                              ' ' +
                              (f ? 'disabled' : ''),
                            onClick: function (t) {
                              f || e.setState({ displayColorPicker: !S });
                            },
                          },
                          f &&
                            o.createElement('button', {
                              className: 'ant-input color-btn',
                              style: {
                                backgroundColor: null != g ? g : m.default,
                              },
                            }),
                          !f &&
                            o.createElement(
                              o.Fragment,
                              null,
                              o.createElement(
                                E.Popover,
                                {
                                  content: x,
                                  title: '颜色选择器',
                                  trigger: 'click',
                                },
                                o.createElement('button', {
                                  className: 'ant-input color-btn',
                                  style: {
                                    backgroundColor: null != g ? g : m.default,
                                  },
                                }),
                              ),
                              o.createElement(
                                E.Tooltip,
                                {
                                  title: '点击移除当前颜色值',
                                  placement: 'top',
                                },
                                o.createElement(P.CloseOutlined, {
                                  className: 'delete-bgColor-btn',
                                  onClick: function (t) {
                                    e.deleteColor();
                                  },
                                }),
                              ),
                              o.createElement('span', { className: 'arrow' }),
                            ),
                        ),
                      ),
                    ),
                  );
                }),
                t
              );
            })(o.PureComponent)),
          Ne = (function (e) {
            function t() {
              for (
                var t, n = arguments.length, a = new Array(n), o = 0;
                o < n;
                o++
              )
                a[o] = arguments[o];
              return (
                ((t =
                  e.call.apply(e, [this].concat(a)) || this).handleValueChange =
                  function (e) {
                    var n = t.props,
                      a = n.keyRoute,
                      o = (n.jsonStore || {}).updateFormValueData;
                    a && (null == o || o(a, e));
                  }),
                t
              );
            }
            a()(t, e);
            var n = t.prototype;
            return (
              (n.componentWillMount = function () {
                L.x.call(this);
              }),
              (n.componentWillReceiveProps = function (e) {
                e.keyRoute !== this.props.keyRoute &&
                  L.x.call(this, e.keyRoute);
              }),
              (n.render = function () {
                var e,
                  t = this.props,
                  n = t.schemaStore,
                  a = t.jsonStore,
                  l = (n || {}).pageScreen,
                  r = (a || {}).getJSONDataByKeyRoute,
                  i = this.props,
                  s = i.nodeKey,
                  c = i.jsonKey,
                  d = i.keyRoute,
                  m = i.targetJsonSchema,
                  y = m.readOnly || !1,
                  h = r(d);
                void 0 === h &&
                  (h = null !== (e = m.default) && void 0 !== e ? e : {});
                var S = m.style ? (0, w.K8)((0, u.toJS)(m.style)) : {},
                  f = m.titleStyle ? (0, w.K8)((0, u.toJS)(m.titleStyle)) : {},
                  g = m.contentStyle
                    ? (0, w.K8)((0, u.toJS)(m.contentStyle))
                    : {};
                return o.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === l
                        ? 'wide-screen-element-warp container-warp'
                        : 'mobile-screen-element-warp',
                    id: s,
                    style: S,
                  },
                  o.createElement(
                    'div',
                    { className: 'element-title', style: f },
                    o.createElement(
                      E.Tooltip,
                      {
                        title: 'wideScreen' === l ? m.description : '',
                        placement: 'top',
                      },
                      o.createElement(
                        'span',
                        { className: 'title-text', title: m.title },
                        m.title,
                        m.showKey &&
                          o.createElement(
                            'span',
                            null,
                            '（',
                            (0, p.truncate)(c || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === l &&
                      m.description &&
                      o.createElement(
                        E.Tooltip,
                        { title: m.description, placement: 'top' },
                        o.createElement(P.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  o.createElement(
                    'div',
                    { className: 'content-item', style: g },
                    o.createElement(q, {
                      jsonData: h,
                      readOnly: y,
                      onChange: this.handleValueChange,
                      maxLines: 30,
                    }),
                  ),
                );
              }),
              t
            );
          })(o.PureComponent),
          ke = Ne,
          je = __webpack_require__(4940),
          Re =
            (require('ace-builds/src-noconflict/mode-html'),
            __webpack_require__(6953),
            (function (e) {
              function t(t) {
                var n;
                return (
                  ((n = e.call(this, t) || this).handleValueChange = function (
                    e,
                  ) {
                    var t = n.props,
                      a = t.keyRoute,
                      o = (t.jsonStore || {}).updateFormValueData;
                    o && a && o(a, e);
                  }),
                  (n.state = { isShowWarn: !1, warnText: '' }),
                  (n.handleValueChange = n.handleValueChange.bind(n)),
                  n
                );
              }
              a()(t, e);
              var n = t.prototype;
              return (
                (n.componentWillMount = function () {
                  L.x.call(this);
                }),
                (n.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (n.render = function () {
                  var e = this,
                    t = this.props,
                    n = t.schemaStore,
                    a = t.jsonStore,
                    l = (n || {}).pageScreen,
                    r = (a || {}).getJSONDataByKeyRoute,
                    i = this.props,
                    s = i.nodeKey,
                    c = i.jsonKey,
                    d = i.keyRoute,
                    m = i.targetJsonSchema,
                    y = this.state,
                    h = y.isShowWarn,
                    S = y.warnText,
                    f = m.readOnly || !1,
                    g = r && d && r(d);
                  ((g = void 0 !== g ? g : m.default || '<p>hello</p>'),
                    (0, C.Gv)(g) && (g = JSON.stringify(g, null, 2)));
                  var v = m.style ? (0, w.K8)((0, u.toJS)(m.style)) : {},
                    _ = m.titleStyle
                      ? (0, w.K8)((0, u.toJS)(m.titleStyle))
                      : {},
                    b = m.contentStyle
                      ? (0, w.K8)((0, u.toJS)(m.contentStyle))
                      : {};
                  return o.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === l
                          ? 'wide-screen-element-warp container-warp'
                          : 'mobile-screen-element-warp',
                      id: s,
                      style: v,
                    },
                    o.createElement(
                      'div',
                      { className: 'element-title', style: _ },
                      o.createElement(
                        E.Tooltip,
                        {
                          title: 'wideScreen' === l ? m.description : '',
                          placement: 'top',
                        },
                        o.createElement(
                          'span',
                          { className: 'title-text', title: m.title },
                          m.title,
                          m.showKey &&
                            o.createElement(
                              'span',
                              null,
                              '（',
                              (0, p.truncate)(c || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === l &&
                        m.description &&
                        o.createElement(
                          E.Tooltip,
                          { title: m.description, placement: 'top' },
                          o.createElement(P.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    o.createElement(
                      'div',
                      { className: 'content-item', style: b },
                      h &&
                        o.createElement(
                          'div',
                          { className: 'warning-box code-area-item' },
                          o.createElement(
                            'div',
                            { className: 'warning-img' },
                            'X',
                          ),
                          o.createElement(
                            'div',
                            { className: 'warning-text' },
                            S,
                          ),
                        ),
                      o.createElement(M(), {
                        key: s + '-ace',
                        className: 'code-area-item',
                        value: g,
                        mode: 'html',
                        theme: 'monokai',
                        name: 'JS_CODE_EDIT',
                        fontSize: 14,
                        showPrintMargin: !0,
                        showGutter: !0,
                        highlightActiveLine: !0,
                        readOnly: f,
                        minLines: 5,
                        maxLines: 30,
                        width: '100%',
                        onChange: function (t) {
                          try {
                            (e.handleValueChange(t),
                              e.setState({ isShowWarn: !1 }));
                          } catch (n) {
                            (e.handleValueChange(t),
                              e.setState({
                                warnText: n.message,
                                isShowWarn: !0,
                              }));
                          }
                        },
                        setOptions: {
                          useWorker: !1,
                          showLineNumbers: !0,
                          tabSize: 2,
                        },
                      }),
                    ),
                  );
                }),
                t
              );
            })(o.PureComponent));
        (K({ type: 'text-editor', component: Ce }),
          K({ type: 'color', component: Oe }),
          K({ type: 'json', component: ke }),
          K({ type: 'codearea', component: je.A }),
          K({ type: 'htmlarea', component: Re }),
          __webpack_require__(5096),
          K({
            type: 'box-style',
            component: (function (e) {
              function t(t) {
                var n;
                return (
                  ((n = e.call(this, t) || this).layoutStyleObj = {
                    top: '',
                    right: '',
                    bottom: '',
                    left: '',
                    quantity: 'px',
                  }),
                  (n.initBoxStyle = function () {
                    var e = (n.props.jsonStore || {}).getJSONDataByKeyRoute,
                      t = n.props,
                      a = t.keyRoute,
                      o = t.targetJsonSchema,
                      l = e && a && e(a),
                      r = o.properties.unit,
                      i = l.quantity,
                      s = l.unit || r.default;
                    if (
                      ((n.layoutStyleObj = {
                        top: '',
                        right: '',
                        bottom: '',
                        left: '',
                        quantity: i,
                      }),
                      s)
                    ) {
                      var c = s.split(' ');
                      1 === c.length
                        ? c[0] && c[0].indexOf(i) >= 0
                          ? ((n.layoutStyleObj.top = c[0]),
                            (n.layoutStyleObj.right = c[0]),
                            (n.layoutStyleObj.bottom = c[0]),
                            (n.layoutStyleObj.left = c[0]))
                          : 'auto' === c[0]
                            ? ((n.layoutStyleObj.top = 'auto'),
                              (n.layoutStyleObj.right = 'auto'),
                              (n.layoutStyleObj.bottom = 'auto'),
                              (n.layoutStyleObj.left = 'auto'))
                            : ((n.layoutStyleObj.top = '' + c[0] + i),
                              (n.layoutStyleObj.right = '' + c[0] + i),
                              (n.layoutStyleObj.bottom = '' + c[0] + i),
                              (n.layoutStyleObj.left = '' + c[0] + i))
                        : ((n.layoutStyleObj.top = c[0]),
                          (n.layoutStyleObj.right = c[1]),
                          (n.layoutStyleObj.bottom = c[2] || c[0]),
                          (n.layoutStyleObj.left = c[3] || c[1]));
                    } else
                      0 === s
                        ? ((n.layoutStyleObj.top = '' + s + i),
                          (n.layoutStyleObj.right = '' + s + i),
                          (n.layoutStyleObj.bottom = '' + s + i),
                          (n.layoutStyleObj.left = '' + s + i))
                        : ((n.layoutStyleObj.top = 'auto'),
                          (n.layoutStyleObj.right = 'auto'),
                          (n.layoutStyleObj.bottom = 'auto'),
                          (n.layoutStyleObj.left = 'auto'));
                  }),
                  (n.setLayoutBoxStyle = function (e, t, a) {
                    t
                      ? n.linkLayoutBoxStyle(e)
                      : ((n.layoutStyleObj[a] =
                          'auto' === e
                            ? 'auto'
                            : e
                              ? '' + e + n.layoutStyleObj.quantity
                              : 0 === e || '0' === e
                                ? '0' + n.layoutStyleObj.quantity
                                : 'auto'),
                        n.updateBoxStyleState());
                  }),
                  (n.linkLayoutBoxStyle = function (e) {
                    var t;
                    ((t =
                      'auto' === e
                        ? 'auto'
                        : 0 === e
                          ? '0' + n.layoutStyleObj.quantity
                          : e
                            ? '' + e + n.layoutStyleObj.quantity
                            : 'auto'),
                      (n.layoutStyleObj.top = t),
                      (n.layoutStyleObj.right = t),
                      (n.layoutStyleObj.bottom = t),
                      (n.layoutStyleObj.left = t),
                      n.updateBoxStyleState());
                  }),
                  (n.getStyleValNum = function (e) {
                    if ('auto' === e) return '';
                    if (e === '0' + n.layoutStyleObj.quantity || '0' === e)
                      return 0;
                    if (e) {
                      var t = e.indexOf(n.layoutStyleObj.quantity);
                      return t > -1 ? parseInt(e.substring(0, t)) : parseInt(e);
                    }
                    return 0;
                  }),
                  (n.updateBoxStyleState = function () {
                    var e = n.props,
                      t = e.keyRoute,
                      a = (e.jsonStore || {}).updateFormValueData,
                      o = n.state.renderAction;
                    (a(
                      t ? t + '-unit' : 'unit',
                      n.layoutStyleObj.top +
                        ' ' +
                        n.layoutStyleObj.right +
                        ' ' +
                        n.layoutStyleObj.bottom +
                        ' ' +
                        n.layoutStyleObj.left,
                    ),
                      n.setState({ renderAction: !o }));
                  }),
                  (n.state = { layoutStyleLock: !1, renderAction: !1 }),
                  (n.updateBoxStyleState = n.updateBoxStyleState.bind(n)),
                  (n.initBoxStyle = n.initBoxStyle.bind(n)),
                  n
                );
              }
              a()(t, e);
              var n = t.prototype;
              return (
                (n.componentWillMount = function () {
                  this.initBoxStyle();
                }),
                (n.componentWillReceiveProps = function (e) {
                  this.initBoxStyle();
                }),
                (n.render = function () {
                  var e = this,
                    t = this.props,
                    n = t.nodeKey,
                    a = t.jsonKey,
                    l = t.targetJsonSchema,
                    r = this.props,
                    i = r.schemaStore,
                    s = (r.jsonStore, (i || {}).pageScreen),
                    c = this.state,
                    d = c.renderAction,
                    m = c.layoutStyleLock,
                    y =
                      (l.readOnly,
                      l.style ? (0, w.K8)((0, u.toJS)(l.style)) : {}),
                    h = l.titleStyle
                      ? (0, w.K8)((0, u.toJS)(l.titleStyle))
                      : {},
                    S = l.contentStyle
                      ? (0, w.K8)((0, u.toJS)(l.contentStyle))
                      : {};
                  return o.createElement(
                    'div',
                    {
                      className:
                        ('wideScreen' === s
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp') +
                        ' ' +
                        (d ? 'render-mark' : ''),
                      id: n,
                      style: y,
                    },
                    o.createElement(
                      'div',
                      { className: 'element-title', style: h },
                      o.createElement(
                        E.Tooltip,
                        {
                          title: 'wideScreen' === s ? l.description : '',
                          placement: 'top',
                        },
                        o.createElement(
                          'span',
                          { className: 'title-text', title: l.title },
                          l.title,
                          l.showKey &&
                            o.createElement(
                              'span',
                              null,
                              '（',
                              (0, p.truncate)(a || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === s &&
                        l.description &&
                        o.createElement(
                          E.Tooltip,
                          { title: l.description, placement: 'top' },
                          o.createElement(P.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    o.createElement(
                      'div',
                      {
                        className: 'content-item layout-box-style-container',
                        style: S,
                      },
                      o.createElement(
                        'div',
                        { className: 'center-box' },
                        o.createElement(
                          E.Tooltip,
                          {
                            placement: 'top',
                            title: m ? '点击解锁联动' : '点击联动',
                          },
                          o.createElement('div', {
                            className: m ? 'lock-icon' : 'lock-icon unlock',
                            onClick: function (t) {
                              e.setState({ layoutStyleLock: !m });
                            },
                          }),
                        ),
                      ),
                      o.createElement(E.InputNumber, {
                        name: 'layoutPaddingTop',
                        className:
                          'layout-input-number layout-item layout-item-top\n            ' +
                          ('%' === this.layoutStyleObj.quantity
                            ? 'percent'
                            : this.layoutStyleObj.quantity) +
                          '-quantity-box',
                        size: 'small',
                        value: this.getStyleValNum(this.layoutStyleObj.top),
                        onPressEnter: function (t) {
                          var n = t.target.value;
                          e.setLayoutBoxStyle(n, m, 'top');
                        },
                        onBlur: function (t) {
                          var n = t.target.value;
                          e.setLayoutBoxStyle(n, m, 'top');
                        },
                      }),
                      o.createElement(E.InputNumber, {
                        name: 'layoutPaddingRight',
                        className:
                          'layout-input-number layout-item layout-item-right\n            ' +
                          ('%' === this.layoutStyleObj.quantity
                            ? 'percent'
                            : this.layoutStyleObj.quantity) +
                          '-quantity-box',
                        size: 'small',
                        value: this.getStyleValNum(this.layoutStyleObj.right),
                        onPressEnter: function (t) {
                          var n = t.target.value;
                          e.setLayoutBoxStyle(n, m, 'right');
                        },
                        onBlur: function (t) {
                          var n = t.target.value;
                          e.setLayoutBoxStyle(n, m, 'right');
                        },
                      }),
                      o.createElement(E.InputNumber, {
                        name: 'layoutPaddingBottom',
                        className:
                          'layout-input-number layout-item layout-item-bottom\n            ' +
                          ('%' === this.layoutStyleObj.quantity
                            ? 'percent'
                            : this.layoutStyleObj.quantity) +
                          '-quantity-box',
                        size: 'small',
                        value: this.getStyleValNum(this.layoutStyleObj.bottom),
                        onPressEnter: function (t) {
                          var n = t.target.value;
                          e.setLayoutBoxStyle(n, m, 'bottom');
                        },
                        onBlur: function (t) {
                          var n = t.target.value;
                          e.setLayoutBoxStyle(n, m, 'bottom');
                        },
                      }),
                      o.createElement(E.InputNumber, {
                        name: 'layoutPaddingLeft',
                        className:
                          'layout-input-number layout-item layout-item-left\n            ' +
                          ('%' === this.layoutStyleObj.quantity
                            ? 'percent'
                            : this.layoutStyleObj.quantity) +
                          '-quantity-box',
                        size: 'small',
                        value: this.getStyleValNum(this.layoutStyleObj.left),
                        onPressEnter: function (t) {
                          var n = t.target.value;
                          e.setLayoutBoxStyle(n, m, 'left');
                        },
                        onBlur: function (t) {
                          var n = t.target.value;
                          e.setLayoutBoxStyle(n, m, 'left');
                        },
                      }),
                    ),
                  );
                }),
                t
              );
            })(o.PureComponent),
          }),
          __webpack_require__(8678),
          K({
            type: 'dynamic-data',
            component: (function (e) {
              function t(t) {
                var n;
                return (
                  ((n = e.call(this, t) || this).handleValueChange = function (
                    e,
                    t,
                  ) {
                    (0, (n.props.jsonStore || {}).updateFormValueData)(e, t);
                  }),
                  (n.switchFilterBtn = function () {
                    var e = n.state.isShowFilter;
                    n.setState({ isShowFilter: !e });
                  }),
                  (n.tabChange = function (e) {
                    var t = n.props,
                      a = t.keyRoute,
                      o = (t.jsonStore || {}).triggerChangeAction;
                    (n.handleValueChange(a + '-type', e),
                      setTimeout(function () {
                        o();
                      }, 100));
                  }),
                  (n.handleApiConfigChange = function (e) {
                    var t = n.props,
                      a = t.keyRoute,
                      o = (t.jsonStore || {}).triggerChangeAction;
                    (n.handleValueChange(a + '-config', e),
                      setTimeout(function () {
                        o();
                      }, 100));
                  }),
                  (n.state = { isShowFilter: !1 }),
                  (n.switchFilterBtn = n.switchFilterBtn.bind(n)),
                  n
                );
              }
              a()(t, e);
              var n = t.prototype;
              return (
                (n.componentWillMount = function () {
                  L.x.call(this);
                }),
                (n.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (n.render = function () {
                  var e = this,
                    t = this.props,
                    n = t.schemaStore,
                    a = t.jsonStore,
                    l = (n || {}).pageScreen,
                    r = a || {},
                    i = r.getJSONDataByKeyRoute,
                    s = r.triggerChange,
                    c = this.props,
                    d = c.keyRoute,
                    m = c.jsonKey,
                    y = c.nodeKey,
                    h = c.indexRoute,
                    S = c.targetJsonSchema,
                    f = c.renderChild,
                    g = this.state.isShowFilter,
                    v = S.type,
                    _ = i(d) || {},
                    b = S.properties.type || {},
                    C = _.type || b.default,
                    x = (_.config, S.properties.data || {}),
                    O = S.properties.config || {},
                    N = S.style ? (0, w.K8)((0, u.toJS)(S.style)) : {},
                    k = S.titleStyle
                      ? (0, w.K8)((0, u.toJS)(S.titleStyle))
                      : {},
                    j = S.contentStyle
                      ? (0, w.K8)((0, u.toJS)(S.contentStyle))
                      : {};
                  return o.createElement(
                    'div',
                    {
                      className:
                        'mobile-screen-element-warp dynamic-data-schema',
                      key: y + '-' + s,
                      id: y,
                      style: N,
                    },
                    o.createElement(
                      'div',
                      { className: 'element-title', style: k },
                      o.createElement(
                        E.Tooltip,
                        {
                          title: 'wideScreen' === l ? S.description : '',
                          placement: 'top',
                        },
                        o.createElement(
                          'span',
                          { className: 'title-text', title: S.title },
                          S.title,
                          S.showKey &&
                            o.createElement(
                              'span',
                              null,
                              '（',
                              (0, p.truncate)(m || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === l &&
                        S.description &&
                        o.createElement(
                          E.Tooltip,
                          { title: S.description, placement: 'top' },
                          o.createElement(P.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    o.createElement(
                      'div',
                      { className: 'content-item', style: j },
                      o.createElement(
                        'div',
                        { className: 'dynamic-data-tab-radio-box' },
                        o.createElement(
                          'div',
                          { className: 'dynamic-data-tab-radio' },
                          o.createElement(
                            'div',
                            {
                              className:
                                'tab-radio ' +
                                ('local' === C ? 'tab-radio-active' : ''),
                              onClick: function (t) {
                                e.tabChange('local');
                              },
                            },
                            '本地数据',
                          ),
                          o.createElement(
                            'div',
                            {
                              className:
                                'tab-radio ' +
                                ('remote' === C ? 'tab-radio-active' : ''),
                              onClick: function (t) {
                                e.tabChange('remote');
                              },
                            },
                            '接口数据',
                          ),
                        ),
                      ),
                      o.createElement(
                        'div',
                        {
                          className:
                            'dynamic-dat-tabPane ' +
                            ('local' === C ? 'dynamic-dat-tabPane-active' : ''),
                        },
                        o.createElement(
                          'div',
                          { className: 'json-form-box' },
                          o.createElement(
                            E.Tooltip,
                            {
                              title: g
                                ? '点击隐藏数据过滤器'
                                : '点击显示数据过滤器',
                              placement: 'top',
                            },
                            o.createElement(P.FilterOutlined, {
                              className: 'filter-btn',
                              onClick: this.switchFilterBtn,
                            }),
                          ),
                          f({
                            rendererType: 'json',
                            parentType: v,
                            jsonKey: 'data',
                            indexRoute: h ? h + '-2' : '2',
                            keyRoute: d ? d + '-data' : 'data',
                            nodeKey: y + '-data',
                            targetJsonSchema: x,
                          }),
                          o.createElement(
                            'div',
                            { className: 'filter-func-box' },
                            g &&
                              f({
                                rendererType: 'codearea',
                                isIgnoreWarn: !0,
                                parentType: v,
                                jsonKey: 'localFilter',
                                indexRoute: h ? h + '-3' : '3',
                                keyRoute: d
                                  ? d + '-localFilter'
                                  : 'localFilter',
                                nodeKey: y + '-localFilter',
                                targetJsonSchema: S.properties.localFilter,
                              }),
                          ),
                        ),
                      ),
                      o.createElement(
                        'div',
                        {
                          className:
                            'dynamic-dat-tabPane ' +
                            ('remote' === C
                              ? 'dynamic-dat-tabPane-active'
                              : ''),
                        },
                        o.createElement(
                          'div',
                          { className: 'json-form-box' },
                          f({
                            rendererType: 'api',
                            parentType: v,
                            jsonKey: 'config',
                            indexRoute: h ? h + '-1' : '1',
                            keyRoute: d ? d + '-config' : 'config',
                            nodeKey: y + '-config',
                            targetJsonSchema: O,
                            onChange: this.handleApiConfigChange,
                          }),
                        ),
                      ),
                    ),
                  );
                }),
                t
              );
            })(o.PureComponent),
          }),
          K({
            type: 'event',
            component: (function (e) {
              function t(t) {
                var n;
                return (
                  ((n = e.call(this, t) || this).state = {
                    jsonView: !1,
                    isClosed: !1,
                  }),
                  n
                );
              }
              a()(t, e);
              var n = t.prototype;
              return (
                (n.componentWillMount = function () {
                  L.x.call(this);
                }),
                (n.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (n.render = function () {
                  var e,
                    t = this,
                    n = this.props,
                    a = n.schemaStore,
                    l = n.jsonStore,
                    r = (a || {}).pageScreen,
                    i = this.props,
                    s = i.keyRoute,
                    c = i.jsonKey,
                    d = i.nodeKey,
                    m = i.indexRoute,
                    y = i.targetJsonSchema,
                    h = i.renderChild,
                    S = y.type,
                    f = this.state,
                    g = f.jsonView,
                    v = f.isClosed,
                    _ = y.properties.type || {},
                    b = y.properties.register || {},
                    C = y.properties.actionFunc || {},
                    x = y.properties.trigger || {},
                    O = y.properties.eventData || {},
                    N = _.default,
                    k = null === (e = y.showCodeViewBtn) || void 0 === e || e,
                    j = y.style ? (0, w.K8)((0, u.toJS)(y.style)) : {},
                    R = y.titleStyle
                      ? (0, w.K8)((0, u.toJS)(y.titleStyle))
                      : {},
                    K = y.contentStyle
                      ? (0, w.K8)((0, u.toJS)(y.contentStyle))
                      : {};
                  return o.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === r
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: d,
                      style: j,
                    },
                    o.createElement(
                      'div',
                      { className: 'element-title', style: R },
                      o.createElement(
                        E.Tooltip,
                        {
                          title: 'wideScreen' === r ? y.description : '',
                          placement: 'top',
                        },
                        o.createElement(
                          'span',
                          { className: 'title-text', title: y.title },
                          y.title,
                          y.showKey &&
                            o.createElement(
                              'span',
                              null,
                              '（',
                              (0, p.truncate)(c || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === r &&
                        y.description &&
                        o.createElement(
                          E.Tooltip,
                          { title: y.description, placement: 'top' },
                          o.createElement(P.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    o.createElement(
                      'div',
                      {
                        className: 'element-title-card-warp content-item',
                        style: K,
                      },
                      o.createElement(
                        'div',
                        {
                          className: 'element-title',
                          onClick: function (e) {
                            (t.setState({ isClosed: !v }),
                              e.preventDefault(),
                              e.stopPropagation());
                          },
                        },
                        o.createElement(
                          'span',
                          { className: 'title-text' },
                          '事件配置',
                        ),
                        v
                          ? o.createElement(P.RightOutlined, {
                              className: 'close-operate-btn',
                            })
                          : o.createElement(P.DownOutlined, {
                              className: 'close-operate-btn',
                            }),
                        k &&
                          o.createElement(
                            'div',
                            {
                              className: 'display-source-btn',
                              onClick: function (e) {
                                (t.setState({ jsonView: !g }),
                                  e.preventDefault(),
                                  e.stopPropagation());
                              },
                            },
                            o.createElement(
                              E.Tooltip,
                              { title: g ? '关闭源码模式' : '开启源码模式' },
                              o.createElement(Q, {
                                className: g ? 'info-icon active' : 'info-icon',
                              }),
                            ),
                          ),
                      ),
                      o.createElement(
                        'div',
                        {
                          className:
                            'content-item object-content ' +
                            (g ? 'json-view-array' : '') +
                            ' ' +
                            (v ? 'closed' : ''),
                        },
                        !g &&
                          'on' === N &&
                          o.createElement(
                            o.Fragment,
                            null,
                            b &&
                              h({
                                rendererType: 'input',
                                parentType: S,
                                jsonKey: 'register',
                                indexRoute: m ? m + '-1' : '1',
                                keyRoute: s ? s + '-register' : 'register',
                                nodeKey: d + '-register',
                                targetJsonSchema: b,
                              }),
                            C &&
                              h({
                                rendererType: 'codearea',
                                parentType: S,
                                jsonKey: 'actionFunc',
                                indexRoute: m ? m + '-2' : '2',
                                keyRoute: s ? s + '-actionFunc' : 'actionFunc',
                                nodeKey: d + '-actionFunc',
                                targetJsonSchema: C,
                              }),
                          ),
                        !g &&
                          'emit' === N &&
                          o.createElement(
                            o.Fragment,
                            null,
                            x &&
                              h({
                                rendererType: 'input',
                                parentType: S,
                                jsonKey: 'trigger',
                                indexRoute: m ? m + '-1' : '1',
                                keyRoute: s ? s + '-trigger' : 'trigger',
                                nodeKey: d + '-trigger',
                                targetJsonSchema: x,
                              }),
                            O &&
                              h({
                                rendererType: 'json',
                                parentType: S,
                                jsonKey: 'eventData',
                                indexRoute: m ? m + '-2' : '2',
                                keyRoute: s ? s + '-eventData' : 'eventData',
                                nodeKey: d + '-eventData',
                                targetJsonSchema: O,
                              }),
                          ),
                        g &&
                          o.createElement(q, {
                            kind: 'object',
                            jsonData: l.getJSONDataByKeyRoute(s),
                            readOnly: y.readOnly,
                            onChange: function (e) {
                              return s
                                ? l.updateFormValueData(s, e)
                                : l.jsonChange(e);
                            },
                            maxLines: 33,
                          }),
                      ),
                    ),
                  );
                }),
                t
              );
            })(o.PureComponent),
          }),
          __webpack_require__(5584),
          K({
            type: 'datasource',
            component: (function (e) {
              function t(t) {
                var n;
                return (
                  ((n = e.call(this, t) || this).switchFilterBtn = function () {
                    var e = n.state.isShowFilter;
                    n.setState({ isShowFilter: !e });
                  }),
                  (n.state = { isShowFilter: !1, jsonView: !1, isClosed: !1 }),
                  (n.switchFilterBtn = n.switchFilterBtn.bind(n)),
                  n
                );
              }
              a()(t, e);
              var n = t.prototype;
              return (
                (n.componentWillMount = function () {
                  L.x.call(this);
                }),
                (n.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (n.render = function () {
                  var e,
                    t = this,
                    n = this.props,
                    a = n.schemaStore,
                    l = n.jsonStore,
                    r = n.renderChild,
                    i = (a || {}).pageScreen,
                    s = this.props,
                    c = s.keyRoute,
                    d = s.jsonKey,
                    m = s.nodeKey,
                    y = s.indexRoute,
                    h = s.targetJsonSchema,
                    S = this.state,
                    f = S.jsonView,
                    g = S.isClosed,
                    v = S.isShowFilter,
                    _ = h.type,
                    b = (h.readOnly, h.properties.type || {}),
                    C = h.properties.data || {},
                    x = h.properties.filter || {},
                    O = b.default,
                    N = null === (e = h.showCodeViewBtn) || void 0 === e || e,
                    k = h.style ? (0, w.K8)((0, u.toJS)(h.style)) : {},
                    j = h.titleStyle
                      ? (0, w.K8)((0, u.toJS)(h.titleStyle))
                      : {},
                    R = h.contentStyle
                      ? (0, w.K8)((0, u.toJS)(h.contentStyle))
                      : {};
                  return o.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === i
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: m,
                      style: k,
                    },
                    o.createElement(
                      'div',
                      { className: 'element-title', style: j },
                      o.createElement(
                        E.Tooltip,
                        {
                          title: 'wideScreen' === i ? h.description : '',
                          placement: 'top',
                        },
                        o.createElement(
                          'span',
                          { className: 'title-text', title: h.title },
                          h.title,
                          h.showKey &&
                            o.createElement(
                              'span',
                              null,
                              '（',
                              (0, p.truncate)(d || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === i &&
                        h.description &&
                        o.createElement(
                          E.Tooltip,
                          { title: h.description, placement: 'top' },
                          o.createElement(P.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    o.createElement(
                      'div',
                      {
                        className: 'element-title-card-warp content-item',
                        style: R,
                      },
                      o.createElement(
                        'div',
                        {
                          className: 'element-title',
                          onClick: function (e) {
                            (t.setState({ isClosed: !g }),
                              e.preventDefault(),
                              e.stopPropagation());
                          },
                        },
                        o.createElement(
                          'span',
                          { className: 'title-text' },
                          '数据源配置',
                        ),
                        g
                          ? o.createElement(P.RightOutlined, {
                              className: 'close-operate-btn',
                            })
                          : o.createElement(P.DownOutlined, {
                              className: 'close-operate-btn',
                            }),
                        N &&
                          o.createElement(
                            'div',
                            {
                              className: 'display-source-btn',
                              onClick: function (e) {
                                (t.setState({ jsonView: !f }),
                                  e.preventDefault(),
                                  e.stopPropagation());
                              },
                            },
                            o.createElement(
                              E.Tooltip,
                              { title: f ? '关闭源码模式' : '开启源码模式' },
                              o.createElement(Q, {
                                className: f ? 'info-icon active' : 'info-icon',
                              }),
                            ),
                          ),
                      ),
                      o.createElement(
                        'div',
                        {
                          className:
                            'content-item object-content ' +
                            (f ? 'json-view-array' : '') +
                            ' ' +
                            (g ? 'closed' : ''),
                        },
                        !f &&
                          'local' === O &&
                          o.createElement(
                            o.Fragment,
                            null,
                            o.createElement(
                              'div',
                              { className: 'ace-editor-box code-area-item' },
                              o.createElement(
                                E.Tooltip,
                                {
                                  title: v
                                    ? '点击隐藏数据过滤器'
                                    : '点击显示数据过滤器',
                                  placement: 'top',
                                },
                                o.createElement(P.FilterOutlined, {
                                  className: 'filter-btn',
                                  onClick: this.switchFilterBtn,
                                }),
                              ),
                              r({
                                rendererType: 'json',
                                parentType: _,
                                jsonKey: 'data',
                                indexRoute: y ? y + '-1' : '1',
                                keyRoute: c ? c + '-data' : 'data',
                                nodeKey: m + '-data',
                                targetJsonSchema: C,
                                key: m + '-data',
                              }),
                            ),
                            v &&
                              r({
                                rendererType: 'codearea',
                                parentType: _,
                                jsonKey: 'filter',
                                indexRoute: y ? y + '-2' : '2',
                                keyRoute: c ? c + '-filter' : 'filter',
                                nodeKey: m + '-filter',
                                targetJsonSchema: x,
                              }),
                          ),
                        !f &&
                          'remote' === O &&
                          o.createElement(
                            o.Fragment,
                            null,
                            o.createElement(
                              'div',
                              { className: 'url-editor-box' },
                              r({
                                rendererType: 'url',
                                parentType: _,
                                jsonKey: 'data',
                                indexRoute: y ? y + '-1' : '1',
                                keyRoute: c ? c + '-data' : 'data',
                                nodeKey: m + '-data',
                                targetJsonSchema: C,
                              }),
                              o.createElement(
                                E.Tooltip,
                                {
                                  title: '点击设置数据过滤器',
                                  placement: 'top',
                                },
                                o.createElement(P.FilterOutlined, {
                                  className: 'filter-url-btn',
                                  onClick: this.switchFilterBtn,
                                }),
                              ),
                            ),
                            v &&
                              r({
                                rendererType: 'codearea',
                                parentType: _,
                                jsonKey: 'filter',
                                indexRoute: y ? y + '-2' : '2',
                                keyRoute: c ? c + '-filter' : 'filter',
                                nodeKey: m + '-filter',
                                targetJsonSchema: x,
                              }),
                          ),
                        f &&
                          o.createElement(q, {
                            kind: 'object',
                            jsonData: l.getJSONDataByKeyRoute(c),
                            readOnly: h.readOnly,
                            onChange: function (e) {
                              return c
                                ? l.updateFormValueData(c, e)
                                : l.jsonChange(e);
                            },
                            maxLines: 33,
                          }),
                      ),
                    ),
                  );
                }),
                t
              );
            })(o.PureComponent),
          }));
        var Ke = (0, s.observer)(function (e) {
          var n = e.schemaStore,
            a = e.jsonStore,
            o = e.nodeKey,
            r = e.keyRoute,
            i = e.targetJsonSchema,
            s = e.rendererType;
          if (!i) return null;
          var c,
            u = i.onShow,
            d = i.typeOn;
          if (!1 === u || 'false' === u) return null;
          var m = function (e) {
            if (!c) {
              var t,
                n = null == a ? void 0 : a.readField,
                o = r && (0, p.getParentKeyRoute)(r),
                l = n ? n('') : null == a ? void 0 : a.JSONEditorObj,
                i = o
                  ? null ===
                      (t =
                        n || (null == a ? void 0 : a.getJSONDataByKeyRoute)) ||
                    void 0 === t
                    ? void 0
                    : t(o)
                  : void 0;
              c = (function (e, t) {
                if ('undefined' == typeof Proxy)
                  return Object.assign(
                    {},
                    (0, p.objClone)(e),
                    (0, p.objClone)(t),
                  );
                var n = {},
                  a = function (n) {
                    return N(t, n) ? t : e;
                  },
                  o = function (e) {
                    return (
                      !N(n, e) &&
                        N(a(e), e) &&
                        Object.defineProperty(n, e, {
                          configurable: !0,
                          enumerable: !0,
                          writable: !0,
                          value: (0, p.objClone)(a(e)[e]),
                        }),
                      Reflect.get(n, e)
                    );
                  };
                return new Proxy(n, {
                  get: function (e, t) {
                    return o(t);
                  },
                  has: function (a, o) {
                    return Reflect.has(n, o) || N(t, o) || N(e, o);
                  },
                  ownKeys: function () {
                    return Array.from(
                      new Set(
                        [].concat(
                          Object.keys(e || {}).slice(),
                          Object.keys(t || {}).slice(),
                          Reflect.ownKeys(n),
                        ),
                      ),
                    );
                  },
                  getOwnPropertyDescriptor: function (e, t) {
                    return (o(t), Reflect.getOwnPropertyDescriptor(n, t));
                  },
                });
              })(l, i);
            }
            return (0, p.evalExpression)(e, c);
          };
          if ((0, p.isString)(u) && u && !m(u)) return null;
          var y = s || (d ? m(d) : i.type),
            h = o,
            S = t()({}, e, {
              nodeKey: h,
              key: h,
              renderChild: function (e) {
                return De(t()({}, e, { schemaStore: n, jsonStore: a }));
              },
            }),
            f = j[y] || oe;
          return l().createElement(f, t()({}, S));
        });
        function De(e) {
          return l().createElement(Ke, t()({ key: e.nodeKey }, e));
        }
        __webpack_require__(8104);
        var Je = E.Collapse.Panel,
          Pe = E.Tabs.TabPane,
          Te = (function (e) {
            function t(t) {
              var n, a;
              (((a = e.call(this, t) || this).catchViewStyle = function (e) {
                switch (e) {
                  case 'fold':
                  default:
                    return 'fold';
                  case 'tabs':
                    return 'tabs';
                }
              }),
                (a.renderHeader = function (e) {
                  switch (e) {
                    case 'func':
                      return '功能设置';
                    case 'style':
                      return '样式设置';
                    case 'data':
                      return '数据设置';
                    default:
                      return '属性设置';
                  }
                }));
              var o = a.props.schemaStore || {},
                l = o.initJSONSchemaData,
                r = o.setPageScreen,
                i = a.props.jsonStore || {},
                s = i.initJSONData,
                c = i.initOnChange,
                u = i.setOptions,
                d = i.initEditorKey;
              return (
                t.schemaData
                  ? (l(t.schemaData), s(t.jsonData))
                  : t.jsonData &&
                    (l((0, p.json2schema)(t.jsonData)), s(t.jsonData)),
                null !== (n = t.options) &&
                  void 0 !== n &&
                  n.wideScreen &&
                  r(t.options.wideScreen),
                t.onChange && c(t.onChange),
                t.options && u(t.options),
                d(t.editorKey),
                a
              );
            }
            a()(t, e);
            var n = t.prototype;
            return (
              (n.componentWillUnmount = function () {
                (0, T.OY)();
              }),
              (n.componentWillReceiveProps = function (e) {
                var t,
                  n,
                  a = this.props.schemaStore || {},
                  o = a.JSONSchemaChange,
                  l = a.setPageScreen,
                  r = this.props.jsonStore,
                  i = r.initJSONData,
                  s = r.initOnChange,
                  c = r.setOptions;
                e.onChange !== this.props.onChange && s(e.onChange);
                var u,
                  d = e.jsonData !== this.props.jsonData,
                  y = !m()(e.schemaData, this.props.schemaData),
                  h = e.schemaData;
                (h ||
                  null == e.jsonData ||
                  (!d && !y) ||
                  ((h = (0, p.json2schema)(e.jsonData)),
                  (y = y || !m()(h, (0, p.json2schema)(this.props.jsonData)))),
                  y ? (d ? o(h, e.jsonData) : o(h)) : d && i(e.jsonData),
                  (null === (t = e.options) || void 0 === t
                    ? void 0
                    : t.wideScreen) !==
                    (null === (n = this.props.options) || void 0 === n
                      ? void 0
                      : n.wideScreen) &&
                    l(
                      null === (u = e.options) || void 0 === u
                        ? void 0
                        : u.wideScreen,
                    ),
                  m()(e.options, this.props.options) || c(e.options));
              }),
              (n.render = function () {
                var e = this,
                  t = this.props,
                  n = t.schemaStore,
                  a = t.jsonStore,
                  l = t.options,
                  r = void 0 === l ? {} : l,
                  i = r.jsonView,
                  s = r.jsonViewReadOnly,
                  c = r.tabPosition,
                  u = r.tabType,
                  d = r.viewStyle,
                  m = (n || {}).jsonSchema,
                  y = (a || {}).jsonChange,
                  h = this.catchViewStyle(d),
                  S = (0, p.isEmptySchema)(m),
                  f = (0, p.isStructuredSchema)(m);
                return o.createElement(
                  'div',
                  { className: 'json-editor-container' },
                  S &&
                    o.createElement(
                      'p',
                      { className: 'json-editor-empty' },
                      '当前jsonSchema没有数据内容',
                    ),
                  !S &&
                    !i &&
                    o.createElement(
                      o.Fragment,
                      null,
                      f &&
                        o.createElement(
                          o.Fragment,
                          null,
                          'fold' === h &&
                            o.createElement(
                              E.Collapse,
                              {
                                defaultActiveKey: m.propertyOrder,
                                expandIconPosition: 'right',
                                bordered: !1,
                              },
                              m.propertyOrder.map(function (t, l) {
                                var r = l,
                                  i = t,
                                  s = t,
                                  c = m.properties[s],
                                  u = c.type,
                                  p = u + '-' + s;
                                return c.propertyOrder &&
                                  c.propertyOrder.length > 0
                                  ? o.createElement(
                                      Je,
                                      {
                                        header: c.title || e.renderHeader(u),
                                        key: t,
                                      },
                                      De({
                                        parentType: u,
                                        jsonKey: s,
                                        indexRoute: r,
                                        keyRoute: i,
                                        nodeKey: p,
                                        targetJsonSchema: c,
                                        wrapWithPanel: !1,
                                        schemaStore: n,
                                        jsonStore: a,
                                      }),
                                    )
                                  : '';
                              }),
                            ),
                          'tabs' === h &&
                            o.createElement(
                              E.Tabs,
                              {
                                className: 'tabs-schema-box',
                                defaultActiveKey: m.propertyOrder[0],
                                centered: !0,
                                hideAdd: !0,
                                tabPosition: null != c ? c : 'center',
                                type: null != u ? u : 'line',
                              },
                              m.propertyOrder.map(function (t, l) {
                                var r = l,
                                  i = t,
                                  s = t,
                                  c = m.properties[s],
                                  u = c.type,
                                  p = u + '-' + s;
                                return c.propertyOrder &&
                                  c.propertyOrder.length > 0
                                  ? o.createElement(
                                      Pe,
                                      {
                                        tab: c.title || e.renderHeader(u),
                                        key: t,
                                        closable: !1,
                                        className: 'tabs-schema-item',
                                      },
                                      De({
                                        parentType: u,
                                        jsonKey: s,
                                        indexRoute: r,
                                        keyRoute: i,
                                        nodeKey: p,
                                        targetJsonSchema: c,
                                        wrapWithPanel: !1,
                                        schemaStore: n,
                                        jsonStore: a,
                                      }),
                                    )
                                  : '';
                              }),
                            ),
                        ),
                      !f &&
                        o.createElement(
                          o.Fragment,
                          null,
                          De({
                            parentType: '',
                            jsonKey: '',
                            indexRoute: '',
                            keyRoute: '',
                            nodeKey: '',
                            targetJsonSchema: m,
                            schemaStore: n,
                            jsonStore: a,
                          }),
                        ),
                    ),
                  !S &&
                    i &&
                    o.createElement(q, {
                      root: !0,
                      kind: 'object',
                      jsonData: null == a ? void 0 : a.JSONEditorObj,
                      readOnly: null == s || s,
                      onChange: y,
                      maxLines: 30,
                    }),
                );
              }),
              t
            );
          })(o.PureComponent),
          Ae = (0, s.inject)(function (e) {
            return {
              schemaStore: e.JSONSchemaStore,
              jsonStore: e.JSONEditorStore,
            };
          })((0, s.observer)(Te));
        function Me(e, t) {
          if (
            (window &&
              !window.JSONEditorCustomRenderers &&
              (window.JSONEditorCustomRenderers = {}),
            window.JSONEditorCustomRenderers &&
              !window.JSONEditorCustomRenderers[e])
          )
            return ((window.JSONEditorCustomRenderers[e] = t), e);
          console.error(
            '[json-editor]：注册渲染器失败，存在重名渲染器(' + e + ')。',
          );
        }
        function Ve(e) {
          if (
            window &&
            window.JSONEditorCustomRenderers &&
            window.JSONEditorCustomRenderers[e]
          )
            return window.JSONEditorCustomRenderers[e].component;
        }
        (__webpack_require__(4410),
          window.JSONEditorCustomRenderers &&
            Object.keys(window.JSONEditorCustomRenderers).forEach(function (e) {
              if (j[e])
                console.warn(
                  '[json-editor]：预注册渲染器失败，当前存在重名渲染器（' +
                    e +
                    '）。',
                );
              else {
                var t,
                  n =
                    null === (t = window.JSONEditorCustomRenderers) ||
                    void 0 === t
                      ? void 0
                      : t[e];
                n && K({ type: e, component: n });
              }
            }),
          window.addEventListener(
            'message',
            function (e) {
              if (
                e.data &&
                'json-editor-renderer-register-event' === e.data.type &&
                e.data.jsonRenderer &&
                e.data.jsonRenderer.type
              ) {
                var t = e.data.jsonRenderer.type;
                if (j[t])
                  console.warn(
                    '[json-editor]: 动态注册渲染器失败，当前存在重名渲染器（' +
                      t +
                      '）。',
                  );
                else {
                  console.info('[json-editor]: 响应动态注册渲染器事件：', t);
                  var n = Ve(t);
                  n && K({ type: t, component: n });
                }
              }
            },
            !1,
          ));
        var Be = (function (e) {
          function n(t) {
            var n;
            return (
              ((n = e.call(this, t) || this).state = {
                editorKey: t.editorKey,
                rootJSONStore: new O(),
              }),
              n
            );
          }
          return (
            a()(n, e),
            (n.getDerivedStateFromProps = function (e, t) {
              return e.editorKey === t.editorKey
                ? null
                : { editorKey: e.editorKey, rootJSONStore: new O() };
            }),
            (n.prototype.render = function () {
              var e = this.props.element,
                n = this.state.rootJSONStore,
                a = o.createElement(
                  s.Provider,
                  {
                    key: this.props.editorKey,
                    JSONSchemaStore: n.JSONSchemaStore,
                    JSONEditorStore: n.JSONEditorStore,
                  },
                  o.createElement(Ae, t()({}, this.props)),
                );
              return e ? (i().render(a, e), '') : a;
            }),
            n
          );
        })(o.PureComponent);
      })(),
      __webpack_exports__
    );
  })();
});
