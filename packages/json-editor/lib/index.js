/*! For license information please see index.js.LICENSE.txt */
!(function (u, e) {
  'object' == typeof exports && 'object' == typeof module
    ? (module.exports = e())
    : 'function' == typeof define && define.amd
      ? define([], e)
      : 'object' == typeof exports
        ? (exports.JSONEditor = e())
        : (u.JSONEditor = e());
})(this, function () {
  return (function () {
    var __webpack_modules__ = {
        8359: function (u, e, t) {
          'use strict';
          (t.r(e),
            t.d(e, {
              default: function () {
                return r;
              },
            }));
          var D = t(2015),
            n = require('react-color');
          function a(u) {
            var e = u.rgb;
            return 'rgba(' + e.r + ',' + e.g + ',' + e.b + ',' + e.a + ')';
          }
          function r(u) {
            var e = u.color,
              t = u.onChange,
              r = u.onComplete;
            return D.createElement(n.SketchPicker, {
              color: e || '#fff',
              width: '100%',
              styles: {
                default: { picker: { padding: 0, boxShadow: 'none' } },
              },
              presetColors: [],
              onChange: function (u) {
                return t(a(u));
              },
              onChangeComplete: function (u) {
                return r(a(u));
              },
            });
          }
        },
        881: function (u, e, t) {
          'use strict';
          t.d(e, {
            x: function () {
              return a;
            },
          });
          var D = t(5085),
            n = t(3037);
          function a(u) {
            var e;
            if (
              !1 !==
              (null === (e = this.props.jsonStore) ||
              void 0 === e ||
              null === (e = e.options) ||
              void 0 === e
                ? void 0
                : e.cache)
            ) {
              var t = this.props.targetJsonSchema,
                a = this.props.jsonStore || {},
                r = a.editorKey,
                o = void 0 === r ? 'json-editor' : r,
                l = a.lastUpdateTime,
                i = void 0 === l ? 0 : l,
                c = a.getJSONDataByKeyRoute,
                s = a.getInitJsonDataByKeyRoute,
                F = a.updateFormValueData,
                E = t.type,
                C = u || this.props.keyRoute,
                d = (0, n.TA)(o + '-' + C + '-' + E);
              if (d && void 0 !== d.value && null !== d.value) {
                var m = d.value;
                if (
                  ('input-table' === E && (m = (0, D.inputTableValue)(t, m)),
                  'border' === E &&
                    'theme' === t.borderMode &&
                    (m = (0, D.themeBorderValue)(m)),
                  d.timestamp > i)
                ) {
                  var p = c(C);
                  JSON.stringify(p) !== JSON.stringify(m) && F(C, m);
                } else {
                  var A = c(C);
                  (null == A && (A = s(C)), null == A && F(C, m));
                }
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
              function CodeAreaFormSchema(u) {
                var e;
                return (
                  ((e =
                    _React$PureComponent.call(this, u) ||
                    this).handleValueChange = function (u) {
                    var t = e.props,
                      D = t.keyRoute,
                      n = (t.jsonStore || {}).updateFormValueData;
                    n && D && n(D, u);
                  }),
                  (e.state = { isShowWarn: !1, warnText: '' }),
                  (e.handleValueChange = e.handleValueChange.bind(e)),
                  e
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
                (_proto.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    $mixins_index__WEBPACK_IMPORTED_MODULE_10__.x.call(
                      this,
                      u.keyRoute,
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
                            } catch (u) {
                              (_this2.handleValueChange(newJsonData),
                                _this2.setState({
                                  warnText: u.message,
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
        6043: function (u, e, t) {
          'use strict';
          t.d(e, {
            W: function () {
              return p;
            },
            p: function () {
              return A;
            },
          });
          var D = require('expr-eval'),
            n = t(6225);
          function a(u, e) {
            (null == e || e > u.length) && (e = u.length);
            for (var t = 0, D = Array(e); t < e; t++) D[t] = u[t];
            return D;
          }
          var r = new D.Parser({ operators: { assignment: !1, fndef: !1 } }),
            o = r.binaryOps,
            l = new Map(),
            i = 64,
            c = new Set(['__proto__', 'constructor', 'prototype']);
          function s(u, e) {
            if (
              ('string' != typeof e && 'number' != typeof e) ||
              c.has(String(e)) ||
              null == u ||
              !Object.prototype.hasOwnProperty.call(u, e)
            )
              throw Error('未知字段');
            var t = u[e];
            if ('function' == typeof t) throw Error('字段必须是数据');
            return t;
          }
          for (
            var F = new Map(Object.entries(r.unaryOps)),
              E = 0,
              C = [
                'min',
                'max',
                'pow',
                'hypot',
                'atan2',
                'roundTo',
                'fac',
                'if',
              ];
            E < C.length;
            E++
          ) {
            var d = C[E];
            F.set(d, r.functions[d]);
          }
          var m = new Map([
            ['&&', 'and'],
            ['||', 'or'],
            ['??', 'or'],
            ['===', '=='],
            ['!==', '!='],
          ]);
          function p(u) {
            if ('string' != typeof u || u.length > 4096)
              throw Error('单条公式最多支持 4096 个字符');
            var e = l.get(u);
            if (!e) {
              try {
                e = (function (u) {
                  for (
                    var e,
                      t = [],
                      D = [],
                      l = !1,
                      c = !1,
                      E = 0,
                      C = [],
                      d = (function (u, e) {
                        var t =
                          ('undefined' != typeof Symbol &&
                            u[Symbol.iterator]) ||
                          u['@@iterator'];
                        if (t) return (t = t.call(u)).next.bind(t);
                        if (
                          Array.isArray(u) ||
                          (t = (function (u, e) {
                            if (u) {
                              if ('string' == typeof u) return a(u, e);
                              var t = {}.toString.call(u).slice(8, -1);
                              return (
                                'Object' === t &&
                                  u.constructor &&
                                  (t = u.constructor.name),
                                'Map' === t || 'Set' === t
                                  ? Array.from(u)
                                  : 'Arguments' === t ||
                                      /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(
                                        t,
                                      )
                                    ? a(u, e)
                                    : void 0
                              );
                            }
                          })(u)) ||
                          (e && u && 'number' == typeof u.length)
                        ) {
                          t && (u = t);
                          var D = 0;
                          return function () {
                            return D >= u.length
                              ? { done: !0 }
                              : { done: !1, value: u[D++] };
                          };
                        }
                        throw new TypeError(
                          'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
                        );
                      })(
                        u.match(
                          /"(?:\\(?:[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])|(?:[\0-!#-\[\]-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]))*"|'(?:\\(?:[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])|(?:[\0-&\(-\[\]-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]))*'|\/\*(?:[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])*?\*\/|\/\/(?:[\0-\t\x0B\f\x0E-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])*|0[Xx][0-9A-Fa-f]+|0[Bb][01]+|(?:[0-9]+\.?[0-9]*|\.[0-9]+)(?:[Ee][\+\x2D]?[0-9]+)?|(?:[\$A-Z_a-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0558\u0559\u0560-\u0588\u058B\u058C\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u208F-\u209F\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309B-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DD\uA7E2\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB6C\uAB6D\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBF]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDED9-\uDEEE\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDF0A\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDB0-\uDDDB\uDDF1\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6F\uDC75-\uDD43\uDD50-\uDE86]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C\uD8B4-\uD8BE][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2-\uDFF6]|\uD823[\uDC00-\uDCDA\uDCFF-\uDD20\uDD80-\uDDF2\uDE00-\uDFFF]|\uD824[\uDC00-\uDD91\uDDA0-\uDDD2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD28\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD68\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA6\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF81\uDF90-\uDF96\uDFCD-\uDFFF]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1E\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]|\uD8BF[\uDC00-\uDC3F])(?:[\$0-9A-Z_a-z\xAA\xB5\xB7\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0300-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u0483-\u0487\u048A-\u052F\u0531-\u0556\u0558\u0559\u0560-\u0588\u058B\u058C\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7-\u05C9\u05D0-\u05EA\u05EF-\u05F2\u0610-\u061A\u0620-\u0669\u066E-\u06D3\u06D5-\u06DC\u06DF-\u06E8\u06EA-\u06FC\u06FF\u0710-\u074A\u074D-\u07B1\u07C0-\u07F5\u07FA\u07FD\u0800-\u082D\u0840-\u085B\u0860-\u086A\u0870-\u0887\u0889-\u088F\u0897-\u08E1\u08E3-\u0963\u0966-\u096F\u0971-\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BC-\u09C4\u09C7\u09C8\u09CB-\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E3\u09E6-\u09F1\u09FC\u09FE\u0A01-\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A59-\u0A5C\u0A5E\u0A66-\u0A75\u0A81-\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABC-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AD0\u0AE0-\u0AE3\u0AE6-\u0AEF\u0AF9-\u0AFF\u0B01-\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3C-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B53-\u0B57\u0B5C\u0B5D\u0B5F-\u0B63\u0B66-\u0B6F\u0B71\u0B82\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD0\u0BD7\u0BE6-\u0BEF\u0C00-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3C-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C58-\u0C5A\u0C5C\u0C5D\u0C60-\u0C63\u0C66-\u0C6F\u0C80-\u0C83\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBC-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CDC-\u0CDE\u0CE0-\u0CE3\u0CE6-\u0CEF\u0CF1-\u0CF3\u0D00-\u0D0C\u0D0E-\u0D10\u0D12-\u0D44\u0D46-\u0D48\u0D4A-\u0D4E\u0D54-\u0D57\u0D5F-\u0D63\u0D66-\u0D6F\u0D7A-\u0D7F\u0D81-\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E01-\u0E3A\u0E40-\u0E4E\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECE\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F18\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E-\u0F47\u0F49-\u0F6C\u0F71-\u0F84\u0F86-\u0F97\u0F99-\u0FBC\u0FC6\u1000-\u1049\u1050-\u109D\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u135D-\u135F\u1369-\u1371\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1715\u171F-\u1734\u1740-\u1753\u1760-\u176C\u176E-\u1770\u1772\u1773\u1780-\u17D3\u17D7\u17DC\u17DD\u17E0-\u17E9\u180B-\u180D\u180F-\u1819\u1820-\u1878\u1880-\u18AA\u18B0-\u18F5\u1900-\u191E\u1920-\u192B\u1930-\u193B\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A1B\u1A20-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AA7\u1AB0-\u1ABD\u1ABF-\u1AF0\u1B00-\u1B4C\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1BF3\u1C00-\u1C37\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CD0-\u1CD2\u1CD4-\u1CFA\u1D00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u200C\u200D\u203F\u2040\u2054\u2071\u207F\u208F-\u209F\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D7F-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2DE0-\u2DFF\u3005-\u3007\u3021-\u302F\u3031-\u3035\u3038-\u303C\u3041-\u3096\u3099-\u309F\u30A1-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66F\uA674-\uA67D\uA67F-\uA6F1\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DD\uA7E2\uA7F1-\uA827\uA82C\uA840-\uA873\uA880-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F7\uA8FB\uA8FD-\uA92D\uA930-\uA953\uA960-\uA97C\uA980-\uA9C0\uA9CF-\uA9D9\uA9E0-\uA9FE\uAA00-\uAA36\uAA40-\uAA4D\uAA50-\uAA59\uAA60-\uAA76\uAA7A-\uAAC2\uAADB-\uAADD\uAAE0-\uAAEF\uAAF2-\uAAF6\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB6C\uAB6D\uAB70-\uABEA\uABEC\uABED\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE00-\uFE0F\uFE20-\uFE2F\uFE33\uFE34\uFE4D-\uFE4F\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF3F\uFF41-\uFF5A\uFF65-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDDFD\uDE80-\uDE9C\uDEA0-\uDED0\uDEE0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF7A\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBF]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00-\uDE03\uDE05\uDE06\uDE0C-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE38-\uDE3A\uDE3F\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE6\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD27\uDD30-\uDD39\uDD40-\uDD65\uDD69-\uDD6D\uDD6F-\uDD85\uDE80-\uDEA9\uDEAB\uDEAC\uDEB0\uDEB1\uDEC2-\uDEC7\uDECB-\uDECF\uDED9-\uDEEE\uDEF0-\uDF1C\uDF27\uDF30-\uDF50\uDF70-\uDF85\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC00-\uDC46\uDC66-\uDC75\uDC7F-\uDCBA\uDCC2\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD00-\uDD34\uDD36-\uDD3F\uDD44-\uDD47\uDD50-\uDD73\uDD76\uDD80-\uDDC4\uDDC9-\uDDCC\uDDCE-\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE37\uDE3E-\uDE41\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEEA\uDEF0-\uDEF9\uDF00-\uDF03\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3B-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF50\uDF57\uDF5D-\uDF63\uDF66-\uDF6C\uDF70-\uDF74\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7-\uDFC0\uDFC2\uDFC5\uDFC7-\uDFCA\uDFCC-\uDFD3\uDFE1\uDFE2]|\uD805[\uDC00-\uDC4A\uDC50-\uDC59\uDC5E-\uDC61\uDC80-\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDB5\uDDB8-\uDDC0\uDDD8-\uDDDD\uDE00-\uDE40\uDE44\uDE50-\uDE59\uDE80-\uDEB8\uDEC0-\uDEC9\uDED0-\uDEE3\uDF00-\uDF1A\uDF1D-\uDF2B\uDF30-\uDF39\uDF40-\uDF46]|\uD806[\uDC00-\uDC3A\uDCA0-\uDCE9\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD35\uDD37\uDD38\uDD3B-\uDD43\uDD50-\uDD59\uDDA0-\uDDA7\uDDAA-\uDDD7\uDDDA-\uDDE1\uDDE3\uDDE4\uDE00-\uDE3E\uDE47\uDE50-\uDE99\uDE9D\uDEB0-\uDEF8\uDF0A\uDF60-\uDF67\uDFC0-\uDFE0\uDFF0-\uDFF9]|\uD807[\uDC00-\uDC08\uDC0A-\uDC36\uDC38-\uDC40\uDC50-\uDC59\uDC72-\uDC8F\uDC92-\uDCA7\uDCA9-\uDCB6\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD47\uDD50-\uDD59\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD8E\uDD90\uDD91\uDD93-\uDD98\uDDA0-\uDDA9\uDDB0-\uDDDB\uDDE0-\uDDE9\uDDF0\uDDF1\uDEE0-\uDEF6\uDF00-\uDF10\uDF12-\uDF3A\uDF3E-\uDF42\uDF50-\uDF5A\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6F\uDC75-\uDD43\uDD50-\uDE86]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C\uD8B4-\uD8BE][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC40-\uDC55\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD39]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDE70-\uDEBE\uDEC0-\uDEC9\uDED0-\uDEED\uDEF0-\uDEF4\uDF00-\uDF36\uDF40-\uDF43\uDF50-\uDF59\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDD70-\uDD79\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF4F-\uDF87\uDF8F-\uDF9F\uDFE0\uDFE1\uDFE3\uDFE4\uDFF0-\uDFF6]|\uD823[\uDC00-\uDCDA\uDCFF-\uDD20\uDD80-\uDDF2\uDE00-\uDFFF]|\uD824[\uDC00-\uDD91\uDDA0-\uDDD2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD28\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD68\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99\uDC9D\uDC9E]|\uD833[\uDCF0-\uDCF9\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD27\uDD28\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44\uDE50-\uDE52\uDE5B\uDE5C\uDE5F\uDE80\uDE81]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA6\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD837[\uDF00-\uDF81\uDF90-\uDF96\uDFCD-\uDFFF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC30-\uDC6D\uDC8F\uDD00-\uDD2C\uDD30-\uDD3D\uDD40-\uDD49\uDD4E\uDE90-\uDEAE\uDEC0-\uDEF9]|\uD839[\uDCD0-\uDCF9\uDDD0-\uDDFA\uDEC0-\uDEDE\uDEE0-\uDEF5\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDCD0-\uDCD6\uDD00-\uDD4B\uDD50-\uDD59]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD83E[\uDFF0-\uDFF9]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1E\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]|\uD8BF[\uDC00-\uDC3F]|\uDB40[\uDD00-\uDDEF])*|===|!==|==|!=|>=|<=|&&|\|\||\?\?|(?:[\0-\x08\x0E-\x1F!-\x9F\xA1-\u167F\u1681-\u1FFF\u200B-\u2027\u202A-\u202E\u2030-\u205E\u2060-\u2FFF\u3001-\uD7FF\uE000-\uFEFE\uFF00-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g,
                        ) || [],
                      );
                    !(e = d()).done;
                  ) {
                    var p = e.value;
                    if (!p.startsWith('/*') && !p.startsWith('//')) {
                      if (';' === p) throw Error('只支持单个公式');
                      if ('(' === p || '[' === p) {
                        if (++E > i) throw Error('公式嵌套过深');
                      } else (')' !== p && ']' !== p) || E--;
                      var A = p;
                      (l ||
                      (!m.has(p) && !['and', 'or', '==', '!='].includes(p))
                        ? '!' !== p || c
                          ? !/^(?:[\$A-Z_a-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0558\u0559\u0560-\u0588\u058B\u058C\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u208F-\u209F\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309B-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DD\uA7E2\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB6C\uAB6D\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBF]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDED9-\uDEEE\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDF0A\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDB0-\uDDDB\uDDF1\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6F\uDC75-\uDD43\uDD50-\uDE86]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C\uD8B4-\uD8BE][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2-\uDFF6]|\uD823[\uDC00-\uDCDA\uDCFF-\uDD20\uDD80-\uDDF2\uDE00-\uDFFF]|\uD824[\uDC00-\uDD91\uDDA0-\uDDD2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD28\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD68\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA6\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF81\uDF90-\uDF96\uDFCD-\uDFFF]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1E\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]|\uD8BF[\uDC00-\uDC3F])/.test(
                              p,
                            ) ||
                            (!l &&
                              [
                                'not',
                                'in',
                                'true',
                                'false',
                                'PI',
                                'E',
                              ].includes(p)) ||
                            ((A = 'field' + t.length), t.push(p))
                          : (A = 'not')
                        : (D.push(p), (A = m.get(p) || p)),
                        C.push(A),
                        (l = '.' === p),
                        (c =
                          /^(?:field\d+|true|false|PI|E)$/.test(A) ||
                          /^['"\d.]/.test(A) ||
                          [')', ']', '!'].includes(A)));
                    }
                  }
                  var B = r.parse(C.join(' ')),
                    y = function (u) {
                      return t[Number(u.slice(5))];
                    };
                  return (function u(e, t) {
                    var a = e.length,
                      l = (function t(l) {
                        if (l > i || !a) throw Error('无效公式');
                        var c = e[--a],
                          E = c.type,
                          C = c.value,
                          d = function () {
                            return t(l + 1);
                          };
                        switch (E) {
                          case 'INUMBER':
                            return function () {
                              return C;
                            };
                          case 'IVAR':
                            var m = y(C);
                            return 'null' === m
                              ? function () {
                                  return null;
                                }
                              : 'undefined' === m
                                ? function () {}
                                : function (u) {
                                    return s(u, m);
                                  };
                          case 'IMEMBER':
                            var p = y(C),
                              A = d();
                            return function (u) {
                              return s(A(u), p);
                            };
                          case 'IEXPR':
                            return u(C, l);
                          case 'IOP1':
                            var B = d(),
                              h = r.unaryOps[C];
                            return function (u) {
                              return 'not' === C ? !B(u) : h((0, n.d_)(B(u)));
                            };
                          case 'IOP2':
                            var f = d(),
                              v = ['and', 'or', '==', '!='].includes(C)
                                ? D.pop()
                                : C,
                              g = d();
                            switch (v) {
                              case 'and':
                                return function (u) {
                                  return !!g(u) && !!f(u);
                                };
                              case 'or':
                                return function (u) {
                                  return !!g(u) || !!f(u);
                                };
                              case '&&':
                                return function (u) {
                                  return g(u) && f(u);
                                };
                              case '||':
                                return function (u) {
                                  return g(u) || f(u);
                                };
                              case '??':
                                return function (u) {
                                  var e;
                                  return null !== (e = g(u)) && void 0 !== e
                                    ? e
                                    : f(u);
                                };
                              case '[':
                                return function (u) {
                                  return s(g(u), f(u));
                                };
                              case '===':
                                return function (u) {
                                  return g(u) === f(u);
                                };
                              case '!==':
                                return function (u) {
                                  return g(u) !== f(u);
                                };
                              case '==':
                                return function (u) {
                                  return (0, n.d_)(g(u)) == (0, n.d_)(f(u));
                                };
                              case '!=':
                                return function (u) {
                                  return (0, n.d_)(g(u)) != (0, n.d_)(f(u));
                                };
                              case '+':
                                return function (u) {
                                  return (0, n.d_)(g(u)) + (0, n.d_)(f(u));
                                };
                              case 'in':
                                return function (u) {
                                  var e = g(u),
                                    t = f(u);
                                  if (!Array.isArray(t) && 'string' != typeof t)
                                    throw Error('in 需要数组或字符串');
                                  return o.in(e, t);
                                };
                              default:
                                return function (u) {
                                  return o[C]((0, n.d_)(g(u)), (0, n.d_)(f(u)));
                                };
                            }
                          case 'IOP3':
                            var S = d(),
                              b = d(),
                              _ = d();
                            return function (u) {
                              return _(u) ? b(u) : S(u);
                            };
                          case 'IARRAY':
                          case 'IFUNCALL':
                            var w = Array.from({ length: C }, d).reverse();
                            if ('IARRAY' === E)
                              return function (u) {
                                return w.map(function (e) {
                                  return e(u);
                                });
                              };
                            var x = e[--a],
                              N =
                                'IVAR' === (null == x ? void 0 : x.type)
                                  ? y(x.value)
                                  : '',
                              O = n.Mc.get(N);
                            if (O) return O(w);
                            var j = F.get(N);
                            if (!j) throw Error('未知公式函数');
                            return j === r.unaryOps.length && 1 === w.length
                              ? function (u) {
                                  var e = w[0](u);
                                  return Array.isArray(e)
                                    ? e.length
                                    : j((0, n.d_)(e));
                                }
                              : function (u) {
                                  return (
                                    (e = j),
                                    (t = w.map(function (e) {
                                      return (0, n.d_)(e(u));
                                    })),
                                    e.apply(void 0, t)
                                  );
                                  var e, t;
                                };
                          default:
                            throw Error('不支持的公式语法');
                        }
                      })(t);
                    if (0 !== a) throw Error('无效公式');
                    return l;
                  })(B.tokens, 0);
                })(u);
              } catch (u) {
                e = u instanceof Error ? u : Error('无效公式');
              }
              (l.size >= 256 && l.delete(l.keys().next().value), l.set(u, e));
            }
            if (e instanceof Error) throw e;
            return e;
          }
          function A(u, e) {
            if (!u) return !1;
            try {
              return p(u)(e);
            } catch (u) {
              return '';
            }
          }
        },
        6225: function (u, e, t) {
          'use strict';
          t.d(e, {
            Mc: function () {
              return c;
            },
            d_: function () {
              return a;
            },
            l_: function () {
              return i;
            },
          });
          var D = t(4716),
            n = t.n(D);
          function a(u) {
            if (null !== u && 'object' == typeof u) throw Error('需要标量');
            return u;
          }
          function r(u) {
            return function (e) {
              return function (t) {
                return (
                  (D = u),
                  (n = e.map(function (u) {
                    return a(u(t));
                  })),
                  D.apply(void 0, n)
                );
                var D, n;
              };
            };
          }
          function o(u, e) {
            return function (t) {
              return function (D) {
                var n = t.map(function (u) {
                  return u(D);
                });
                return (
                  1 === n.length && Array.isArray(n[0]) ? n[0] : n
                ).reduce(function (e, t) {
                  return u(e, Number(a(t)));
                }, e);
              };
            };
          }
          function l(u) {
            return r(function (e) {
              var t = n()(e, n().ISO_8601, !0);
              if ('string' != typeof e || !t.isValid())
                throw Error('需要有效的日期文本');
              return t.get(u) + ('month' === u ? 1 : 0);
            });
          }
          var i = {
              逻辑函数: {
                IF: {
                  parameters: '条件, 成立时的值, 否则的值',
                  compile: function (u) {
                    if (3 !== u.length) throw Error('IF 需要三个参数');
                    var e = u[0],
                      t = u[1],
                      D = u[2];
                    return function (u) {
                      return e(u) ? t(u) : D(u);
                    };
                  },
                },
                AND: {
                  parameters: '条件, …',
                  compile: function (u) {
                    return function (e) {
                      return u.every(function (u) {
                        return u(e);
                      });
                    };
                  },
                },
                OR: {
                  parameters: '条件, …',
                  compile: function (u) {
                    return function (e) {
                      return u.some(function (u) {
                        return u(e);
                      });
                    };
                  },
                },
                XOR: {
                  parameters: '条件, …',
                  compile: function (u) {
                    return function (e) {
                      return (
                        u.filter(function (u) {
                          return u(e);
                        }).length %
                          2 ==
                        1
                      );
                    };
                  },
                },
                IFS: {
                  parameters: '条件1, 值1, 条件2, 值2, …, 默认值',
                  compile: function (u) {
                    return function (e) {
                      for (var t = 0; t < u.length; t += 2) {
                        if (t === u.length - 1) return u[t](e);
                        if (u[t](e)) return u[t + 1](e);
                      }
                    };
                  },
                },
              },
              数学函数: {
                SUM: {
                  parameters: '数值, …',
                  compile: o(function (u, e) {
                    return u + e;
                  }, 0),
                },
                MAX: { parameters: '数值, …', compile: o(Math.max, -1 / 0) },
                MIN: { parameters: '数值, …', compile: o(Math.min, 1 / 0) },
                ABS: { parameters: '数值', compile: r(Math.abs) },
                ROUND: {
                  parameters: '数值, 小数位数',
                  compile: r(function (u, e) {
                    void 0 === e && (e = 2);
                    var t = Math.pow(10, Math.round(e));
                    return Math.round(u * t) / t;
                  }),
                },
              },
              文本函数: {
                LEN: {
                  parameters: '文本',
                  compile: r(function (u) {
                    return String(null != u ? u : '').length;
                  }),
                },
                TRIM: {
                  parameters: '文本',
                  compile: r(function (u) {
                    return String(null != u ? u : '').trim();
                  }),
                },
                UPPER: {
                  parameters: '文本',
                  compile: r(function (u) {
                    return String(null != u ? u : '').toUpperCase();
                  }),
                },
                LOWER: {
                  parameters: '文本',
                  compile: r(function (u) {
                    return String(null != u ? u : '').toLowerCase();
                  }),
                },
                CONCATENATE: {
                  parameters: '文本, …',
                  compile: r(function () {
                    for (
                      var u = arguments.length, e = new Array(u), t = 0;
                      t < u;
                      t++
                    )
                      e[t] = arguments[t];
                    return e.join('');
                  }),
                },
              },
              日期函数: {
                YEAR: { parameters: '日期文本', compile: l('year') },
                MONTH: { parameters: '日期文本', compile: l('month') },
                DAY: { parameters: '日期文本', compile: l('date') },
              },
              数组函数: {
                COUNT: {
                  parameters: '数组',
                  compile: function (u) {
                    var e = u[0];
                    return function (u) {
                      var t = null == e ? void 0 : e(u);
                      return Array.isArray(t) ? t.length : Number(Boolean(t));
                    };
                  },
                },
              },
            },
            c = new Map(
              Object.values(i).flatMap(function (u) {
                return Object.entries(u).map(function (u) {
                  return [u[0], u[1].compile];
                });
              }),
            );
        },
        3037: function (u, e, t) {
          'use strict';
          (t.d(e, {
            K8: function () {
              return l;
            },
            or: function () {
              return E;
            },
            TA: function () {
              return F;
            },
            y8: function () {
              return c;
            },
            sr: function () {
              return o;
            },
            bQ: function () {
              return i;
            },
            mq: function () {
              return s;
            },
          }),
            t(6043));
          var D = t(5085),
            n = require('lodash/camelCase'),
            a = t.n(n),
            r = t(5670);
          function o(u, e, t) {
            return 'input-table' !== t && 'border' !== t && (0, D.isObject)(e)
              ? Object.assign({}, u, e)
              : e;
          }
          function l(u) {
            var e = {};
            return (
              u &&
                Object.keys(u).forEach(function (t) {
                  t.indexOf('-') > 0 ? (e[a()(t)] = u[t]) : (e[t] = u[t]);
                }),
              e
            );
          }
          function i(u) {
            return (0, D.objClone)(u);
          }
          function c(u) {
            var e = !1;
            return (
              ('boolean' !== u &&
                'date' !== u &&
                'date-time' !== u &&
                'time' !== u &&
                'number' !== u &&
                'color' !== u &&
                'quantity' !== u &&
                'select' !== u) ||
                (e = !0),
              e
            );
          }
          function s(u, e) {
            (0, r.PM)(u, e, 'json-editor-formData');
          }
          function F(u) {
            return (0, r.Gz)(u, 'json-editor-formData');
          }
          function E(u) {
            var e = [],
              t = {};
            if ((0, D.isArray)(u))
              u.forEach(function (u) {
                if ((0, D.isObject)(u.value)) {
                  var n = JSON.stringify(u.value);
                  (e.push({ label: u.label || u.name, value: n }),
                    (t[n] = u.value));
                } else e.push(u);
              });
            else if ((0, D.isString)(u))
              try {
                var n = E((e = JSON.parse(u)));
                ((e = n.options), (t = n.optionValue));
              } catch (e) {
                console.warn('options 异常数据格式转换失败：', u);
              }
            return { options: e, optionValue: t };
          }
        },
        3991: function (u, e, t) {
          'use strict';
          function D(u) {
            return /^http[s]?:\/\/.*/.test(u);
          }
          function n(u) {
            return 'String' === Object.prototype.toString.call(u).slice(8, -1);
          }
          function a(u) {
            var e = !1;
            return (
              'Array' === Object.prototype.toString.call(u).slice(8, -1) &&
                (e = !0),
              e
            );
          }
          function r(u) {
            var e = !1;
            return (
              'Object' === Object.prototype.toString.call(u).slice(8, -1) &&
                (e = !0),
              e
            );
          }
          function o(u) {
            return /^#[0-9a-f]{3,6}$/.test(u);
          }
          (t.d(e, {
            Gv: function () {
              return r;
            },
            Kg: function () {
              return n;
            },
            _o: function () {
              return o;
            },
            cy: function () {
              return a;
            },
            mv: function () {
              return D;
            },
          }),
            t(5085));
        },
        5670: function (u, e, t) {
          'use strict';
          function D(u, e) {
            (null == e || e > u.length) && (e = u.length);
            for (var t = 0, D = Array(e); t < e; t++) D[t] = u[t];
            return D;
          }
          t.d(e, {
            Gz: function () {
              return c;
            },
            OY: function () {
              return l;
            },
            PM: function () {
              return i;
            },
          });
          var n,
            a = new Map(),
            r = new Set();
          function o(u) {
            var e = a.get(u);
            if (!e) {
              e = Object.create(null);
              try {
                var t = window.sessionStorage.getItem(u);
                t && Object.assign(e, JSON.parse(t));
              } catch (u) {}
              a.set(u, e);
            }
            return e;
          }
          function l() {
            var u, e;
            if ((clearTimeout(n), (n = void 0), 'undefined' != typeof window)) {
              null === (u = (e = window).removeEventListener) ||
                void 0 === u ||
                u.call(e, 'pagehide', l);
              for (
                var t,
                  a = (function (u, e) {
                    var t =
                      ('undefined' != typeof Symbol && u[Symbol.iterator]) ||
                      u['@@iterator'];
                    if (t) return (t = t.call(u)).next.bind(t);
                    if (
                      Array.isArray(u) ||
                      (t = (function (u, e) {
                        if (u) {
                          if ('string' == typeof u) return D(u, e);
                          var t = {}.toString.call(u).slice(8, -1);
                          return (
                            'Object' === t &&
                              u.constructor &&
                              (t = u.constructor.name),
                            'Map' === t || 'Set' === t
                              ? Array.from(u)
                              : 'Arguments' === t ||
                                  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(
                                    t,
                                  )
                                ? D(u, e)
                                : void 0
                          );
                        }
                      })(u)) ||
                      (e && u && 'number' == typeof u.length)
                    ) {
                      t && (u = t);
                      var n = 0;
                      return function () {
                        return n >= u.length
                          ? { done: !0 }
                          : { done: !1, value: u[n++] };
                      };
                    }
                    throw new TypeError(
                      'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
                    );
                  })(r);
                !(t = a()).done;
              ) {
                var i = t.value;
                try {
                  window.sessionStorage.setItem(i, JSON.stringify(o(i)));
                } catch (u) {}
              }
              r.clear();
            }
          }
          function i(u, e, t) {
            if (
              (void 0 === t && (t = 'json-editor-cache'),
              u && 'undefined' != typeof window)
            ) {
              var D = o(t);
              Object.is(D[u], e) ||
                ((D[u] = e),
                (function (u) {
                  var e, t;
                  (r.add(u),
                    void 0 === n &&
                      (null === (e = (t = window).addEventListener) ||
                        void 0 === e ||
                        e.call(t, 'pagehide', l),
                      (n = setTimeout(l, 150))));
                })(t));
            }
          }
          function c(u, e) {
            if (
              (void 0 === e && (e = 'json-editor-cache'),
              u && 'undefined' != typeof window)
            )
              return o(e)[u];
          }
        },
        7371: function () {},
        641: function () {},
        2961: function () {},
        7288: function () {},
        3848: function () {},
        6628: function () {},
        2995: function () {},
        7293: function () {},
        9815: function () {},
        3219: function () {},
        7551: function () {},
        6281: function () {},
        6273: function () {},
        3997: function () {},
        6088: function () {},
        4461: function () {},
        5262: function () {},
        4163: function () {},
        414: function () {},
        7208: function () {},
        6118: function () {},
        5745: function () {},
        1485: function () {},
        7530: function () {},
        3558: function () {},
        2670: function () {},
        3628: function () {},
        232: function (u, e, t) {
          var D = t(7371);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('7a663686', D, !1, { sourceMap: !1 }));
        },
        8104: function (u, e, t) {
          var D = t(641);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('1fb1d0ec', D, !1, { sourceMap: !1 }));
        },
        5040: function (u, e, t) {
          var D = t(2961);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('5c4a563c', D, !1, { sourceMap: !1 }));
        },
        3659: function (u, e, t) {
          var D = t(7288);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('fe141aba', D, !1, { sourceMap: !1 }));
        },
        2577: function (u, e, t) {
          var D = t(3848);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('036c78c1', D, !1, { sourceMap: !1 }));
        },
        2565: function (u, e, t) {
          var D = t(6628);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('b6ae8ca2', D, !1, { sourceMap: !1 }));
        },
        6020: function (u, e, t) {
          var D = t(2995);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('ef016190', D, !1, { sourceMap: !1 }));
        },
        646: function (u, e, t) {
          var D = t(7293);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('6cbc2186', D, !1, { sourceMap: !1 }));
        },
        5096: function (u, e, t) {
          var D = t(9815);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('139d163e', D, !1, { sourceMap: !1 }));
        },
        5584: function (u, e, t) {
          var D = t(3219);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('8bb90504', D, !1, { sourceMap: !1 }));
        },
        8678: function (u, e, t) {
          var D = t(7551);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('aed4b9b0', D, !1, { sourceMap: !1 }));
        },
        2448: function (u, e, t) {
          var D = t(6281);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('430f988c', D, !1, { sourceMap: !1 }));
        },
        5744: function (u, e, t) {
          var D = t(6273);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('3dd590ee', D, !1, { sourceMap: !1 }));
        },
        4410: function (u, e, t) {
          var D = t(3997);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('220f768b', D, !1, { sourceMap: !1 }));
        },
        1417: function (u, e, t) {
          var D = t(6088);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('e4d608f2', D, !1, { sourceMap: !1 }));
        },
        800: function (u, e, t) {
          var D = t(4461);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('62f77730', D, !1, { sourceMap: !1 }));
        },
        3431: function (u, e, t) {
          var D = t(5262);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('7e87eb55', D, !1, { sourceMap: !1 }));
        },
        3014: function (u, e, t) {
          var D = t(4163);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('2cbf0410', D, !1, { sourceMap: !1 }));
        },
        2153: function (u, e, t) {
          var D = t(414);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('46adb657', D, !1, { sourceMap: !1 }));
        },
        7251: function (u, e, t) {
          var D = t(7208);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('5ef18499', D, !1, { sourceMap: !1 }));
        },
        6689: function (u, e, t) {
          var D = t(6118);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('7bdaba31', D, !1, { sourceMap: !1 }));
        },
        978: function (u, e, t) {
          var D = t(5745);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('cf5865f0', D, !1, { sourceMap: !1 }));
        },
        5654: function (u, e, t) {
          var D = t(1485);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('0d61c736', D, !1, { sourceMap: !1 }));
        },
        1369: function (u, e, t) {
          var D = t(7530);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('fd34e4fe', D, !1, { sourceMap: !1 }));
        },
        1621: function (u, e, t) {
          var D = t(3558);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('cfeccdde', D, !1, { sourceMap: !1 }));
        },
        8849: function (u, e, t) {
          var D = t(2670);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('af14a54e', D, !1, { sourceMap: !1 }));
        },
        1783: function (u, e, t) {
          var D = t(3628);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('972404ca', D, !1, { sourceMap: !1 }));
        },
        611: function (u, e, t) {
          'use strict';
          function D(u, e) {
            for (var t = [], D = {}, n = 0; n < e.length; n++) {
              var a = e[n],
                r = a[0],
                o = {
                  id: u + ':' + n,
                  css: a[1],
                  media: a[2],
                  sourceMap: a[3],
                };
              D[r]
                ? D[r].parts.push(o)
                : t.push((D[r] = { id: r, parts: [o] }));
            }
            return t;
          }
          t.d(e, {
            A: function () {
              return C;
            },
          });
          var n = 'undefined' != typeof document;
          if ('undefined' != typeof DEBUG && DEBUG && !n)
            throw new Error(
              "vue-style-loader cannot be used in a non-browser environment. Use { target: 'node' } in your Webpack config to indicate a server-rendering environment.",
            );
          var a = {},
            r =
              n && (document.head || document.getElementsByTagName('head')[0]),
            o = null,
            l = 0,
            i = !1,
            c = function () {},
            s = null,
            F = 'data-vue-ssr-id',
            E =
              'undefined' != typeof navigator &&
              /msie [6-9]\b/.test(navigator.userAgent.toLowerCase());
          function C(u, e, t, n) {
            ((i = t), (s = n || {}));
            var r = D(u, e);
            return (
              d(r),
              function (e) {
                for (var t = [], n = 0; n < r.length; n++) {
                  var o = r[n];
                  ((l = a[o.id]).refs--, t.push(l));
                }
                for (
                  e ? d((r = D(u, e))) : (r = []), n = 0;
                  n < t.length;
                  n++
                ) {
                  var l;
                  if (0 === (l = t[n]).refs) {
                    for (var i = 0; i < l.parts.length; i++) l.parts[i]();
                    delete a[l.id];
                  }
                }
              }
            );
          }
          function d(u) {
            for (var e = 0; e < u.length; e++) {
              var t = u[e],
                D = a[t.id];
              if (D) {
                D.refs++;
                for (var n = 0; n < D.parts.length; n++) D.parts[n](t.parts[n]);
                for (; n < t.parts.length; n++) D.parts.push(p(t.parts[n]));
                D.parts.length > t.parts.length &&
                  (D.parts.length = t.parts.length);
              } else {
                var r = [];
                for (n = 0; n < t.parts.length; n++) r.push(p(t.parts[n]));
                a[t.id] = { id: t.id, refs: 1, parts: r };
              }
            }
          }
          function m() {
            var u = document.createElement('style');
            return ((u.type = 'text/css'), r.appendChild(u), u);
          }
          function p(u) {
            var e,
              t,
              D = document.querySelector('style[' + F + '~="' + u.id + '"]');
            if (D) {
              if (i) return c;
              D.parentNode.removeChild(D);
            }
            if (E) {
              var n = l++;
              ((D = o || (o = m())),
                (e = y.bind(null, D, n, !1)),
                (t = y.bind(null, D, n, !0)));
            } else
              ((D = m()),
                (e = h.bind(null, D)),
                (t = function () {
                  D.parentNode.removeChild(D);
                }));
            return (
              e(u),
              function (D) {
                if (D) {
                  if (
                    D.css === u.css &&
                    D.media === u.media &&
                    D.sourceMap === u.sourceMap
                  )
                    return;
                  e((u = D));
                } else t();
              }
            );
          }
          var A,
            B =
              ((A = []),
              function (u, e) {
                return ((A[u] = e), A.filter(Boolean).join('\n'));
              });
          function y(u, e, t, D) {
            var n = t ? '' : D.css;
            if (u.styleSheet) u.styleSheet.cssText = B(e, n);
            else {
              var a = document.createTextNode(n),
                r = u.childNodes;
              (r[e] && u.removeChild(r[e]),
                r.length ? u.insertBefore(a, r[e]) : u.appendChild(a));
            }
          }
          function h(u, e) {
            var t = e.css,
              D = e.media,
              n = e.sourceMap;
            if (
              (D && u.setAttribute('media', D),
              s.ssrId && u.setAttribute(F, e.id),
              n &&
                ((t += '\n/*# sourceURL=' + n.sources[0] + ' */'),
                (t +=
                  '\n/*# sourceMappingURL=data:application/json;base64,' +
                  btoa(unescape(encodeURIComponent(JSON.stringify(n)))) +
                  ' */')),
              u.styleSheet)
            )
              u.styleSheet.cssText = t;
            else {
              for (; u.firstChild;) u.removeChild(u.firstChild);
              u.appendChild(document.createTextNode(t));
            }
          }
        },
        2347: function (u) {
          'use strict';
          u.exports = require('@ant-design/icons');
        },
        5820: function (u) {
          'use strict';
          u.exports = require('@babel/runtime/helpers/inheritsLoose');
        },
        5085: function (u) {
          'use strict';
          u.exports = require('@wibetter/json-utils');
        },
        8426: function (u) {
          'use strict';
          u.exports = require('ace-builds/src-noconflict/mode-javascript');
        },
        6953: function (u) {
          'use strict';
          u.exports = require('ace-builds/src-noconflict/theme-monokai');
        },
        6375: function (u) {
          'use strict';
          u.exports = require('antd');
        },
        7222: function (u) {
          'use strict';
          u.exports = require('mobx');
        },
        4716: function (u) {
          'use strict';
          u.exports = require('moment');
        },
        2015: function (u) {
          'use strict';
          u.exports = require('react');
        },
        2813: function (u) {
          'use strict';
          u.exports = require('react-ace');
        },
      },
      __webpack_module_cache__ = {};
    function __webpack_require__(u) {
      var e = __webpack_module_cache__[u];
      if (void 0 !== e) return e.exports;
      var t = (__webpack_module_cache__[u] = { id: u, exports: {} });
      return (
        __webpack_modules__[u](t, t.exports, __webpack_require__),
        t.exports
      );
    }
    ((__webpack_require__.n = function (u) {
      var e =
        u && u.__esModule
          ? function () {
              return u.default;
            }
          : function () {
              return u;
            };
      return (__webpack_require__.d(e, { a: e }), e);
    }),
      (__webpack_require__.d = function (u, e) {
        for (var t in e)
          __webpack_require__.o(e, t) &&
            !__webpack_require__.o(u, t) &&
            Object.defineProperty(u, t, { enumerable: !0, get: e[t] });
      }),
      (__webpack_require__.o = function (u, e) {
        return Object.prototype.hasOwnProperty.call(u, e);
      }),
      (__webpack_require__.r = function (u) {
        ('undefined' != typeof Symbol &&
          Symbol.toStringTag &&
          Object.defineProperty(u, Symbol.toStringTag, { value: 'Module' }),
          Object.defineProperty(u, '__esModule', { value: !0 }));
      }));
    var __webpack_exports__ = {};
    return (
      (function () {
        'use strict';
        (__webpack_require__.r(__webpack_exports__),
          __webpack_require__.d(__webpack_exports__, {
            AddJSONCustomRenderer: function () {
              return Dt;
            },
            Renderer: function () {
              return O;
            },
            default: function () {
              return at;
            },
            evalExpression: function () {
              return w.p;
            },
            getJSONCustomRenderer: function () {
              return nt;
            },
            loadRenderer: function () {
              return R;
            },
            registerRenderer: function () {
              return j;
            },
            setBrandColor: function () {
              return ae;
            },
            setPrimaryButtonColor: function () {
              return re;
            },
            unRegisterRenderer: function () {
              return k;
            },
            withStore: function () {
              return x;
            },
          }));
        var u = require('@babel/runtime/helpers/extends'),
          e = __webpack_require__.n(u),
          t = __webpack_require__(5820),
          D = __webpack_require__.n(t),
          n = __webpack_require__(2015),
          a = __webpack_require__.n(n),
          r = require('react-dom'),
          o = __webpack_require__.n(r),
          l = require('mobx-react'),
          i = require('tslib'),
          c = __webpack_require__(7222),
          s = __webpack_require__(5085),
          F = require('lodash/isEqual'),
          E = __webpack_require__.n(F),
          C = __webpack_require__(3037);
        function d(u, e, t, D) {
          var n = { configurable: !0, enumerable: !0 };
          return ((n[u] = D), Object.defineProperty(e, t, n));
        }
        var m = s.TypeDataList.jsonschema,
          p = (function () {
            function u(u) {
              ((this.state = void 0),
                (this.pageScreen = 'mobileScreen'),
                (this.jsonSchema = {}),
                (this.state = { rootJSONStore: u }),
                (0, c.makeObservable)(this));
            }
            var e = u.prototype;
            return (
              (e.setPageScreen = function (u) {
                this.pageScreen =
                  'wideScreen' === u || u ? 'wideScreen' : 'mobileScreen';
              }),
              (e.initJSONSchemaData = function (u) {
                u && '{}' !== JSON.stringify(u)
                  ? E()(u, this.jsonSchema) || (this.jsonSchema = u)
                  : (this.jsonSchema = (0, s.objClone)(m));
              }),
              (e.JSONSchemaChange = function (u, e) {
                u && '{}' !== JSON.stringify(u)
                  ? (this.jsonSchema = u)
                  : (this.jsonSchema = (0, s.objClone)(m));
                var t,
                  D = this.state.rootJSONStore.JSONEditorStore,
                  n = arguments.length > 1,
                  a = n ? e : null == D ? void 0 : D.JSONEditorObj;
                ((t =
                  this.jsonSchema.reset && !n
                    ? (0, s.schema2json)(this.jsonSchema, {})
                    : (0, s.schema2json)(this.jsonSchema, a)),
                  D &&
                    ((D.jsonData = n
                      ? (0, C.sr)(e, t, this.jsonSchema.type)
                      : t),
                    (D.initJsonData = (0, s.objClone)(a))));
              }),
              d('get', e, 'JSONSchemaObj', function () {
                return (0, c.toJS)(this.jsonSchema);
              }),
              d('get', e, 'lastUpdateTime', function () {
                var u = this.jsonSchema.lastUpdateTime;
                return u ? new Date(u).getTime() : new Date().getTime();
              }),
              (e.indexRoute2keyRoute = function (u) {
                return (0, s.indexRoute2keyRoute)(u, this.jsonSchema);
              }),
              (e.keyRoute2indexRoute = function (u) {
                return (0, s.keyRoute2indexRoute)(u, this.jsonSchema);
              }),
              (e.getSchemaByIndexRoute = function (u) {
                return (0, s.getSchemaByIndexRoute)(u, this.jsonSchema, !0);
              }),
              (e.getSchemaByKeyRoute = function (u) {
                var e = this.keyRoute2indexRoute(u);
                return (0, s.getSchemaByIndexRoute)(e, this.jsonSchema, !0);
              }),
              u
            );
          })();
        function A(u, e, t, D) {
          (void 0 === t && (t = 5), void 0 === D && (D = !0));
          var n = Number.isSafeInteger(t) && t > 0 ? t : 5,
            a = D ? Math.ceil(u / n) : 1,
            r = Math.max(1, Math.min(e, a)),
            o = (r - 1) * n;
          return { page: r, start: o, end: D ? o + n : u, pageSize: n };
        }
        ((0, i.__decorate)([c.observable], p.prototype, 'pageScreen', void 0),
          (0, i.__decorate)([c.observable], p.prototype, 'jsonSchema', void 0),
          (0, i.__decorate)(
            [c.action.bound],
            p.prototype,
            'setPageScreen',
            null,
          ),
          (0, i.__decorate)(
            [c.action.bound],
            p.prototype,
            'initJSONSchemaData',
            null,
          ),
          (0, i.__decorate)(
            [c.action.bound],
            p.prototype,
            'JSONSchemaChange',
            null,
          ),
          (0, i.__decorate)([c.computed], p.prototype, 'JSONSchemaObj', null),
          (0, i.__decorate)([c.computed], p.prototype, 'lastUpdateTime', null),
          (0, i.__decorate)(
            [c.action.bound],
            p.prototype,
            'indexRoute2keyRoute',
            null,
          ),
          (0, i.__decorate)(
            [c.action.bound],
            p.prototype,
            'keyRoute2indexRoute',
            null,
          ),
          (0, i.__decorate)(
            [c.action.bound],
            p.prototype,
            'getSchemaByIndexRoute',
            null,
          ),
          (0, i.__decorate)(
            [c.action.bound],
            p.prototype,
            'getSchemaByKeyRoute',
            null,
          ));
        var B = new WeakMap(),
          y = 1;
        function h(u) {
          var e = B.get(u);
          for (e || ((e = []), B.set(u, e)); e.length < u.length;) e.push(y++);
          return e;
        }
        var f = __webpack_require__(6375),
          v = __webpack_require__(3991),
          g = (function () {
            function u(u) {
              var e = this;
              ((this.state = void 0),
                (this.rootJSONStore = {}),
                (this.editorKey = 'json-editor'),
                (this.triggerChange = !1),
                (this.lastUpdateTime = new Date().getTime()),
                (this.jsonData = null),
                (this.initJsonData = {}),
                (this.options = {}),
                (this.onChange = function () {}),
                (this.readField = function (u) {
                  return (0, s.getJsonDataByKeyRoute)(u, e.jsonData);
                }),
                (this.getJSONDataByKeyRoute = function (u, t) {
                  var D = t || e.jsonData;
                  return (0, s.getJsonDataByKeyRoute)(u, D, !0);
                }),
                (this.state = { rootJSONStore: u }),
                (0, c.makeObservable)(this));
            }
            var e,
              t,
              D = u.prototype;
            return (
              (D.initEditorKey = function (u) {
                this.editorKey = u ? 'json-editor-' + u : 'json-editor';
              }),
              (D.updateLastTime = function (u) {
                this.lastUpdateTime = u || new Date().getTime();
              }),
              (D.triggerChangeAction = function () {
                this.triggerChange = !this.triggerChange;
              }),
              (D.initJSONData = function (u) {
                var e,
                  t =
                    (null === (e = this.state.rootJSONStore.JSONSchemaStore) ||
                    void 0 === e
                      ? void 0
                      : e.jsonSchema) || {};
                if (
                  !E()(u, this.jsonData) &&
                  ((this.initJsonData = (0, C.bQ)(this.jsonData)),
                  t && !(0, s.isEmptySchema)(t))
                ) {
                  var D,
                    n = (0, s.schema2json)(t, null != u ? u : {});
                  ((this.jsonData = (0, C.sr)(u, n, t.type)),
                    this.updateLastTime(
                      null === (D = this.jsonData) || void 0 === D
                        ? void 0
                        : D.lastUpdateTime,
                    ));
                }
              }),
              (D.initOnChange = function (u) {
                this.onChange = 'function' == typeof u ? u : function () {};
              }),
              (D.setOptions = function (u) {
                this.options = u || {};
              }),
              (e = D),
              ((t = { configurable: !0, enumerable: !0 }).get = function () {
                return (0, c.toJS)(this.jsonData);
              }),
              Object.defineProperty(e, 'JSONEditorObj', t),
              (D.jsonDataChange = function () {
                var u;
                (this.jsonData &&
                  'object' == typeof this.jsonData &&
                  'input-table' !==
                    (null === (u = this.state.rootJSONStore.JSONSchemaStore) ||
                    void 0 === u ||
                    null === (u = u.jsonSchema) ||
                    void 0 === u
                      ? void 0
                      : u.type) &&
                  (this.jsonData.lastUpdateTime = new Date().getTime()),
                  this.onChange(this.JSONEditorObj));
              }),
              (D.jsonChange = function (u) {
                ((this.jsonData = u), this.jsonDataChange());
              }),
              (D.getInitJsonDataByKeyRoute = function (u, e) {
                var t = e || this.initJsonData;
                return (0, s.getJsonDataByKeyRoute)(u, t, !0);
              }),
              (D.updateFormValueData = function (u, e, t) {
                var D,
                  n = null;
                if (
                  (null !== (D = this.state.rootJSONStore.JSONSchemaStore) &&
                    void 0 !== D &&
                    D.getSchemaByKeyRoute &&
                    (n =
                      this.state.rootJSONStore.JSONSchemaStore.getSchemaByKeyRoute(
                        u,
                      )),
                  !1 !== this.options.cache &&
                    '' !== u &&
                    void 0 !== e &&
                    n &&
                    n &&
                    n.type &&
                    (0, C.mq)(this.editorKey + '-' + u + '-' + n.type, {
                      value: e,
                      timestamp: Date.now(),
                    }),
                  '' !== u)
                ) {
                  var a,
                    r = (0, s.getParentKeyRoute_CurKey)(u),
                    o = r[0],
                    l = r[1],
                    i = (0, s.getJsonDataByKeyRoute)(o, this.jsonData);
                  i
                    ? (i[l] = e)
                    : this.updateFormValueData(o, (((a = {})[l] = e), a), !0);
                } else this.jsonData = e;
                t || this.jsonDataChange();
              }),
              (D.deleteArrayIndex = function (u, e) {
                var t = (0, s.getJsonDataByKeyRoute)(u, this.jsonData);
                (0, v.cy)(t) &&
                  (t.length > 0
                    ? (h(t).splice(e, 1),
                      t.splice(e, 1),
                      this.triggerChangeAction(),
                      this.jsonDataChange())
                    : f.message.warning(
                        '删除失败，空数组对象暂无可删除子项。',
                      ));
              }),
              (D.addArrayItem = function (u, e) {
                var t = (0, s.getJsonDataByKeyRoute)(u, this.jsonData);
                if ((0, v.cy)(t)) {
                  var D = t[e || 0];
                  (0, v.Gv)(D) && (D = Object.assign({}, D));
                  var n = null == e ? t.length : Math.min(e + 1, t.length);
                  (!(function (u, e) {
                    h(u).splice(e, 0, y++);
                  })(t, n),
                    t.splice(n, 0, D),
                    this.triggerChangeAction(),
                    this.jsonDataChange());
                } else
                  f.message.warning('数据操作异常：当前元素不是数组类型。');
              }),
              (D.sortArrayItem = function (u, e, t) {
                var D = (0, s.getJsonDataByKeyRoute)(u, this.jsonData);
                if ((0, v.cy)(D)) {
                  var n = (0, C.bQ)(D[e || 0]),
                    a = e;
                  if ('up' === t && a > 0) a -= 1;
                  else {
                    if ('up' === t && 0 === a)
                      return void f.message.warning(
                        '数据操作异常：当前数组项已经是第一个元素了。',
                      );
                    if (
                      ('down' === t || !t) &&
                      ((a += 1), 'down' === t && a > D.length - 1)
                    )
                      return void f.message.warning(
                        '数据操作异常：当前数组项已经是最后一个元素了。',
                      );
                  }
                  var r = (0, C.bQ)(D[a]);
                  if (void 0 !== n && void 0 !== r) {
                    var o = h(D),
                      l = [o[a], o[e]];
                    ((o[e] = l[0]),
                      (o[a] = l[1]),
                      (D[e] = r),
                      (D[a] = n),
                      f.message.success(
                        '原有数据项' +
                          (e + 1) +
                          '对应的数据内容已' +
                          ('up' === t ? '向上' : '向下') +
                          '移动一级',
                        5,
                      ),
                      this.updateLastTime(),
                      this.triggerChangeAction(),
                      this.jsonDataChange());
                  }
                } else
                  f.message.warning('数据操作异常：当前元素不是数组类型。');
              }),
              u
            );
          })();
        ((0, i.__decorate)(
          [c.observable],
          g.prototype,
          'rootJSONStore',
          void 0,
        ),
          (0, i.__decorate)(
            [c.observable],
            g.prototype,
            'triggerChange',
            void 0,
          ),
          (0, i.__decorate)(
            [c.observable],
            g.prototype,
            'lastUpdateTime',
            void 0,
          ),
          (0, i.__decorate)([c.observable], g.prototype, 'jsonData', void 0),
          (0, i.__decorate)(
            [c.observable],
            g.prototype,
            'initJsonData',
            void 0,
          ),
          (0, i.__decorate)([c.observable], g.prototype, 'options', void 0),
          (0, i.__decorate)([c.observable], g.prototype, 'onChange', void 0),
          (0, i.__decorate)(
            [c.action.bound],
            g.prototype,
            'initEditorKey',
            null,
          ),
          (0, i.__decorate)(
            [c.action.bound],
            g.prototype,
            'updateLastTime',
            null,
          ),
          (0, i.__decorate)(
            [c.action.bound],
            g.prototype,
            'triggerChangeAction',
            null,
          ),
          (0, i.__decorate)(
            [c.action.bound],
            g.prototype,
            'initJSONData',
            null,
          ),
          (0, i.__decorate)(
            [c.action.bound],
            g.prototype,
            'initOnChange',
            null,
          ),
          (0, i.__decorate)([c.action.bound], g.prototype, 'setOptions', null),
          (0, i.__decorate)([c.computed], g.prototype, 'JSONEditorObj', null),
          (0, i.__decorate)(
            [c.action.bound],
            g.prototype,
            'jsonDataChange',
            null,
          ),
          (0, i.__decorate)([c.action.bound], g.prototype, 'jsonChange', null),
          (0, i.__decorate)(
            [c.action.bound],
            g.prototype,
            'getInitJsonDataByKeyRoute',
            null,
          ),
          (0, i.__decorate)(
            [c.action.bound],
            g.prototype,
            'updateFormValueData',
            null,
          ),
          (0, i.__decorate)(
            [c.action.bound],
            g.prototype,
            'deleteArrayIndex',
            null,
          ),
          (0, i.__decorate)(
            [c.action.bound],
            g.prototype,
            'addArrayItem',
            null,
          ),
          (0, i.__decorate)(
            [c.action.bound],
            g.prototype,
            'sortArrayItem',
            null,
          ));
        var S = function () {
          ((this.JSONSchemaStore = void 0),
            (this.JSONEditorStore = void 0),
            (this.JSONSchemaStore = new p(this)),
            (this.JSONEditorStore = new g(this)));
        };
        function b(u, e) {
          var t,
            D = null == u ? void 0 : u.readField,
            n = e && (0, s.getParentKeyRoute)(e);
          return (function (u, e) {
            if ('undefined' == typeof Proxy)
              return Object.assign({}, (0, s.objClone)(u), (0, s.objClone)(e));
            var t = {},
              D = function (t) {
                return _(e, t) ? e : u;
              },
              n = function (u) {
                return (
                  !_(t, u) &&
                    _(D(u), u) &&
                    Object.defineProperty(t, u, {
                      configurable: !0,
                      enumerable: !0,
                      writable: !0,
                      value: (0, s.objClone)(D(u)[u]),
                    }),
                  Reflect.get(t, u)
                );
              };
            return new Proxy(t, {
              get: function (u, e) {
                return n(e);
              },
              has: function (D, n) {
                return Reflect.has(t, n) || _(e, n) || _(u, n);
              },
              ownKeys: function () {
                return Array.from(
                  new Set(
                    [].concat(
                      Object.keys(u || {}).slice(),
                      Object.keys(e || {}).slice(),
                      Reflect.ownKeys(t),
                    ),
                  ),
                );
              },
              getOwnPropertyDescriptor: function (u, e) {
                return (n(e), Reflect.getOwnPropertyDescriptor(t, e));
              },
            });
          })(
            D ? D('') : null == u ? void 0 : u.JSONEditorObj,
            n
              ? null ===
                  (t = D || (null == u ? void 0 : u.getJSONDataByKeyRoute)) ||
                void 0 === t
                ? void 0
                : t(n)
              : void 0,
          );
        }
        var _ = function (u, e) {
            return (
              null != u && Object.prototype.propertyIsEnumerable.call(u, e)
            );
          },
          w = __webpack_require__(6043);
        function x(u) {
          return (0, l.inject)(function (u) {
            return {
              schemaStore: u.JSONSchemaStore,
              jsonStore: u.JSONEditorStore,
            };
          })((0, l.observer)(u));
        }
        var N = {};
        function O(u) {
          return function (t) {
            var D = j(e()({}, u, { component: t }));
            return null == D ? void 0 : D.component;
          };
        }
        function j(u) {
          if (u.type)
            if (u.component) {
              if (
                (u.type &&
                  'string' == typeof u.type &&
                  (u.type = u.type.toLowerCase()),
                !N[u.type])
              ) {
                var e = x(u.component);
                return ((N[u.type] = e), u);
              }
              console.warn(
                '[json-editor]：注册渲染器失败，当前存在重名渲染器（' +
                  u.type +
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
        function k(u) {
          var e = (0, v.Gv)(u) ? u.type : 'string' == typeof u ? u : '';
          e && 'string' == typeof e && delete N[e];
        }
        function R(u, e) {
          return n.createElement(
            'div',
            { className: 'RuntimeError' },
            n.createElement('p', null, 'Error: 找不到对应的渲染器'),
            n.createElement('p', null, 'Path: ', e),
            n.createElement(
              'pre',
              null,
              n.createElement('code', null, JSON.stringify(u, null, 2)),
            ),
          );
        }
        var M = __webpack_require__(2347),
          K = __webpack_require__(5670),
          P = __webpack_require__(2813),
          J = __webpack_require__.n(P);
        function T(u) {
          return JSON.stringify(void 0 === u ? {} : u, null, 2);
        }
        (require('ace-builds/src-noconflict/mode-json'),
          require('ace-builds/src-noconflict/theme-solarized_light'),
          __webpack_require__(5040));
        var V,
          I = (function (u) {
            function t() {
              for (
                var e, t = arguments.length, D = new Array(t), n = 0;
                n < t;
                n++
              )
                D[n] = arguments[n];
              return (
                ((e = u.call.apply(u, [this].concat(D)) || this).state = {
                  draft: T(e.props.jsonData),
                  error: '',
                }),
                (e.timer = void 0),
                (e.pending = void 0),
                (e.emitted = void 0),
                (e.hasEmitted = !1),
                (e.flush = function (u) {
                  var t, D;
                  (void 0 === u && (u = !0), clearTimeout(e.timer));
                  var n = e.pending;
                  if (
                    ((e.pending = void 0), void 0 !== n && !e.props.readOnly)
                  ) {
                    var a;
                    try {
                      a = JSON.parse(n);
                      var r = e.props.kind;
                      if ('array' === r && !Array.isArray(a))
                        throw new Error('请输入 JSON 数组');
                      if (
                        ('object' === r || 'schema' === r) &&
                        (!a || 'object' != typeof a || Array.isArray(a))
                      )
                        throw new Error('请输入 JSON 对象');
                      if ('schema' === r && 'string' != typeof a.type)
                        throw new Error('Schema 缺少 type 字段');
                    } catch (t) {
                      return void (u && e.setState({ error: t.message }));
                    }
                    ((e.emitted = a),
                      (e.hasEmitted = !0),
                      u && e.setState({ error: '' }),
                      null === (t = (D = e.props).onChange) ||
                        void 0 === t ||
                        t.call(D, a));
                  }
                }),
                (e.edit = function (u) {
                  e.props.readOnly ||
                    ((e.pending = u),
                    e.setState({ draft: u }),
                    clearTimeout(e.timer),
                    (e.timer = setTimeout(e.flush, 250)));
                }),
                e
              );
            }
            D()(t, u);
            var a = t.prototype;
            return (
              (a.componentDidUpdate = function (u) {
                if (
                  !E()(u.jsonData, this.props.jsonData) ||
                  u.readOnly !== this.props.readOnly
                ) {
                  var t = this.props.jsonData,
                    D =
                      this.props.root &&
                      t &&
                      this.emitted &&
                      'object' == typeof this.emitted
                        ? e()({}, this.emitted, {
                            lastUpdateTime: t.lastUpdateTime,
                          })
                        : this.emitted;
                  (!this.props.readOnly && this.hasEmitted && E()(t, D)) ||
                    (clearTimeout(this.timer),
                    (this.pending = void 0),
                    (this.hasEmitted = !1),
                    this.setState({ draft: T(t), error: '' }));
                }
              }),
              (a.componentWillUnmount = function () {
                this.flush(!1);
              }),
              (a.render = function () {
                var u = this,
                  e = this.props,
                  t = e.readOnly,
                  D = e.maxLines,
                  a = this.state,
                  r = a.error,
                  o = a.draft;
                return n.createElement(
                  'div',
                  { className: 'json-view-box' },
                  t &&
                    n.createElement(
                      'div',
                      { className: 'readOnly-btn' },
                      '[只读]',
                    ),
                  r &&
                    n.createElement(
                      'div',
                      { className: 'warning-box code-area-item' },
                      n.createElement('div', { className: 'warning-img' }, 'X'),
                      n.createElement('div', { className: 'warning-text' }, r),
                    ),
                  n.createElement(J(), {
                    value: o,
                    className: 'json-view-ace',
                    mode: 'json',
                    theme: 'solarized_light',
                    name: 'JSON_CODE_EDIT',
                    fontSize: 14,
                    showPrintMargin: !0,
                    showGutter: !0,
                    highlightActiveLine: !0,
                    readOnly: t,
                    minLines: 5,
                    maxLines: D || 33,
                    width: '100%',
                    setOptions: {
                      useWorker: !1,
                      showLineNumbers: !0,
                      tabSize: 2,
                    },
                    onChange: this.edit,
                    onBlur: function () {
                      return u.flush();
                    },
                  }),
                );
              }),
              t
            );
          })(n.PureComponent),
          q = I,
          L = __webpack_require__(881);
        function W() {
          return (
            (W = Object.assign
              ? Object.assign.bind()
              : function (u) {
                  for (var e = 1; e < arguments.length; e++) {
                    var t = arguments[e];
                    for (var D in t)
                      ({}).hasOwnProperty.call(t, D) && (u[D] = t[D]);
                  }
                  return u;
                }),
            W.apply(null, arguments)
          );
        }
        __webpack_require__(800);
        var z,
          H = function (u) {
            return n.createElement(
              'svg',
              W(
                { width: 16, height: 16, xmlns: 'http://www.w3.org/2000/svg' },
                u,
              ),
              V ||
                (V = n.createElement('path', {
                  d: 'M15.5 2a.5.5 0 0 1 .09.992L15.5 3H14v10.6a2.4 2.4 0 0 1-2.4 2.4H4.4A2.4 2.4 0 0 1 2 13.6V3H.5a.5.5 0 0 1-.09-.992L.5 2h15ZM13 3H3v10.6a1.4 1.4 0 0 0 1.265 1.394L4.4 15h7.2a1.4 1.4 0 0 0 1.394-1.265L13 13.6V3ZM6 6a.5.5 0 0 1 .492.41l.008.09v5a.5.5 0 0 1-.992.09L5.5 11.5v-5A.5.5 0 0 1 6 6Zm4 0a.5.5 0 0 1 .492.41l.008.09v5a.5.5 0 0 1-.992.09L9.5 11.5v-5A.5.5 0 0 1 10 6Zm.5-6a.5.5 0 0 1 .09.992L10.5 1h-5a.5.5 0 0 1-.09-.992L5.5 0h5Z',
                  fill: 'currentColor',
                  fillRule: 'evenodd',
                })),
            );
          };
        function U() {
          return (
            (U = Object.assign
              ? Object.assign.bind()
              : function (u) {
                  for (var e = 1; e < arguments.length; e++) {
                    var t = arguments[e];
                    for (var D in t)
                      ({}).hasOwnProperty.call(t, D) && (u[D] = t[D]);
                  }
                  return u;
                }),
            U.apply(null, arguments)
          );
        }
        var $,
          G = function (u) {
            return n.createElement(
              'svg',
              U(
                { width: 16, height: 16, xmlns: 'http://www.w3.org/2000/svg' },
                u,
              ),
              z ||
                (z = n.createElement('path', {
                  d: 'M10.286 4C11.232 4 12 4.768 12 5.714v8.572c0 .946-.768 1.714-1.714 1.714H1.714A1.714 1.714 0 0 1 0 14.286V5.714C0 4.768.768 4 1.714 4h8.572Zm-.12 1H1.834A.833.833 0 0 0 1 5.833v8.334c0 .46.373.833.833.833h8.334c.46 0 .833-.373.833-.833V5.833A.833.833 0 0 0 10.167 5ZM6 7.429c.237 0 .429.191.429.428l-.001 1.714h1.715a.429.429 0 0 1 0 .858H6.428v1.714a.429.429 0 1 1-.857 0v-1.714H3.857a.429.429 0 1 1 0-.858h1.714V7.857c0-.237.192-.428.429-.428ZM14.286 0C15.232 0 16 .768 16 1.714v8.572c0 .946-.768 1.714-1.714 1.714H13v-1h1.167c.46 0 .833-.373.833-.833V1.833A.833.833 0 0 0 14.167 1H5.833A.833.833 0 0 0 5 1.833V3H4V1.714C4 .768 4.768 0 5.714 0h8.572Z',
                  fill: 'currentColor',
                  fillRule: 'evenodd',
                })),
            );
          };
        function Y() {
          return (
            (Y = Object.assign
              ? Object.assign.bind()
              : function (u) {
                  for (var e = 1; e < arguments.length; e++) {
                    var t = arguments[e];
                    for (var D in t)
                      ({}).hasOwnProperty.call(t, D) && (u[D] = t[D]);
                  }
                  return u;
                }),
            Y.apply(null, arguments)
          );
        }
        var Z = function (u) {
            return n.createElement(
              'svg',
              Y(
                {
                  viewBox: '0 0 1025 1024',
                  xmlns: 'http://www.w3.org/2000/svg',
                },
                u,
              ),
              $ ||
                ($ = n.createElement('path', {
                  d: 'M293.069 755.2c-12.083 0-24.269-4.25-33.997-12.902L0 512l273.46-243.098c21.094-18.688 53.452-16.896 72.242 4.25 18.79 21.146 16.896 53.504-4.25 72.294L154.113 512l172.954 153.702c21.145 18.79 23.04 51.15 4.25 72.295-10.087 11.417-24.167 17.203-38.247 17.203zm457.984-.102L1024.512 512 765.44 281.702c-21.146-18.79-53.504-16.896-72.243 4.25-18.79 21.146-16.896 53.504 4.25 72.294L870.4 512 683.06 678.502c-21.146 18.79-23.04 51.15-4.25 72.295C688.896 762.214 702.976 768 717.056 768c12.083 0 24.269-4.25 33.997-12.902zm-239.514 72.55 102.4-614.4c4.66-27.904-14.182-54.272-42.086-58.931-28.007-4.71-54.323 14.182-58.88 42.086l-102.4 614.4c-4.66 27.904 14.182 54.272 42.086 58.931a52.65 52.65 0 0 0 8.448.666c24.576 0 46.285-17.766 50.432-42.752z',
                  fill: 'currentColor',
                })),
            );
          },
          Q = [{}];
        j({
          type: 'array',
          component: (function (u) {
            function e(e) {
              var t;
              return (
                ((t = u.call(this, e) || this).addArrayItem = function (
                  u,
                  e,
                  D,
                ) {
                  var n = (t.props.jsonStore || {}).addArrayItem,
                    a = t.props.targetJsonSchema['maximum-child'];
                  e && a && e.length >= a
                    ? f.message.warning('添加失败，最多可添加' + a + '个子项')
                    : n(u, D);
                }),
                (t.deleteArrItem = function (u, e, D) {
                  var n = (t.props.jsonStore || {}).deleteArrayIndex,
                    a = t.props.targetJsonSchema['minimum-child'];
                  D && a && D.length <= a
                    ? f.message.warning('删除失败，至少需要保留' + a + '个子项')
                    : n(u, e);
                }),
                (t.elemHoverEnterEvent = function (u, e) {
                  (u.stopPropagation(),
                    e !== t.state.hoverIndex && t.setState({ hoverIndex: e }));
                }),
                (t.elemHoverLeaveEvent = function (u, e) {
                  (u.stopPropagation(),
                    e === t.state.hoverIndex && t.setState({ hoverIndex: -1 }));
                }),
                (t.getArrItemTitle = function (u) {
                  if (!u || !(0, v.Gv)(u)) return u;
                  for (
                    var e = Object.keys(u), t = 0, D = e.length;
                    t < D;
                    t++
                  ) {
                    var n = u[e[t]];
                    if (n && (0, v.Kg)(n) && !(0, v.mv)(n) && !(0, v._o)(n))
                      return n;
                  }
                  return '';
                }),
                (t.state = {
                  currentActiveArrIndex: -1,
                  page: 1,
                  jsonView: !1,
                  isClosed: !1,
                  hoverIndex: -1,
                }),
                (t.addArrayItem = t.addArrayItem.bind(t)),
                (t.deleteArrItem = t.deleteArrItem.bind(t)),
                (t.elemHoverEnterEvent = t.elemHoverEnterEvent.bind(t)),
                (t.elemHoverLeaveEvent = t.elemHoverLeaveEvent.bind(t)),
                (t.collapseChange = t.collapseChange.bind(t)),
                (t.arrayCollapseChange = t.arrayCollapseChange.bind(t)),
                t
              );
            }
            D()(e, u);
            var t = e.prototype;
            return (
              (t.componentWillMount = function () {
                L.x.call(this);
              }),
              (t.componentWillReceiveProps = function (u) {
                u.keyRoute !== this.props.keyRoute &&
                  L.x.call(this, u.keyRoute);
              }),
              (t.collapseChange = function (u) {
                var e,
                  t = this.props.keyRoute,
                  D = this.state.isClosed;
                (this.setState({ isClosed: !D }),
                  u.preventDefault(),
                  u.stopPropagation(),
                  !1 !==
                    (null === (e = this.props.jsonStore) ||
                    void 0 === e ||
                    null === (e = e.options) ||
                    void 0 === e
                      ? void 0
                      : e.cache) && (0, K.PM)(t, !D));
              }),
              (t.arrayCollapseChange = function (u, e, t, D) {
                var n,
                  a = this.props.keyRoute,
                  r = D ? -1 : e;
                (this.setState({
                  activeRowId: D ? null : t,
                  currentActiveArrIndex: r,
                }),
                  u.preventDefault(),
                  u.stopPropagation(),
                  !1 !==
                    (null === (n = this.props.jsonStore) ||
                    void 0 === n ||
                    null === (n = n.options) ||
                    void 0 === n
                      ? void 0
                      : n.cache) && (0, K.PM)(a + '-activeArrIndex', r));
              }),
              (t.render = function () {
                var u,
                  e,
                  t,
                  D,
                  a,
                  r = this,
                  o = this.props,
                  l = o.schemaStore,
                  i = o.jsonStore,
                  F = (l || {}).pageScreen,
                  E = i || {},
                  d = E.getJSONDataByKeyRoute,
                  m = E.sortArrayItem,
                  p = this.props,
                  B = p.keyRoute,
                  y = p.jsonKey,
                  g = p.nodeKey,
                  S = p.indexRoute,
                  b = p.targetJsonSchema,
                  _ = p.renderChild,
                  w = this.state,
                  x = w.jsonView,
                  N = w.isClosed,
                  O = w.currentActiveArrIndex,
                  j = b.type,
                  k = null === (u = b.showCodeViewBtn) || void 0 === u || u,
                  R = (i.readField || d)(B);
                (R && 0 !== R.length && (0, v.cy)(R)) || (R = Q);
                var P = h(R),
                  J = null === (e = b.enablePagination) || void 0 === e || e,
                  T = A(R.length, this.state.page, b.pageSize, J),
                  V = T.page,
                  I = T.start,
                  L = T.end,
                  W = T.pageSize,
                  z = b.items,
                  U = N,
                  $ =
                    !1 ===
                    (null === (t = this.props.jsonStore) ||
                    void 0 === t ||
                    null === (t = t.options) ||
                    void 0 === t
                      ? void 0
                      : t.cache)
                      ? void 0
                      : (0, K.Gz)(B);
                void 0 !== $ && (U = $);
                var Y = O,
                  X =
                    !1 ===
                    (null === (D = this.props.jsonStore) ||
                    void 0 === D ||
                    null === (D = D.options) ||
                    void 0 === D
                      ? void 0
                      : D.cache)
                      ? void 0
                      : (0, K.Gz)(B + '-activeArrIndex');
                void 0 !== X && (Y = X);
                var uu = this.state.activeRowId,
                  eu = void 0 === uu ? P[Y] : uu,
                  tu =
                    null !== (a = b.boxTitle) && void 0 !== a ? a : '数据配置',
                  Du = b.style ? (0, C.K8)((0, c.toJS)(b.style)) : {},
                  nu = b.titleStyle ? (0, C.K8)((0, c.toJS)(b.titleStyle)) : {},
                  au = b.contentStyle
                    ? (0, C.K8)((0, c.toJS)(b.contentStyle))
                    : {};
                return n.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === F
                        ? 'wide-screen-element-warp'
                        : 'mobile-screen-element-warp',
                    id: g,
                    style: Du,
                  },
                  n.createElement(
                    'div',
                    { className: 'element-title', style: nu },
                    n.createElement(
                      f.Tooltip,
                      {
                        title: 'wideScreen' === F ? b.description : '',
                        placement: 'top',
                      },
                      n.createElement(
                        'span',
                        { className: 'title-text', title: b.title },
                        b.title,
                        b.showKey &&
                          n.createElement(
                            'span',
                            null,
                            '（',
                            (0, s.truncate)(y, { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === F &&
                      b.description &&
                      n.createElement(
                        f.Tooltip,
                        { title: b.description, placement: 'top' },
                        n.createElement(M.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  n.createElement(
                    'div',
                    { className: 'array-schema-box content-item', style: au },
                    n.createElement(
                      'div',
                      {
                        className: 'element-title',
                        onClick: this.collapseChange,
                      },
                      n.createElement(
                        'span',
                        { className: 'title-text' },
                        tu,
                        ' ',
                      ),
                      U
                        ? n.createElement(M.RightOutlined, {
                            className: 'close-operate-btn',
                          })
                        : n.createElement(M.DownOutlined, {
                            className: 'close-operate-btn',
                          }),
                      k &&
                        n.createElement(
                          'div',
                          {
                            className: 'display-source-btn',
                            onClick: function (u) {
                              (r.setState({ jsonView: !x }),
                                u.preventDefault(),
                                u.stopPropagation());
                            },
                          },
                          n.createElement(
                            f.Tooltip,
                            { title: x ? '关闭源码模式' : '开启源码模式' },
                            n.createElement(Z, {
                              className: x ? 'info-icon active' : 'info-icon',
                            }),
                          ),
                        ),
                      n.createElement(
                        f.Tooltip,
                        { title: '添加数据项' },
                        n.createElement(M.PlusOutlined, {
                          className: 'array-add-child-btn',
                          onClick: function (u) {
                            (r.addArrayItem(B, R, R.length),
                              u.preventDefault(),
                              u.stopPropagation());
                          },
                        }),
                      ),
                    ),
                    n.createElement(
                      'div',
                      {
                        className:
                          'array-content ' +
                          (x ? 'json-view-array' : '') +
                          ' ' +
                          (U ? 'closed' : ''),
                      },
                      !x &&
                        (0, v.cy)(R) &&
                        R.slice(I, L).map(function (u, e) {
                          var t = I + e,
                            D = g + '-array-items-' + P[t],
                            a = S ? S + '-0' : '0',
                            o = B ? B + '-' + t : '' + t;
                          return n.createElement(
                            'div',
                            { className: 'array-item', key: D },
                            n.createElement(
                              'div',
                              {
                                className: 'array-item-header',
                                onClick: function (u) {
                                  r.arrayCollapseChange(
                                    u,
                                    t,
                                    P[t],
                                    eu === P[t],
                                  );
                                },
                                onMouseMove: function (u) {
                                  r.elemHoverEnterEvent(u, t);
                                },
                                onMouseLeave: function (u) {
                                  r.elemHoverLeaveEvent(u, t);
                                },
                              },
                              n.createElement(
                                'div',
                                { className: 'array-title-text' },
                                z.title,
                                '/',
                                t + 1,
                              ),
                              n.createElement(
                                'div',
                                { className: 'array-operate-box' },
                                eu !== P[t]
                                  ? n.createElement(M.RightOutlined, {
                                      className:
                                        'close-operate-btn array-operate-btn',
                                    })
                                  : n.createElement(M.DownOutlined, {
                                      className:
                                        'close-operate-btn array-operate-btn',
                                    }),
                                n.createElement(
                                  f.Tooltip,
                                  { title: '删除' + z.title + '/' + (t + 1) },
                                  n.createElement(
                                    f.Popconfirm,
                                    {
                                      placement: 'top',
                                      title:
                                        '确定要删除' +
                                        z.title +
                                        '/' +
                                        (t + 1) +
                                        '吗？',
                                      onCancel: function (u) {
                                        (null == u || u.preventDefault(),
                                          null == u || u.stopPropagation());
                                      },
                                      onConfirm: function (u) {
                                        (r.deleteArrItem(B, t, R),
                                          null == u || u.preventDefault(),
                                          null == u || u.stopPropagation());
                                      },
                                      okText: '确定',
                                      cancelText: '取消',
                                    },
                                    n.createElement(H, {
                                      className:
                                        'delete-operate-btn array-operate-btn',
                                      onClick: function (u) {
                                        (null == u || u.preventDefault(),
                                          null == u || u.stopPropagation());
                                      },
                                    }),
                                  ),
                                ),
                                n.createElement(
                                  f.Tooltip,
                                  { title: '复制' + z.title + '/' + (t + 1) },
                                  n.createElement(G, {
                                    className: 'array-operate-btn',
                                    onClick: function (u) {
                                      (r.addArrayItem(B, R, t),
                                        u.preventDefault(),
                                        u.stopPropagation());
                                    },
                                  }),
                                ),
                                0 !== t &&
                                  n.createElement(
                                    f.Tooltip,
                                    { title: '向上移动' },
                                    n.createElement(M.ArrowUpOutlined, {
                                      className: 'array-operate-btn',
                                      onClick: function (u) {
                                        (m(B, t, 'up'),
                                          null == u || u.preventDefault(),
                                          null == u || u.stopPropagation());
                                      },
                                    }),
                                  ),
                                t !== R.length - 1 &&
                                  n.createElement(
                                    f.Tooltip,
                                    { title: '向下移动' },
                                    n.createElement(M.ArrowDownOutlined, {
                                      className: 'array-operate-btn',
                                      onClick: function (u) {
                                        (B && (null == m || m(B, t, 'down')),
                                          null == u || u.preventDefault(),
                                          null == u || u.stopPropagation());
                                      },
                                    }),
                                  ),
                              ),
                            ),
                            n.createElement(
                              'div',
                              {
                                className:
                                  'array-item-content ' +
                                  (eu === P[t] ? 'open' : 'closed'),
                              },
                              _({
                                parentType: j,
                                jsonKey: 'items',
                                indexRoute: a,
                                keyRoute: o,
                                nodeKey: D,
                                targetJsonSchema: z,
                                isArrayItem: !0,
                                arrIndex: t,
                              }),
                            ),
                          );
                        }),
                      !x &&
                        J &&
                        R.length > W &&
                        n.createElement(f.Pagination, {
                          align: 'end',
                          current: V,
                          pageSize: W,
                          total: R.length,
                          showSizeChanger: !1,
                          onChange: function (u) {
                            return r.setState({ page: u });
                          },
                        }),
                      x &&
                        n.createElement(q, {
                          kind: 'array',
                          jsonData: i.getJSONDataByKeyRoute(B),
                          readOnly: b.readOnly,
                          onChange: function (u) {
                            return B
                              ? i.updateFormValueData(B, u)
                              : i.jsonChange(u);
                          },
                          maxLines: 33,
                        }),
                    ),
                  ),
                );
              }),
              e
            );
          })(n.PureComponent),
        });
        var X = require('lodash');
        j({
          type: 'object',
          component:
            (__webpack_require__(5654),
            (function (u) {
              function t(e) {
                var t;
                return (
                  ((t = u.call(this, e) || this).state = {
                    page: 1,
                    jsonView: !1,
                    isClosed: !1,
                  }),
                  (t.collapseChange = t.collapseChange.bind(t)),
                  t
                );
              }
              D()(t, u);
              var a = t.prototype;
              return (
                (a.componentWillMount = function () {
                  L.x.call(this);
                }),
                (a.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, u.keyRoute);
                }),
                (a.collapseChange = function (u) {
                  var e,
                    t = this.props.keyRoute,
                    D = this.state.isClosed;
                  (this.setState({ isClosed: !D }),
                    u.preventDefault(),
                    u.stopPropagation(),
                    !1 !==
                      (null === (e = this.props.jsonStore) ||
                      void 0 === e ||
                      null === (e = e.options) ||
                      void 0 === e
                        ? void 0
                        : e.cache) && (0, K.PM)(t, !D));
                }),
                (a.render = function () {
                  var u,
                    t,
                    D,
                    a,
                    r,
                    o,
                    l,
                    i = this,
                    F = this.props,
                    E = F.schemaStore,
                    d = F.jsonStore,
                    m = (E || {}).pageScreen,
                    p = ((d || {}).getJSONDataByKeyRoute, this.props),
                    B = p.indexRoute,
                    y = p.jsonKey,
                    h = p.nodeKey,
                    v = p.keyRoute,
                    g = p.targetJsonSchema,
                    S = p.isArrayItem,
                    b = p.renderChild,
                    _ = this.state,
                    w = _.jsonView,
                    x = _.isClosed,
                    N = null === (u = g.showCodeViewBtn) || void 0 === u || u,
                    O =
                      null ===
                        (t =
                          null !== (D = this.props.wrapWithPanel) &&
                          void 0 !== D
                            ? D
                            : g.wrapWithPanel) ||
                      void 0 === t ||
                      t,
                    j = x,
                    k =
                      !1 ===
                      (null === (a = this.props.jsonStore) ||
                      void 0 === a ||
                      null === (a = a.options) ||
                      void 0 === a
                        ? void 0
                        : a.cache)
                        ? void 0
                        : (0, K.Gz)(v);
                  void 0 !== k && (j = k);
                  var R =
                      null !== (r = g.boxTitle) && void 0 !== r
                        ? r
                        : '对象配置',
                    P =
                      (null === (o = g.propertyOrder) || void 0 === o
                        ? void 0
                        : o.length) || 0,
                    J = null !== (l = g.enablePagination) && void 0 !== l && l,
                    T = A(P, this.state.page, g.pageSize, J),
                    V = T.page,
                    I = T.start,
                    L = T.end,
                    W = T.pageSize,
                    z = g.style ? (0, C.K8)((0, c.toJS)(g.style)) : {},
                    H = g.titleStyle
                      ? (0, C.K8)((0, c.toJS)(g.titleStyle))
                      : {},
                    U = g.contentStyle
                      ? (0, C.K8)((0, c.toJS)(g.contentStyle))
                      : {};
                  return n.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === m
                          ? 'object-schema-warp wide-screen-element-warp'
                          : 'object-schema-warp mobile-screen-element-warp',
                      id: h,
                      style: z,
                    },
                    !S &&
                      O &&
                      n.createElement(
                        'div',
                        { className: 'element-title', style: H },
                        n.createElement(
                          f.Tooltip,
                          {
                            title: 'wideScreen' === m ? g.description : '',
                            placement: 'top',
                          },
                          n.createElement(
                            'span',
                            { className: 'title-text', title: g.title },
                            g.title,
                            g.showKey &&
                              n.createElement(
                                'span',
                                null,
                                '（',
                                (0, s.truncate)(y || '', { length: 15 }),
                                '）',
                              ),
                          ),
                        ),
                        'mobileScreen' === m &&
                          g.description &&
                          n.createElement(
                            f.Tooltip,
                            { title: g.description, placement: 'top' },
                            n.createElement(M.InfoCircleOutlined, {
                              className: 'info-icon',
                            }),
                          ),
                      ),
                    n.createElement(
                      'div',
                      {
                        className: 'element-title-card-warp content-item',
                        style: U,
                      },
                      !S &&
                        O &&
                        n.createElement(
                          'div',
                          {
                            className: 'element-title',
                            onClick: this.collapseChange,
                          },
                          n.createElement(
                            'span',
                            { className: 'title-text' },
                            R,
                            ' ',
                          ),
                          j
                            ? n.createElement(M.RightOutlined, {
                                className: 'close-operate-btn',
                              })
                            : n.createElement(M.DownOutlined, {
                                className: 'close-operate-btn',
                              }),
                          N &&
                            n.createElement(
                              'div',
                              {
                                className: 'display-source-btn',
                                onClick: function (u) {
                                  (i.setState({ jsonView: !w }),
                                    u.preventDefault(),
                                    u.stopPropagation());
                                },
                              },
                              n.createElement(
                                f.Tooltip,
                                { title: w ? '关闭源码模式' : '开启源码模式' },
                                n.createElement(Z, {
                                  className: w
                                    ? 'info-icon active'
                                    : 'info-icon',
                                }),
                              ),
                            ),
                        ),
                      n.createElement(
                        'div',
                        {
                          className:
                            'content-item ' +
                            (!S && O ? 'object-content' : '') +
                            ' ' +
                            (w ? 'json-view-array' : '') +
                            ' ' +
                            (j ? 'closed' : ''),
                        },
                        !w &&
                          g.propertyOrder &&
                          g.propertyOrder.slice(I, L).map(function (u, t) {
                            var D = I + t,
                              n = B ? B + '-' + D : '' + D,
                              a = v ? v + '-' + u : '' + u,
                              r = u,
                              o = g.properties[r],
                              l = o.type,
                              c = h + '-' + l + '-' + r;
                            return b(
                              e()({}, (0, X.omit)(i.props, ['wrapWithPanel']), {
                                parentType: l,
                                jsonKey: r,
                                indexRoute: n,
                                keyRoute: a,
                                nodeKey: c,
                                targetJsonSchema: o,
                              }),
                            );
                          }),
                        !w &&
                          J &&
                          P > W &&
                          n.createElement(f.Pagination, {
                            align: 'end',
                            current: V,
                            pageSize: W,
                            total: P,
                            showSizeChanger: !1,
                            onChange: function (u) {
                              return i.setState({ page: u });
                            },
                          }),
                        w &&
                          n.createElement(q, {
                            kind: 'object',
                            jsonData: d.getJSONDataByKeyRoute(v),
                            readOnly: g.readOnly,
                            onChange: function (u) {
                              return v
                                ? d.updateFormValueData(v, u)
                                : d.jsonChange(u);
                            },
                            maxLines: 10,
                          }),
                      ),
                    ),
                  );
                }),
                t
              );
            })(n.PureComponent)),
        });
        var uu,
          eu = f.Select.Option,
          tu = function (u, e) {
            if (
              (void 0 === e && (e = 'px'), null !== u && 'object' == typeof u)
            )
              return {
                num: void 0 !== u.unit && null !== u.unit ? String(u.unit) : '',
                unit:
                  void 0 !== u.quantity && null !== u.quantity
                    ? String(u.quantity)
                    : e,
              };
            if (null == u || '' === u) return { num: '', unit: e };
            var t = String(u).match(/^(-?\d*\.?\d+)([a-zA-Z%]*)$/);
            return t
              ? { num: t[1], unit: t[2] || e }
              : { num: String(u), unit: e };
          },
          Du = (function (u) {
            function e() {
              for (
                var e, t = arguments.length, D = new Array(t), a = 0;
                a < t;
                a++
              )
                D[a] = arguments[a];
              return (
                ((e =
                  u.call.apply(u, [this].concat(D)) || this).getDefaultUnit =
                  function () {
                    var u = e.props.targetJsonSchema.properties.quantity;
                    return (u && u.default) || 'px';
                  }),
                (e.getCurQuantityString = function () {
                  var u = e.props,
                    t = u.keyRoute,
                    D = (u.jsonStore || {}).getJSONDataByKeyRoute;
                  return (D && t && D(t)) || '';
                }),
                (e.handleInputChange = function (u) {
                  var t = u.target.value;
                  e.handleValueChange(t);
                }),
                (e.handleValueChange = function (u) {
                  var t = e.props,
                    D = t.keyRoute,
                    n = (t.jsonStore || {}).updateFormValueData,
                    a =
                      '' +
                      u +
                      tu(e.getCurQuantityString(), e.getDefaultUnit()).unit;
                  e.props.onChange ? e.props.onChange(a) : n(D, a);
                }),
                (e.handleUnitChange = function (u) {
                  var t = e.props,
                    D = t.keyRoute,
                    n = (t.jsonStore || {}).updateFormValueData,
                    a =
                      '' +
                      tu(e.getCurQuantityString(), e.getDefaultUnit()).num +
                      u;
                  e.props.onChange ? e.props.onChange(a) : n(D, a);
                }),
                (e.getUnitSelect = function (u) {
                  var t = e.props.targetJsonSchema.properties.quantity,
                    D = [{ label: 'px', value: 'px' }];
                  return (
                    t && t.options && (D = t.options),
                    n.createElement(
                      f.Select,
                      {
                        className: 'autoComplete-unit-suffix',
                        style: { display: 'inline-block' },
                        value: u,
                        onChange: e.handleUnitChange,
                      },
                      D.map(function (u) {
                        return n.createElement(
                          eu,
                          { value: u.value, key: u.value },
                          u.label,
                        );
                      }),
                    )
                  );
                }),
                e
              );
            }
            D()(e, u);
            var t = e.prototype;
            return (
              (t.componentWillMount = function () {
                L.x.call(this);
              }),
              (t.componentWillReceiveProps = function (u) {
                u.keyRoute !== this.props.keyRoute &&
                  L.x.call(this, u.keyRoute);
              }),
              (t.render = function () {
                var u = this.props,
                  e = u.schemaStore,
                  t = u.jsonStore,
                  D = (e || {}).pageScreen,
                  a = (t || {}).options,
                  r = this.props,
                  o = (r.keyRoute, r.jsonKey),
                  l = r.nodeKey,
                  i = r.targetJsonSchema,
                  F = i.readOnly || !1,
                  E = i.properties.unit,
                  d = this.getDefaultUnit(),
                  m = this.getCurQuantityString(),
                  p = tu(m, d),
                  A = p.num,
                  B = p.unit,
                  y = (0, C.y8)(i.type),
                  h = i.autoComplete || !1,
                  v = a || {},
                  g = [];
                v.GlobalOptions &&
                  (0, s.isArray)(v.GlobalOptions) &&
                  (g = v.GlobalOptions);
                var S = i.options || g,
                  b = i.style ? (0, C.K8)((0, c.toJS)(i.style)) : {},
                  _ = i.titleStyle ? (0, C.K8)((0, c.toJS)(i.titleStyle)) : {},
                  w = i.contentStyle
                    ? (0, C.K8)((0, c.toJS)(i.contentStyle))
                    : {};
                return n.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === D
                        ? 'wide-screen-element-warp'
                        : 'mobile-screen-element-warp ' +
                          (y ? 'two-col-element-warp' : ''),
                    id: l,
                    style: b,
                  },
                  n.createElement(
                    'div',
                    { className: 'element-title', style: _ },
                    n.createElement(
                      f.Tooltip,
                      {
                        title: 'wideScreen' === D ? i.description : '',
                        placement: 'top',
                      },
                      n.createElement(
                        'span',
                        { className: 'title-text', title: i.title },
                        i.title,
                        i.showKey &&
                          n.createElement(
                            'span',
                            null,
                            '（',
                            (0, s.truncate)(o || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === D &&
                      i.description &&
                      n.createElement(
                        f.Tooltip,
                        { title: i.description, placement: 'top' },
                        n.createElement(M.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  n.createElement(
                    'div',
                    { className: 'content-item', style: w },
                    n.createElement(
                      'div',
                      { className: 'form-item-box' },
                      h &&
                        n.createElement(
                          n.Fragment,
                          null,
                          n.createElement(f.AutoComplete, {
                            className: 'ant-input autoComplete-unit',
                            style: { display: 'inline-block' },
                            options: S,
                            disabled: F,
                            allowClear: !0,
                            placeholder:
                              E.placeholder ||
                              i.placeholder ||
                              '请输入' + E.title ||
                              0,
                            value: A || E.default,
                            onChange: this.handleValueChange,
                          }),
                          this.getUnitSelect(B),
                        ),
                      !h &&
                        n.createElement(f.InputNumber, {
                          style: { display: 'inline-block', width: '120px' },
                          addonAfter: this.getUnitSelect(B),
                          disabled: F,
                          placeholder:
                            E.placeholder ||
                            i.placeholder ||
                            '请输入' + E.title ||
                            0,
                          value: '' !== A ? Number(A) : void 0,
                          onPressEnter: this.handleInputChange,
                          onBlur: this.handleInputChange,
                        }),
                    ),
                  ),
                );
              }),
              e
            );
          })(n.PureComponent);
        function nu() {
          return (
            (nu = Object.assign
              ? Object.assign.bind()
              : function (u) {
                  for (var e = 1; e < arguments.length; e++) {
                    var t = arguments[e];
                    for (var D in t)
                      ({}).hasOwnProperty.call(t, D) && (u[D] = t[D]);
                  }
                  return u;
                }),
            nu.apply(null, arguments)
          );
        }
        j({ type: 'quantity', component: Du });
        var au = function (u) {
            return n.createElement(
              'svg',
              nu(
                {
                  width: 256,
                  height: 132,
                  xmlns: 'http://www.w3.org/2000/svg',
                },
                u,
              ),
              uu ||
                (uu = n.createElement(
                  'g',
                  { fill: 'none', fillRule: 'evenodd' },
                  n.createElement('rect', {
                    fill: 'var(--color-bg-brand-tint)',
                    width: 256,
                    height: 132,
                    rx: 4,
                  }),
                  n.createElement('path', {
                    d: 'M1.58.814 128 66 1.58 131.186A3.994 3.994 0 0 1 0 128V4C0 2.7.62 1.545 1.58.814ZM256 4v124c0 1.3-.62 2.454-1.58 3.185L128 66 254.42.814C255.38 1.544 256 2.7 256 4Z',
                    fill: 'var(--color-bg-brand-tint-light)',
                  }),
                  n.createElement('path', {
                    d: 'M211 23v86H44V23h167Zm-12 6H56v74h143V29Z',
                    fill: '#FFF',
                  }),
                  n.createElement('path', {
                    fill: '#FFF',
                    d: 'M111 57h34v18h-34z',
                  }),
                )),
            );
          },
          ru = (__webpack_require__(1369), f.Select.Option);
        (j({
          type: 'padding-margin',
          component: (function (u) {
            function e(e) {
              var t;
              return (
                ((t = u.call(this, e) || this).boxStyle = {
                  margin: { top: '', right: '', bottom: '', left: '' },
                  padding: { top: '', right: '', bottom: '', left: '' },
                  quantity: 'px',
                }),
                (t.initBoxStyle = function () {
                  var u = (t.props.jsonStore || {}).getJSONDataByKeyRoute,
                    e = t.props,
                    D = e.keyRoute,
                    n = e.targetJsonSchema,
                    a = u && D && u(D),
                    r = n.properties.margin,
                    o = n.properties.padding,
                    l = n.properties.quantity,
                    i = a.quantity || l.default,
                    c = a.margin || r.default,
                    F = a.padding || o.default;
                  ((c = (0, s.isNumber)(c) ? c.toString() : c || 'auto'),
                    (F = (0, s.isNumber)(F) ? F.toString() : F || 'auto'),
                    (t.boxStyle.quantity = i));
                  var E = c.split(' ');
                  ((t.boxStyle.margin.top = t.getStyleValText(E[0])),
                    (t.boxStyle.margin.right = t.getStyleValText(E[1], F)),
                    (t.boxStyle.margin.bottom = t.getStyleValText(
                      E[2] || E[0],
                    )),
                    (t.boxStyle.margin.left = t.getStyleValText(
                      E[3] || E[1],
                      F,
                    )));
                  var C = F.split(' ');
                  ((t.boxStyle.padding.top = t.getStyleValText(C[0])),
                    (t.boxStyle.padding.right = t.getStyleValText(C[1], F)),
                    (t.boxStyle.padding.bottom = t.getStyleValText(
                      C[2] || C[0],
                    )),
                    (t.boxStyle.padding.left = t.getStyleValText(
                      C[3] || C[1],
                      F,
                    )));
                }),
                (t.getStyleValText = function (u, e) {
                  var t = 'auto';
                  return (
                    'auto' === u ||
                    0 === u ||
                    '' === u ||
                    '0' === u ||
                    /^\$/.test(u)
                      ? (t = u)
                      : u
                        ? ((t = parseInt(u)),
                          (t = (0, s.isNumber)(t) ? t : 'auto'))
                        : void 0 !== e && (t = e),
                    t
                  );
                }),
                (t.getStyleVal = function (u) {
                  var e = '';
                  if ('auto' === u || 0 === u) e = u;
                  else {
                    if (/^\$/.test(u)) return u;
                    '' === u
                      ? (e = 'auto')
                      : u &&
                        ((e = parseInt(u)),
                        (e = (0, s.isNumber)(e) ? e : 'auto'));
                  }
                  return 'auto' === e || 0 === e
                    ? e
                    : '' + e + t.boxStyle.quantity;
                }),
                (t.setLayoutBoxStyle = function (u, e, D, n) {
                  if (e) t.linkLayoutBoxStyle(u, D);
                  else {
                    var a = t.getStyleValText(u);
                    ((t.boxStyle[D][n] = void 0 !== a ? a : ''),
                      t.updateBoxStyleState());
                  }
                }),
                (t.linkLayoutBoxStyle = function (u, e) {
                  var D = t.getStyleValText(u);
                  (void 0 !== D
                    ? ((t.boxStyle[e].top = D),
                      (t.boxStyle[e].right = D),
                      (t.boxStyle[e].bottom = D),
                      (t.boxStyle[e].left = D))
                    : ((t.boxStyle[e].top = ''),
                      (t.boxStyle[e].right = ''),
                      (t.boxStyle[e].bottom = ''),
                      (t.boxStyle[e].left = '')),
                    t.updateBoxStyleState());
                }),
                (t.updateBoxStyleState = function () {
                  var u = t.props,
                    e = u.keyRoute,
                    D = (u.jsonStore || {}).updateFormValueData,
                    n = t.state.renderAction,
                    a = {
                      margin: t.getMarginValue(),
                      padding: t.getPaddingValue(),
                      quantity: t.boxStyle.quantity,
                    };
                  (D && e && D(e, a), t.setState({ renderAction: !n }));
                }),
                (t.getQuantity = function (u) {
                  var e = t.props.targetJsonSchema.properties.quantity;
                  return u.quantity || e.default;
                }),
                (t.getSelectAfter = function (u) {
                  return n.createElement('span', null, t.getQuantity(u));
                }),
                (t.quantityChange = function (u) {
                  var e = t.props,
                    D = e.keyRoute,
                    n = (e.jsonStore || {}).updateFormValueData,
                    a = {
                      margin: t.getMarginValue(),
                      padding: t.getPaddingValue(),
                      quantity: u,
                    };
                  n && D && n(D, a);
                }),
                (t.setType = function (u) {
                  t.setState({ type: u });
                }),
                (t.getMarginValue = function () {
                  return (
                    t.getStyleVal(t.boxStyle.margin.top) +
                    ' ' +
                    t.getStyleVal(t.boxStyle.margin.right) +
                    ' ' +
                    t.getStyleVal(t.boxStyle.margin.bottom) +
                    ' ' +
                    t.getStyleVal(t.boxStyle.margin.left)
                  );
                }),
                (t.getPaddingValue = function () {
                  return (
                    t.getStyleVal(t.boxStyle.padding.top) +
                    ' ' +
                    t.getStyleVal(t.boxStyle.padding.right) +
                    ' ' +
                    t.getStyleVal(t.boxStyle.padding.bottom) +
                    ' ' +
                    t.getStyleVal(t.boxStyle.padding.left)
                  );
                }),
                (t.state = { type: 'all', renderAction: !1 }),
                (t.updateBoxStyleState = t.updateBoxStyleState.bind(t)),
                (t.initBoxStyle = t.initBoxStyle.bind(t)),
                (t.getStyleValText = t.getStyleValText.bind(t)),
                (t.getSelectAfter = t.getSelectAfter.bind(t)),
                (t.setLayoutBoxStyle = t.setLayoutBoxStyle.bind(t)),
                (t.linkLayoutBoxStyle = t.linkLayoutBoxStyle.bind(t)),
                (t.getSelectAfter = t.getSelectAfter.bind(t)),
                (t.quantityChange = t.quantityChange.bind(t)),
                t
              );
            }
            D()(e, u);
            var t = e.prototype;
            return (
              (t.componentWillMount = function () {
                this.initBoxStyle();
              }),
              (t.componentWillReceiveProps = function (u) {
                this.initBoxStyle();
              }),
              (t.render = function () {
                var u = this,
                  e = this.props,
                  t = e.nodeKey,
                  D = e.jsonKey,
                  a = e.targetJsonSchema,
                  r = e.keyRoute,
                  o = this.props,
                  l = o.schemaStore,
                  i = o.jsonStore,
                  F = (l || {}).pageScreen,
                  E = i || {},
                  d = E.options,
                  m = E.getJSONDataByKeyRoute,
                  p = this.state,
                  A = p.renderAction,
                  B = p.type,
                  y = m(r) || {},
                  h = a.autoComplete || !1,
                  v = this.getQuantity(y),
                  g = d || {},
                  S = [];
                g.GlobalOptions &&
                  (0, s.isArray)(g.GlobalOptions) &&
                  (S = g.GlobalOptions);
                var b = a.options || S,
                  _ = a.style ? (0, C.K8)((0, c.toJS)(a.style)) : {},
                  w = a.titleStyle ? (0, C.K8)((0, c.toJS)(a.titleStyle)) : {},
                  x = a.contentStyle
                    ? (0, C.K8)((0, c.toJS)(a.contentStyle))
                    : {};
                return n.createElement(
                  'div',
                  {
                    className:
                      ('wideScreen' === F
                        ? 'wide-screen-element-warp'
                        : 'mobile-screen-element-warp') +
                      ' ' +
                      (A ? 'render-mark' : ''),
                    id: t,
                    style: _,
                  },
                  n.createElement(
                    'div',
                    { className: 'element-title', style: w },
                    n.createElement(
                      f.Tooltip,
                      {
                        title: 'wideScreen' === F ? a.description : '',
                        placement: 'top',
                      },
                      n.createElement(
                        'span',
                        { className: 'title-text', title: a.title },
                        a.title,
                        a.showKey &&
                          n.createElement(
                            'span',
                            null,
                            '（',
                            (0, s.truncate)(D || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === F &&
                      a.description &&
                      n.createElement(
                        f.Tooltip,
                        { title: a.description, placement: 'top' },
                        n.createElement(M.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  n.createElement(
                    'div',
                    {
                      className: 'content-item Style-PaddingAndMargin',
                      style: x,
                    },
                    n.createElement(
                      'div',
                      { className: 'Style-PaddingAndMargin-inner' },
                      n.createElement(
                        'div',
                        {
                          className:
                            'Style-PaddingAndMargin-label Style-PaddingAndMargin-label--custom',
                        },
                        n.createElement('div', {
                          className:
                            '\n                  Style-PaddingAndMargin-label-all\n                  ' +
                            ('all' === B
                              ? 'Style-PaddingAndMargin-label-all--active'
                              : ''),
                          onClick: function (e) {
                            return u.setType('all');
                          },
                        }),
                        n.createElement(
                          'div',
                          {
                            className:
                              '\n                Style-PaddingAndMargin-label-custom\n                ' +
                              ('custom' === B
                                ? 'Style-PaddingAndMargin-label-custom--active'
                                : ''),
                            onClick: function (e) {
                              return u.setType('custom');
                            },
                          },
                          n.createElement('div', null),
                          n.createElement('div', null),
                        ),
                      ),
                      'all' === B &&
                        n.createElement(
                          'div',
                          { style: { display: 'flex', marginTop: '5px' } },
                          n.createElement(
                            'div',
                            { className: 'Style-PaddingAndMargin-input' },
                            h &&
                              n.createElement(
                                'div',
                                { style: { display: 'flex' } },
                                n.createElement(f.AutoComplete, {
                                  className:
                                    'ant-input layout-item-margin autoComplete-unit',
                                  style: { display: 'inline-block' },
                                  options: b,
                                  allowClear: !0,
                                  defaultValue: this.boxStyle.margin.top,
                                  onChange: function (e) {
                                    u.linkLayoutBoxStyle(e, 'margin');
                                  },
                                }),
                                n.createElement(
                                  f.Select,
                                  {
                                    className: 'autoComplete-unit-suffix',
                                    style: { display: 'inline-block' },
                                    defaultValue: v || 'px',
                                  },
                                  n.createElement(ru, { value: v }, v),
                                ),
                              ),
                            !h &&
                              n.createElement(f.Input, {
                                name: 'layoutMargin',
                                addonAfter: this.getSelectAfter(y),
                                className: 'layout-item-margin',
                                size: 'small',
                                defaultValue: this.boxStyle.margin.top,
                                onChange: function (e) {
                                  var t = e.target.value;
                                  u.linkLayoutBoxStyle(t, 'margin');
                                },
                              }),
                            n.createElement(
                              'div',
                              {
                                className: 'Style-PaddingAndMargin-input-label',
                              },
                              '外边距',
                            ),
                          ),
                          n.createElement(
                            'div',
                            { className: 'Style-PaddingAndMargin-input' },
                            h &&
                              n.createElement(
                                'div',
                                { style: { display: 'flex' } },
                                n.createElement(f.AutoComplete, {
                                  className:
                                    'ant-input layout-item-padding autoComplete-unit',
                                  style: { display: 'inline-block' },
                                  options: b,
                                  allowClear: !0,
                                  defaultValue: this.boxStyle.padding.top,
                                  onChange: function (e) {
                                    u.linkLayoutBoxStyle(e, 'padding');
                                  },
                                }),
                                n.createElement(
                                  f.Select,
                                  {
                                    className: 'autoComplete-unit-suffix',
                                    style: { display: 'inline-block' },
                                    defaultValue: v || 'px',
                                  },
                                  n.createElement(ru, { value: v }, v),
                                ),
                              ),
                            !h &&
                              n.createElement(f.Input, {
                                name: 'layoutPadding',
                                addonAfter: this.getSelectAfter(y),
                                className: 'layout-item-padding',
                                size: 'small',
                                defaultValue: this.boxStyle.padding.top,
                                onChange: function (e) {
                                  var t = e.target.value;
                                  u.linkLayoutBoxStyle(t, 'padding');
                                },
                              }),
                            n.createElement(
                              'div',
                              {
                                className: 'Style-PaddingAndMargin-input-label',
                              },
                              '内边距',
                            ),
                          ),
                        ),
                    ),
                    'all' !== B &&
                      n.createElement(
                        'div',
                        {
                          className:
                            'Style-PaddingAndMargin-custom Style-PaddingAndMargin-custom--padding Style-PaddingAndMargin-custom--margin',
                        },
                        n.createElement(au, {
                          'aria-hidden': 'true',
                          className: 'Style-PaddingAndMargin-diagram',
                        }),
                        n.createElement(
                          f.Popover,
                          {
                            content: function () {
                              return n.createElement(
                                n.Fragment,
                                null,
                                h &&
                                  n.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    n.createElement(f.AutoComplete, {
                                      className:
                                        'ant-input layout-item-padding autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: b,
                                      allowClear: !0,
                                      defaultValue: u.boxStyle.padding.top,
                                      onChange: function (e) {
                                        u.setLayoutBoxStyle(
                                          e,
                                          !1,
                                          'padding',
                                          'top',
                                        );
                                      },
                                    }),
                                    n.createElement(
                                      f.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: v || 'px',
                                      },
                                      n.createElement(ru, { value: v }, v),
                                    ),
                                  ),
                                !h &&
                                  n.createElement(f.Input, {
                                    name: 'layoutPaddingTop',
                                    addonAfter: u.getSelectAfter(y),
                                    className: 'layout-item-padding',
                                    size: 'small',
                                    defaultValue: u.boxStyle.padding.top,
                                    onChange: function (e) {
                                      var t = e.target.value;
                                      u.setLayoutBoxStyle(
                                        t,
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
                          n.createElement(
                            'div',
                            {
                              className:
                                'Style-PaddingAndMargin-custom-paddingTop',
                            },
                            n.createElement(
                              'div',
                              { className: 'Style-PaddingAndMargin-value' },
                              this.getStyleVal(this.boxStyle.padding.top) ||
                                '-',
                            ),
                          ),
                        ),
                        n.createElement(
                          f.Popover,
                          {
                            content: function () {
                              return n.createElement(
                                n.Fragment,
                                null,
                                h &&
                                  n.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    n.createElement(f.AutoComplete, {
                                      className:
                                        'ant-input layout-item-padding autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: b,
                                      allowClear: !0,
                                      defaultValue: u.boxStyle.padding.right,
                                      onChange: function (e) {
                                        u.setLayoutBoxStyle(
                                          e,
                                          !1,
                                          'padding',
                                          'right',
                                        );
                                      },
                                    }),
                                    n.createElement(
                                      f.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: v || 'px',
                                      },
                                      n.createElement(ru, { value: v }, v),
                                    ),
                                  ),
                                !h &&
                                  n.createElement(f.Input, {
                                    name: 'layoutPaddingTop',
                                    addonAfter: u.getSelectAfter(y),
                                    className: 'layout-item-padding',
                                    size: 'small',
                                    defaultValue: u.boxStyle.padding.right,
                                    onChange: function (e) {
                                      var t = e.target.value;
                                      u.setLayoutBoxStyle(
                                        t,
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
                          n.createElement(
                            'div',
                            {
                              className:
                                'Style-PaddingAndMargin-custom-paddingRight',
                            },
                            n.createElement(
                              'div',
                              { className: 'Style-PaddingAndMargin-value' },
                              this.getStyleVal(this.boxStyle.padding.right) ||
                                '-',
                            ),
                          ),
                        ),
                        n.createElement(
                          f.Popover,
                          {
                            content: function () {
                              return n.createElement(
                                n.Fragment,
                                null,
                                h &&
                                  n.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    n.createElement(f.AutoComplete, {
                                      className:
                                        'ant-input layout-item-padding autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: b,
                                      allowClear: !0,
                                      defaultValue: u.boxStyle.padding.bottom,
                                      onChange: function (e) {
                                        u.setLayoutBoxStyle(
                                          e,
                                          !1,
                                          'padding',
                                          'bottom',
                                        );
                                      },
                                    }),
                                    n.createElement(
                                      f.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: v || 'px',
                                      },
                                      n.createElement(ru, { value: v }, v),
                                    ),
                                  ),
                                !h &&
                                  n.createElement(f.Input, {
                                    name: 'layoutPaddingBottom',
                                    addonAfter: u.getSelectAfter(y),
                                    className: 'layout-item-padding',
                                    size: 'small',
                                    defaultValue: u.boxStyle.padding.bottom,
                                    onChange: function (e) {
                                      var t = e.target.value;
                                      u.setLayoutBoxStyle(
                                        t,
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
                          n.createElement(
                            'div',
                            {
                              className:
                                'Style-PaddingAndMargin-custom-paddingBottom',
                            },
                            n.createElement(
                              'div',
                              { className: 'Style-PaddingAndMargin-value' },
                              this.getStyleVal(this.boxStyle.padding.bottom) ||
                                '-',
                            ),
                          ),
                        ),
                        n.createElement(
                          f.Popover,
                          {
                            content: function () {
                              return n.createElement(
                                n.Fragment,
                                null,
                                h &&
                                  n.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    n.createElement(f.AutoComplete, {
                                      className:
                                        'ant-input layout-item-padding autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: b,
                                      allowClear: !0,
                                      defaultValue: u.boxStyle.padding.left,
                                      onChange: function (e) {
                                        u.setLayoutBoxStyle(
                                          e,
                                          !1,
                                          'padding',
                                          'left',
                                        );
                                      },
                                    }),
                                    n.createElement(
                                      f.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: v || 'px',
                                      },
                                      n.createElement(ru, { value: v }, v),
                                    ),
                                  ),
                                !h &&
                                  n.createElement(f.Input, {
                                    name: 'layoutPaddingLeft',
                                    addonAfter: u.getSelectAfter(y),
                                    className: 'layout-item-padding',
                                    size: 'small',
                                    defaultValue: u.boxStyle.padding.left,
                                    onChange: function (e) {
                                      var t = e.target.value;
                                      u.setLayoutBoxStyle(
                                        t,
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
                          n.createElement(
                            'div',
                            {
                              className:
                                'Style-PaddingAndMargin-custom-paddingLeft',
                            },
                            n.createElement(
                              'div',
                              { className: 'Style-PaddingAndMargin-value' },
                              this.getStyleVal(this.boxStyle.padding.left) ||
                                '-',
                            ),
                          ),
                        ),
                        n.createElement(
                          f.Popover,
                          {
                            content: function () {
                              return n.createElement(
                                n.Fragment,
                                null,
                                h &&
                                  n.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    n.createElement(f.AutoComplete, {
                                      className:
                                        'ant-input layout-item-margin autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: b,
                                      allowClear: !0,
                                      defaultValue: u.boxStyle.margin.top,
                                      onChange: function (e) {
                                        u.setLayoutBoxStyle(
                                          e,
                                          !1,
                                          'margin',
                                          'top',
                                        );
                                      },
                                    }),
                                    n.createElement(
                                      f.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: v || 'px',
                                      },
                                      n.createElement(ru, { value: v }, v),
                                    ),
                                  ),
                                !h &&
                                  n.createElement(f.Input, {
                                    name: 'layoutMarginTop',
                                    addonAfter: u.getSelectAfter(y),
                                    className: 'layout-item-margin',
                                    size: 'small',
                                    defaultValue: u.boxStyle.margin.top,
                                    onChange: function (e) {
                                      var t = e.target.value;
                                      u.setLayoutBoxStyle(
                                        t,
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
                          n.createElement(
                            'div',
                            {
                              className:
                                'Style-PaddingAndMargin-custom-marginTop',
                            },
                            n.createElement(
                              'div',
                              { className: 'Style-PaddingAndMargin-value' },
                              this.getStyleVal(this.boxStyle.margin.top) || '-',
                            ),
                          ),
                        ),
                        n.createElement(
                          f.Popover,
                          {
                            content: function () {
                              return n.createElement(
                                n.Fragment,
                                null,
                                h &&
                                  n.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    n.createElement(f.AutoComplete, {
                                      className:
                                        'ant-input layout-item-margin autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: b,
                                      allowClear: !0,
                                      defaultValue: u.boxStyle.margin.right,
                                      onChange: function (e) {
                                        u.setLayoutBoxStyle(
                                          e,
                                          !1,
                                          'margin',
                                          'right',
                                        );
                                      },
                                    }),
                                    n.createElement(
                                      f.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: v || 'px',
                                      },
                                      n.createElement(ru, { value: v }, v),
                                    ),
                                  ),
                                !h &&
                                  n.createElement(f.Input, {
                                    name: 'layoutMarginRight',
                                    addonAfter: u.getSelectAfter(y),
                                    className: 'layout-item-margin',
                                    size: 'small',
                                    defaultValue: u.boxStyle.margin.right,
                                    onChange: function (e) {
                                      var t = e.target.value;
                                      u.setLayoutBoxStyle(
                                        t,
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
                          n.createElement(
                            'div',
                            {
                              className:
                                'Style-PaddingAndMargin-custom-marginRight',
                            },
                            n.createElement(
                              'div',
                              { className: 'Style-PaddingAndMargin-value' },
                              this.getStyleVal(this.boxStyle.margin.right) ||
                                '-',
                            ),
                          ),
                        ),
                        n.createElement(
                          f.Popover,
                          {
                            content: function () {
                              return n.createElement(
                                n.Fragment,
                                null,
                                h &&
                                  n.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    n.createElement(f.AutoComplete, {
                                      className:
                                        'ant-input layout-item-margin autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: b,
                                      allowClear: !0,
                                      defaultValue: u.boxStyle.margin.bottom,
                                      onChange: function (e) {
                                        u.setLayoutBoxStyle(
                                          e,
                                          !1,
                                          'margin',
                                          'bottom',
                                        );
                                      },
                                    }),
                                    n.createElement(
                                      f.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: v || 'px',
                                      },
                                      n.createElement(ru, { value: v }, v),
                                    ),
                                  ),
                                !h &&
                                  n.createElement(f.Input, {
                                    name: 'layoutMarginBottom',
                                    addonAfter: u.getSelectAfter(y),
                                    className: 'layout-item-margin',
                                    size: 'small',
                                    defaultValue: u.boxStyle.margin.bottom,
                                    onChange: function (e) {
                                      var t = e.target.value;
                                      u.setLayoutBoxStyle(
                                        t,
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
                          n.createElement(
                            'div',
                            {
                              className:
                                'Style-PaddingAndMargin-custom-marginBottom',
                            },
                            n.createElement(
                              'div',
                              { className: 'Style-PaddingAndMargin-value' },
                              this.getStyleVal(this.boxStyle.margin.bottom) ||
                                '-',
                            ),
                          ),
                        ),
                        n.createElement(
                          f.Popover,
                          {
                            content: function () {
                              return n.createElement(
                                n.Fragment,
                                null,
                                h &&
                                  n.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    n.createElement(f.AutoComplete, {
                                      className:
                                        'ant-input layout-item-margin autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: b,
                                      allowClear: !0,
                                      defaultValue: u.boxStyle.margin.left,
                                      onChange: function (e) {
                                        u.setLayoutBoxStyle(
                                          e,
                                          !1,
                                          'margin',
                                          'left',
                                        );
                                      },
                                    }),
                                    n.createElement(
                                      f.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: v || 'px',
                                      },
                                      n.createElement(ru, { value: v }, v),
                                    ),
                                  ),
                                !h &&
                                  n.createElement(f.Input, {
                                    name: 'layoutMarginLeft',
                                    addonAfter: u.getSelectAfter(y),
                                    className: 'layout-item-margin',
                                    size: 'small',
                                    defaultValue: u.boxStyle.margin.left,
                                    onChange: function (e) {
                                      var t = e.target.value;
                                      u.setLayoutBoxStyle(
                                        t,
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
                          n.createElement(
                            'div',
                            {
                              className:
                                'Style-PaddingAndMargin-custom-marginLeft',
                            },
                            n.createElement(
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
              e
            );
          })(n.PureComponent),
        }),
          j({
            type: 'radio',
            component: (function (u) {
              function e(e) {
                var t;
                return (
                  ((t = u.call(this, e) || this).handleValueChange = function (
                    u,
                  ) {
                    var e = t.props,
                      D = e.keyRoute,
                      n = (e.jsonStore || {}).updateFormValueData,
                      a = u.target.value;
                    n && D && n(D, a);
                  }),
                  (t.handleValueChange = t.handleValueChange.bind(t)),
                  t
                );
              }
              D()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  L.x.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u = this.props,
                    e = u.schemaStore,
                    t = u.jsonStore,
                    D = (e || {}).pageScreen,
                    a = (t || {}).getJSONDataByKeyRoute,
                    r = this.props,
                    o = r.nodeKey,
                    l = r.jsonKey,
                    i = r.keyRoute,
                    F = r.targetJsonSchema,
                    E = a && i && a(i),
                    d = F.options,
                    m = F.style ? (0, C.K8)((0, c.toJS)(F.style)) : {},
                    p = F.titleStyle
                      ? (0, C.K8)((0, c.toJS)(F.titleStyle))
                      : {},
                    A = F.contentStyle
                      ? (0, C.K8)((0, c.toJS)(F.contentStyle))
                      : {};
                  return n.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === D
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: o,
                      style: m,
                    },
                    n.createElement(
                      'div',
                      { className: 'element-title', style: p },
                      n.createElement(
                        f.Tooltip,
                        {
                          title: 'wideScreen' === D ? F.description : '',
                          placement: 'top',
                        },
                        n.createElement(
                          'span',
                          { className: 'title-text', title: F.title },
                          F.title,
                          F.showKey &&
                            n.createElement(
                              'span',
                              null,
                              '（',
                              (0, s.truncate)(l || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === D &&
                        F.description &&
                        n.createElement(
                          f.Tooltip,
                          { title: F.description, placement: 'top' },
                          n.createElement(M.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    n.createElement(
                      'div',
                      { className: 'content-item', style: A },
                      n.createElement(
                        'div',
                        { className: 'form-item-box' },
                        n.createElement(
                          f.Radio.Group,
                          {
                            style: { display: 'inline-block' },
                            onChange: this.handleValueChange,
                            defaultValue: null != E ? E : F.default,
                            disabled: F.readOnly,
                          },
                          d &&
                            d.length > 0 &&
                            d.map(function (u, e) {
                              var t = 'radio-' + e + '-' + (u.label || u.name);
                              return n.createElement(
                                f.Radio,
                                { value: u.value, key: t },
                                u.label,
                              );
                            }),
                        ),
                      ),
                    ),
                  );
                }),
                e
              );
            })(n.PureComponent),
          }),
          __webpack_require__(3014));
        var ou = (function (u) {
          function e(e) {
            var t;
            return (
              ((t = u.call(this, e) || this).handleValueChange = function (u) {
                var e = t.props,
                  D = e.keyRoute,
                  n = (e.jsonStore || {}).updateFormValueData,
                  a = u.target.value;
                n && D && n(D, a);
              }),
              (t.handleValueChange = t.handleValueChange.bind(t)),
              t
            );
          }
          D()(e, u);
          var t = e.prototype;
          return (
            (t.componentWillMount = function () {
              L.x.call(this);
            }),
            (t.componentWillReceiveProps = function (u) {
              u.keyRoute !== this.props.keyRoute && L.x.call(this, u.keyRoute);
            }),
            (t.render = function () {
              var u = this.props,
                e = u.schemaStore,
                t = u.jsonStore,
                D = (e || {}).pageScreen,
                a = (t || {}).getJSONDataByKeyRoute,
                r = this.props,
                o = r.nodeKey,
                l = r.jsonKey,
                i = r.keyRoute,
                F = r.targetJsonSchema,
                E = a && i && a(i),
                d = F.options,
                m = F.vertical || !1,
                p = F.defaultActiveFirstOption || !1,
                A = null != E ? E : F.default;
              p &&
                (null == A || '' === A) &&
                d &&
                d.length > 0 &&
                (A = d[0].value);
              var B = F.style ? (0, C.K8)((0, c.toJS)(F.style)) : {},
                y = F.titleStyle ? (0, C.K8)((0, c.toJS)(F.titleStyle)) : {},
                h = F.contentStyle
                  ? (0, C.K8)((0, c.toJS)(F.contentStyle))
                  : {};
              return n.createElement(
                'div',
                {
                  className:
                    'wideScreen' === D
                      ? 'wide-screen-element-warp'
                      : 'mobile-screen-element-warp',
                  id: o,
                  style: B,
                },
                n.createElement(
                  'div',
                  { className: 'element-title', style: y },
                  n.createElement(
                    f.Tooltip,
                    {
                      title: 'wideScreen' === D ? F.description : '',
                      placement: 'top',
                    },
                    n.createElement(
                      'span',
                      { className: 'title-text', title: F.title },
                      F.title,
                      F.showKey &&
                        n.createElement(
                          'span',
                          null,
                          '（',
                          (0, s.truncate)(l || '', { length: 15 }),
                          '）',
                        ),
                    ),
                  ),
                  'mobileScreen' === D &&
                    F.description &&
                    n.createElement(
                      f.Tooltip,
                      { title: F.description, placement: 'top' },
                      n.createElement(M.InfoCircleOutlined, {
                        className: 'info-icon',
                      }),
                    ),
                ),
                n.createElement(
                  'div',
                  { className: 'content-item', style: h },
                  n.createElement(
                    'div',
                    {
                      className:
                        'form-item-box button-group-select-box' +
                        (m ? ' vertical' : ''),
                    },
                    n.createElement(
                      f.Radio.Group,
                      {
                        onChange: this.handleValueChange,
                        defaultValue: A,
                        disabled: F.readOnly,
                      },
                      d &&
                        d.length > 0 &&
                        d.map(function (u, e) {
                          var t = u.label || u.name,
                            D = 'btn-group-' + e + '-' + t;
                          return n.createElement(
                            f.Radio.Button,
                            { value: u.value, key: D },
                            t,
                          );
                        }),
                    ),
                  ),
                ),
              );
            }),
            e
          );
        })(n.PureComponent);
        (j({ type: 'button-group-select', component: ou }),
          j({
            type: 'checkboxes',
            component: (function (u) {
              function e(e) {
                var t;
                return (
                  ((t = u.call(this, e) || this).handleValueChange = function (
                    u,
                  ) {
                    var e = t.props,
                      D = e.keyRoute,
                      n = (e.jsonStore || {}).updateFormValueData;
                    n && D && n(D, u);
                  }),
                  (t.handleValueChange = t.handleValueChange.bind(t)),
                  t
                );
              }
              D()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  L.x.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u = this.props,
                    e = u.schemaStore,
                    t = u.jsonStore,
                    D = (e || {}).pageScreen,
                    a = (t || {}).getJSONDataByKeyRoute,
                    r = this.props,
                    o = r.nodeKey,
                    l = r.jsonKey,
                    i = r.keyRoute,
                    F = r.targetJsonSchema,
                    E = (F.readOnly, a && i && a(i)),
                    d = F.options,
                    m = F.style ? (0, C.K8)((0, c.toJS)(F.style)) : {},
                    p = F.titleStyle
                      ? (0, C.K8)((0, c.toJS)(F.titleStyle))
                      : {},
                    A = F.contentStyle
                      ? (0, C.K8)((0, c.toJS)(F.contentStyle))
                      : {};
                  return n.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === D
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: o,
                      style: m,
                    },
                    n.createElement(
                      'div',
                      { className: 'element-title', style: p },
                      n.createElement(
                        f.Tooltip,
                        {
                          title: 'wideScreen' === D ? F.description : '',
                          placement: 'top',
                        },
                        n.createElement(
                          'span',
                          { className: 'title-text', title: F.title },
                          F.title,
                          F.showKey &&
                            n.createElement(
                              'span',
                              null,
                              '（',
                              (0, s.truncate)(l || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === D &&
                        F.description &&
                        n.createElement(
                          f.Tooltip,
                          { title: F.description, placement: 'top' },
                          n.createElement(M.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    n.createElement(
                      'div',
                      { className: 'content-item', style: A },
                      n.createElement(
                        'div',
                        { className: 'form-item-box' },
                        n.createElement(
                          f.Checkbox.Group,
                          {
                            style: { display: 'inline-block' },
                            onChange: this.handleValueChange,
                            defaultValue: null != E ? E : F.default,
                            disabled: F.readOnly,
                          },
                          d &&
                            d.length > 0 &&
                            d.map(function (u, e) {
                              var t = u.label || u.name,
                                D = 'select-' + e + '-' + t;
                              return n.createElement(
                                f.Checkbox,
                                { value: u.value, key: D },
                                t,
                              );
                            }),
                        ),
                      ),
                    ),
                  );
                }),
                e
              );
            })(n.PureComponent),
          }));
        var lu = (function (u) {
          function e(e) {
            var t;
            return (
              ((t = u.call(this, e) || this).handleInputChange = function (u) {
                var e = u.target.value;
                t.handleValueChange(e);
              }),
              (t.handleValueChange = function (u) {
                var e = t.props,
                  D = e.keyRoute,
                  n = (e.jsonStore || {}).updateFormValueData;
                t.props.onChange ? t.props.onChange(u) : n(D, u);
              }),
              (t.handleInputChange = t.handleInputChange.bind(t)),
              (t.handleValueChange = t.handleValueChange.bind(t)),
              t
            );
          }
          D()(e, u);
          var t = e.prototype;
          return (
            (t.componentWillMount = function () {
              L.x.call(this);
            }),
            (t.componentWillReceiveProps = function (u) {
              u.keyRoute !== this.props.keyRoute && L.x.call(this, u.keyRoute);
            }),
            (t.render = function () {
              var u = this.props,
                e = u.schemaStore,
                t = u.jsonStore,
                D = (e || {}).pageScreen,
                a = t || {},
                r = a.options,
                o = a.readField,
                l =
                  void 0 === o
                    ? null == t
                      ? void 0
                      : t.getJSONDataByKeyRoute
                    : o,
                i = this.props,
                F = i.nodeKey,
                E = i.jsonKey,
                d = i.keyRoute,
                m = i.targetJsonSchema,
                p = d && l(d),
                A = m.readOnly || !1,
                B = m.isRequired || !1,
                y = m.autoComplete || !1,
                h = r || {},
                v = [];
              h.GlobalOptions &&
                (0, s.isArray)(h.GlobalOptions) &&
                (v = h.GlobalOptions);
              var g = m.options || v,
                S = m.style ? (0, C.K8)((0, c.toJS)(m.style)) : {},
                b = m.titleStyle ? (0, C.K8)((0, c.toJS)(m.titleStyle)) : {},
                _ = m.contentStyle
                  ? (0, C.K8)((0, c.toJS)(m.contentStyle))
                  : {};
              return n.createElement(
                'div',
                {
                  className:
                    'wideScreen' === D
                      ? 'wide-screen-element-warp'
                      : 'mobile-screen-element-warp',
                  id: F,
                  style: S,
                },
                n.createElement(
                  'div',
                  { className: 'element-title', style: b },
                  n.createElement(
                    f.Tooltip,
                    {
                      title: 'wideScreen' === D ? m.description : '',
                      placement: 'top',
                    },
                    n.createElement(
                      'span',
                      { className: 'title-text', title: m.title },
                      m.title,
                      m.showKey &&
                        n.createElement(
                          'span',
                          null,
                          '（',
                          (0, s.truncate)(E || '', { length: 15 }),
                          '）',
                        ),
                    ),
                  ),
                  'mobileScreen' === D &&
                    m.description &&
                    n.createElement(
                      f.Tooltip,
                      { title: m.description, placement: 'top' },
                      n.createElement(M.InfoCircleOutlined, {
                        className: 'info-icon',
                      }),
                    ),
                ),
                n.createElement(
                  'div',
                  { className: 'content-item', style: _ },
                  n.createElement(
                    'div',
                    { className: 'form-item-box' },
                    y &&
                      n.createElement(f.AutoComplete, {
                        className: 'ant-input',
                        style: { display: 'inline-block' },
                        options: g,
                        disabled: A,
                        allowClear: !0,
                        placeholder: m.placeholder || '请输入' + m.title,
                        defaultValue: null != p ? p : m.default,
                        onChange: this.handleValueChange,
                      }),
                    !y &&
                      n.createElement(f.Input, {
                        style: { display: 'inline-flex' },
                        disabled: A,
                        required: B,
                        allowClear: !0,
                        placeholder: m.placeholder || '请输入' + m.title,
                        defaultValue: null != p ? p : m.default,
                        onPressEnter: this.handleInputChange,
                        onBlur: this.handleInputChange,
                      }),
                  ),
                ),
              );
            }),
            e
          );
        })(n.PureComponent);
        j({ type: 'input', component: lu });
        var iu = lu,
          cu = f.Input.TextArea;
        j({
          type: 'textarea',
          component: (function (u) {
            function e(e) {
              var t;
              return (
                ((t = u.call(this, e) || this).handleValueChange = function (
                  u,
                ) {
                  var e = t.props,
                    D = e.keyRoute,
                    n = (e.jsonStore || {}).updateFormValueData,
                    a = u.target.value;
                  n && D && n(D, a);
                }),
                (t.handleValueChange = t.handleValueChange.bind(t)),
                t
              );
            }
            D()(e, u);
            var t = e.prototype;
            return (
              (t.componentWillMount = function () {
                L.x.call(this);
              }),
              (t.componentWillReceiveProps = function (u) {
                u.keyRoute !== this.props.keyRoute &&
                  L.x.call(this, u.keyRoute);
              }),
              (t.render = function () {
                var u = this.props,
                  e = u.schemaStore,
                  t = u.jsonStore,
                  D = (e || {}).pageScreen,
                  a = (t || {}).readField,
                  r =
                    void 0 === a
                      ? null == t
                        ? void 0
                        : t.getJSONDataByKeyRoute
                      : a,
                  o = this.props,
                  l = o.keyRoute,
                  i = o.jsonKey,
                  F = o.nodeKey,
                  E = o.targetJsonSchema,
                  d = r && l && r(l),
                  m = E.readOnly || !1,
                  p = E.isRequired || !1,
                  A = E.style ? (0, C.K8)((0, c.toJS)(E.style)) : {},
                  B = E.titleStyle ? (0, C.K8)((0, c.toJS)(E.titleStyle)) : {},
                  y = E.contentStyle
                    ? (0, C.K8)((0, c.toJS)(E.contentStyle))
                    : {};
                return n.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === D
                        ? 'wide-screen-element-warp container-warp'
                        : 'mobile-screen-element-warp',
                    id: F,
                    style: A,
                  },
                  n.createElement(
                    'div',
                    { className: 'element-title', style: B },
                    n.createElement(
                      f.Tooltip,
                      {
                        title: 'wideScreen' === D ? E.description : '',
                        placement: 'top',
                      },
                      n.createElement(
                        'span',
                        { className: 'title-text', title: E.title },
                        E.title,
                        E.showKey &&
                          n.createElement(
                            'span',
                            null,
                            '（',
                            (0, s.truncate)(i || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === D &&
                      E.description &&
                      n.createElement(
                        f.Tooltip,
                        { title: E.description, placement: 'top' },
                        n.createElement(M.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  n.createElement(
                    'div',
                    { className: 'content-item', style: y },
                    n.createElement(
                      'div',
                      { className: 'form-item-box' },
                      n.createElement(cu, {
                        style: { display: 'inline-block' },
                        rows: 4,
                        disabled: m,
                        required: p,
                        placeholder: E.placeholder || '请输入' + E.title,
                        defaultValue: null != d ? d : E.default,
                        onPressEnter: this.handleValueChange,
                        onBlur: this.handleValueChange,
                      }),
                    ),
                  ),
                );
              }),
              e
            );
          })(n.PureComponent),
        });
        var su = require('lodash/round'),
          Fu = __webpack_require__.n(su),
          Eu =
            (__webpack_require__(978),
            (function (u) {
              function e() {
                for (
                  var e, t = arguments.length, D = new Array(t), n = 0;
                  n < t;
                  n++
                )
                  D[n] = arguments[n];
                return (
                  ((e =
                    u.call.apply(u, [this].concat(D)) ||
                    this).handleValueChange = function (u) {
                    var t = e.props,
                      D = t.keyRoute,
                      n = t.jsonStore,
                      a = t.targetJsonSchema,
                      r = (n || {}).updateFormValueData;
                    a.readOnly ||
                      (null != u && u < a.minimum
                        ? f.message.warning(
                            '小于设定的最小数值' + a.minimum + '，请重新输入。',
                          )
                        : null != u && u > a.maximum
                          ? f.message.warning(
                              '超过设定的最大数值' +
                                a.maximum +
                                '，请重新输入。',
                            )
                          : null == r || r(D, u));
                  }),
                  (e.numberChange = function (u, t) {
                    var D = e.props.targetJsonSchema,
                      n = D.step,
                      a = void 0 === n ? 1 : n,
                      r = D.minimum,
                      o = void 0 === r ? 0 : r,
                      l = D.maximum,
                      i = void 0 === l ? 1e6 : l,
                      c = D.precision,
                      s = null != t ? t : 0,
                      F = function (u) {
                        var e,
                          t,
                          D = String(u).split('e'),
                          n = D[0],
                          a = D[1];
                        return Math.max(
                          0,
                          (null !==
                            (e =
                              null === (t = n.split('.')[1]) || void 0 === t
                                ? void 0
                                : t.length) && void 0 !== e
                            ? e
                            : 0) - Number(a || 0),
                        );
                      },
                      E = null != c ? c : Math.max(F(s), F(a)),
                      C = Fu()(s + ('plus' === u ? a : -a), E);
                    e.handleValueChange(Math.min(i, Math.max(o, C)));
                  }),
                  e
                );
              }
              D()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  L.x.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u,
                    e,
                    t,
                    D = this,
                    a = this.props,
                    r = a.schemaStore,
                    o = a.jsonStore,
                    l = (r || {}).pageScreen,
                    i = (o || {}).readField,
                    F =
                      void 0 === i
                        ? null == o
                          ? void 0
                          : o.getJSONDataByKeyRoute
                        : i,
                    E = this.props,
                    d = E.keyRoute,
                    m = E.jsonKey,
                    p = E.targetJsonSchema,
                    A = null == F ? void 0 : F(d),
                    B = void 0 === A ? p.default : A,
                    y = p.readOnly || !1,
                    h = p.isRequired || !1,
                    v = (0, C.y8)(p.type),
                    g = p.style ? (0, C.K8)((0, c.toJS)(p.style)) : {},
                    S = p.titleStyle
                      ? (0, C.K8)((0, c.toJS)(p.titleStyle))
                      : {},
                    b = p.contentStyle
                      ? (0, C.K8)((0, c.toJS)(p.contentStyle))
                      : {};
                  return n.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === l
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp ' +
                            (v ? 'two-col-element-warp' : ''),
                      style: g,
                    },
                    n.createElement(
                      'div',
                      { className: 'element-title', style: S },
                      n.createElement(
                        f.Tooltip,
                        {
                          title: 'wideScreen' === l ? p.description : '',
                          placement: 'top',
                        },
                        n.createElement(
                          'span',
                          { className: 'title-text', title: p.title },
                          p.title,
                          p.showKey &&
                            n.createElement(
                              'span',
                              null,
                              '（',
                              (0, s.truncate)(m || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === l &&
                        p.description &&
                        n.createElement(
                          f.Tooltip,
                          { title: p.description, placement: 'top' },
                          n.createElement(M.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    n.createElement(
                      'div',
                      { className: 'content-item', style: b },
                      n.createElement(
                        'div',
                        { className: 'form-item-box' },
                        n.createElement(
                          'div',
                          { className: 'input-number-wrap' },
                          n.createElement(
                            'button',
                            {
                              type: 'button',
                              disabled: y,
                              className: 'number-btn minus',
                              title: '减少一个步长',
                              onClick: function () {
                                D.numberChange('minus', B);
                              },
                            },
                            '-',
                          ),
                          n.createElement(f.InputNumber, {
                            id: 'inputNumber-' + d,
                            className: 'number-cont',
                            style: { display: 'inline-block' },
                            disabled: y,
                            required: h,
                            placeholder: p.placeholder || '请输入' + p.title,
                            min:
                              null !== (u = p.minimum) && void 0 !== u ? u : 0,
                            max:
                              null !== (e = p.maximum) && void 0 !== e
                                ? e
                                : 1e6,
                            step: null !== (t = p.step) && void 0 !== t ? t : 1,
                            precision: p.precision,
                            value: null != B ? B : null,
                            onChange: this.handleValueChange,
                          }),
                          n.createElement(
                            'button',
                            {
                              type: 'button',
                              disabled: y,
                              className: 'number-btn plus',
                              title: '增加一个步长',
                              onClick: function () {
                                D.numberChange('plus', B);
                              },
                            },
                            '+',
                          ),
                        ),
                      ),
                    ),
                  );
                }),
                e
              );
            })(n.PureComponent));
        j({ type: 'number', component: Eu });
        var Cu = require('@babel/runtime/helpers/objectWithoutPropertiesLoose'),
          du = __webpack_require__.n(Cu),
          mu = ['children', 'titleAction', 'fieldClassName'];
        function pu(u, t, D) {
          var n = e()({}, u);
          return (void 0 === D ? delete n[t] : (n[t] = D), n);
        }
        function Au(u) {
          var e,
            t = u.keyRoute,
            D = u.jsonStore,
            a = u.targetJsonSchema,
            r = D.readField || D.getJSONDataByKeyRoute,
            o = (0, s.getParentKeyRoute)(t),
            l = !!t && (0, s.editsParentStyle)(a) && !Array.isArray(r(o)),
            i = l ? o : t;
          function c(e) {
            a.readOnly ||
              (u.onChange ? u.onChange(e) : D.updateFormValueData(i, e));
          }
          function F(u) {
            var e, t;
            c(
              u(
                null !==
                  (e = null !== (t = r(i)) && void 0 !== t ? t : a.default) &&
                  void 0 !== e
                  ? e
                  : {},
              ),
            );
          }
          return (
            n.useEffect(
              function () {
                !l && t && L.x.call({ props: u }, t);
              },
              [D, t, a.type, l],
            ),
            {
              value: null !== (e = r(i)) && void 0 !== e ? e : a.default,
              save: c,
              update: F,
              patch: function (u, e) {
                F(function (t) {
                  return pu(t, u, e);
                });
              },
            }
          );
        }
        var Bu = (0, l.observer)(function (u) {
          var e = u.children,
            t = u.titleAction,
            D = u.fieldClassName,
            a = du()(u, mu),
            r = a.targetJsonSchema,
            o = a.schemaStore,
            l = a.nodeKey,
            i = a.jsonKey,
            c =
              'wideScreen' === o.pageScreen
                ? 'wide-screen-element-warp'
                : 'mobile-screen-element-warp';
          return n.createElement(
            'div',
            {
              id: l,
              style: (0, C.K8)(r.style),
              className: D ? c + ' ' + D : c,
            },
            n.createElement(
              'div',
              {
                className: t
                  ? 'element-title je-field-title-action'
                  : 'element-title',
                style: (0, C.K8)(r.titleStyle),
              },
              n.createElement(
                f.Tooltip,
                { title: r.description },
                n.createElement(
                  'span',
                  { className: 'title-text' },
                  r.title,
                  r.showKey && '（' + i + '）',
                ),
              ),
              t,
            ),
            n.createElement(
              'div',
              { className: 'content-item', style: (0, C.K8)(r.contentStyle) },
              e,
            ),
          );
        });
        j({
          type: 'slider',
          component: function (u) {
            var t = Au(u),
              D = t.value,
              a = t.save,
              r = u.targetJsonSchema,
              o = r.minimum,
              l = void 0 === o ? 0 : o,
              i = r.maximum,
              c = void 0 === i ? 100 : i,
              s = r.step,
              F = void 0 === s ? 1 : s,
              E = r.title,
              C = r.readOnly,
              d =
                Number.isFinite(l) &&
                Number.isFinite(c) &&
                c > l &&
                Number.isFinite(F) &&
                F > 0;
            return n.createElement(
              Bu,
              e()({}, u),
              d
                ? n.createElement(
                    'div',
                    {
                      style: { display: 'flex', alignItems: 'center', gap: 12 },
                    },
                    n.createElement(f.Slider, {
                      style: { flex: 1 },
                      min: l,
                      max: c,
                      step: F,
                      value: 'number' == typeof D ? D : l,
                      disabled: C,
                      ariaLabelForHandle: E,
                      onChange: a,
                    }),
                    n.createElement('output', null, null != D ? D : l),
                  )
                : n.createElement(
                    'span',
                    { role: 'alert' },
                    '最大值须大于最小值，步长须为正数。',
                  ),
            );
          },
        });
        var yu = require('rc-switch'),
          hu = __webpack_require__.n(yu);
        (j({
          type: 'boolean',
          component:
            (require('rc-switch/assets/index.css'),
            __webpack_require__(3431),
            (function (u) {
              function e(e) {
                var t;
                return (
                  ((t = u.call(this, e) || this).handleValueChange = function (
                    u,
                  ) {
                    var e = t.props,
                      D = e.keyRoute,
                      n = (e.jsonStore || {}).updateFormValueData;
                    n && D && n(D, u);
                  }),
                  (t.handleValueChange = t.handleValueChange.bind(t)),
                  t
                );
              }
              D()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  L.x.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u = this.props,
                    e = u.schemaStore,
                    t = u.jsonStore,
                    D = (e || {}).pageScreen,
                    a = (t || {}).readField,
                    r =
                      void 0 === a
                        ? null == t
                          ? void 0
                          : t.getJSONDataByKeyRoute
                        : a,
                    o = this.props,
                    l = o.keyRoute,
                    i = o.jsonKey,
                    F = o.nodeKey,
                    E = o.targetJsonSchema,
                    d = r && l && r(l),
                    m = (0, C.y8)(E.type),
                    p = E.style ? (0, C.K8)((0, c.toJS)(E.style)) : {},
                    A = E.titleStyle
                      ? (0, C.K8)((0, c.toJS)(E.titleStyle))
                      : {},
                    B = E.contentStyle
                      ? (0, C.K8)((0, c.toJS)(E.contentStyle))
                      : {};
                  return n.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === D
                          ? 'boolean-form-item wide-screen-element-warp'
                          : 'boolean-form-item mobile-screen-element-warp ' +
                            (m ? 'two-col-element-warp' : ''),
                      id: F,
                      style: p,
                    },
                    n.createElement(
                      'div',
                      { className: 'element-title', style: A },
                      n.createElement(
                        f.Tooltip,
                        {
                          title: 'wideScreen' === D ? E.description : '',
                          placement: 'top',
                        },
                        n.createElement(
                          'span',
                          { className: 'title-text', title: E.title },
                          E.title,
                          E.showKey &&
                            n.createElement(
                              'span',
                              null,
                              '（',
                              (0, s.truncate)(i || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === D &&
                        E.description &&
                        n.createElement(
                          f.Tooltip,
                          { title: E.description, placement: 'top' },
                          n.createElement(M.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    n.createElement(
                      'div',
                      { className: 'content-item', style: B },
                      n.createElement(
                        'div',
                        { className: 'form-item-box' },
                        n.createElement(hu(), {
                          style: { display: 'inline-block' },
                          defaultChecked: void 0 !== d ? d : E.default,
                          checkedChildren: 'true',
                          unCheckedChildren: 'false',
                          onChange: this.handleValueChange,
                          disabled: E.readOnly,
                        }),
                      ),
                    ),
                  );
                }),
                e
              );
            })(n.PureComponent)),
        }),
          __webpack_require__(8849));
        var fu = f.Select.Option;
        function vu(u, e) {
          var t =
            ('undefined' != typeof Symbol && u[Symbol.iterator]) ||
            u['@@iterator'];
          if (t) return (t = t.call(u)).next.bind(t);
          if (
            Array.isArray(u) ||
            (t = (function (u, e) {
              if (u) {
                if ('string' == typeof u) return gu(u, e);
                var t = {}.toString.call(u).slice(8, -1);
                return (
                  'Object' === t && u.constructor && (t = u.constructor.name),
                  'Map' === t || 'Set' === t
                    ? Array.from(u)
                    : 'Arguments' === t ||
                        /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                      ? gu(u, e)
                      : void 0
                );
              }
            })(u)) ||
            (e && u && 'number' == typeof u.length)
          ) {
            t && (u = t);
            var D = 0;
            return function () {
              return D >= u.length ? { done: !0 } : { done: !1, value: u[D++] };
            };
          }
          throw new TypeError(
            'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
          );
        }
        function gu(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, D = Array(e); t < e; t++) D[t] = u[t];
          return D;
        }
        function Su(u) {
          var e = u.headers,
            t = u.rows,
            D = u.selected,
            a = u.multiple,
            r = u.showSearch,
            o = u.title,
            l = u.onSelect,
            i = u.onCancel,
            c = n.useState(''),
            s = c[0],
            F = c[1],
            E = n.useRef(null),
            C = n.useRef(null),
            d = r ? s.trim().toLowerCase() : '',
            m = Array.from(t.values()).filter(function (u) {
              return (
                !d ||
                u.cells.some(function (u) {
                  return u.toLowerCase().includes(d);
                })
              );
            });
          function p(u) {
            var e, t;
            if (
              (null == u || u.focus({ preventScroll: !0 }),
              u instanceof HTMLTableRowElement)
            ) {
              var D = u.closest('.je-input-table-scroll');
              if (D) {
                var n = u.getBoundingClientRect(),
                  a = D.getBoundingClientRect(),
                  r =
                    a.top +
                    (null !==
                      (e =
                        null === (t = D.querySelector('thead')) || void 0 === t
                          ? void 0
                          : t.offsetHeight) && void 0 !== e
                      ? e
                      : 0);
                n.top < r
                  ? (D.scrollTop += n.top - r)
                  : n.bottom > a.bottom && (D.scrollTop += n.bottom - a.bottom);
              }
            }
          }
          return (
            n.useEffect(function () {
              var u, e, t, D;
              p(
                null !==
                  (u =
                    null !==
                      (e =
                        null === (t = E.current) || void 0 === t
                          ? void 0
                          : t.querySelector(
                              'input, tr[aria-selected="true"]',
                            )) && void 0 !== e
                      ? e
                      : null === (D = C.current) || void 0 === D
                        ? void 0
                        : D.rows[0]) && void 0 !== u
                  ? u
                  : E.current,
              );
            }, []),
            n.createElement(
              'div',
              {
                className: 'je-input-table-panel',
                role: 'dialog',
                'aria-label': o,
                ref: E,
                tabIndex: -1,
                onKeyDown: function (u) {
                  var e;
                  if (
                    !u.nativeEvent.isComposing &&
                    229 !== u.nativeEvent.keyCode
                  ) {
                    var t = u.target.closest('tr'),
                      D =
                        null !== (e = null == t ? void 0 : t.sectionRowIndex) &&
                        void 0 !== e
                          ? e
                          : -1;
                    if ('Tab' !== u.key) {
                      if ('Escape' === u.key) i();
                      else if ('Enter' === u.key && m.length)
                        l(m[Math.max(D, 0)]);
                      else {
                        if ('ArrowDown' !== u.key && 'ArrowUp' !== u.key)
                          return;
                        var n,
                          a =
                            'ArrowDown' === u.key
                              ? D + 1
                              : D < 0
                                ? m.length - 1
                                : D - 1;
                        p(
                          null === (n = C.current) || void 0 === n
                            ? void 0
                            : n.rows[Math.max(0, Math.min(a, m.length - 1))],
                        );
                      }
                      (u.preventDefault(), u.stopPropagation());
                    } else i();
                  }
                },
              },
              r &&
                n.createElement(f.Input, {
                  className: 'je-input-table-search',
                  variant: 'borderless',
                  prefix: n.createElement(M.SearchOutlined, null),
                  'aria-label': '搜索选项',
                  placeholder: '搜索选项',
                  value: s,
                  onChange: function (u) {
                    return F(u.target.value);
                  },
                }),
              n.createElement(
                'div',
                { className: 'je-input-table-scroll' },
                n.createElement(
                  'table',
                  { role: 'grid', 'aria-label': o, 'aria-multiselectable': a },
                  n.createElement(
                    'thead',
                    null,
                    n.createElement(
                      'tr',
                      null,
                      e.map(function (u, e) {
                        return n.createElement(
                          'th',
                          { key: e, scope: 'col' },
                          u,
                        );
                      }),
                    ),
                  ),
                  n.createElement(
                    'tbody',
                    { ref: C },
                    m.map(function (u) {
                      return n.createElement(
                        'tr',
                        {
                          key: JSON.stringify(u.key),
                          'aria-selected': D.has(u.key),
                          tabIndex: -1,
                          onClick: function () {
                            return l(u);
                          },
                        },
                        u.cells.map(function (e, t) {
                          return n.createElement(
                            'td',
                            { key: t },
                            e,
                            t === u.cells.length - 1 &&
                              D.has(u.key) &&
                              n.createElement(M.CheckOutlined, {
                                className: 'je-input-table-check',
                                'aria-hidden': 'true',
                              }),
                          );
                        }),
                      );
                    }),
                  ),
                ),
                !m.length &&
                  n.createElement(
                    'div',
                    { role: 'status' },
                    d ? '无匹配选项' : '暂无选项',
                  ),
              ),
            )
          );
        }
        (j({
          type: 'select',
          component: (function (u) {
            function e(e) {
              var t;
              return (
                ((t = u.call(this, e) || this).optionValue = {}),
                (t.handleValueChange = function (u, e) {
                  var D = t.props,
                    n = D.keyRoute,
                    a = D.jsonStore,
                    r = D.targetJsonSchema,
                    o = (a || {}).updateFormValueData,
                    l = u,
                    i = r.withLabel;
                  if ((0, s.isArray)(u)) {
                    var c = [];
                    (u.forEach(function (u, D) {
                      var n,
                        a = u;
                      (0, s.isObject)(a) &&
                        (a = JSON.stringify(u)).replaceAll(' ', '');
                      var r =
                        null !== (n = t.optionValue[a]) && void 0 !== n ? n : u;
                      (i &&
                        e &&
                        (0, s.isArray)(e) &&
                        (r = { value: r, label: e[D].children || e[D].label }),
                        c.push(r));
                    }),
                      (l = c));
                  } else {
                    var F;
                    ((l =
                      null !== (F = t.optionValue[u]) && void 0 !== F ? F : u),
                      i &&
                        e &&
                        (l = { value: l, label: e.children || e.label }));
                  }
                  o && n && o(n, l);
                }),
                (t.handleValueChange = t.handleValueChange.bind(t)),
                t
              );
            }
            D()(e, u);
            var t = e.prototype;
            return (
              (t.componentWillMount = function () {
                L.x.call(this);
              }),
              (t.componentWillReceiveProps = function (u) {
                u.keyRoute !== this.props.keyRoute &&
                  L.x.call(this, u.keyRoute);
              }),
              (t.render = function () {
                var u,
                  e,
                  t,
                  D = this.props,
                  a = D.schemaStore,
                  r = D.jsonStore,
                  o = (a || {}).pageScreen,
                  l = (r || {}).getJSONDataByKeyRoute,
                  i = this.props,
                  F = i.nodeKey,
                  E = i.jsonKey,
                  d = i.keyRoute,
                  m = i.targetJsonSchema,
                  p = m.readOnly || !1,
                  A = l(d),
                  B = m.options,
                  y = (0, C.y8)(m.type),
                  h = (0, C.or)((0, c.toJS)(B));
                if (
                  ((B = h.options),
                  (this.optionValue = h.optionValue),
                  (0, s.isArray)(A))
                ) {
                  var v = [];
                  (A.forEach(function (u) {
                    var e = u;
                    ((0, s.isObject)(e) && (e = JSON.stringify(u)), v.push(e));
                  }),
                    (A = v));
                }
                var g = null != A ? A : m.default;
                (0, s.isObject)(g) && (g = JSON.stringify(g));
                var S = m.style ? (0, C.K8)((0, c.toJS)(m.style)) : {},
                  b = m.titleStyle ? (0, C.K8)((0, c.toJS)(m.titleStyle)) : {},
                  _ = m.contentStyle
                    ? (0, C.K8)((0, c.toJS)(m.contentStyle))
                    : {};
                return n.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === o
                        ? 'wide-screen-element-warp'
                        : 'mobile-screen-element-warp ' +
                          (y ? 'two-col-element-warp' : ''),
                    id: F,
                    style: S,
                  },
                  n.createElement(
                    'div',
                    { className: 'element-title', style: b },
                    n.createElement(
                      f.Tooltip,
                      {
                        title: 'wideScreen' === o ? m.description : '',
                        placement: 'top',
                      },
                      n.createElement(
                        'span',
                        { className: 'title-text', title: m.title },
                        m.title,
                        m.showKey &&
                          n.createElement(
                            'span',
                            null,
                            '（',
                            (0, s.truncate)(E || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === o &&
                      m.description &&
                      n.createElement(
                        f.Tooltip,
                        { title: m.description, placement: 'top' },
                        n.createElement(M.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  n.createElement(
                    'div',
                    { className: 'content-item', style: _ },
                    n.createElement(
                      'div',
                      { className: 'form-item-box select-box' },
                      n.createElement(
                        f.Select,
                        {
                          showSearch:
                            null === (u = m.showSearch) || void 0 === u || u,
                          mode: m.multiple ? 'multiple' : void 0,
                          defaultActiveFirstOption:
                            null !== (e = m.defaultActiveFirstOption) &&
                            void 0 !== e &&
                            e,
                          style: { display: 'inline-block', minWidth: '120px' },
                          onChange: this.handleValueChange,
                          defaultValue: g,
                          disabled: p,
                          allowClear:
                            null === (t = m.allowClear) || void 0 === t || t,
                        },
                        B &&
                          B.length > 0 &&
                          B.map(function (u, e) {
                            var t = u.label || u.name,
                              D = F + '-select-' + t;
                            return n.createElement(
                              fu,
                              { value: u.value, key: D },
                              t,
                            );
                          }),
                      ),
                    ),
                  ),
                );
              }),
              e
            );
          })(n.PureComponent),
        }),
          __webpack_require__(6689),
          j({
            type: 'input-table',
            component: function (u) {
              for (
                var t,
                  D = Au(u),
                  a = D.value,
                  r = D.save,
                  o = u.targetJsonSchema,
                  l = (function (u) {
                    var t = u.columns,
                      D = u.options,
                      n = void 0 === D ? [] : D,
                      a = [],
                      r = new Map(),
                      o = { headers: a, rows: r, error: '' };
                    if (
                      !Array.isArray(t) ||
                      !t.length ||
                      t.some(function (u) {
                        return (
                          'string' != typeof (null == u ? void 0 : u.name) ||
                          !u.name
                        );
                      })
                    )
                      return e()({}, o, {
                        error: '请配置展示列，并为每列填写字段名 name。',
                      });
                    for (var l, i = vu(t); !(l = i()).done;) {
                      var c,
                        F = l.value;
                      a.push(
                        String(
                          null !== (c = F.label) && void 0 !== c ? c : F.name,
                        ),
                      );
                    }
                    if (!Array.isArray(n))
                      return e()({}, o, { error: '候选行须为对象数组。' });
                    for (
                      var E,
                        C,
                        d = function () {
                          var u = C.value,
                            D = u[0],
                            n = u[1];
                          if (!n || 'object' != typeof n || Array.isArray(n))
                            return {
                              v: e()({}, o, {
                                error: '第 ' + (D + 1) + ' 个候选行须为对象。',
                              }),
                            };
                          var a = (0, s.getInputTableKey)(n);
                          return void 0 === a
                            ? {
                                v: e()({}, o, {
                                  error:
                                    '第 ' +
                                    (D + 1) +
                                    ' 行须提供 key、value 或 label 作为标识。',
                                }),
                              }
                            : r.has(a)
                              ? {
                                  v: e()({}, o, {
                                    error:
                                      '第 ' +
                                      (D + 1) +
                                      ' 行的标识重复：' +
                                      JSON.stringify(a) +
                                      '。',
                                  }),
                                }
                              : void r.set(a, {
                                  key: a,
                                  option: n,
                                  cells: t.map(function (u) {
                                    var e;
                                    return String(
                                      null !== (e = n[u.name]) && void 0 !== e
                                        ? e
                                        : '',
                                    );
                                  }),
                                });
                        },
                        m = vu(n.entries());
                      !(C = m()).done;
                    )
                      if ((E = d())) return E.v;
                    return o;
                  })(o),
                  i = l.headers,
                  c = l.rows,
                  F = l.error,
                  C = n.useState(!1),
                  d = C[0],
                  m = C[1],
                  p = n.useRef(null),
                  A = n.useState(),
                  B = A[0],
                  y = A[1],
                  h = !0 === o.multiple,
                  v = Array.isArray(a) ? a : a ? [a] : [],
                  g = new Set(),
                  S = [],
                  b = vu(v);
                !(t = b()).done;
              ) {
                var _,
                  w,
                  x = t.value,
                  N = (0, s.getInputTableKey)(x);
                if (void 0 !== N) {
                  g.add(N);
                  var O =
                      null !==
                        (_ =
                          null === (w = c.get(N)) || void 0 === w
                            ? void 0
                            : w.option) && void 0 !== _
                        ? _
                        : x,
                    j = [O.label, O.value, O.key].find(function (u) {
                      return null != u && '' !== u;
                    });
                  S.push(String(j));
                }
              }
              var k = g.size > 0,
                R = k && !1 !== o.allowClear && !o.readOnly,
                K = o.title || u.jsonKey || '表格选择',
                P = k ? S.join('、') : o.placeholder || '请选择',
                J = Boolean(o.readOnly || F);
              function T() {
                var u;
                (m(!1),
                  null === (u = p.current) ||
                    void 0 === u ||
                    u.focus({ preventScroll: !0 }));
              }
              return (
                n.useLayoutEffect(
                  function () {
                    var u = p.current;
                    if (d && u) {
                      var e = function () {
                        return y(u.getBoundingClientRect().width);
                      };
                      if ((e(), 'undefined' != typeof ResizeObserver)) {
                        var t = new ResizeObserver(e);
                        return (
                          t.observe(u),
                          function () {
                            return t.disconnect();
                          }
                        );
                      }
                    }
                  },
                  [d],
                ),
                n.useEffect(
                  function () {
                    J && m(!1);
                  },
                  [J],
                ),
                n.createElement(
                  Bu,
                  e()({}, u, {
                    fieldClassName:
                      'wideScreen' === u.schemaStore.pageScreen
                        ? 'je-input-table-field'
                        : 'je-input-table-field two-col-element-warp',
                  }),
                  n.createElement(
                    'div',
                    {
                      className: R
                        ? 'je-input-table je-input-table-can-clear'
                        : 'je-input-table',
                    },
                    n.createElement(
                      f.Popover,
                      {
                        rootClassName: 'je-input-table-popup',
                        overlayStyle: { width: B },
                        trigger: 'click',
                        placement: 'bottomLeft',
                        arrow: !1,
                        fresh: !0,
                        open: d && !J,
                        onOpenChange: function (u) {
                          return m(u && !J);
                        },
                        content: n.createElement(
                          n.Fragment,
                          null,
                          d &&
                            !J &&
                            n.createElement(Su, {
                              headers: i,
                              rows: c,
                              selected: g,
                              multiple: h,
                              title: K,
                              showSearch: !1 !== o.showSearch,
                              onSelect: function (u) {
                                if (h) {
                                  var e = g.has(u.key)
                                    ? v.filter(function (e) {
                                        return (
                                          (0, s.getInputTableKey)(e) !== u.key
                                        );
                                      })
                                    : [].concat(v.slice(), [u.option]);
                                  r((0, s.objClone)(e));
                                } else
                                  (E()(a, u.option) ||
                                    r((0, s.objClone)(u.option)),
                                    T());
                              },
                              onCancel: T,
                            }),
                        ),
                      },
                      n.createElement(
                        'button',
                        {
                          type: 'button',
                          className: 'je-input-table-trigger',
                          ref: p,
                          disabled: J,
                          'aria-label': K + '：' + P,
                          title: k ? P : void 0,
                          'aria-haspopup': 'dialog',
                          'aria-expanded': d && !J,
                        },
                        n.createElement(
                          'span',
                          {
                            className: k
                              ? 'je-input-table-value'
                              : 'je-input-table-placeholder',
                          },
                          P,
                        ),
                        n.createElement(M.DownOutlined, {
                          className: 'je-input-table-arrow',
                          'aria-hidden': 'true',
                        }),
                      ),
                    ),
                    R &&
                      n.createElement(
                        'button',
                        {
                          type: 'button',
                          className: 'je-input-table-clear',
                          'aria-label': '清空' + K,
                          onClick: function () {
                            (r(h ? [] : ''), T());
                          },
                        },
                        n.createElement(M.CloseCircleFilled, {
                          'aria-hidden': 'true',
                        }),
                      ),
                  ),
                  F &&
                    n.createElement(
                      'div',
                      { role: 'alert', className: 'je-input-table-error' },
                      F,
                    ),
                )
              );
            },
          }),
          __webpack_require__(2153),
          j({
            type: 'cascader',
            component: (function (u) {
              function e(e) {
                var t;
                return (
                  ((t = u.call(this, e) || this).handleValueChange = function (
                    u,
                  ) {
                    var e = t.props,
                      D = e.keyRoute,
                      n = (e.jsonStore || {}).updateFormValueData;
                    n && D && n(D, u);
                  }),
                  (t.handleValueChange = t.handleValueChange.bind(t)),
                  t
                );
              }
              D()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  L.x.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u,
                    e,
                    t,
                    D = this.props,
                    a = D.schemaStore,
                    r = D.jsonStore,
                    o = (a || {}).pageScreen,
                    l = (r || {}).getJSONDataByKeyRoute,
                    i = this.props,
                    F = i.nodeKey,
                    E = i.jsonKey,
                    d = i.keyRoute,
                    m = i.targetJsonSchema,
                    p = l && d && l(d),
                    A = m.options || [],
                    B = (0, C.y8)(m.type),
                    y =
                      (m.readOnly,
                      m.style ? (0, C.K8)((0, c.toJS)(m.style)) : {}),
                    h = m.titleStyle
                      ? (0, C.K8)((0, c.toJS)(m.titleStyle))
                      : {},
                    v = m.contentStyle
                      ? (0, C.K8)((0, c.toJS)(m.contentStyle))
                      : {};
                  return n.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === o
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp ' +
                            (B ? 'two-col-element-warp' : ''),
                      id: F,
                      style: y,
                    },
                    n.createElement(
                      'div',
                      { className: 'element-title', style: h },
                      n.createElement(
                        f.Tooltip,
                        {
                          title: 'wideScreen' === o ? m.description : '',
                          placement: 'top',
                        },
                        n.createElement(
                          'span',
                          { className: 'title-text', title: m.title },
                          m.title,
                          m.showKey &&
                            n.createElement(
                              'span',
                              null,
                              '（',
                              (0, s.truncate)(E || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === o &&
                        m.description &&
                        n.createElement(
                          f.Tooltip,
                          { title: m.description, placement: 'top' },
                          n.createElement(M.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    n.createElement(
                      'div',
                      { className: 'content-item', style: v },
                      n.createElement(
                        'div',
                        { className: 'form-item-box select-box' },
                        n.createElement(f.Cascader, {
                          showSearch:
                            null === (u = m.showSearch) || void 0 === u || u,
                          style: { display: 'inline-block', minWidth: '120px' },
                          options: A,
                          onChange: this.handleValueChange,
                          defaultValue: null != p ? p : m.default,
                          disabled: m.readOnly,
                          allowClear:
                            null === (e = m.allowClear) || void 0 === e || e,
                          multiple:
                            null !== (t = m.multiple) && void 0 !== t && t,
                        }),
                      ),
                    ),
                  );
                }),
                e
              );
            })(n.PureComponent),
          }),
          j({
            type: 'input-image',
            component: (function (u) {
              function t(e) {
                var t;
                return (
                  ((t = u.call(this, e) || this).handleImageChange = function (
                    u,
                  ) {
                    var e = t.props,
                      D = e.keyRoute,
                      n = (e.jsonStore || {}).updateFormValueData;
                    if ('uploading' !== u.file.status) {
                      if ('done' === u.file.status) {
                        var a = u.file.response || {};
                        a.url && n && D && n(D, a.url);
                      } else
                        'error' === u.file.status &&
                          f.message.error(u.file.name + ' 图片上传失败。');
                      t.setState({ loading: !1 });
                    } else t.setState({ loading: !0 });
                  }),
                  (t.handleDeleteChange = function () {
                    var u = t.props,
                      e = u.keyRoute,
                      D = (u.jsonStore || {}).updateFormValueData;
                    D && e && D(e, '');
                  }),
                  (t.state = { loading: !1 }),
                  (t.handleImageChange = t.handleImageChange.bind(t)),
                  (t.handleDeleteChange = t.handleDeleteChange.bind(t)),
                  t
                );
              }
              D()(t, u);
              var a = t.prototype;
              return (
                (a.componentWillMount = function () {
                  L.x.call(this);
                }),
                (a.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, u.keyRoute);
                }),
                (a.render = function () {
                  var u,
                    t = this.props,
                    D = t.schemaStore,
                    a = t.jsonStore,
                    r = (D || {}).pageScreen,
                    o = a || {},
                    l = o.getJSONDataByKeyRoute,
                    i = o.options,
                    F = this.props,
                    E = F.nodeKey,
                    d = F.jsonKey,
                    m = F.keyRoute,
                    p = F.targetJsonSchema,
                    A = i || {},
                    B = this.state.loading,
                    y = m && l(m),
                    h = p.readOnly || !1,
                    v = [];
                  y && (0, s.isArray)(y)
                    ? (v = y)
                    : y && (0, s.isString)(y) && v.push(y);
                  var g = {
                      name: 'file',
                      action: p.uploadAction || A.uploadAction,
                      accept: p.accept || A.uploadAccept || '.jpeg,.jpg,.png',
                      maxCount: (p.multiple && p.maxCount) || 1,
                      defaultFileList: v,
                      listType:
                        null !== (u = p.listType) && void 0 !== u
                          ? u
                          : 'picture-card',
                      withCredentials: !0,
                      method: p.uploadMethod || A.uploadMethod || 'POST',
                      headers: {},
                      onChange: this.handleImageChange,
                      onRemove: this.handleDeleteChange,
                    },
                    S = p.style ? (0, C.K8)((0, c.toJS)(p.style)) : {},
                    b = p.titleStyle
                      ? (0, C.K8)((0, c.toJS)(p.titleStyle))
                      : {},
                    _ = p.contentStyle
                      ? (0, C.K8)((0, c.toJS)(p.contentStyle))
                      : {};
                  return n.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === r
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: E,
                      style: S,
                    },
                    n.createElement(
                      'div',
                      { className: 'element-title', style: b },
                      n.createElement(
                        f.Tooltip,
                        {
                          title: 'wideScreen' === r ? p.description : '',
                          placement: 'top',
                        },
                        n.createElement(
                          'span',
                          { className: 'title-text', title: p.title },
                          p.title,
                          p.showKey &&
                            n.createElement(
                              'span',
                              null,
                              '（',
                              (0, s.truncate)(d || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === r &&
                        p.description &&
                        n.createElement(
                          f.Tooltip,
                          { title: p.description, placement: 'top' },
                          n.createElement(M.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    n.createElement(
                      'div',
                      { className: 'content-item', style: _ },
                      n.createElement(
                        'div',
                        { className: 'form-item-box' },
                        n.createElement(
                          f.Upload,
                          e()({}, g, { disabled: h }),
                          n.createElement(
                            'button',
                            {
                              style: {
                                border: 0,
                                background: 'none',
                                cursor: 'pointer',
                              },
                              type: 'button',
                            },
                            B
                              ? n.createElement(M.LoadingOutlined, null)
                              : n.createElement(M.PlusOutlined, null),
                            n.createElement(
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
                t
              );
            })(n.PureComponent),
          }));
        var bu = __webpack_require__(4716),
          _u = __webpack_require__.n(bu),
          wu = {
            'date-time': 'YYYY-MM-DD HH:mm',
            date: 'YYYY-MM-DD',
            time: 'HH:mm',
          },
          xu = (function (u) {
            function e(e) {
              var t;
              return (
                ((t = u.call(this, e) || this).handleValueChange = function (
                  u,
                  e,
                ) {
                  var D = t.props,
                    n = D.keyRoute,
                    a = (D.jsonStore || {}).updateFormValueData;
                  a && n && a(n, e);
                }),
                (t.handleValueChange = t.handleValueChange.bind(t)),
                t
              );
            }
            D()(e, u);
            var t = e.prototype;
            return (
              (t.componentWillMount = function () {
                L.x.call(this);
              }),
              (t.componentWillReceiveProps = function (u) {
                u.keyRoute !== this.props.keyRoute &&
                  L.x.call(this, u.keyRoute);
              }),
              (t.render = function () {
                var u = this.props,
                  e = u.schemaStore,
                  t = u.jsonStore,
                  D = (e || {}).pageScreen,
                  a = (t || {}).readField,
                  r =
                    void 0 === a
                      ? null == t
                        ? void 0
                        : t.getJSONDataByKeyRoute
                      : a,
                  o = this.props,
                  l = o.keyRoute,
                  i = o.jsonKey,
                  F = o.nodeKey,
                  E = o.targetJsonSchema,
                  d = E.type,
                  m = E.readOnly || !1,
                  p = E.isRequired || !1,
                  A = wu[d] || wu[0],
                  B = r && l && r(l),
                  y = null != B ? B : E.default,
                  h = (0, C.y8)(d),
                  v = E.style ? (0, C.K8)((0, c.toJS)(E.style)) : {},
                  g = E.titleStyle ? (0, C.K8)((0, c.toJS)(E.titleStyle)) : {},
                  S = E.contentStyle
                    ? (0, C.K8)((0, c.toJS)(E.contentStyle))
                    : {};
                return n.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === D
                        ? 'wide-screen-element-warp'
                        : 'mobile-screen-element-warp ' +
                          (h ? 'two-col-element-warp' : ''),
                    id: F,
                    style: v,
                  },
                  n.createElement(
                    'div',
                    { className: 'element-title', style: g },
                    n.createElement(
                      f.Tooltip,
                      {
                        title: 'wideScreen' === D ? E.description : '',
                        placement: 'top',
                      },
                      n.createElement(
                        'span',
                        { className: 'title-text', title: E.title },
                        E.title,
                        E.showKey &&
                          n.createElement(
                            'span',
                            null,
                            '（',
                            (0, s.truncate)(i || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === D &&
                      E.description &&
                      n.createElement(
                        f.Tooltip,
                        { title: E.description, placement: 'top' },
                        n.createElement(M.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  n.createElement(
                    'div',
                    { className: 'content-item', style: S },
                    n.createElement(
                      'div',
                      { className: 'form-item-box' },
                      n.createElement(f.DatePicker, {
                        style: { display: 'inline-block' },
                        disabled: m,
                        required: p,
                        showTime: 'date-time' === d,
                        format: A,
                        placeholder: E.placeholder || '请输入' + E.title,
                        defaultValue: y && _u()(y, A),
                        onChange: this.handleValueChange,
                      }),
                    ),
                  ),
                );
              }),
              e
            );
          })(n.PureComponent);
        (j({ type: 'date', component: xu }),
          j({ type: 'date-time', component: xu }));
        var Nu = require('dayjs'),
          Ou = __webpack_require__.n(Nu),
          ju = require('dayjs/plugin/customParseFormat.js'),
          ku = __webpack_require__.n(ju);
        Ou().extend(ku());
        var Ru = {
          date: 'YYYY-MM-DD',
          'date-time': 'YYYY-MM-DD HH:mm',
          time: 'HH:mm',
        };
        (j({
          type: 'date-range',
          component: function (u) {
            var t = Au(u),
              D = t.value,
              a = t.update,
              r = u.targetJsonSchema,
              o = r.timeType,
              l = r.startKey,
              i = void 0 === l ? 'rangeStart' : l,
              c = r.endKey,
              s = void 0 === c ? 'rangeEnd' : c,
              F = r.readOnly,
              E = 'time' === o || 'date-time' === o ? o : 'date',
              C = Ru[E];
            function d(u) {
              var e = Ou()(null == D ? void 0 : D[u], C, !0);
              return e.isValid() ? e : null;
            }
            var m = {
              value: [d(i), d(s)],
              format: C,
              disabled: Boolean(F || !i || !s || i === s),
              onChange: function (u, t) {
                var D = t[0],
                  n = t[1];
                return a(function (u) {
                  var t;
                  return e()({}, u, (((t = {})[i] = D), (t[s] = n), t));
                });
              },
            };
            return n.createElement(
              Bu,
              e()({}, u),
              'time' === E
                ? n.createElement(f.TimePicker.RangePicker, e()({}, m))
                : n.createElement(
                    f.DatePicker.RangePicker,
                    e()({}, m, {
                      showTime: 'date-time' === E && { format: 'HH:mm' },
                    }),
                  ),
            );
          },
        }),
          j({
            type: 'time',
            component: (function (u) {
              function e(e) {
                var t;
                return (
                  ((t = u.call(this, e) || this).handleValueChange = function (
                    u,
                    e,
                  ) {
                    var D = t.props,
                      n = D.keyRoute,
                      a = (D.jsonStore || {}).updateFormValueData;
                    a && n && a(n, e);
                  }),
                  (t.handleValueChange = t.handleValueChange.bind(t)),
                  t
                );
              }
              D()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  L.x.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u = this.props,
                    e = u.schemaStore,
                    t = u.jsonStore,
                    D = (e || {}).pageScreen,
                    a = (t || {}).readField,
                    r =
                      void 0 === a
                        ? null == t
                          ? void 0
                          : t.getJSONDataByKeyRoute
                        : a,
                    o = this.props,
                    l = o.nodeKey,
                    i = o.jsonKey,
                    F = o.keyRoute,
                    E = o.targetJsonSchema,
                    d = r && F && r(F),
                    m = null != d ? d : E.default,
                    p = E.readOnly || !1,
                    A = E.isRequired || !1,
                    B = (0, C.y8)(E.type),
                    y = E.style ? (0, C.K8)((0, c.toJS)(E.style)) : {},
                    h = E.titleStyle
                      ? (0, C.K8)((0, c.toJS)(E.titleStyle))
                      : {},
                    v = E.contentStyle
                      ? (0, C.K8)((0, c.toJS)(E.contentStyle))
                      : {};
                  return n.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === D
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp ' +
                            (B ? 'two-col-element-warp' : ''),
                      id: l,
                      style: y,
                    },
                    n.createElement(
                      'div',
                      { className: 'element-title', style: h },
                      n.createElement(
                        f.Tooltip,
                        {
                          title: 'wideScreen' === D ? E.description : '',
                          placement: 'top',
                        },
                        n.createElement(
                          'span',
                          { className: 'title-text', title: E.title },
                          E.title,
                          E.showKey &&
                            n.createElement(
                              'span',
                              null,
                              '（',
                              (0, s.truncate)(i || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === D &&
                        E.description &&
                        n.createElement(
                          f.Tooltip,
                          { title: E.description, placement: 'top' },
                          n.createElement(M.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    n.createElement(
                      'div',
                      { className: 'content-item', style: v },
                      n.createElement(
                        'div',
                        { className: 'form-item-box' },
                        n.createElement(f.TimePicker, {
                          style: { display: 'inline-block' },
                          disabled: p,
                          required: A,
                          placeholder: E.placeholder || '请输入' + E.title,
                          defaultValue: m && _u()(m, 'HH:mm'),
                          onChange: this.handleValueChange,
                        }),
                      ),
                    ),
                  );
                }),
                e
              );
            })(n.PureComponent),
          }),
          j({
            type: 'url',
            component: (function (u) {
              function e(e) {
                var t;
                return (
                  ((t = u.call(this, e) || this).handleValueChange = function (
                    u,
                  ) {
                    var e = t.props,
                      D = e.keyRoute,
                      n = (e.jsonStore || {}).updateFormValueData,
                      a = u.target.value;
                    n && D && n(D, a);
                  }),
                  (t.handleValueChange = t.handleValueChange.bind(t)),
                  t
                );
              }
              D()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  L.x.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u = this.props,
                    e = u.schemaStore,
                    t = u.jsonStore,
                    D = (e || {}).pageScreen,
                    a = (t || {}).readField,
                    r =
                      void 0 === a
                        ? null == t
                          ? void 0
                          : t.getJSONDataByKeyRoute
                        : a,
                    o = this.props,
                    l = o.keyRoute,
                    i = o.jsonKey,
                    F = o.nodeKey,
                    E = o.targetJsonSchema,
                    d = r && l && r(l),
                    m = E.readOnly || !1,
                    p = E.isRequired || !1,
                    A = E.style ? (0, C.K8)((0, c.toJS)(E.style)) : {},
                    B = E.titleStyle
                      ? (0, C.K8)((0, c.toJS)(E.titleStyle))
                      : {},
                    y = E.contentStyle
                      ? (0, C.K8)((0, c.toJS)(E.contentStyle))
                      : {};
                  return n.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === D
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: F,
                      style: A,
                    },
                    n.createElement(
                      'div',
                      { className: 'element-title', style: B },
                      n.createElement(
                        f.Tooltip,
                        {
                          title: 'wideScreen' === D ? E.description : '',
                          placement: 'top',
                        },
                        n.createElement(
                          'span',
                          { className: 'title-text', title: E.title },
                          E.title,
                          E.showKey &&
                            n.createElement(
                              'span',
                              null,
                              '（',
                              (0, s.truncate)(i || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === D &&
                        E.description &&
                        n.createElement(
                          f.Tooltip,
                          { title: E.description, placement: 'top' },
                          n.createElement(M.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    n.createElement(
                      'div',
                      { className: 'content-item', style: y },
                      n.createElement(
                        'div',
                        { className: 'form-item-box' },
                        n.createElement(f.Input, {
                          style: { display: 'inline-block' },
                          disabled: m,
                          required: p,
                          placeholder: E.placeholder || '请输入' + E.title,
                          defaultValue: null != d ? d : E.default,
                          onPressEnter: this.handleValueChange,
                          onBlur: this.handleValueChange,
                        }),
                      ),
                    ),
                  );
                }),
                e
              );
            })(n.PureComponent),
          }),
          __webpack_require__(1417));
        var Mu = ['key', 'name'],
          Ku = ['key', 'name'],
          Pu = f.Tabs.TabPane;
        (j({
          type: 'api',
          component: (function (u) {
            function t(e) {
              var t;
              return (
                ((t = u.call(this, e) || this).form = void 0),
                (t.showModal = function () {
                  t.setState({ visible: !0 });
                }),
                (t.handleOk = function () {
                  t.form.validateFields().then(function (u) {
                    var e = t.props,
                      D = e.keyRoute,
                      n = e.jsonStore;
                    if (u.headers && Array.isArray(u.headers)) {
                      var a = {};
                      (u.headers.forEach(function (u) {
                        u.key && (a[u.key] = u.value || '');
                      }),
                        (u.headers = a));
                    } else if ('string' == typeof u.headers)
                      try {
                        u.headers = JSON.parse(u.headers || '{}');
                      } catch (e) {
                        u.headers = {};
                      }
                    if (u.data && Array.isArray(u.data)) {
                      var r = {};
                      (u.data.forEach(function (u) {
                        if (u.key)
                          try {
                            r[u.key] = JSON.parse(u.value);
                          } catch (e) {
                            r[u.key] = u.value;
                          }
                      }),
                        (u.data = r));
                    } else if ('string' == typeof u.data)
                      try {
                        u.data = JSON.parse(u.data || '{}');
                      } catch (e) {
                        u.data = {};
                      }
                    (u.cache ? (u.cache = u.cacheTime || 3e3) : delete u.cache,
                      delete u.cacheTime,
                      u.headers &&
                        0 === Object.keys(u.headers).length &&
                        delete u.headers,
                      u.data &&
                        0 === Object.keys(u.data).length &&
                        delete u.data,
                      t.props.onChange
                        ? t.props.onChange(u)
                        : n.updateFormValueData(D, u),
                      t.setState({ visible: !1 }));
                  });
                }),
                (t.handleCancel = function () {
                  t.setState({ visible: !1 });
                }),
                (t.showModal = t.showModal.bind(t)),
                (t.handleOk = t.handleOk.bind(t)),
                (t.handleCancel = t.handleCancel.bind(t)),
                t
              );
            }
            return (
              D()(t, u),
              (t.prototype.render = function () {
                var u,
                  t,
                  D,
                  n,
                  r = this,
                  o = this.props,
                  l = o.schemaStore,
                  i = o.jsonStore,
                  s = (l || {}).pageScreen,
                  F = this.props,
                  E = F.keyRoute,
                  d = F.targetJsonSchema,
                  m = F.nodeKey,
                  p = (this.state || {}).visible;
                if (!d) return null;
                var A,
                  B,
                  y =
                    (E && i
                      ? null === (u = i.getJSONDataByKeyRoute) || void 0 === u
                        ? void 0
                        : u.call(i, E)
                      : {}) || {},
                  h = d.properties || {},
                  v = h.url || {},
                  g = h.method || {},
                  S = h.headers || {},
                  b = h.data || {},
                  _ = h.dataType || {},
                  w = h.cache || {},
                  x = h.cacheTime || {},
                  N = d.style ? (0, C.K8)((0, c.toJS)(d.style)) : {},
                  O = d.titleStyle ? (0, C.K8)((0, c.toJS)(d.titleStyle)) : {},
                  j = d.contentStyle
                    ? (0, C.K8)((0, c.toJS)(d.contentStyle))
                    : {},
                  k =
                    (null === (t = y.method) || void 0 === t
                      ? void 0
                      : t.toUpperCase()) || 'GET',
                  R = ('GET' !== k ? k + ': ' : '') + (y.url || '');
                return a().createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === s
                        ? 'wide-screen-element-warp'
                        : 'mobile-screen-element-warp',
                    id: m,
                    style: N,
                  },
                  a().createElement(
                    'div',
                    { className: 'element-title', style: O },
                    a().createElement(
                      'span',
                      { className: 'title-text', title: d.title },
                      d.title,
                      d.showKey &&
                        a().createElement('span', null, '（', d.jsonKey, '）'),
                    ),
                  ),
                  a().createElement(
                    'div',
                    { className: 'content-item', style: j },
                    a().createElement(f.Input, {
                      className: 'api-schema-input',
                      value: R,
                      placeholder: '点击右侧设置图标配置 API 接口',
                      readOnly: !0,
                      addonAfter: a().createElement(M.SettingOutlined, {
                        onClick: this.showModal,
                      }),
                    }),
                  ),
                  a().createElement(
                    f.Modal,
                    {
                      title: d.title || 'API 配置',
                      visible: p,
                      onOk: this.handleOk,
                      onCancel: this.handleCancel,
                      width: 800,
                      okText: '确定',
                      cancelText: '取消',
                    },
                    a().createElement(
                      f.Form,
                      {
                        ref: function (u) {
                          return (r.form = u);
                        },
                        initialValues: {
                          url: y.url || '',
                          method: y.method || 'get',
                          dataType: y.dataType || 'json',
                          cache: !!y.cache,
                          cacheTime: 'number' == typeof y.cache ? y.cache : 3e3,
                          headers:
                            ((B = y.headers),
                            B && 'object' == typeof B
                              ? Object.keys(B).map(function (u) {
                                  return {
                                    key: u,
                                    value:
                                      'string' == typeof B[u]
                                        ? B[u]
                                        : JSON.stringify(B[u]),
                                  };
                                })
                              : []),
                          data:
                            ((A = y.data),
                            A && 'object' == typeof A
                              ? Object.keys(A).map(function (u) {
                                  return {
                                    key: u,
                                    value:
                                      'string' == typeof A[u]
                                        ? A[u]
                                        : JSON.stringify(A[u]),
                                  };
                                })
                              : []),
                        },
                        layout: 'vertical',
                      },
                      a().createElement(
                        f.Tabs,
                        { defaultActiveKey: '1' },
                        a().createElement(
                          Pu,
                          {
                            tab:
                              (null === (D = d.tabTitles) || void 0 === D
                                ? void 0
                                : D.basic) || '接口设置',
                            key: '1',
                          },
                          a().createElement(
                            f.Form.Item,
                            {
                              name: 'method',
                              label: g.title || '发送方式',
                              rules: [{ required: !1 !== g.isRequired }],
                            },
                            a().createElement(
                              f.Select,
                              null,
                              a().createElement(
                                f.Select.Option,
                                { value: 'get' },
                                'GET',
                              ),
                              a().createElement(
                                f.Select.Option,
                                { value: 'post' },
                                'POST',
                              ),
                              a().createElement(
                                f.Select.Option,
                                { value: 'put' },
                                'PUT',
                              ),
                              a().createElement(
                                f.Select.Option,
                                { value: 'patch' },
                                'PATCH',
                              ),
                              a().createElement(
                                f.Select.Option,
                                { value: 'delete' },
                                'DELETE',
                              ),
                            ),
                          ),
                          a().createElement(
                            f.Form.Item,
                            {
                              name: 'url',
                              label: v.title || '接口地址',
                              rules: [{ required: !1 !== v.isRequired }],
                            },
                            a().createElement(f.Input, {
                              placeholder: v.placeholder || 'http://',
                            }),
                          ),
                          a().createElement(
                            f.Form.Item,
                            { name: 'dataType', label: _.title || '数据格式' },
                            a().createElement(
                              f.Select,
                              null,
                              a().createElement(
                                f.Select.Option,
                                { value: 'json' },
                                'JSON',
                              ),
                              a().createElement(
                                f.Select.Option,
                                { value: 'form-data' },
                                'FormData',
                              ),
                              a().createElement(
                                f.Select.Option,
                                { value: 'form' },
                                'Form',
                              ),
                            ),
                            a().createElement(
                              f.Form.Item,
                              {
                                noStyle: !0,
                                shouldUpdate: function (u, e) {
                                  return u.dataType !== e.dataType;
                                },
                              },
                              function (u) {
                                var e =
                                  (0, u.getFieldValue)('dataType') || 'json';
                                return a().createElement(
                                  'div',
                                  {
                                    style: {
                                      fontSize: '12px',
                                      color: '#999',
                                      marginTop: '4px',
                                    },
                                  },
                                  _.description ||
                                    '发送体格式为：' +
                                      ({
                                        json: 'application/json',
                                        'form-data': 'multipart/form-data',
                                        form: 'application/x-www-form-urlencoded',
                                      }[e] || 'application/json') +
                                      '，当发送内容中存在文件时会自动使用 form-data 格式。',
                                );
                              },
                            ),
                          ),
                          a().createElement(
                            f.Form.Item,
                            {
                              name: 'cache',
                              label: w.title || '是否设置缓存',
                              valuePropName: 'checked',
                            },
                            a().createElement(f.Switch, null),
                          ),
                          a().createElement(
                            f.Form.Item,
                            {
                              noStyle: !0,
                              shouldUpdate: function (u, e) {
                                return u.cache !== e.cache;
                              },
                            },
                            function (u) {
                              return (0, u.getFieldValue)('cache')
                                ? a().createElement(
                                    f.Form.Item,
                                    {
                                      name: 'cacheTime',
                                      label: x.title || '缓存时间（ms）',
                                    },
                                    a().createElement(f.InputNumber, {
                                      min: 0,
                                      step: 500,
                                      style: { width: '100%' },
                                    }),
                                    a().createElement(
                                      'div',
                                      {
                                        style: {
                                          fontSize: '12px',
                                          color: '#999',
                                          marginTop: '4px',
                                        },
                                      },
                                      x.description ||
                                        '设置该请求缓存有效时间，单位 ms',
                                    ),
                                  )
                                : null;
                            },
                          ),
                        ),
                        a().createElement(
                          Pu,
                          {
                            tab:
                              (null === (n = d.tabTitles) || void 0 === n
                                ? void 0
                                : n.http) || 'HTTP配置',
                            key: '2',
                          },
                          a().createElement(
                            'div',
                            { style: { marginBottom: '16px' } },
                            a().createElement(
                              'h4',
                              { style: { marginBottom: '12px' } },
                              S.title || '请求头 (Headers)',
                            ),
                            a().createElement(
                              f.Form.List,
                              { name: 'headers' },
                              function (u, t) {
                                var D = t.add,
                                  n = t.remove;
                                return a().createElement(
                                  a().Fragment,
                                  null,
                                  u.map(function (u) {
                                    var t = u.key,
                                      D = u.name,
                                      r = du()(u, Mu);
                                    return a().createElement(
                                      f.Space,
                                      {
                                        key: t,
                                        style: {
                                          display: 'flex',
                                          marginBottom: 8,
                                        },
                                        align: 'baseline',
                                      },
                                      a().createElement(
                                        f.Form.Item,
                                        e()({}, r, {
                                          name: [D, 'key'],
                                          rules: [
                                            {
                                              required: !0,
                                              message: '请输入Key',
                                            },
                                          ],
                                          style: { flex: 1 },
                                        }),
                                        a().createElement(f.Input, {
                                          placeholder: 'Key',
                                        }),
                                      ),
                                      a().createElement(
                                        f.Form.Item,
                                        e()({}, r, {
                                          name: [D, 'value'],
                                          style: { flex: 1 },
                                        }),
                                        a().createElement(f.Input, {
                                          placeholder: 'Value',
                                        }),
                                      ),
                                      a().createElement(M.MinusCircleOutlined, {
                                        onClick: function (u) {
                                          return n(D);
                                        },
                                      }),
                                    );
                                  }),
                                  a().createElement(
                                    f.Form.Item,
                                    null,
                                    a().createElement(
                                      f.Button,
                                      {
                                        type: 'dashed',
                                        onClick: function (u) {
                                          return D();
                                        },
                                        block: !0,
                                        icon: a().createElement(
                                          M.PlusOutlined,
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
                          a().createElement(
                            'div',
                            { style: { marginBottom: '16px' } },
                            a().createElement(
                              'h4',
                              { style: { marginBottom: '12px' } },
                              b.title || '发送数据 (Data)',
                            ),
                            a().createElement(
                              f.Form.List,
                              { name: 'data' },
                              function (u, t) {
                                var D = t.add,
                                  n = t.remove;
                                return a().createElement(
                                  a().Fragment,
                                  null,
                                  u.map(function (u) {
                                    var t = u.key,
                                      D = u.name,
                                      r = du()(u, Ku);
                                    return a().createElement(
                                      f.Space,
                                      {
                                        key: t,
                                        style: {
                                          display: 'flex',
                                          marginBottom: 8,
                                        },
                                        align: 'baseline',
                                      },
                                      a().createElement(
                                        f.Form.Item,
                                        e()({}, r, {
                                          name: [D, 'key'],
                                          rules: [
                                            {
                                              required: !0,
                                              message: '请输入Key',
                                            },
                                          ],
                                          style: { flex: 1 },
                                        }),
                                        a().createElement(f.Input, {
                                          placeholder: 'Key',
                                        }),
                                      ),
                                      a().createElement(
                                        f.Form.Item,
                                        e()({}, r, {
                                          name: [D, 'value'],
                                          style: { flex: 1 },
                                        }),
                                        a().createElement(f.Input, {
                                          placeholder: 'Value (支持JSON)',
                                        }),
                                      ),
                                      a().createElement(M.MinusCircleOutlined, {
                                        onClick: function (u) {
                                          return n(D);
                                        },
                                      }),
                                    );
                                  }),
                                  a().createElement(
                                    f.Form.Item,
                                    null,
                                    a().createElement(
                                      f.Button,
                                      {
                                        type: 'dashed',
                                        onClick: function (u) {
                                          return D();
                                        },
                                        block: !0,
                                        icon: a().createElement(
                                          M.PlusOutlined,
                                          null,
                                        ),
                                      },
                                      '添加发送数据',
                                    ),
                                  ),
                                  b.description &&
                                    a().createElement(
                                      'div',
                                      {
                                        style: {
                                          fontSize: '12px',
                                          color: '#999',
                                          marginTop: '8px',
                                        },
                                      },
                                      b.description,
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
              t
            );
          })(a().PureComponent),
        }),
          __webpack_require__(1621),
          j({
            type: 'input-rate',
            component: (function (u) {
              function e(e) {
                var t;
                return (
                  ((t = u.call(this, e) || this).handleValueChange = function (
                    u,
                  ) {
                    var e = t.props,
                      D = e.keyRoute,
                      n = (e.jsonStore || {}).updateFormValueData;
                    n && D && n(D, u);
                  }),
                  (t.handleValueChange = t.handleValueChange.bind(t)),
                  t
                );
              }
              D()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  L.x.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u = this.props,
                    e = u.schemaStore,
                    t = u.jsonStore,
                    D = (e || {}).pageScreen,
                    a = (t || {}).readField,
                    r =
                      void 0 === a
                        ? null == t
                          ? void 0
                          : t.getJSONDataByKeyRoute
                        : a,
                    o = this.props,
                    l = o.keyRoute,
                    i = o.jsonKey,
                    F = o.nodeKey,
                    E = o.targetJsonSchema,
                    d = r && l && r(l),
                    m = (0, C.y8)(E.type),
                    p = E.style ? (0, C.K8)((0, c.toJS)(E.style)) : {},
                    A = E.titleStyle
                      ? (0, C.K8)((0, c.toJS)(E.titleStyle))
                      : {},
                    B = E.contentStyle
                      ? (0, C.K8)((0, c.toJS)(E.contentStyle))
                      : {},
                    y = E.readOnly || !1,
                    h = E.isRequired || !1,
                    v = E.count || 5,
                    g = E.allowHalf || !1,
                    S = void 0 === E.allowClear || E.allowClear,
                    b = E.size || 'default',
                    _ = E.tooltips,
                    w =
                      _ && 'string' == typeof _
                        ? _.split(',').map(function (u) {
                            return u.trim();
                          })
                        : void 0,
                    x = null != d ? d : E.default;
                  return n.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === D
                          ? 'rate-form-item wide-screen-element-warp'
                          : 'rate-form-item mobile-screen-element-warp ' +
                            (m ? 'two-col-element-warp' : ''),
                      id: F,
                      style: p,
                    },
                    n.createElement(
                      'div',
                      { className: 'element-title', style: A },
                      n.createElement(
                        f.Tooltip,
                        {
                          title: 'wideScreen' === D ? E.description : '',
                          placement: 'top',
                        },
                        n.createElement(
                          'span',
                          { className: 'title-text', title: E.title },
                          E.title,
                          h &&
                            n.createElement(
                              'span',
                              { className: 'required-mark' },
                              '*',
                            ),
                          E.showKey &&
                            n.createElement(
                              'span',
                              null,
                              '（',
                              (0, s.truncate)(i || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === D &&
                        E.description &&
                        n.createElement(
                          f.Tooltip,
                          { title: E.description, placement: 'top' },
                          n.createElement(M.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    n.createElement(
                      'div',
                      { className: 'content-item', style: B },
                      n.createElement(
                        'div',
                        { className: 'form-item-box rate-form-box' },
                        n.createElement(f.Rate, {
                          count: v,
                          allowHalf: g,
                          allowClear: S,
                          disabled: y,
                          value: x,
                          tooltips: w,
                          className: 'rate-input rate-size-' + b,
                          onChange: this.handleValueChange,
                        }),
                        null != x &&
                          n.createElement(
                            'span',
                            { className: 'rate-value-text' },
                            x,
                            ' 分',
                          ),
                      ),
                    ),
                  );
                }),
                e
              );
            })(n.PureComponent),
          }));
        var Ju = require('braft-editor'),
          Tu = __webpack_require__.n(Ju),
          Vu = require('braft-extensions/dist/color-picker'),
          Iu = __webpack_require__.n(Vu),
          qu =
            (require('braft-extensions/dist/color-picker.css'),
            require('braft-extensions/dist/table')),
          Lu = __webpack_require__.n(qu);
        (require('braft-extensions/dist/table.css'),
          require('braft-editor/dist/index.css'),
          __webpack_require__(1783),
          Tu().use([Iu()({ theme: 'light' })]),
          Tu().use(
            Lu()({
              defaultColumns: 3,
              defaultRows: 3,
              withDropdown: !1,
              columnResizable: !1,
              exportAttrString: 'border="1" style="border-collapse: collapse"',
            }),
          ));
        var Wu = (function (u) {
            function e(e) {
              var t;
              return (
                ((t = u.call(this, e) || this).editorState = void 0),
                (t.html = void 0),
                (t.handleEditorChange = function (u) {
                  var e,
                    D = t.props,
                    n = D.keyRoute,
                    a = (D.jsonStore || {}).updateFormValueData,
                    r =
                      (null === (e = t.editorState) || void 0 === e
                        ? void 0
                        : e.getCurrentContent()) !== u.getCurrentContent();
                  if (((t.editorState = u), r)) {
                    var o = u.toHTML();
                    o !== t.html && ((t.html = o), n && (null == a || a(n, o)));
                  }
                  t.forceUpdate();
                }),
                (t.state = {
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
                (t.handleEditorChange = t.handleEditorChange.bind(t)),
                t
              );
            }
            D()(e, u);
            var t = e.prototype;
            return (
              (t.componentWillMount = function () {
                var u = (this.props.schemaStore || {}).pageScreen;
                (L.x.call(this),
                  u && 'wideScreen' === u && this.setState({ isClosed: !1 }));
              }),
              (t.componentWillReceiveProps = function (u) {
                u.keyRoute !== this.props.keyRoute
                  ? L.x.call(this, u.keyRoute)
                  : u.schemaStore.pageScreen !==
                      this.props.schemaStore.pageScreen &&
                    u.schemaStore.pageScreen &&
                    'wideScreen' === u.schemaStore.pageScreen &&
                    this.setState({ isClosed: !1 });
              }),
              (t.render = function () {
                var u = this,
                  e = this.props,
                  t = e.schemaStore,
                  D = e.jsonStore,
                  a = (t || {}).pageScreen,
                  r = (D || {}).getJSONDataByKeyRoute,
                  o = this.props,
                  l = o.keyRoute,
                  i = o.jsonKey,
                  F = o.nodeKey,
                  E = o.targetJsonSchema,
                  d = this.state.isClosed,
                  m = r && l && r(l);
                d ||
                  (this.editorState && m === this.html) ||
                  ((this.html = m),
                  (this.editorState = Tu().createEditorState(m)));
                var p = E.readOnly || !1,
                  A = E.style ? (0, C.K8)((0, c.toJS)(E.style)) : {},
                  B = E.titleStyle ? (0, C.K8)((0, c.toJS)(E.titleStyle)) : {},
                  y = E.contentStyle
                    ? (0, C.K8)((0, c.toJS)(E.contentStyle))
                    : {};
                return n.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === a
                        ? 'text-editor-box wide-screen-element-warp'
                        : 'text-editor-box mobile-screen-element-warp',
                    id: F,
                    style: A,
                  },
                  n.createElement(
                    'div',
                    {
                      className: 'element-title',
                      onClick: function (e) {
                        (u.setState({ isClosed: !d }),
                          e.preventDefault(),
                          e.stopPropagation());
                      },
                      style: B,
                    },
                    n.createElement(
                      f.Tooltip,
                      {
                        title: 'wideScreen' === a ? E.description : '',
                        placement: 'top',
                      },
                      n.createElement(
                        'span',
                        { className: 'title-text', title: E.title },
                        E.title,
                        E.showKey &&
                          n.createElement(
                            'span',
                            null,
                            '（',
                            (0, s.truncate)(i || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === a &&
                      E.description &&
                      n.createElement(
                        f.Tooltip,
                        { title: E.description, placement: 'top' },
                        n.createElement(M.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                    d
                      ? n.createElement(M.RightOutlined, {
                          className: 'close-operate-btn',
                        })
                      : n.createElement(M.DownOutlined, {
                          className: 'close-operate-btn',
                        }),
                  ),
                  n.createElement(
                    'div',
                    {
                      className: 'content-item ' + (d ? 'closed' : ''),
                      style: y,
                    },
                    n.createElement(
                      'div',
                      { className: 'form-item-box' },
                      !d &&
                        n.createElement(Tu(), {
                          key: F + '-textEditor',
                          controls:
                            'wideScreen' === a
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
                          readOnly: p,
                          placeholder: E.placeholder || '请输入' + E.title,
                          lineHeights: [1, 1.2, 1.5, 1.75, 2, 2.5, 3, 4],
                          onChange: this.handleEditorChange,
                          onSave: this.handleEditorChange,
                        }),
                    ),
                  ),
                );
              }),
              e
            );
          })(n.PureComponent),
          zu = require('@ant-design/colors');
        function Hu(u) {
          if ('string' != typeof u) return null;
          var t = u.trim();
          if (t.startsWith('#')) {
            var D = (function (u) {
              var e =
                'string' == typeof u &&
                /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(u.trim());
              if (!e) return null;
              var t = e[1],
                D =
                  3 === t.length
                    ? t.replace(/./g, function (u) {
                        return u + u;
                      })
                    : t;
              return {
                r: parseInt(D.slice(0, 2), 16),
                g: parseInt(D.slice(2, 4), 16),
                b: parseInt(D.slice(4, 6), 16),
              };
            })(t);
            return D && e()({}, D, { alpha: 1 });
          }
          var n = /^(rgb|rgba)\(([^()]*)\)$/i.exec(t);
          if (!n) return null;
          var a = n[2].split(',').map(function (u) {
              return u.trim();
            }),
            r = 'rgba' === n[1].toLowerCase();
          if (a.length !== (r ? 4 : 3)) return null;
          var o = a.slice(0, 3);
          if (
            !o.every(function (u) {
              return /^\d{1,3}$/.test(u) && Number(u) <= 255;
            })
          )
            return null;
          if (r && !/^(?:0|0?\.\d+|1(?:\.0+)?)$/.test(a[3])) return null;
          var l = o.map(Number);
          return { r: l[0], g: l[1], b: l[2], alpha: r ? Number(a[3]) : 1 };
        }
        function Uu(u) {
          var e = Hu(u);
          return e
            ? '#' +
                [e.r, e.g, e.b]
                  .map(function (u) {
                    return u.toString(16).padStart(2, '0');
                  })
                  .join('')
                  .toUpperCase()
            : null;
        }
        function $u(u, e) {
          void 0 === e && (e = 128);
          var t = Hu(u);
          return t ? (299 * t.r + 587 * t.g + 114 * t.b) / 1e3 < e : null;
        }
        function Gu(u, e) {
          void 0 === e && (e = 175);
          var t = $u(u, e);
          return null === t ? null : t ? '#ffffff' : '#333333';
        }
        function Yu(u) {
          var e = u / 255;
          return e <= 0.04045 ? e / 12.92 : Math.pow((e + 0.055) / 1.055, 2.4);
        }
        function Zu(u) {
          var e = Hu(u);
          if (!e) return null;
          var t = e.r,
            D = e.g,
            n = e.b;
          return 0.2126 * Yu(t) + 0.7152 * Yu(D) + 0.0722 * Yu(n);
        }
        function Qu(u) {
          var e = Uu(u);
          return e ? (0, zu.generate)(e) : null;
        }
        function Xu(u, e) {
          return 'undefined' == typeof document ||
            'undefined' == typeof getComputedStyle
            ? null
            : Uu(
                getComputedStyle(
                  e || document.documentElement,
                ).getPropertyValue(u),
              );
        }
        var ue = 'json-editor:theme-change';
        function ee(u, e, t) {
          var D;
          ((u[e] = t),
            (u[e + '-rgb'] = (D = Hu(t)) && D.r + ', ' + D.g + ', ' + D.b));
        }
        function te(u) {
          var e = Qu(u);
          if (!e) return null;
          var t = $u(u) ? 5 : 7,
            D = {
              '--brand-color-hover': 'var(--brand-color-' + t + ')',
              '--brand-color-hover-rgb': 'var(--brand-color-' + t + '-rgb)',
              '--je-brand-contrast': Gu(e[5]),
            };
          return (
            e.forEach(function (u, e) {
              return ee(D, '--brand-color-' + (e + 1), u);
            }),
            D
          );
        }
        function De(u) {
          var e = Qu(u);
          if (!e) return null;
          for (
            var t = Gu(e[5]),
              D = {
                '--color-button-primary-color': t,
                '--color-button-primary-color-hover': t,
              },
              n = {
                '': 6,
                '-hover': $u(u) ? 5 : 7,
                '-active': 7,
                '-tint': 1,
                '-disabled': 3,
                '-secondary': 5,
                '-secondary-hover': 4,
                '-secondary-disabled': 2,
              },
              a = 0,
              r = Object.entries(n);
            a < r.length;
            a++
          ) {
            var o = r[a];
            ee(D, '--color-button-primary' + o[0], e[o[1] - 1]);
          }
          return D;
        }
        function ne(u, e) {
          'undefined' != typeof document &&
            ((function (u, e, t) {
              if ('undefined' != typeof document && document.head) {
                var D = document.getElementById(u);
                if (!D || 'STYLE' === D.tagName) {
                  var n = D || document.createElement('style');
                  (t && !n.hasAttribute(t) && n.setAttribute(t, ''),
                    n.textContent !== e && (n.textContent = e),
                    D || ((n.id = u), document.head.appendChild(n)));
                }
              }
            })(
              u,
              ':root {\n' +
                Object.entries(e)
                  .map(function (u) {
                    return u[0] + ': ' + u[1] + ';';
                  })
                  .join('\n') +
                '\n}',
              'data-json-editor-theme',
            ),
            document.dispatchEvent(new Event(ue)));
        }
        function ae(u) {
          var e = te(u);
          if (e) {
            var t = (function (u, e) {
              void 0 === e && (e = '#ffffff');
              var t = Zu(u),
                D = Zu(e);
              return null === t || null === D
                ? null
                : (Math.max(t, D) + 0.05) / (Math.min(t, D) + 0.05);
            })(u);
            (null !== t &&
              t < 3 &&
              console.warn(
                '[ColorHelper] 品牌色 ' +
                  u +
                  ' 与白色的对比度为 ' +
                  t.toFixed(2) +
                  ':1，使用白字时可能难以辨认。',
              ),
              ne('json-editor-brand-vars', e));
          }
        }
        function re(u) {
          var e = null === u ? {} : De(u);
          e && ne('json-editor-button-vars', e);
        }
        var oe = (function (u) {
          function e() {
            for (
              var e, t = arguments.length, D = new Array(t), n = 0;
              n < t;
              n++
            )
              D[n] = arguments[n];
            return (
              ((e = u.call.apply(u, [this].concat(D)) || this).state = {
                failed: !1,
              }),
              e
            );
          }
          return (
            D()(e, u),
            (e.getDerivedStateFromError = function () {
              return { failed: !0 };
            }),
            (e.prototype.render = function () {
              return this.state.failed
                ? n.createElement(
                    'span',
                    { role: 'alert' },
                    '控件加载失败，请刷新后重试。',
                  )
                : this.props.children;
            }),
            e
          );
        })(n.Component);
        function le(u, e) {
          var t = '--color-bg-' + e;
          return {
            name: u,
            colors: [
              ['常规', t],
              ['加深', t + '-shade'],
              ['浅色', t + '-tint'],
            ],
          };
        }
        var ie = [
          {
            name: '品牌色',
            rows: [
              {
                name: '品牌色',
                colors: [
                  ['主色', '--brand-color'],
                  ['按下', '--brand-color-shade'],
                  ['悬停', '--brand-color-hover'],
                  ['背景', '--brand-color-tint'],
                  ['浅色背景', '--brand-color-tint-light'],
                  ['禁用', '--brand-color-disabled'],
                ],
              },
            ],
          },
          {
            name: '中性色',
            rows: [
              {
                name: '文字',
                colors: [
                  ['标题', '--color-text-title'],
                  ['正文', '--color-text-primary'],
                  ['辅助', '--color-text-secondary'],
                  ['禁用', '--color-text-aid'],
                  ['反白', '--color-text-inverse'],
                ],
              },
              {
                name: '填充',
                colors: [
                  ['白色', '--color-bg-white'],
                  ['浅色', '--color-bg-light'],
                  ['默认', '--color-bg-default'],
                  ['深色', '--color-bg-shade'],
                ],
              },
              {
                name: '线条',
                colors: [
                  ['禁用', '--color-border-disabled'],
                  ['浅色', '--color-border-light'],
                  ['默认', '--color-border-default'],
                  ['深色', '--color-border-dark'],
                ],
              },
            ],
          },
          {
            name: '辅助色',
            rows: [
              le('成功', 'success'),
              le('警告', 'warning'),
              le('错误', 'error'),
            ],
          },
        ];
        function ce(u, e) {
          var t =
            ('undefined' != typeof Symbol && u[Symbol.iterator]) ||
            u['@@iterator'];
          if (t) return (t = t.call(u)).next.bind(t);
          if (
            Array.isArray(u) ||
            (t = (function (u, e) {
              if (u) {
                if ('string' == typeof u) return se(u, e);
                var t = {}.toString.call(u).slice(8, -1);
                return (
                  'Object' === t && u.constructor && (t = u.constructor.name),
                  'Map' === t || 'Set' === t
                    ? Array.from(u)
                    : 'Arguments' === t ||
                        /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                      ? se(u, e)
                      : void 0
                );
              }
            })(u)) ||
            (e && u && 'number' == typeof u.length)
          ) {
            t && (u = t);
            var D = 0;
            return function () {
              return D >= u.length ? { done: !0 } : { done: !1, value: u[D++] };
            };
          }
          throw new TypeError(
            'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
          );
        }
        function se(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, D = Array(e); t < e; t++) D[t] = u[t];
          return D;
        }
        __webpack_require__(2577);
        var Fe,
          Ee,
          Ce =
            ((Fe = function () {
              return Promise.resolve().then(
                __webpack_require__.bind(__webpack_require__, 8359),
              );
            }),
            (Ee = n.lazy(Fe)),
            function (u) {
              return n.createElement(
                oe,
                null,
                n.createElement(
                  n.Suspense,
                  {
                    fallback: n.createElement(
                      'span',
                      { role: 'status' },
                      '正在加载控件…',
                    ),
                  },
                  n.createElement(Ee, e()({}, u)),
                ),
              );
            });
        function de(u) {
          var t = u.value,
            D = u.select,
            a = u.resolved,
            r = n.useState(!1),
            o = r[0],
            l = r[1],
            i = n.useState(''),
            c = i[0],
            s = i[1],
            F = c.trim().toLowerCase(),
            E = ie
              .map(function (u) {
                return e()({}, u, {
                  rows: u.rows
                    .map(function (t) {
                      return e()({}, t, {
                        colors: t.colors.filter(function (e) {
                          var D = e[0],
                            n = e[1];
                          return [u.name, t.name, D, n, a[n]]
                            .join(' ')
                            .toLowerCase()
                            .includes(F);
                        }),
                      });
                    })
                    .filter(function (u) {
                      return u.colors.length;
                    }),
                });
              })
              .filter(function (u) {
                return u.rows.length;
              });
          return n.createElement(
            n.Fragment,
            null,
            n.createElement(
              'div',
              { className: 'je-color-row' },
              n.createElement('span', null, '通用'),
              n.createElement('button', {
                type: 'button',
                className: 'je-color-swatch je-color-grid',
                'aria-label': '透明',
                title: '透明',
                'aria-pressed': 'transparent' === t,
                onClick: function () {
                  return D('transparent');
                },
              }),
              n.createElement('button', {
                type: 'button',
                className: 'je-color-swatch je-color-empty',
                'aria-label': '清除颜色',
                title: '清除颜色',
                onClick: function () {
                  return D(void 0);
                },
              }),
              n.createElement(
                'button',
                {
                  type: 'button',
                  className: 'je-color-search',
                  'aria-label': '搜索颜色',
                  'aria-expanded': o,
                  onClick: function () {
                    (l(!o), s(''));
                  },
                },
                n.createElement(M.SearchOutlined, null),
              ),
            ),
            o &&
              n.createElement(f.Input, {
                autoFocus: !0,
                allowClear: !0,
                size: 'small',
                'aria-label': '搜索色值或名称',
                placeholder: '搜索色值或名称',
                value: c,
                onChange: function (u) {
                  return s(u.target.value);
                },
              }),
            !E.length &&
              n.createElement('p', { role: 'status' }, '未匹配到颜色'),
            E.map(function (u) {
              return n.createElement(
                'section',
                { key: u.name },
                n.createElement('h4', null, u.name),
                u.rows.map(function (u) {
                  return n.createElement(
                    'div',
                    { className: 'je-color-row', key: u.name },
                    n.createElement('span', null, u.name),
                    n.createElement(
                      'div',
                      { className: 'je-color-options' },
                      u.colors.map(function (e) {
                        var r = e[0],
                          o = e[1],
                          l = 'var(' + o + ')',
                          i = u.name + ' · ' + r;
                        return n.createElement('button', {
                          key: o,
                          type: 'button',
                          className: 'je-color-swatch',
                          'aria-label': i,
                          'aria-pressed': t === l,
                          title: [i, a[o], l].filter(Boolean).join(' '),
                          style: { backgroundColor: l },
                          onClick: function () {
                            return D(l);
                          },
                        });
                      }),
                    ),
                  );
                }),
              );
            }),
          );
        }
        function me(u) {
          var e,
            t = u.value,
            D = u.label,
            a = u.inputLabel,
            r = u.onChange,
            o = n.useRef(null);
          n.useEffect(function () {
            var u;
            null === (u = o.current) ||
              void 0 === u ||
              u.focus({ preventScroll: !0 });
          }, []);
          var i = n.useState(!1),
            c = i[0],
            s = i[1],
            F = n.useState(!1),
            E = F[0],
            C = F[1],
            d = (function () {
              var u,
                e = n.useContext(l.MobXProviderContext).JSONEditorStore,
                t = (null == e ? void 0 : e.editorKey) || 'json-editor',
                D = 'json-editor-recent-colors',
                a =
                  !1 !==
                  (null == e || null === (u = e.options) || void 0 === u
                    ? void 0
                    : u.cache),
                r = n.useState(function () {
                  var u = a && (0, K.Gz)(t, D);
                  return Array.isArray(u)
                    ? u
                        .filter(function (u) {
                          return 'string' == typeof u;
                        })
                        .slice(0, 8)
                    : [];
                }),
                o = r[0],
                i = r[1];
              return {
                recent: o,
                update: function (u, e) {
                  void 0 === e && (e = !1);
                  var n = o.filter(function (e) {
                      return e !== u;
                    }),
                    r = e ? n : [u].concat(n).slice(0, 8);
                  (i(r), a && (0, K.PM)(t, r, D));
                },
              };
            })(),
            m = d.recent,
            p = d.update,
            A = n.useState({}),
            B = A[0],
            y = A[1],
            h = f.theme.useToken().token;
          function v(u) {
            (C(!1), u && p(u), r(u));
          }
          n.useLayoutEffect(
            function () {
              for (var u, e = {}, t = ce(ie); !(u = t()).done;)
                for (var D, n = ce(u.value.rows); !(D = n()).done;)
                  for (var a, r = ce(D.value.colors); !(a = r()).done;) {
                    var l = a.value[1];
                    e[l] = Xu(l, o.current) || '';
                  }
              y(e);
            },
            [h.colorPrimary],
          );
          var g =
              'string' == typeof t &&
              (null === (e = t.match(/^var\(\s*(--[\w-]+)\s*\)$/)) ||
              void 0 === e
                ? void 0
                : e[1]),
            S = g ? B[g] || Xu(g, o.current) : t;
          return n.createElement(
            'div',
            {
              ref: o,
              role: 'dialog',
              tabIndex: -1,
              'aria-label': D + '配色',
              className: 'je-color-panel',
            },
            n.createElement(
              'div',
              { className: 'je-color-tabs' },
              n.createElement(
                'button',
                {
                  type: 'button',
                  'aria-pressed': !c,
                  onClick: function () {
                    return s(!1);
                  },
                },
                '主题颜色',
              ),
              n.createElement(
                'button',
                {
                  type: 'button',
                  'aria-pressed': c,
                  onClick: function () {
                    return s(!0);
                  },
                },
                '自定义颜色',
              ),
            ),
            n.createElement(
              'div',
              { className: 'je-color-scroll', key: String(c) },
              c
                ? n.createElement(Ce, {
                    color: S || void 0,
                    onChange: r,
                    onComplete: p,
                  })
                : n.createElement(de, { value: t, select: v, resolved: B }),
            ),
            (a || c) &&
              n.createElement(f.Input, {
                key: t,
                'aria-label': a || 'CSS 颜色值',
                placeholder: 'CSS 颜色',
                defaultValue: t || '',
                onPressEnter: function (u) {
                  return u.currentTarget.blur();
                },
                onBlur: function (u) {
                  var e = u.target.value.trim();
                  e !== (t || '') &&
                    (!e || CSS.supports('color', e)
                      ? v(e || void 0)
                      : (u.target.value = t || ''));
                },
              }),
            n.createElement(
              'div',
              { className: 'je-color-recent' },
              n.createElement(
                'div',
                null,
                '常用颜色',
                !!m.length &&
                  n.createElement(
                    'button',
                    {
                      type: 'button',
                      onClick: function () {
                        return C(!E);
                      },
                    },
                    E ? '完成' : '编辑',
                  ),
              ),
              !m.length && n.createElement('small', null, '点击上方颜色添加'),
              m.map(function (u) {
                return n.createElement(
                  'button',
                  {
                    key: u,
                    type: 'button',
                    className: 'je-color-swatch je-color-grid',
                    'aria-label': (E ? '移除' : '使用') + u,
                    title: u,
                    onClick: function () {
                      E ? (p(u, !0), 1 === m.length && C(!1)) : v(u);
                    },
                  },
                  n.createElement('span', { style: { backgroundColor: u } }),
                  E && n.createElement(M.CloseOutlined, null),
                );
              }),
            ),
          );
        }
        function pe(u) {
          var t = u.value,
            D = u.label,
            a = u.disabled,
            r = u.className,
            o = n.useRef(null),
            l = n.useState(!1),
            i = l[0],
            c = l[1],
            s = i && !a,
            F = !t || 'initial' === t;
          return n.createElement(
            f.Popover,
            {
              trigger: 'click',
              arrow: !1,
              placement: 'bottomLeft',
              rootClassName: 'je-color-popup',
              open: s,
              onOpenChange: function (u) {
                return c(u && !a);
              },
              fresh: !0,
              content: n.createElement(
                'div',
                {
                  onKeyDown: function (u) {
                    var e;
                    'Escape' === u.key &&
                      (u.stopPropagation(),
                      c(!1),
                      null === (e = o.current) || void 0 === e || e.focus());
                  },
                },
                s && n.createElement(me, e()({}, u)),
              ),
            },
            n.createElement(
              'button',
              {
                ref: o,
                type: 'button',
                className: 'je-color-trigger je-color-grid ' + (r || ''),
                'aria-label': D,
                title: t || D,
                'aria-haspopup': 'dialog',
                'aria-expanded': s,
                disabled: a,
              },
              n.createElement('span', {
                className: F ? 'je-color-empty' : '',
                style: { backgroundColor: t },
              }),
            ),
          );
        }
        var Ae = (function (u) {
            function e() {
              for (
                var e, t = arguments.length, D = new Array(t), n = 0;
                n < t;
                n++
              )
                D[n] = arguments[n];
              return (
                ((e =
                  u.call.apply(u, [this].concat(D)) || this).handleValueChange =
                  function (u) {
                    var t = e.props,
                      D = t.keyRoute,
                      n = (t.jsonStore || {}).updateFormValueData;
                    D && (null == n || n(D, u));
                  }),
                e
              );
            }
            D()(e, u);
            var t = e.prototype;
            return (
              (t.componentWillMount = function () {
                L.x.call(this);
              }),
              (t.componentWillReceiveProps = function (u) {
                u.keyRoute !== this.props.keyRoute &&
                  L.x.call(this, u.keyRoute);
              }),
              (t.render = function () {
                var u,
                  e = this.props,
                  t = e.schemaStore,
                  D = e.jsonStore,
                  a = (t || {}).pageScreen,
                  r = (D || {}).getJSONDataByKeyRoute,
                  o = this.props,
                  l = o.nodeKey,
                  i = o.jsonKey,
                  F = o.keyRoute,
                  E = o.targetJsonSchema,
                  d = E.readOnly || !1,
                  m = r(F);
                void 0 === m &&
                  (m = null !== (u = E.default) && void 0 !== u ? u : {});
                var p = E.style ? (0, C.K8)((0, c.toJS)(E.style)) : {},
                  A = E.titleStyle ? (0, C.K8)((0, c.toJS)(E.titleStyle)) : {},
                  B = E.contentStyle
                    ? (0, C.K8)((0, c.toJS)(E.contentStyle))
                    : {};
                return n.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === a
                        ? 'wide-screen-element-warp container-warp'
                        : 'mobile-screen-element-warp',
                    id: l,
                    style: p,
                  },
                  n.createElement(
                    'div',
                    { className: 'element-title', style: A },
                    n.createElement(
                      f.Tooltip,
                      {
                        title: 'wideScreen' === a ? E.description : '',
                        placement: 'top',
                      },
                      n.createElement(
                        'span',
                        { className: 'title-text', title: E.title },
                        E.title,
                        E.showKey &&
                          n.createElement(
                            'span',
                            null,
                            '（',
                            (0, s.truncate)(i || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === a &&
                      E.description &&
                      n.createElement(
                        f.Tooltip,
                        { title: E.description, placement: 'top' },
                        n.createElement(M.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  n.createElement(
                    'div',
                    { className: 'content-item', style: B },
                    n.createElement(q, {
                      jsonData: m,
                      readOnly: d,
                      onChange: this.handleValueChange,
                      maxLines: 30,
                    }),
                  ),
                );
              }),
              e
            );
          })(n.PureComponent),
          Be = Ae,
          ye = __webpack_require__(4940),
          he =
            (require('ace-builds/src-noconflict/mode-html'),
            __webpack_require__(6953),
            (function (u) {
              function e(e) {
                var t;
                return (
                  ((t = u.call(this, e) || this).handleValueChange = function (
                    u,
                  ) {
                    var e = t.props,
                      D = e.keyRoute,
                      n = (e.jsonStore || {}).updateFormValueData;
                    n && D && n(D, u);
                  }),
                  (t.state = { isShowWarn: !1, warnText: '' }),
                  (t.handleValueChange = t.handleValueChange.bind(t)),
                  t
                );
              }
              D()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  L.x.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u = this,
                    e = this.props,
                    t = e.schemaStore,
                    D = e.jsonStore,
                    a = (t || {}).pageScreen,
                    r = (D || {}).getJSONDataByKeyRoute,
                    o = this.props,
                    l = o.nodeKey,
                    i = o.jsonKey,
                    F = o.keyRoute,
                    E = o.targetJsonSchema,
                    d = this.state,
                    m = d.isShowWarn,
                    p = d.warnText,
                    A = E.readOnly || !1,
                    B = r && F && r(F);
                  ((B = void 0 !== B ? B : E.default || '<p>hello</p>'),
                    (0, v.Gv)(B) && (B = JSON.stringify(B, null, 2)));
                  var y = E.style ? (0, C.K8)((0, c.toJS)(E.style)) : {},
                    h = E.titleStyle
                      ? (0, C.K8)((0, c.toJS)(E.titleStyle))
                      : {},
                    g = E.contentStyle
                      ? (0, C.K8)((0, c.toJS)(E.contentStyle))
                      : {};
                  return n.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === a
                          ? 'wide-screen-element-warp container-warp'
                          : 'mobile-screen-element-warp',
                      id: l,
                      style: y,
                    },
                    n.createElement(
                      'div',
                      { className: 'element-title', style: h },
                      n.createElement(
                        f.Tooltip,
                        {
                          title: 'wideScreen' === a ? E.description : '',
                          placement: 'top',
                        },
                        n.createElement(
                          'span',
                          { className: 'title-text', title: E.title },
                          E.title,
                          E.showKey &&
                            n.createElement(
                              'span',
                              null,
                              '（',
                              (0, s.truncate)(i || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === a &&
                        E.description &&
                        n.createElement(
                          f.Tooltip,
                          { title: E.description, placement: 'top' },
                          n.createElement(M.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    n.createElement(
                      'div',
                      { className: 'content-item', style: g },
                      m &&
                        n.createElement(
                          'div',
                          { className: 'warning-box code-area-item' },
                          n.createElement(
                            'div',
                            { className: 'warning-img' },
                            'X',
                          ),
                          n.createElement(
                            'div',
                            { className: 'warning-text' },
                            p,
                          ),
                        ),
                      n.createElement(J(), {
                        key: l + '-ace',
                        className: 'code-area-item',
                        value: B,
                        mode: 'html',
                        theme: 'monokai',
                        name: 'JS_CODE_EDIT',
                        fontSize: 14,
                        showPrintMargin: !0,
                        showGutter: !0,
                        highlightActiveLine: !0,
                        readOnly: A,
                        minLines: 5,
                        maxLines: 30,
                        width: '100%',
                        onChange: function (e) {
                          try {
                            (u.handleValueChange(e),
                              u.setState({ isShowWarn: !1 }));
                          } catch (t) {
                            (u.handleValueChange(e),
                              u.setState({
                                warnText: t.message,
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
                e
              );
            })(n.PureComponent)),
          fe = __webpack_require__(6225),
          ve = (function (u) {
            function e() {
              return u.apply(this, arguments) || this;
            }
            return (
              D()(e, u),
              (e.prototype.render = function () {
                for (
                  var u,
                    e = this.props,
                    t = e.source,
                    D = e.rows,
                    a = new Map(
                      D.map(function (u) {
                        return [u.value, u.displayPath];
                      }),
                    ),
                    r =
                      /"(?:\\(?:[\0-\t\x0B\f\x0E-\u2027\u202A-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])|(?:[\0-!#-\[\]-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]))*"|'(?:\\(?:[\0-\t\x0B\f\x0E-\u2027\u202A-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])|(?:[\0-&\(-\[\]-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]))*'|(?:[\$A-Z_a-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0558\u0559\u0560-\u0588\u058B\u058C\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u208F-\u209F\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309B-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DD\uA7E2\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB6C\uAB6D\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBF]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDED9-\uDEEE\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDF0A\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDB0-\uDDDB\uDDF1\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6F\uDC75-\uDD43\uDD50-\uDE86]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C\uD8B4-\uD8BE][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2-\uDFF6]|\uD823[\uDC00-\uDCDA\uDCFF-\uDD20\uDD80-\uDDF2\uDE00-\uDFFF]|\uD824[\uDC00-\uDD91\uDDA0-\uDDD2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD28\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD68\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA6\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF81\uDF90-\uDF96\uDFCD-\uDFFF]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1E\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]|\uD8BF[\uDC00-\uDC3F])(?:[\$0-9A-Z_a-z\xAA\xB5\xB7\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0300-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u0483-\u0487\u048A-\u052F\u0531-\u0556\u0558\u0559\u0560-\u0588\u058B\u058C\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7-\u05C9\u05D0-\u05EA\u05EF-\u05F2\u0610-\u061A\u0620-\u0669\u066E-\u06D3\u06D5-\u06DC\u06DF-\u06E8\u06EA-\u06FC\u06FF\u0710-\u074A\u074D-\u07B1\u07C0-\u07F5\u07FA\u07FD\u0800-\u082D\u0840-\u085B\u0860-\u086A\u0870-\u0887\u0889-\u088F\u0897-\u08E1\u08E3-\u0963\u0966-\u096F\u0971-\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BC-\u09C4\u09C7\u09C8\u09CB-\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E3\u09E6-\u09F1\u09FC\u09FE\u0A01-\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A59-\u0A5C\u0A5E\u0A66-\u0A75\u0A81-\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABC-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AD0\u0AE0-\u0AE3\u0AE6-\u0AEF\u0AF9-\u0AFF\u0B01-\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3C-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B53-\u0B57\u0B5C\u0B5D\u0B5F-\u0B63\u0B66-\u0B6F\u0B71\u0B82\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD0\u0BD7\u0BE6-\u0BEF\u0C00-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3C-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C58-\u0C5A\u0C5C\u0C5D\u0C60-\u0C63\u0C66-\u0C6F\u0C80-\u0C83\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBC-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CDC-\u0CDE\u0CE0-\u0CE3\u0CE6-\u0CEF\u0CF1-\u0CF3\u0D00-\u0D0C\u0D0E-\u0D10\u0D12-\u0D44\u0D46-\u0D48\u0D4A-\u0D4E\u0D54-\u0D57\u0D5F-\u0D63\u0D66-\u0D6F\u0D7A-\u0D7F\u0D81-\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E01-\u0E3A\u0E40-\u0E4E\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECE\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F18\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E-\u0F47\u0F49-\u0F6C\u0F71-\u0F84\u0F86-\u0F97\u0F99-\u0FBC\u0FC6\u1000-\u1049\u1050-\u109D\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u135D-\u135F\u1369-\u1371\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1715\u171F-\u1734\u1740-\u1753\u1760-\u176C\u176E-\u1770\u1772\u1773\u1780-\u17D3\u17D7\u17DC\u17DD\u17E0-\u17E9\u180B-\u180D\u180F-\u1819\u1820-\u1878\u1880-\u18AA\u18B0-\u18F5\u1900-\u191E\u1920-\u192B\u1930-\u193B\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A1B\u1A20-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AA7\u1AB0-\u1ABD\u1ABF-\u1AF0\u1B00-\u1B4C\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1BF3\u1C00-\u1C37\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CD0-\u1CD2\u1CD4-\u1CFA\u1D00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u200C\u200D\u203F\u2040\u2054\u2071\u207F\u208F-\u209F\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D7F-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2DE0-\u2DFF\u3005-\u3007\u3021-\u302F\u3031-\u3035\u3038-\u303C\u3041-\u3096\u3099-\u309F\u30A1-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66F\uA674-\uA67D\uA67F-\uA6F1\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DD\uA7E2\uA7F1-\uA827\uA82C\uA840-\uA873\uA880-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F7\uA8FB\uA8FD-\uA92D\uA930-\uA953\uA960-\uA97C\uA980-\uA9C0\uA9CF-\uA9D9\uA9E0-\uA9FE\uAA00-\uAA36\uAA40-\uAA4D\uAA50-\uAA59\uAA60-\uAA76\uAA7A-\uAAC2\uAADB-\uAADD\uAAE0-\uAAEF\uAAF2-\uAAF6\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB6C\uAB6D\uAB70-\uABEA\uABEC\uABED\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE00-\uFE0F\uFE20-\uFE2F\uFE33\uFE34\uFE4D-\uFE4F\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF3F\uFF41-\uFF5A\uFF65-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDDFD\uDE80-\uDE9C\uDEA0-\uDED0\uDEE0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF7A\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBF]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00-\uDE03\uDE05\uDE06\uDE0C-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE38-\uDE3A\uDE3F\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE6\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD27\uDD30-\uDD39\uDD40-\uDD65\uDD69-\uDD6D\uDD6F-\uDD85\uDE80-\uDEA9\uDEAB\uDEAC\uDEB0\uDEB1\uDEC2-\uDEC7\uDECB-\uDECF\uDED9-\uDEEE\uDEF0-\uDF1C\uDF27\uDF30-\uDF50\uDF70-\uDF85\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC00-\uDC46\uDC66-\uDC75\uDC7F-\uDCBA\uDCC2\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD00-\uDD34\uDD36-\uDD3F\uDD44-\uDD47\uDD50-\uDD73\uDD76\uDD80-\uDDC4\uDDC9-\uDDCC\uDDCE-\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE37\uDE3E-\uDE41\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEEA\uDEF0-\uDEF9\uDF00-\uDF03\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3B-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF50\uDF57\uDF5D-\uDF63\uDF66-\uDF6C\uDF70-\uDF74\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7-\uDFC0\uDFC2\uDFC5\uDFC7-\uDFCA\uDFCC-\uDFD3\uDFE1\uDFE2]|\uD805[\uDC00-\uDC4A\uDC50-\uDC59\uDC5E-\uDC61\uDC80-\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDB5\uDDB8-\uDDC0\uDDD8-\uDDDD\uDE00-\uDE40\uDE44\uDE50-\uDE59\uDE80-\uDEB8\uDEC0-\uDEC9\uDED0-\uDEE3\uDF00-\uDF1A\uDF1D-\uDF2B\uDF30-\uDF39\uDF40-\uDF46]|\uD806[\uDC00-\uDC3A\uDCA0-\uDCE9\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD35\uDD37\uDD38\uDD3B-\uDD43\uDD50-\uDD59\uDDA0-\uDDA7\uDDAA-\uDDD7\uDDDA-\uDDE1\uDDE3\uDDE4\uDE00-\uDE3E\uDE47\uDE50-\uDE99\uDE9D\uDEB0-\uDEF8\uDF0A\uDF60-\uDF67\uDFC0-\uDFE0\uDFF0-\uDFF9]|\uD807[\uDC00-\uDC08\uDC0A-\uDC36\uDC38-\uDC40\uDC50-\uDC59\uDC72-\uDC8F\uDC92-\uDCA7\uDCA9-\uDCB6\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD47\uDD50-\uDD59\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD8E\uDD90\uDD91\uDD93-\uDD98\uDDA0-\uDDA9\uDDB0-\uDDDB\uDDE0-\uDDE9\uDDF0\uDDF1\uDEE0-\uDEF6\uDF00-\uDF10\uDF12-\uDF3A\uDF3E-\uDF42\uDF50-\uDF5A\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6F\uDC75-\uDD43\uDD50-\uDE86]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C\uD8B4-\uD8BE][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC40-\uDC55\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD39]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDE70-\uDEBE\uDEC0-\uDEC9\uDED0-\uDEED\uDEF0-\uDEF4\uDF00-\uDF36\uDF40-\uDF43\uDF50-\uDF59\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDD70-\uDD79\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF4F-\uDF87\uDF8F-\uDF9F\uDFE0\uDFE1\uDFE3\uDFE4\uDFF0-\uDFF6]|\uD823[\uDC00-\uDCDA\uDCFF-\uDD20\uDD80-\uDDF2\uDE00-\uDFFF]|\uD824[\uDC00-\uDD91\uDDA0-\uDDD2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD28\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD68\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99\uDC9D\uDC9E]|\uD833[\uDCF0-\uDCF9\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD27\uDD28\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44\uDE50-\uDE52\uDE5B\uDE5C\uDE5F\uDE80\uDE81]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA6\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD837[\uDF00-\uDF81\uDF90-\uDF96\uDFCD-\uDFFF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC30-\uDC6D\uDC8F\uDD00-\uDD2C\uDD30-\uDD3D\uDD40-\uDD49\uDD4E\uDE90-\uDEAE\uDEC0-\uDEF9]|\uD839[\uDCD0-\uDCF9\uDDD0-\uDDFA\uDEC0-\uDEDE\uDEE0-\uDEF5\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDCD0-\uDCD6\uDD00-\uDD4B\uDD50-\uDD59]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD83E[\uDFF0-\uDFF9]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1E\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]|\uD8BF[\uDC00-\uDC3F]|\uDB40[\uDD00-\uDDEF])*(?:\.(?:[\$A-Z_a-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0558\u0559\u0560-\u0588\u058B\u058C\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u208F-\u209F\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309B-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DD\uA7E2\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB6C\uAB6D\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBF]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDED9-\uDEEE\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDF0A\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDB0-\uDDDB\uDDF1\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6F\uDC75-\uDD43\uDD50-\uDE86]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C\uD8B4-\uD8BE][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2-\uDFF6]|\uD823[\uDC00-\uDCDA\uDCFF-\uDD20\uDD80-\uDDF2\uDE00-\uDFFF]|\uD824[\uDC00-\uDD91\uDDA0-\uDDD2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD28\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD68\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA6\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF81\uDF90-\uDF96\uDFCD-\uDFFF]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1E\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]|\uD8BF[\uDC00-\uDC3F])(?:[\$0-9A-Z_a-z\xAA\xB5\xB7\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0300-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u0483-\u0487\u048A-\u052F\u0531-\u0556\u0558\u0559\u0560-\u0588\u058B\u058C\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7-\u05C9\u05D0-\u05EA\u05EF-\u05F2\u0610-\u061A\u0620-\u0669\u066E-\u06D3\u06D5-\u06DC\u06DF-\u06E8\u06EA-\u06FC\u06FF\u0710-\u074A\u074D-\u07B1\u07C0-\u07F5\u07FA\u07FD\u0800-\u082D\u0840-\u085B\u0860-\u086A\u0870-\u0887\u0889-\u088F\u0897-\u08E1\u08E3-\u0963\u0966-\u096F\u0971-\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BC-\u09C4\u09C7\u09C8\u09CB-\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E3\u09E6-\u09F1\u09FC\u09FE\u0A01-\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A59-\u0A5C\u0A5E\u0A66-\u0A75\u0A81-\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABC-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AD0\u0AE0-\u0AE3\u0AE6-\u0AEF\u0AF9-\u0AFF\u0B01-\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3C-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B53-\u0B57\u0B5C\u0B5D\u0B5F-\u0B63\u0B66-\u0B6F\u0B71\u0B82\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD0\u0BD7\u0BE6-\u0BEF\u0C00-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3C-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C58-\u0C5A\u0C5C\u0C5D\u0C60-\u0C63\u0C66-\u0C6F\u0C80-\u0C83\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBC-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CDC-\u0CDE\u0CE0-\u0CE3\u0CE6-\u0CEF\u0CF1-\u0CF3\u0D00-\u0D0C\u0D0E-\u0D10\u0D12-\u0D44\u0D46-\u0D48\u0D4A-\u0D4E\u0D54-\u0D57\u0D5F-\u0D63\u0D66-\u0D6F\u0D7A-\u0D7F\u0D81-\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E01-\u0E3A\u0E40-\u0E4E\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECE\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F18\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E-\u0F47\u0F49-\u0F6C\u0F71-\u0F84\u0F86-\u0F97\u0F99-\u0FBC\u0FC6\u1000-\u1049\u1050-\u109D\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u135D-\u135F\u1369-\u1371\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1715\u171F-\u1734\u1740-\u1753\u1760-\u176C\u176E-\u1770\u1772\u1773\u1780-\u17D3\u17D7\u17DC\u17DD\u17E0-\u17E9\u180B-\u180D\u180F-\u1819\u1820-\u1878\u1880-\u18AA\u18B0-\u18F5\u1900-\u191E\u1920-\u192B\u1930-\u193B\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A1B\u1A20-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AA7\u1AB0-\u1ABD\u1ABF-\u1AF0\u1B00-\u1B4C\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1BF3\u1C00-\u1C37\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CD0-\u1CD2\u1CD4-\u1CFA\u1D00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u200C\u200D\u203F\u2040\u2054\u2071\u207F\u208F-\u209F\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D7F-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2DE0-\u2DFF\u3005-\u3007\u3021-\u302F\u3031-\u3035\u3038-\u303C\u3041-\u3096\u3099-\u309F\u30A1-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66F\uA674-\uA67D\uA67F-\uA6F1\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DD\uA7E2\uA7F1-\uA827\uA82C\uA840-\uA873\uA880-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F7\uA8FB\uA8FD-\uA92D\uA930-\uA953\uA960-\uA97C\uA980-\uA9C0\uA9CF-\uA9D9\uA9E0-\uA9FE\uAA00-\uAA36\uAA40-\uAA4D\uAA50-\uAA59\uAA60-\uAA76\uAA7A-\uAAC2\uAADB-\uAADD\uAAE0-\uAAEF\uAAF2-\uAAF6\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB6C\uAB6D\uAB70-\uABEA\uABEC\uABED\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE00-\uFE0F\uFE20-\uFE2F\uFE33\uFE34\uFE4D-\uFE4F\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF3F\uFF41-\uFF5A\uFF65-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDDFD\uDE80-\uDE9C\uDEA0-\uDED0\uDEE0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF7A\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBF]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00-\uDE03\uDE05\uDE06\uDE0C-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE38-\uDE3A\uDE3F\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE6\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD27\uDD30-\uDD39\uDD40-\uDD65\uDD69-\uDD6D\uDD6F-\uDD85\uDE80-\uDEA9\uDEAB\uDEAC\uDEB0\uDEB1\uDEC2-\uDEC7\uDECB-\uDECF\uDED9-\uDEEE\uDEF0-\uDF1C\uDF27\uDF30-\uDF50\uDF70-\uDF85\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC00-\uDC46\uDC66-\uDC75\uDC7F-\uDCBA\uDCC2\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD00-\uDD34\uDD36-\uDD3F\uDD44-\uDD47\uDD50-\uDD73\uDD76\uDD80-\uDDC4\uDDC9-\uDDCC\uDDCE-\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE37\uDE3E-\uDE41\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEEA\uDEF0-\uDEF9\uDF00-\uDF03\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3B-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF50\uDF57\uDF5D-\uDF63\uDF66-\uDF6C\uDF70-\uDF74\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7-\uDFC0\uDFC2\uDFC5\uDFC7-\uDFCA\uDFCC-\uDFD3\uDFE1\uDFE2]|\uD805[\uDC00-\uDC4A\uDC50-\uDC59\uDC5E-\uDC61\uDC80-\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDB5\uDDB8-\uDDC0\uDDD8-\uDDDD\uDE00-\uDE40\uDE44\uDE50-\uDE59\uDE80-\uDEB8\uDEC0-\uDEC9\uDED0-\uDEE3\uDF00-\uDF1A\uDF1D-\uDF2B\uDF30-\uDF39\uDF40-\uDF46]|\uD806[\uDC00-\uDC3A\uDCA0-\uDCE9\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD35\uDD37\uDD38\uDD3B-\uDD43\uDD50-\uDD59\uDDA0-\uDDA7\uDDAA-\uDDD7\uDDDA-\uDDE1\uDDE3\uDDE4\uDE00-\uDE3E\uDE47\uDE50-\uDE99\uDE9D\uDEB0-\uDEF8\uDF0A\uDF60-\uDF67\uDFC0-\uDFE0\uDFF0-\uDFF9]|\uD807[\uDC00-\uDC08\uDC0A-\uDC36\uDC38-\uDC40\uDC50-\uDC59\uDC72-\uDC8F\uDC92-\uDCA7\uDCA9-\uDCB6\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD47\uDD50-\uDD59\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD8E\uDD90\uDD91\uDD93-\uDD98\uDDA0-\uDDA9\uDDB0-\uDDDB\uDDE0-\uDDE9\uDDF0\uDDF1\uDEE0-\uDEF6\uDF00-\uDF10\uDF12-\uDF3A\uDF3E-\uDF42\uDF50-\uDF5A\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6F\uDC75-\uDD43\uDD50-\uDE86]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C\uD8B4-\uD8BE][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC40-\uDC55\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD39]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDE70-\uDEBE\uDEC0-\uDEC9\uDED0-\uDEED\uDEF0-\uDEF4\uDF00-\uDF36\uDF40-\uDF43\uDF50-\uDF59\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDD70-\uDD79\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF4F-\uDF87\uDF8F-\uDF9F\uDFE0\uDFE1\uDFE3\uDFE4\uDFF0-\uDFF6]|\uD823[\uDC00-\uDCDA\uDCFF-\uDD20\uDD80-\uDDF2\uDE00-\uDFFF]|\uD824[\uDC00-\uDD91\uDDA0-\uDDD2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD28\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD68\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99\uDC9D\uDC9E]|\uD833[\uDCF0-\uDCF9\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD27\uDD28\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44\uDE50-\uDE52\uDE5B\uDE5C\uDE5F\uDE80\uDE81]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA6\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD837[\uDF00-\uDF81\uDF90-\uDF96\uDFCD-\uDFFF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC30-\uDC6D\uDC8F\uDD00-\uDD2C\uDD30-\uDD3D\uDD40-\uDD49\uDD4E\uDE90-\uDEAE\uDEC0-\uDEF9]|\uD839[\uDCD0-\uDCF9\uDDD0-\uDDFA\uDEC0-\uDEDE\uDEE0-\uDEF5\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDCD0-\uDCD6\uDD00-\uDD4B\uDD50-\uDD59]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD83E[\uDFF0-\uDFF9]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1E\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]|\uD8BF[\uDC00-\uDC3F]|\uDB40[\uDD00-\uDDEF])*|\[[0-9]+\])*/g,
                    o = [],
                    l = 0;
                  (u = r.exec(t));
                ) {
                  var i = u[0];
                  (o.push(t.slice(l, u.index)),
                    (l = r.lastIndex),
                    /^(?:[\$A-Z_a-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0558\u0559\u0560-\u0588\u058B\u058C\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u208F-\u209F\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309B-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DD\uA7E2\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB6C\uAB6D\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBF]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDED9-\uDEEE\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDF0A\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDB0-\uDDDB\uDDF1\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6F\uDC75-\uDD43\uDD50-\uDE86]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C\uD8B4-\uD8BE][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2-\uDFF6]|\uD823[\uDC00-\uDCDA\uDCFF-\uDD20\uDD80-\uDDF2\uDE00-\uDFFF]|\uD824[\uDC00-\uDD91\uDDA0-\uDDD2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD28\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD68\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA6\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF81\uDF90-\uDF96\uDFCD-\uDFFF]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1E\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]|\uD8BF[\uDC00-\uDC3F])/.test(
                      i,
                    ) && /^\s*\(/.test(t.slice(l))
                      ? o.push(
                          n.createElement(
                            'b',
                            { className: 'je-formula-function', key: l },
                            i,
                          ),
                        )
                      : a.has(i)
                        ? o.push(
                            n.createElement(
                              'span',
                              {
                                className: 'je-formula-token',
                                title: i,
                                key: l,
                              },
                              a.get(i),
                            ),
                          )
                        : o.push(i));
                }
                return n.createElement(n.Fragment, null, o, t.slice(l));
              }),
              e
            );
          })(n.PureComponent),
          ge = (function (u) {
            function e() {
              for (
                var e, t = arguments.length, D = new Array(t), a = 0;
                a < t;
                a++
              )
                D[a] = arguments[a];
              return (
                ((e = u.call.apply(u, [this].concat(D)) || this).state = {
                  draft: e.props.initial,
                  functionFilter: '',
                  variableFilter: '',
                  error: '',
                }),
                (e.editor = n.createRef()),
                (e.save = function () {
                  var u = e.state.draft,
                    t = e.props,
                    D = t.required,
                    n = t.onSave;
                  try {
                    if (u.trim()) (0, w.W)(u);
                    else if (D) throw Error('请输入公式');
                  } catch (u) {
                    return void e.setState({ error: u.message });
                  }
                  n(u.trim() ? u : '');
                }),
                (e.toggleTrial = function () {
                  var u =
                    void 0 === e.state.context
                      ? JSON.stringify(e.props.getContext(), null, 2)
                      : void 0;
                  e.setState({ context: u, result: void 0 });
                }),
                (e.runTrial = function () {
                  var u = e.state,
                    t = u.context,
                    D = u.draft;
                  try {
                    var n = JSON.parse(t || '');
                    if (!n || 'object' != typeof n || Array.isArray(n))
                      throw Error('上下文必须是 JSON 对象');
                    var a = (0, w.W)(D)(n),
                      r =
                        'object' == typeof a
                          ? JSON.stringify(a, null, 2)
                          : String(a);
                    e.setState({ result: { text: r, failed: !1 } });
                  } catch (u) {
                    e.setState({ result: { text: u.message, failed: !0 } });
                  }
                }),
                e
              );
            }
            D()(e, u);
            var t = e.prototype;
            return (
              (t.edit = function (u) {
                this.setState({ draft: u, error: '', result: void 0 });
              }),
              (t.insert = function (u, e) {
                var t;
                void 0 === e && (e = !1);
                var D =
                  null === (t = this.editor.current) ||
                  void 0 === t ||
                  null === (t = t.resizableTextArea) ||
                  void 0 === t
                    ? void 0
                    : t.textArea;
                if (D) {
                  var n = D.selectionStart;
                  D.setRangeText(u, n, D.selectionEnd, 'end');
                  var a = n + u.length - (e ? 1 : 0);
                  (D.focus(), D.setSelectionRange(a, a), this.edit(D.value));
                }
              }),
              (t.renderTrial = function () {
                var u = this,
                  e = this.state,
                  t = e.context,
                  D = e.result,
                  a = void 0 !== t;
                return n.createElement(
                  'div',
                  { className: 'je-formula-trial' },
                  n.createElement(
                    'div',
                    { className: 'je-formula-trial-header' },
                    n.createElement(M.ExperimentOutlined, {
                      'aria-hidden': 'true',
                    }),
                    n.createElement(
                      f.Button,
                      {
                        type: 'text',
                        size: 'small',
                        'aria-expanded': a,
                        onClick: this.toggleTrial,
                      },
                      a ? '收起试算' : '展开试算',
                      a
                        ? n.createElement(M.UpOutlined, null)
                        : n.createElement(M.DownOutlined, null),
                    ),
                  ),
                  a &&
                    n.createElement(
                      'div',
                      { className: 'je-formula-trial-content' },
                      n.createElement(
                        'label',
                        { className: 'je-formula-trial-label' },
                        n.createElement('span', null, '试算上下文（JSON）'),
                        n.createElement(f.Input.TextArea, {
                          className: 'je-formula-context',
                          rows: 5,
                          wrap: 'off',
                          spellCheck: !1,
                          value: t,
                          onChange: function (e) {
                            return u.setState({
                              context: e.target.value,
                              result: void 0,
                            });
                          },
                        }),
                      ),
                      n.createElement(
                        'div',
                        { className: 'je-formula-trial-actions' },
                        n.createElement(
                          f.Button,
                          {
                            type: 'primary',
                            size: 'small',
                            icon: n.createElement(M.CaretRightOutlined, null),
                            onClick: this.runTrial,
                          },
                          '运行',
                        ),
                      ),
                      D &&
                        n.createElement(
                          'output',
                          {
                            className:
                              'je-formula-trial-result' +
                              (D.failed ? ' is-error' : ''),
                          },
                          n.createElement(
                            'strong',
                            null,
                            D.failed ? '试算失败：' : '结果：',
                          ),
                          n.createElement('span', null, D.text),
                        ),
                    ),
                );
              }),
              (t.renderFunctions = function () {
                var u = this,
                  e = this.state.functionFilter,
                  t = e.trim().toUpperCase(),
                  D = Object.entries(fe.l_)
                    .map(function (u) {
                      var e = u[0],
                        D = u[1];
                      return {
                        group: e,
                        items: Object.entries(D).filter(function (u) {
                          var D = u[0];
                          return e.includes(t) || D.includes(t);
                        }),
                      };
                    })
                    .filter(function (u) {
                      return u.items.length;
                    });
                return n.createElement(
                  'section',
                  { className: 'je-formula-panel' },
                  n.createElement('h3', null, '函数'),
                  n.createElement(f.Input, {
                    'aria-label': '搜索函数',
                    placeholder: '搜索函数',
                    value: e,
                    onChange: function (e) {
                      return u.setState({ functionFilter: e.target.value });
                    },
                  }),
                  n.createElement(
                    'div',
                    { className: 'je-formula-list' },
                    D.map(function (e, D) {
                      var a = e.group,
                        r = e.items;
                      return n.createElement(
                        'details',
                        { key: a + (t ? '-search' : ''), open: !!t || 0 === D },
                        n.createElement('summary', null, a),
                        r.map(function (e) {
                          var t = e[0],
                            D = e[1].parameters;
                          return n.createElement(
                            'button',
                            {
                              type: 'button',
                              key: t,
                              title: t + '(' + D + ')',
                              onClick: function () {
                                return u.insert(t + '()', !0);
                              },
                            },
                            t,
                          );
                        }),
                      );
                    }),
                    !D.length && n.createElement('p', null, '没有匹配的函数'),
                  ),
                );
              }),
              (t.renderVariables = function () {
                var u = this,
                  e = this.props.rows,
                  t = this.state.variableFilter,
                  D = t.trim().toLowerCase(),
                  a = e.filter(function (u) {
                    return [u.searchPath, u.value, u.tag].some(function (u) {
                      return null == u ? void 0 : u.toLowerCase().includes(D);
                    });
                  });
                return n.createElement(
                  'section',
                  { className: 'je-formula-panel' },
                  n.createElement('h3', null, '变量'),
                  n.createElement(f.Input, {
                    'aria-label': '搜索变量',
                    placeholder: '搜索名称或路径',
                    value: t,
                    onChange: function (e) {
                      return u.setState({ variableFilter: e.target.value });
                    },
                  }),
                  n.createElement(
                    'div',
                    { className: 'je-formula-list' },
                    a.map(function (e, t) {
                      var D = e.label,
                        a = e.value,
                        r = e.tag,
                        o = e.depth;
                      return n.createElement(
                        'div',
                        { key: t, style: { paddingLeft: 12 * o } },
                        a
                          ? n.createElement(
                              'button',
                              {
                                type: 'button',
                                title: a,
                                onClick: function () {
                                  return u.insert(a);
                                },
                              },
                              D,
                              r && n.createElement('small', null, r),
                            )
                          : n.createElement('strong', null, D),
                      );
                    }),
                    !a.length &&
                      n.createElement(
                        'p',
                        null,
                        e.length ? '没有匹配的变量' : '暂无可用变量',
                      ),
                  ),
                );
              }),
              (t.render = function () {
                var u = this,
                  e = this.props,
                  t = e.onCancel,
                  D = e.rows,
                  a = this.state,
                  r = a.draft,
                  o = a.error;
                return n.createElement(
                  f.Modal,
                  {
                    open: !0,
                    className: 'je-formula-modal',
                    title: '公式编辑器',
                    width: 1080,
                    onCancel: t,
                    onOk: this.save,
                    okText: '确认',
                    cancelText: '取消',
                  },
                  n.createElement(
                    'div',
                    { className: 'je-formula-dialog' },
                    this.renderFunctions(),
                    n.createElement(
                      'section',
                      { className: 'je-formula-panel je-formula-body' },
                      n.createElement('h3', null, '公式'),
                      n.createElement(f.Input.TextArea, {
                        className: 'je-formula-source',
                        'aria-label': '公式源码',
                        ref: this.editor,
                        value: r,
                        spellCheck: !1,
                        status: o ? 'error' : void 0,
                        placeholder: '输入公式，或选择函数和变量',
                        onChange: function (e) {
                          return u.edit(e.target.value);
                        },
                      }),
                      o &&
                        n.createElement(
                          'p',
                          { role: 'alert', className: 'je-formula-error' },
                          o,
                        ),
                      r &&
                        n.createElement(
                          'div',
                          {
                            'aria-label': '公式预览',
                            className: 'je-formula-preview',
                          },
                          n.createElement(ve, { source: r, rows: D }),
                        ),
                      this.renderTrial(),
                    ),
                    this.renderVariables(),
                  ),
                );
              }),
              e
            );
          })(n.PureComponent);
        function Se(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, D = Array(e); t < e; t++) D[t] = u[t];
          return D;
        }
        __webpack_require__(7251);
        var be = (function (u) {
          function e() {
            for (
              var e, t = arguments.length, D = new Array(t), n = 0;
              n < t;
              n++
            )
              D[n] = arguments[n];
            return (
              ((e = u.call.apply(u, [this].concat(D)) || this).state = {
                open: !1,
              }),
              (e.save = function (u) {
                var t = e.props,
                  D = t.onChange,
                  n = t.jsonStore,
                  a = t.keyRoute;
                t.targetJsonSchema.readOnly ||
                  (e.setState({ open: !1 }),
                  D ? D(u) : n.updateFormValueData(a, u));
              }),
              e
            );
          }
          D()(e, u);
          var t = e.prototype;
          return (
            (t.componentDidMount = function () {
              L.x.call(this, this.props.keyRoute);
            }),
            (t.componentDidUpdate = function (u) {
              (this.state.open &&
                this.props.targetJsonSchema.readOnly &&
                this.setState({ open: !1 }),
                u.keyRoute !== this.props.keyRoute &&
                  L.x.call(this, this.props.keyRoute));
            }),
            (t.render = function () {
              var u,
                e,
                t,
                D = this,
                a = this.props,
                r = a.jsonStore,
                o = a.schemaStore,
                l = a.targetJsonSchema,
                i = a.indexRoute,
                c = a.keyRoute,
                F = a.nodeKey,
                E = a.jsonKey,
                d =
                  null !== (u = (r.readField || r.getJSONDataByKeyRoute)(c)) &&
                  void 0 !== u
                    ? u
                    : l.default,
                m = 'string' == typeof d ? d : '',
                p = (function (u) {
                  var e = [];
                  return (
                    (function u(t, D, n, a) {
                      if (Array.isArray(t))
                        for (
                          var r,
                            o = (function (u, e) {
                              var t =
                                ('undefined' != typeof Symbol &&
                                  u[Symbol.iterator]) ||
                                u['@@iterator'];
                              if (t) return (t = t.call(u)).next.bind(t);
                              if (
                                Array.isArray(u) ||
                                (t = (function (u, e) {
                                  if (u) {
                                    if ('string' == typeof u) return Se(u, e);
                                    var t = {}.toString.call(u).slice(8, -1);
                                    return (
                                      'Object' === t &&
                                        u.constructor &&
                                        (t = u.constructor.name),
                                      'Map' === t || 'Set' === t
                                        ? Array.from(u)
                                        : 'Arguments' === t ||
                                            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(
                                              t,
                                            )
                                          ? Se(u, e)
                                          : void 0
                                    );
                                  }
                                })(u)) ||
                                (e && u && 'number' == typeof u.length)
                              ) {
                                t && (u = t);
                                var D = 0;
                                return function () {
                                  return D >= u.length
                                    ? { done: !0 }
                                    : { done: !1, value: u[D++] };
                                };
                              }
                              throw new TypeError(
                                'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
                              );
                            })(t);
                          !(r = o()).done;
                        ) {
                          var l = r.value;
                          if (
                            'string' == typeof (null == l ? void 0 : l.label)
                          ) {
                            var i =
                                'string' == typeof l.value ? l.value : void 0,
                              c = 'string' == typeof l.tag ? l.tag : void 0,
                              s = n ? n + '.' + l.label : l.label,
                              F = a + ' ' + l.label;
                            (e.push({
                              label: l.label,
                              value: i,
                              tag: c,
                              depth: D,
                              displayPath: s,
                              searchPath: F,
                            }),
                              u(l.children, D + 1, i ? s : n, F));
                          }
                        }
                    })(u, 0, '', ''),
                    e
                  );
                })(
                  Array.isArray(l.variables) && l.variables.length
                    ? l.variables
                    : null !==
                          (e =
                            null === (t = r.options) || void 0 === t
                              ? void 0
                              : t.formulaVariables) && void 0 !== e
                      ? e
                      : (0, s.getSchemaVariables)(o.jsonSchema, i),
                ),
                A = l.placeholder || '请输入公式';
              return n.createElement(
                'div',
                {
                  id: F,
                  className:
                    'wideScreen' === o.pageScreen
                      ? 'wide-screen-element-warp'
                      : 'mobile-screen-element-warp',
                  style: (0, C.K8)(l.style),
                },
                n.createElement(
                  'div',
                  {
                    className: 'element-title',
                    style: (0, C.K8)(l.titleStyle),
                  },
                  n.createElement(
                    f.Tooltip,
                    { title: l.description },
                    n.createElement(
                      'span',
                      { className: 'title-text' },
                      l.title,
                      l.isRequired &&
                        n.createElement(
                          'span',
                          { className: 'je-formula-error' },
                          ' *',
                        ),
                      l.showKey && '（' + E + '）',
                    ),
                  ),
                ),
                n.createElement(
                  'div',
                  {
                    className: 'content-item je-formula-field',
                    style: (0, C.K8)(l.contentStyle),
                  },
                  n.createElement(
                    f.Button,
                    {
                      className: 'je-formula-open',
                      'aria-label': '编辑公式：' + (l.title || E),
                      title: m || A,
                      disabled: l.readOnly,
                      onClick: function () {
                        return D.setState({ open: !0 });
                      },
                    },
                    n.createElement(
                      'span',
                      { className: 'je-formula-value' },
                      m
                        ? n.createElement(ve, { source: m, rows: p })
                        : n.createElement(
                            'span',
                            { className: 'je-formula-placeholder' },
                            A,
                          ),
                    ),
                    n.createElement(M.FunctionOutlined, null),
                  ),
                ),
                this.state.open &&
                  !l.readOnly &&
                  n.createElement(ge, {
                    key: JSON.stringify([c, m]),
                    initial: m,
                    rows: p,
                    required: l.isRequired,
                    getContext: function () {
                      return c ? b(r, c) : {};
                    },
                    onSave: this.save,
                    onCancel: function () {
                      return D.setState({ open: !1 });
                    },
                  }),
              );
            }),
            e
          );
        })(n.PureComponent);
        (j({ type: 'text-editor', component: Wu }),
          j({
            type: 'color',
            component: function (u) {
              var t = Au(u),
                D = t.value,
                a = t.save,
                r = u.targetJsonSchema,
                o = r.title,
                l = r.type,
                i = r.readOnly,
                c = 'wideScreen' !== u.schemaStore.pageScreen && (0, C.y8)(l);
              return n.createElement(
                Bu,
                e()({}, u, {
                  fieldClassName: c ? 'two-col-element-warp' : void 0,
                }),
                n.createElement(
                  'div',
                  { className: 'form-item-box' },
                  n.createElement(pe, {
                    className: 'color-btn',
                    label: o || '颜色',
                    value: D,
                    disabled: i,
                    onChange: function (u) {
                      return a(null != u ? u : 'initial');
                    },
                  }),
                ),
              );
            },
          }),
          j({ type: 'json', component: Be }),
          j({ type: 'codearea', component: ye.A }),
          j({ type: 'htmlarea', component: he }),
          j({ type: 'input-formula', component: be }),
          __webpack_require__(5096),
          j({
            type: 'box-style',
            component: (function (u) {
              function e(e) {
                var t;
                return (
                  ((t = u.call(this, e) || this).layoutStyleObj = {
                    top: '',
                    right: '',
                    bottom: '',
                    left: '',
                    quantity: 'px',
                  }),
                  (t.initBoxStyle = function () {
                    var u = (t.props.jsonStore || {}).getJSONDataByKeyRoute,
                      e = t.props,
                      D = e.keyRoute,
                      n = e.targetJsonSchema,
                      a = u && D && u(D),
                      r = n.properties.unit,
                      o = a.quantity,
                      l = a.unit || r.default;
                    if (
                      ((t.layoutStyleObj = {
                        top: '',
                        right: '',
                        bottom: '',
                        left: '',
                        quantity: o,
                      }),
                      l)
                    ) {
                      var i = l.split(' ');
                      1 === i.length
                        ? i[0] && i[0].indexOf(o) >= 0
                          ? ((t.layoutStyleObj.top = i[0]),
                            (t.layoutStyleObj.right = i[0]),
                            (t.layoutStyleObj.bottom = i[0]),
                            (t.layoutStyleObj.left = i[0]))
                          : 'auto' === i[0]
                            ? ((t.layoutStyleObj.top = 'auto'),
                              (t.layoutStyleObj.right = 'auto'),
                              (t.layoutStyleObj.bottom = 'auto'),
                              (t.layoutStyleObj.left = 'auto'))
                            : ((t.layoutStyleObj.top = '' + i[0] + o),
                              (t.layoutStyleObj.right = '' + i[0] + o),
                              (t.layoutStyleObj.bottom = '' + i[0] + o),
                              (t.layoutStyleObj.left = '' + i[0] + o))
                        : ((t.layoutStyleObj.top = i[0]),
                          (t.layoutStyleObj.right = i[1]),
                          (t.layoutStyleObj.bottom = i[2] || i[0]),
                          (t.layoutStyleObj.left = i[3] || i[1]));
                    } else
                      0 === l
                        ? ((t.layoutStyleObj.top = '' + l + o),
                          (t.layoutStyleObj.right = '' + l + o),
                          (t.layoutStyleObj.bottom = '' + l + o),
                          (t.layoutStyleObj.left = '' + l + o))
                        : ((t.layoutStyleObj.top = 'auto'),
                          (t.layoutStyleObj.right = 'auto'),
                          (t.layoutStyleObj.bottom = 'auto'),
                          (t.layoutStyleObj.left = 'auto'));
                  }),
                  (t.setLayoutBoxStyle = function (u, e, D) {
                    e
                      ? t.linkLayoutBoxStyle(u)
                      : ((t.layoutStyleObj[D] =
                          'auto' === u
                            ? 'auto'
                            : u
                              ? '' + u + t.layoutStyleObj.quantity
                              : 0 === u || '0' === u
                                ? '0' + t.layoutStyleObj.quantity
                                : 'auto'),
                        t.updateBoxStyleState());
                  }),
                  (t.linkLayoutBoxStyle = function (u) {
                    var e;
                    ((e =
                      'auto' === u
                        ? 'auto'
                        : 0 === u
                          ? '0' + t.layoutStyleObj.quantity
                          : u
                            ? '' + u + t.layoutStyleObj.quantity
                            : 'auto'),
                      (t.layoutStyleObj.top = e),
                      (t.layoutStyleObj.right = e),
                      (t.layoutStyleObj.bottom = e),
                      (t.layoutStyleObj.left = e),
                      t.updateBoxStyleState());
                  }),
                  (t.getStyleValNum = function (u) {
                    if ('auto' === u) return '';
                    if (u === '0' + t.layoutStyleObj.quantity || '0' === u)
                      return 0;
                    if (u) {
                      var e = u.indexOf(t.layoutStyleObj.quantity);
                      return e > -1 ? parseInt(u.substring(0, e)) : parseInt(u);
                    }
                    return 0;
                  }),
                  (t.updateBoxStyleState = function () {
                    var u = t.props,
                      e = u.keyRoute,
                      D = (u.jsonStore || {}).updateFormValueData,
                      n = t.state.renderAction;
                    (D(
                      e ? e + '-unit' : 'unit',
                      t.layoutStyleObj.top +
                        ' ' +
                        t.layoutStyleObj.right +
                        ' ' +
                        t.layoutStyleObj.bottom +
                        ' ' +
                        t.layoutStyleObj.left,
                    ),
                      t.setState({ renderAction: !n }));
                  }),
                  (t.state = { layoutStyleLock: !1, renderAction: !1 }),
                  (t.updateBoxStyleState = t.updateBoxStyleState.bind(t)),
                  (t.initBoxStyle = t.initBoxStyle.bind(t)),
                  t
                );
              }
              D()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  this.initBoxStyle();
                }),
                (t.componentWillReceiveProps = function (u) {
                  this.initBoxStyle();
                }),
                (t.render = function () {
                  var u = this,
                    e = this.props,
                    t = e.nodeKey,
                    D = e.jsonKey,
                    a = e.targetJsonSchema,
                    r = this.props,
                    o = r.schemaStore,
                    l = (r.jsonStore, (o || {}).pageScreen),
                    i = this.state,
                    F = i.renderAction,
                    E = i.layoutStyleLock,
                    d =
                      (a.readOnly,
                      a.style ? (0, C.K8)((0, c.toJS)(a.style)) : {}),
                    m = a.titleStyle
                      ? (0, C.K8)((0, c.toJS)(a.titleStyle))
                      : {},
                    p = a.contentStyle
                      ? (0, C.K8)((0, c.toJS)(a.contentStyle))
                      : {};
                  return n.createElement(
                    'div',
                    {
                      className:
                        ('wideScreen' === l
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp') +
                        ' ' +
                        (F ? 'render-mark' : ''),
                      id: t,
                      style: d,
                    },
                    n.createElement(
                      'div',
                      { className: 'element-title', style: m },
                      n.createElement(
                        f.Tooltip,
                        {
                          title: 'wideScreen' === l ? a.description : '',
                          placement: 'top',
                        },
                        n.createElement(
                          'span',
                          { className: 'title-text', title: a.title },
                          a.title,
                          a.showKey &&
                            n.createElement(
                              'span',
                              null,
                              '（',
                              (0, s.truncate)(D || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === l &&
                        a.description &&
                        n.createElement(
                          f.Tooltip,
                          { title: a.description, placement: 'top' },
                          n.createElement(M.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    n.createElement(
                      'div',
                      {
                        className: 'content-item layout-box-style-container',
                        style: p,
                      },
                      n.createElement(
                        'div',
                        { className: 'center-box' },
                        n.createElement(
                          f.Tooltip,
                          {
                            placement: 'top',
                            title: E ? '点击解锁联动' : '点击联动',
                          },
                          n.createElement('div', {
                            className: E ? 'lock-icon' : 'lock-icon unlock',
                            onClick: function (e) {
                              u.setState({ layoutStyleLock: !E });
                            },
                          }),
                        ),
                      ),
                      n.createElement(f.InputNumber, {
                        name: 'layoutPaddingTop',
                        className:
                          'layout-input-number layout-item layout-item-top\n            ' +
                          ('%' === this.layoutStyleObj.quantity
                            ? 'percent'
                            : this.layoutStyleObj.quantity) +
                          '-quantity-box',
                        size: 'small',
                        value: this.getStyleValNum(this.layoutStyleObj.top),
                        onPressEnter: function (e) {
                          var t = e.target.value;
                          u.setLayoutBoxStyle(t, E, 'top');
                        },
                        onBlur: function (e) {
                          var t = e.target.value;
                          u.setLayoutBoxStyle(t, E, 'top');
                        },
                      }),
                      n.createElement(f.InputNumber, {
                        name: 'layoutPaddingRight',
                        className:
                          'layout-input-number layout-item layout-item-right\n            ' +
                          ('%' === this.layoutStyleObj.quantity
                            ? 'percent'
                            : this.layoutStyleObj.quantity) +
                          '-quantity-box',
                        size: 'small',
                        value: this.getStyleValNum(this.layoutStyleObj.right),
                        onPressEnter: function (e) {
                          var t = e.target.value;
                          u.setLayoutBoxStyle(t, E, 'right');
                        },
                        onBlur: function (e) {
                          var t = e.target.value;
                          u.setLayoutBoxStyle(t, E, 'right');
                        },
                      }),
                      n.createElement(f.InputNumber, {
                        name: 'layoutPaddingBottom',
                        className:
                          'layout-input-number layout-item layout-item-bottom\n            ' +
                          ('%' === this.layoutStyleObj.quantity
                            ? 'percent'
                            : this.layoutStyleObj.quantity) +
                          '-quantity-box',
                        size: 'small',
                        value: this.getStyleValNum(this.layoutStyleObj.bottom),
                        onPressEnter: function (e) {
                          var t = e.target.value;
                          u.setLayoutBoxStyle(t, E, 'bottom');
                        },
                        onBlur: function (e) {
                          var t = e.target.value;
                          u.setLayoutBoxStyle(t, E, 'bottom');
                        },
                      }),
                      n.createElement(f.InputNumber, {
                        name: 'layoutPaddingLeft',
                        className:
                          'layout-input-number layout-item layout-item-left\n            ' +
                          ('%' === this.layoutStyleObj.quantity
                            ? 'percent'
                            : this.layoutStyleObj.quantity) +
                          '-quantity-box',
                        size: 'small',
                        value: this.getStyleValNum(this.layoutStyleObj.left),
                        onPressEnter: function (e) {
                          var t = e.target.value;
                          u.setLayoutBoxStyle(t, E, 'left');
                        },
                        onBlur: function (e) {
                          var t = e.target.value;
                          u.setLayoutBoxStyle(t, E, 'left');
                        },
                      }),
                    ),
                  );
                }),
                e
              );
            })(n.PureComponent),
          }),
          __webpack_require__(8678),
          j({
            type: 'dynamic-data',
            component: (function (u) {
              function e(e) {
                var t;
                return (
                  ((t = u.call(this, e) || this).handleValueChange = function (
                    u,
                    e,
                  ) {
                    (0, (t.props.jsonStore || {}).updateFormValueData)(u, e);
                  }),
                  (t.switchFilterBtn = function () {
                    var u = t.state.isShowFilter;
                    t.setState({ isShowFilter: !u });
                  }),
                  (t.tabChange = function (u) {
                    var e = t.props,
                      D = e.keyRoute,
                      n = (e.jsonStore || {}).triggerChangeAction;
                    (t.handleValueChange(D + '-type', u),
                      setTimeout(function () {
                        n();
                      }, 100));
                  }),
                  (t.handleApiConfigChange = function (u) {
                    var e = t.props,
                      D = e.keyRoute,
                      n = (e.jsonStore || {}).triggerChangeAction;
                    (t.handleValueChange(D + '-config', u),
                      setTimeout(function () {
                        n();
                      }, 100));
                  }),
                  (t.state = { isShowFilter: !1 }),
                  (t.switchFilterBtn = t.switchFilterBtn.bind(t)),
                  t
                );
              }
              D()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  L.x.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u = this,
                    e = this.props,
                    t = e.schemaStore,
                    D = e.jsonStore,
                    a = (t || {}).pageScreen,
                    r = D || {},
                    o = r.getJSONDataByKeyRoute,
                    l = r.triggerChange,
                    i = this.props,
                    F = i.keyRoute,
                    E = i.jsonKey,
                    d = i.nodeKey,
                    m = i.indexRoute,
                    p = i.targetJsonSchema,
                    A = i.renderChild,
                    B = this.state.isShowFilter,
                    y = p.type,
                    h = o(F) || {},
                    v = p.properties.type || {},
                    g = h.type || v.default,
                    S = (h.config, p.properties.data || {}),
                    b = p.properties.config || {},
                    _ = p.style ? (0, C.K8)((0, c.toJS)(p.style)) : {},
                    w = p.titleStyle
                      ? (0, C.K8)((0, c.toJS)(p.titleStyle))
                      : {},
                    x = p.contentStyle
                      ? (0, C.K8)((0, c.toJS)(p.contentStyle))
                      : {};
                  return n.createElement(
                    'div',
                    {
                      className:
                        'mobile-screen-element-warp dynamic-data-schema',
                      key: d + '-' + l,
                      id: d,
                      style: _,
                    },
                    n.createElement(
                      'div',
                      { className: 'element-title', style: w },
                      n.createElement(
                        f.Tooltip,
                        {
                          title: 'wideScreen' === a ? p.description : '',
                          placement: 'top',
                        },
                        n.createElement(
                          'span',
                          { className: 'title-text', title: p.title },
                          p.title,
                          p.showKey &&
                            n.createElement(
                              'span',
                              null,
                              '（',
                              (0, s.truncate)(E || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === a &&
                        p.description &&
                        n.createElement(
                          f.Tooltip,
                          { title: p.description, placement: 'top' },
                          n.createElement(M.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    n.createElement(
                      'div',
                      { className: 'content-item', style: x },
                      n.createElement(
                        'div',
                        { className: 'dynamic-data-tab-radio-box' },
                        n.createElement(
                          'div',
                          { className: 'dynamic-data-tab-radio' },
                          n.createElement(
                            'div',
                            {
                              className:
                                'tab-radio ' +
                                ('local' === g ? 'tab-radio-active' : ''),
                              onClick: function (e) {
                                u.tabChange('local');
                              },
                            },
                            '本地数据',
                          ),
                          n.createElement(
                            'div',
                            {
                              className:
                                'tab-radio ' +
                                ('remote' === g ? 'tab-radio-active' : ''),
                              onClick: function (e) {
                                u.tabChange('remote');
                              },
                            },
                            '接口数据',
                          ),
                        ),
                      ),
                      n.createElement(
                        'div',
                        {
                          className:
                            'dynamic-dat-tabPane ' +
                            ('local' === g ? 'dynamic-dat-tabPane-active' : ''),
                        },
                        n.createElement(
                          'div',
                          { className: 'json-form-box' },
                          n.createElement(
                            f.Tooltip,
                            {
                              title: B
                                ? '点击隐藏数据过滤器'
                                : '点击显示数据过滤器',
                              placement: 'top',
                            },
                            n.createElement(M.FilterOutlined, {
                              className: 'filter-btn',
                              onClick: this.switchFilterBtn,
                            }),
                          ),
                          A({
                            rendererType: 'json',
                            parentType: y,
                            jsonKey: 'data',
                            indexRoute: m ? m + '-2' : '2',
                            keyRoute: F ? F + '-data' : 'data',
                            nodeKey: d + '-data',
                            targetJsonSchema: S,
                          }),
                          n.createElement(
                            'div',
                            { className: 'filter-func-box' },
                            B &&
                              A({
                                rendererType: 'codearea',
                                isIgnoreWarn: !0,
                                parentType: y,
                                jsonKey: 'localFilter',
                                indexRoute: m ? m + '-3' : '3',
                                keyRoute: F
                                  ? F + '-localFilter'
                                  : 'localFilter',
                                nodeKey: d + '-localFilter',
                                targetJsonSchema: p.properties.localFilter,
                              }),
                          ),
                        ),
                      ),
                      n.createElement(
                        'div',
                        {
                          className:
                            'dynamic-dat-tabPane ' +
                            ('remote' === g
                              ? 'dynamic-dat-tabPane-active'
                              : ''),
                        },
                        n.createElement(
                          'div',
                          { className: 'json-form-box' },
                          A({
                            rendererType: 'api',
                            parentType: y,
                            jsonKey: 'config',
                            indexRoute: m ? m + '-1' : '1',
                            keyRoute: F ? F + '-config' : 'config',
                            nodeKey: d + '-config',
                            targetJsonSchema: b,
                            onChange: this.handleApiConfigChange,
                          }),
                        ),
                      ),
                    ),
                  );
                }),
                e
              );
            })(n.PureComponent),
          }),
          j({
            type: 'event',
            component: (function (u) {
              function e(e) {
                var t;
                return (
                  ((t = u.call(this, e) || this).state = {
                    jsonView: !1,
                    isClosed: !1,
                  }),
                  t
                );
              }
              D()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  L.x.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u,
                    e = this,
                    t = this.props,
                    D = t.schemaStore,
                    a = t.jsonStore,
                    r = (D || {}).pageScreen,
                    o = this.props,
                    l = o.keyRoute,
                    i = o.jsonKey,
                    F = o.nodeKey,
                    E = o.indexRoute,
                    d = o.targetJsonSchema,
                    m = o.renderChild,
                    p = d.type,
                    A = this.state,
                    B = A.jsonView,
                    y = A.isClosed,
                    h = d.properties.type || {},
                    v = d.properties.register || {},
                    g = d.properties.actionFunc || {},
                    S = d.properties.trigger || {},
                    b = d.properties.eventData || {},
                    _ = h.default,
                    w = null === (u = d.showCodeViewBtn) || void 0 === u || u,
                    x = d.style ? (0, C.K8)((0, c.toJS)(d.style)) : {},
                    N = d.titleStyle
                      ? (0, C.K8)((0, c.toJS)(d.titleStyle))
                      : {},
                    O = d.contentStyle
                      ? (0, C.K8)((0, c.toJS)(d.contentStyle))
                      : {};
                  return n.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === r
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: F,
                      style: x,
                    },
                    n.createElement(
                      'div',
                      { className: 'element-title', style: N },
                      n.createElement(
                        f.Tooltip,
                        {
                          title: 'wideScreen' === r ? d.description : '',
                          placement: 'top',
                        },
                        n.createElement(
                          'span',
                          { className: 'title-text', title: d.title },
                          d.title,
                          d.showKey &&
                            n.createElement(
                              'span',
                              null,
                              '（',
                              (0, s.truncate)(i || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === r &&
                        d.description &&
                        n.createElement(
                          f.Tooltip,
                          { title: d.description, placement: 'top' },
                          n.createElement(M.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    n.createElement(
                      'div',
                      {
                        className: 'element-title-card-warp content-item',
                        style: O,
                      },
                      n.createElement(
                        'div',
                        {
                          className: 'element-title',
                          onClick: function (u) {
                            (e.setState({ isClosed: !y }),
                              u.preventDefault(),
                              u.stopPropagation());
                          },
                        },
                        n.createElement(
                          'span',
                          { className: 'title-text' },
                          '事件配置',
                        ),
                        y
                          ? n.createElement(M.RightOutlined, {
                              className: 'close-operate-btn',
                            })
                          : n.createElement(M.DownOutlined, {
                              className: 'close-operate-btn',
                            }),
                        w &&
                          n.createElement(
                            'div',
                            {
                              className: 'display-source-btn',
                              onClick: function (u) {
                                (e.setState({ jsonView: !B }),
                                  u.preventDefault(),
                                  u.stopPropagation());
                              },
                            },
                            n.createElement(
                              f.Tooltip,
                              { title: B ? '关闭源码模式' : '开启源码模式' },
                              n.createElement(Z, {
                                className: B ? 'info-icon active' : 'info-icon',
                              }),
                            ),
                          ),
                      ),
                      n.createElement(
                        'div',
                        {
                          className:
                            'content-item object-content ' +
                            (B ? 'json-view-array' : '') +
                            ' ' +
                            (y ? 'closed' : ''),
                        },
                        !B &&
                          'on' === _ &&
                          n.createElement(
                            n.Fragment,
                            null,
                            v &&
                              m({
                                rendererType: 'input',
                                parentType: p,
                                jsonKey: 'register',
                                indexRoute: E ? E + '-1' : '1',
                                keyRoute: l ? l + '-register' : 'register',
                                nodeKey: F + '-register',
                                targetJsonSchema: v,
                              }),
                            g &&
                              m({
                                rendererType: 'codearea',
                                parentType: p,
                                jsonKey: 'actionFunc',
                                indexRoute: E ? E + '-2' : '2',
                                keyRoute: l ? l + '-actionFunc' : 'actionFunc',
                                nodeKey: F + '-actionFunc',
                                targetJsonSchema: g,
                              }),
                          ),
                        !B &&
                          'emit' === _ &&
                          n.createElement(
                            n.Fragment,
                            null,
                            S &&
                              m({
                                rendererType: 'input',
                                parentType: p,
                                jsonKey: 'trigger',
                                indexRoute: E ? E + '-1' : '1',
                                keyRoute: l ? l + '-trigger' : 'trigger',
                                nodeKey: F + '-trigger',
                                targetJsonSchema: S,
                              }),
                            b &&
                              m({
                                rendererType: 'json',
                                parentType: p,
                                jsonKey: 'eventData',
                                indexRoute: E ? E + '-2' : '2',
                                keyRoute: l ? l + '-eventData' : 'eventData',
                                nodeKey: F + '-eventData',
                                targetJsonSchema: b,
                              }),
                          ),
                        B &&
                          n.createElement(q, {
                            kind: 'object',
                            jsonData: a.getJSONDataByKeyRoute(l),
                            readOnly: d.readOnly,
                            onChange: function (u) {
                              return l
                                ? a.updateFormValueData(l, u)
                                : a.jsonChange(u);
                            },
                            maxLines: 33,
                          }),
                      ),
                    ),
                  );
                }),
                e
              );
            })(n.PureComponent),
          }),
          __webpack_require__(5584),
          j({
            type: 'datasource',
            component: (function (u) {
              function e(e) {
                var t;
                return (
                  ((t = u.call(this, e) || this).switchFilterBtn = function () {
                    var u = t.state.isShowFilter;
                    t.setState({ isShowFilter: !u });
                  }),
                  (t.state = { isShowFilter: !1, jsonView: !1, isClosed: !1 }),
                  (t.switchFilterBtn = t.switchFilterBtn.bind(t)),
                  t
                );
              }
              D()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  L.x.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u,
                    e = this,
                    t = this.props,
                    D = t.schemaStore,
                    a = t.jsonStore,
                    r = t.renderChild,
                    o = (D || {}).pageScreen,
                    l = this.props,
                    i = l.keyRoute,
                    F = l.jsonKey,
                    E = l.nodeKey,
                    d = l.indexRoute,
                    m = l.targetJsonSchema,
                    p = this.state,
                    A = p.jsonView,
                    B = p.isClosed,
                    y = p.isShowFilter,
                    h = m.type,
                    v = (m.readOnly, m.properties.type || {}),
                    g = m.properties.data || {},
                    S = m.properties.filter || {},
                    b = v.default,
                    _ = null === (u = m.showCodeViewBtn) || void 0 === u || u,
                    w = m.style ? (0, C.K8)((0, c.toJS)(m.style)) : {},
                    x = m.titleStyle
                      ? (0, C.K8)((0, c.toJS)(m.titleStyle))
                      : {},
                    N = m.contentStyle
                      ? (0, C.K8)((0, c.toJS)(m.contentStyle))
                      : {};
                  return n.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === o
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: E,
                      style: w,
                    },
                    n.createElement(
                      'div',
                      { className: 'element-title', style: x },
                      n.createElement(
                        f.Tooltip,
                        {
                          title: 'wideScreen' === o ? m.description : '',
                          placement: 'top',
                        },
                        n.createElement(
                          'span',
                          { className: 'title-text', title: m.title },
                          m.title,
                          m.showKey &&
                            n.createElement(
                              'span',
                              null,
                              '（',
                              (0, s.truncate)(F || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === o &&
                        m.description &&
                        n.createElement(
                          f.Tooltip,
                          { title: m.description, placement: 'top' },
                          n.createElement(M.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    n.createElement(
                      'div',
                      {
                        className: 'element-title-card-warp content-item',
                        style: N,
                      },
                      n.createElement(
                        'div',
                        {
                          className: 'element-title',
                          onClick: function (u) {
                            (e.setState({ isClosed: !B }),
                              u.preventDefault(),
                              u.stopPropagation());
                          },
                        },
                        n.createElement(
                          'span',
                          { className: 'title-text' },
                          '数据源配置',
                        ),
                        B
                          ? n.createElement(M.RightOutlined, {
                              className: 'close-operate-btn',
                            })
                          : n.createElement(M.DownOutlined, {
                              className: 'close-operate-btn',
                            }),
                        _ &&
                          n.createElement(
                            'div',
                            {
                              className: 'display-source-btn',
                              onClick: function (u) {
                                (e.setState({ jsonView: !A }),
                                  u.preventDefault(),
                                  u.stopPropagation());
                              },
                            },
                            n.createElement(
                              f.Tooltip,
                              { title: A ? '关闭源码模式' : '开启源码模式' },
                              n.createElement(Z, {
                                className: A ? 'info-icon active' : 'info-icon',
                              }),
                            ),
                          ),
                      ),
                      n.createElement(
                        'div',
                        {
                          className:
                            'content-item object-content ' +
                            (A ? 'json-view-array' : '') +
                            ' ' +
                            (B ? 'closed' : ''),
                        },
                        !A &&
                          'local' === b &&
                          n.createElement(
                            n.Fragment,
                            null,
                            n.createElement(
                              'div',
                              { className: 'ace-editor-box code-area-item' },
                              n.createElement(
                                f.Tooltip,
                                {
                                  title: y
                                    ? '点击隐藏数据过滤器'
                                    : '点击显示数据过滤器',
                                  placement: 'top',
                                },
                                n.createElement(M.FilterOutlined, {
                                  className: 'filter-btn',
                                  onClick: this.switchFilterBtn,
                                }),
                              ),
                              r({
                                rendererType: 'json',
                                parentType: h,
                                jsonKey: 'data',
                                indexRoute: d ? d + '-1' : '1',
                                keyRoute: i ? i + '-data' : 'data',
                                nodeKey: E + '-data',
                                targetJsonSchema: g,
                                key: E + '-data',
                              }),
                            ),
                            y &&
                              r({
                                rendererType: 'codearea',
                                parentType: h,
                                jsonKey: 'filter',
                                indexRoute: d ? d + '-2' : '2',
                                keyRoute: i ? i + '-filter' : 'filter',
                                nodeKey: E + '-filter',
                                targetJsonSchema: S,
                              }),
                          ),
                        !A &&
                          'remote' === b &&
                          n.createElement(
                            n.Fragment,
                            null,
                            n.createElement(
                              'div',
                              { className: 'url-editor-box' },
                              r({
                                rendererType: 'url',
                                parentType: h,
                                jsonKey: 'data',
                                indexRoute: d ? d + '-1' : '1',
                                keyRoute: i ? i + '-data' : 'data',
                                nodeKey: E + '-data',
                                targetJsonSchema: g,
                              }),
                              n.createElement(
                                f.Tooltip,
                                {
                                  title: '点击设置数据过滤器',
                                  placement: 'top',
                                },
                                n.createElement(M.FilterOutlined, {
                                  className: 'filter-url-btn',
                                  onClick: this.switchFilterBtn,
                                }),
                              ),
                            ),
                            y &&
                              r({
                                rendererType: 'codearea',
                                parentType: h,
                                jsonKey: 'filter',
                                indexRoute: d ? d + '-2' : '2',
                                keyRoute: i ? i + '-filter' : 'filter',
                                nodeKey: E + '-filter',
                                targetJsonSchema: S,
                              }),
                          ),
                        A &&
                          n.createElement(q, {
                            kind: 'object',
                            jsonData: a.getJSONDataByKeyRoute(i),
                            readOnly: m.readOnly,
                            onChange: function (u) {
                              return i
                                ? a.updateFormValueData(i, u)
                                : a.jsonChange(u);
                            },
                            maxLines: 33,
                          }),
                      ),
                    ),
                  );
                }),
                e
              );
            })(n.PureComponent),
          }),
          __webpack_require__(5744));
        var _e,
          we = [
            ['left', '左对齐', M.AlignLeftOutlined],
            ['center', '居中', M.AlignCenterOutlined],
            ['right', '右对齐', M.AlignRightOutlined],
            ['justify', '两端对齐', M.MenuOutlined],
          ],
          xe = [
            ['top', '顶部对齐', M.VerticalAlignTopOutlined],
            ['middle', '垂直居中', M.VerticalAlignMiddleOutlined],
            ['bottom', '底部对齐', M.VerticalAlignBottomOutlined],
          ],
          Ne =
            null ===
              (_e = s.reportTextFields.find(function (u) {
                return 'fontWeight' === u.key;
              })) || void 0 === _e
              ? void 0
              : _e.options;
        j({
          type: 'text-style',
          component: function (u) {
            var t,
              D = Au(u),
              a = D.value,
              r = D.patch,
              o = D.update,
              l = u.targetJsonSchema,
              i = l.fields,
              c = l.readOnly,
              F = Array.isArray(i) ? i : s.defaultReportTextFields,
              E = function (u) {
                return F.includes(u);
              },
              C = n.useState(!1),
              d = C[0],
              m = C[1],
              p =
                [
                  'fontStyle',
                  'textDecoration',
                  'textAlign',
                  'verticalAlign',
                ].some(E) &&
                n.createElement(
                  'button',
                  {
                    type: 'button',
                    className: 'je-text-toggle',
                    'aria-label': '更多字体样式',
                    title: d ? '收起更多字体样式' : '展开更多字体样式',
                    'aria-expanded': d,
                    onClick: function () {
                      return m(function (u) {
                        return !u;
                      });
                    },
                  },
                  n.createElement(M.UnorderedListOutlined, null),
                ),
              A =
                null == (null == a ? void 0 : a.fontFamily) &&
                null != (null == a ? void 0 : a['font-family'])
                  ? 'font-family'
                  : 'fontFamily';
            function B(u, e) {
              var t,
                D = String(
                  null !== (t = null == a ? void 0 : a[u]) && void 0 !== t
                    ? t
                    : '',
                );
              return n.createElement(f.Input, {
                key: D,
                'aria-label': e,
                placeholder: e,
                disabled: c,
                defaultValue: D,
                onPressEnter: function (u) {
                  return u.currentTarget.blur();
                },
                onBlur: function (e) {
                  var t = e.target.value.trim();
                  t !== D &&
                    r(u, /^\d+(?:\.\d+)?$/.test(t) ? Number(t) : t || void 0);
                },
              });
            }
            function y(u, e, t, D) {
              return n.createElement(
                'button',
                {
                  key: u,
                  type: 'button',
                  'aria-label': u,
                  title: u,
                  'aria-pressed': t,
                  disabled: c,
                  onClick: D,
                },
                n.createElement(e, null),
              );
            }
            function h(u, e, t) {
              var D;
              return y(
                e,
                t,
                String(
                  null !== (D = null == a ? void 0 : a.textDecoration) &&
                    void 0 !== D
                    ? D
                    : '',
                )
                  .split(/\s+/)
                  .includes(u),
                function () {
                  return o(function (e) {
                    var t,
                      D = String(
                        null !== (t = e.textDecoration) && void 0 !== t
                          ? t
                          : '',
                      )
                        .split(/\s+/)
                        .filter(function (u) {
                          return (
                            u &&
                            ![
                              'none',
                              'inherit',
                              'initial',
                              'unset',
                              'revert',
                              'revert-layer',
                            ].includes(u)
                          );
                        });
                    return pu(
                      e,
                      'textDecoration',
                      (D.includes(u)
                        ? D.filter(function (e) {
                            return e !== u;
                          })
                        : [].concat(D, [u])
                      ).join(' ') || void 0,
                    );
                  });
                },
              );
            }
            function v(u, e) {
              return n.createElement(
                'div',
                {
                  className: 'je-text-tools',
                  role: 'group',
                  'aria-label': 'textAlign' === u ? '水平对齐' : '垂直对齐',
                },
                e.map(function (e) {
                  var t = e[0];
                  return y(
                    e[1],
                    e[2],
                    (null == a ? void 0 : a[u]) === t,
                    function () {
                      return r(
                        u,
                        (null == a ? void 0 : a[u]) === t ? void 0 : t,
                      );
                    },
                  );
                }),
              );
            }
            return n.createElement(
              Bu,
              e()({}, u, { titleAction: p }),
              n.createElement(
                'div',
                { className: 'je-text-style' },
                (E('color') || E('fontSize')) &&
                  n.createElement(
                    'div',
                    { className: 'je-text-primary' },
                    E('color') &&
                      n.createElement(
                        f.ColorPicker,
                        {
                          disabled: c,
                          value: (null == a ? void 0 : a.color) || null,
                          onChangeComplete: function (u) {
                            return r('color', u.toRgbString());
                          },
                          panelRender: function (u) {
                            var e;
                            return n.createElement(
                              n.Fragment,
                              null,
                              u,
                              n.createElement(f.Input, {
                                'aria-label': '颜色值',
                                placeholder: 'CSS 颜色',
                                value:
                                  null !== (e = null == a ? void 0 : a.color) &&
                                  void 0 !== e
                                    ? e
                                    : '',
                                onChange: function (u) {
                                  return r('color', u.target.value || void 0);
                                },
                              }),
                            );
                          },
                        },
                        n.createElement(
                          'button',
                          {
                            type: 'button',
                            className: 'je-text-color',
                            'aria-label': '文字颜色',
                            title: (null == a ? void 0 : a.color) || '文字颜色',
                            disabled: c,
                          },
                          n.createElement('span', {
                            style: {
                              backgroundColor: null == a ? void 0 : a.color,
                            },
                          }),
                        ),
                      ),
                    E('fontSize') && B('fontSize', '字号'),
                  ),
                ['fontWeight', 'lineHeight', 'fontFamily'].some(E) &&
                  n.createElement(
                    'div',
                    { className: 'je-text-metrics' },
                    E('fontWeight') &&
                      n.createElement(
                        'div',
                        null,
                        n.createElement(f.Select, {
                          'aria-label': '字重',
                          placeholder: '字重',
                          allowClear: !0,
                          disabled: c,
                          value: null == a ? void 0 : a.fontWeight,
                          options: Ne,
                          onChange: function (u) {
                            return r('fontWeight', u);
                          },
                        }),
                        n.createElement('span', null, '字重'),
                      ),
                    E('lineHeight') &&
                      n.createElement(
                        'div',
                        null,
                        B('lineHeight', '行高'),
                        n.createElement('span', null, '行高'),
                      ),
                    E('fontFamily') &&
                      n.createElement(
                        'div',
                        null,
                        n.createElement(f.Input, {
                          'aria-label': '字体族',
                          placeholder: '字体',
                          disabled: c,
                          value:
                            null !== (t = null == a ? void 0 : a[A]) &&
                            void 0 !== t
                              ? t
                              : '',
                          onChange: function (u) {
                            return r(A, u.target.value || void 0);
                          },
                        }),
                        n.createElement('span', null, '字体'),
                      ),
                  ),
                d &&
                  (E('fontStyle') || E('textDecoration')) &&
                  n.createElement(
                    'div',
                    {
                      className: 'je-text-tools',
                      role: 'group',
                      'aria-label': '文字修饰',
                    },
                    E('fontStyle') &&
                      y(
                        '斜体',
                        M.ItalicOutlined,
                        'italic' === (null == a ? void 0 : a.fontStyle),
                        function () {
                          return r(
                            'fontStyle',
                            'italic' === (null == a ? void 0 : a.fontStyle)
                              ? void 0
                              : 'italic',
                          );
                        },
                      ),
                    E('textDecoration') &&
                      n.createElement(
                        n.Fragment,
                        null,
                        h('underline', '下划线', M.UnderlineOutlined),
                        h('line-through', '删除线', M.StrikethroughOutlined),
                      ),
                  ),
                d &&
                  (E('textAlign') || E('verticalAlign')) &&
                  n.createElement(
                    'div',
                    { className: 'je-text-alignment' },
                    E('textAlign') && v('textAlign', we),
                    E('verticalAlign') && v('verticalAlign', xe),
                  ),
              ),
            );
          },
        });
        var Oe = {
            row: n.createElement(
              'svg',
              {
                viewBox: '0 0 19 9',
                'aria-hidden': 'true',
                focusable: 'false',
              },
              n.createElement('path', {
                d: 'M16 4h-4v1h4v2l3-2.5L16 2v2zM6 0h5v9H6z',
              }),
              n.createElement('path', { opacity: '.4', d: 'M1 1h3v7H1z' }),
              n.createElement('path', { d: 'M1 1v7h3V1H1zM0 0h5v9H0V0z' }),
            ),
            column: n.createElement(
              'svg',
              {
                viewBox: '0 0 9 18',
                'aria-hidden': 'true',
                focusable: 'false',
              },
              n.createElement('path', {
                d: 'M0 6h9v5H0zm5 9v-3H4v3H2l2.5 3L7 15H5z',
              }),
              n.createElement('path', { opacity: '.4', d: 'M1 1h7v3H1z' }),
              n.createElement('path', { d: 'M1 1v3h7V1H1zM0 0h9v5H0V0z' }),
            ),
            justifyStart: n.createElement(
              'svg',
              {
                viewBox: '0 0 24 17',
                'aria-hidden': 'true',
                focusable: 'false',
              },
              n.createElement('path', { opacity: '.5', d: 'M0 0h1v17H0z' }),
              n.createElement('path', { d: 'M8 4h5v9H8z' }),
              n.createElement('path', { opacity: '.4', d: 'M3 5h3v7H3z' }),
              n.createElement('path', { d: 'M3 5v7h3V5H3zM2 4h5v9H2V4z' }),
            ),
            justifyCenter: n.createElement(
              'svg',
              {
                viewBox: '0 0 13 17',
                'aria-hidden': 'true',
                focusable: 'false',
              },
              n.createElement('path', { opacity: '.5', d: 'M6 0h1v17H6z' }),
              n.createElement('path', { d: 'M8 4h5v9H8z' }),
              n.createElement('path', { opacity: '.4', d: 'M1 5h3v7H1z' }),
              n.createElement('path', { d: 'M1 5v7h3V5H1zM0 4h5v9H0V4z' }),
            ),
            justifyEnd: n.createElement(
              'svg',
              {
                viewBox: '0 0 24 17',
                'aria-hidden': 'true',
                focusable: 'false',
              },
              n.createElement('path', { opacity: '.5', d: 'M23 0h1v17h-1z' }),
              n.createElement('path', { d: 'M17 4h5v9h-5z' }),
              n.createElement('path', { opacity: '.4', d: 'M12 5h3v7h-3z' }),
              n.createElement('path', { d: 'M12 5v7h3V5h-3zm-1-1h5v9h-5V4z' }),
            ),
            between: n.createElement(
              'svg',
              {
                viewBox: '0 0 24 17',
                'aria-hidden': 'true',
                focusable: 'false',
              },
              n.createElement('path', {
                opacity: '.5',
                d: 'M0 0h1v17H0zm23 0h1v17h-1z',
              }),
              n.createElement('path', { d: 'M17 4h5v9h-5z' }),
              n.createElement('path', { opacity: '.4', d: 'M3 5h3v7H3z' }),
              n.createElement('path', { d: 'M3 5v7h3V5H3zM2 4h5v9H2V4z' }),
            ),
            around: n.createElement(
              'svg',
              {
                viewBox: '0 0 16 17',
                'aria-hidden': 'true',
                focusable: 'false',
              },
              n.createElement('path', {
                opacity: '.5',
                d: 'M2 0h1v17H2V0zm0 3.5h1v10H2v-10zM13 0h1v17h-1V0zm0 3.5h1v10h-1v-10z',
              }),
              n.createElement('path', { d: 'M11 4h5v9h-5z' }),
              n.createElement('path', { opacity: '.4', d: 'M1 5h3v7H1z' }),
              n.createElement('path', { d: 'M1 5v7h3V5H1zM0 4h5v9H0V4z' }),
            ),
            alignStart: n.createElement(
              'svg',
              {
                viewBox: '0 0 21 18',
                'aria-hidden': 'true',
                focusable: 'false',
              },
              n.createElement('path', { opacity: '.5', d: 'M0 0h21v1H0z' }),
              n.createElement('path', { d: 'M11 2h5v9h-5z' }),
              n.createElement('path', { opacity: '.4', d: 'M6 3h3v7H6z' }),
              n.createElement('path', { d: 'M6 3v7h3V3H6zM5 2h5v9H5V2z' }),
            ),
            alignCenter: n.createElement(
              'svg',
              {
                viewBox: '0 0 21 9',
                'aria-hidden': 'true',
                focusable: 'false',
              },
              n.createElement('path', {
                opacity: '.5',
                d: 'M0 4h21v1H0V4zm4.5 0h6v1h-6V4zm6 0h6v1h-6V4z',
              }),
              n.createElement('path', { d: 'M11 0h5v9h-5z' }),
              n.createElement('path', { opacity: '.4', d: 'M6 1h3v7H6z' }),
              n.createElement('path', { d: 'M6 1v7h3V1H6zM5 0h5v9H5V0z' }),
            ),
            alignEnd: n.createElement(
              'svg',
              {
                viewBox: '0 0 21 18',
                'aria-hidden': 'true',
                focusable: 'false',
              },
              n.createElement('path', { opacity: '.5', d: 'M0 17h21v1H0z' }),
              n.createElement('path', { d: 'M11 7h5v9h-5z' }),
              n.createElement('path', { opacity: '.4', d: 'M6 8h3v7H6z' }),
              n.createElement('path', { d: 'M6 8v7h3V8H6zM5 7h5v9H5V7z' }),
            ),
            baseline: n.createElement(
              'svg',
              {
                viewBox: '0 0 21 11',
                'aria-hidden': 'true',
                focusable: 'false',
              },
              n.createElement('path', {
                opacity: '.5',
                d: 'M0 5h21v1H0V5zm4.5 0h6v1h-6V5zm6 0h6v1h-6V5z',
              }),
              n.createElement('path', { d: 'M11 1h5v9h-5V1zm1 1h3v3h-3V2z' }),
              n.createElement('path', { opacity: '.4', d: 'M6 5h3v5H6z' }),
              n.createElement('path', { d: 'M6 3v7h3V3H6zM5 2h5v9H5V2z' }),
            ),
            stretch: n.createElement(
              'svg',
              {
                viewBox: '0 0 21 18',
                'aria-hidden': 'true',
                focusable: 'false',
              },
              n.createElement('path', {
                opacity: '.5',
                d: 'M0 17h21v1H0zM0 0h21v1H0z',
              }),
              n.createElement('path', { d: 'M11 2h5v14h-5z' }),
              n.createElement('path', { opacity: '.4', d: 'M6 3h3v12H6z' }),
              n.createElement('path', { d: 'M6 3v12h3V3H6zM5 2h5v14H5V2z' }),
            ),
          },
          je =
            (__webpack_require__(2448),
            [
              { value: 'row', label: '水平方向', icon: 'row' },
              { value: 'column', label: '垂直方向', icon: 'column' },
              {
                value: 'row-reverse',
                label: '水平反向',
                icon: 'row',
                rotation: 180,
              },
              {
                value: 'column-reverse',
                label: '垂直反向',
                icon: 'column',
                rotation: 180,
              },
            ]);
        (j({
          type: 'flex-style',
          component: function (u) {
            var t = Au(u),
              D = t.value,
              a = t.patch,
              r = u.targetJsonSchema,
              o = r.readOnly,
              l = r.default;
            function i(u) {
              var e, t;
              return null !==
                (e =
                  null !== (t = null == D ? void 0 : D[u]) && void 0 !== t
                    ? t
                    : null == l
                      ? void 0
                      : l[u]) && void 0 !== e
                ? e
                : s.TypeDataList['flex-style'].default[u];
            }
            var c = i('flexDirection'),
              F = 'column' === c || 'column-reverse' === c,
              E = 'row-reverse' === c || 'column-reverse' === c,
              C = F ? '顶部对齐' : '左对齐',
              d = F ? '底部对齐' : '右对齐',
              m = (F ? 90 : 0) + (E ? 180 : 0);
            function p(u, e, t, D) {
              void 0 === D && (D = 0);
              var r = i(u);
              return n.createElement(
                'div',
                {
                  className: 'je-flex-style-group',
                  role: 'group',
                  'aria-label': e,
                },
                t.map(function (e) {
                  var t;
                  return n.createElement(
                    f.Tooltip,
                    {
                      key: e.value,
                      title: n.createElement(
                        'span',
                        { style: { color: '#151b26' } },
                        e.label,
                      ),
                      color: '#fff',
                      trigger: ['hover', 'focus'],
                    },
                    n.createElement(
                      'button',
                      {
                        type: 'button',
                        value: e.value,
                        'aria-label': e.label,
                        'aria-pressed': r === e.value,
                        disabled: o,
                        onClick: function () {
                          r !== e.value && a(u, e.value);
                        },
                      },
                      n.createElement(
                        'span',
                        {
                          style: {
                            transform:
                              'rotate(' +
                              (null !== (t = e.rotation) && void 0 !== t
                                ? t
                                : D) +
                              'deg)',
                          },
                        },
                        Oe[e.icon],
                      ),
                    ),
                  );
                }),
              );
            }
            return n.createElement(
              Bu,
              e()({}, u),
              n.createElement(
                'div',
                { className: 'je-flex-style' },
                p('flexDirection', '排列方向', je),
                p(
                  'justifyContent',
                  '主轴对齐',
                  [
                    {
                      value: 'flex-start',
                      label: E ? d : C,
                      icon: 'justifyStart',
                    },
                    {
                      value: 'center',
                      label: F ? '垂直居中' : '水平居中',
                      icon: 'justifyCenter',
                    },
                    { value: 'flex-end', label: E ? C : d, icon: 'justifyEnd' },
                    {
                      value: 'space-between',
                      label: '两端对齐',
                      icon: 'between',
                    },
                    {
                      value: 'space-around',
                      label: '间隔分布',
                      icon: 'around',
                    },
                  ],
                  m,
                ),
                p(
                  'alignItems',
                  '交叉轴对齐',
                  [
                    {
                      value: 'flex-start',
                      label: F ? '左对齐' : '顶部对齐',
                      icon: 'alignStart',
                    },
                    {
                      value: 'center',
                      label: F ? '水平居中' : '垂直居中',
                      icon: 'alignCenter',
                    },
                    {
                      value: 'flex-end',
                      label: F ? '右对齐' : '底部对齐',
                      icon: 'alignEnd',
                    },
                    { value: 'baseline', label: '基线对齐', icon: 'baseline' },
                    {
                      value: 'stretch',
                      label: F ? '水平铺开' : '高度撑满',
                      icon: 'stretch',
                      rotation: F ? 90 : 0,
                    },
                  ],
                  F ? -90 : 0,
                ),
              ),
            );
          },
        }),
          __webpack_require__(3659));
        var ke = ['value', 'onCommit'];
        function Re(u) {
          var t = u.value,
            D = u.onCommit,
            a = du()(u, ke),
            r = String(null != t ? t : '');
          return n.createElement(
            f.Input,
            e()({}, a, {
              key: r,
              defaultValue: r,
              onPressEnter: function (u) {
                return u.currentTarget.blur();
              },
              onBlur: function (u) {
                var e = u.target.value.trim();
                e !== r && D(/^\d+(?:\.\d+)?$/.test(e) ? Number(e) : e);
              },
            }),
          );
        }
        var Me = (0, l.observer)(function (u) {
            var t = u.fields,
              D = u.value,
              a = u.readOnly,
              r = u.onEdit;
            return n.createElement(
              'div',
              { className: 'je-report-style-fields' },
              t.map(function (u) {
                var t,
                  o = null == D ? void 0 : D[u.key],
                  l = function (e) {
                    return r(u.key, '' === e || null == e ? void 0 : e);
                  },
                  i = { disabled: a, 'aria-label': u.label };
                if ('number' === u.kind)
                  t = n.createElement(
                    f.InputNumber,
                    e()({}, i, {
                      value: null != o ? o : null,
                      min: u.min,
                      onChange: l,
                    }),
                  );
                else if ('length' === u.kind)
                  t = n.createElement(
                    Re,
                    e()({}, i, {
                      value: o,
                      placeholder: u.placeholder,
                      onCommit: l,
                    }),
                  );
                else if ('select' === u.kind)
                  t = n.createElement(
                    f.Select,
                    e()({}, i, {
                      value: o,
                      allowClear: !0,
                      options: u.options,
                      onChange: l,
                    }),
                  );
                else {
                  var c = n.createElement(
                    f.Input,
                    e()({}, i, {
                      value: null != o ? o : '',
                      placeholder: u.placeholder,
                      onChange: function (u) {
                        return l(u.target.value);
                      },
                    }),
                  );
                  t =
                    'color' === u.kind
                      ? n.createElement(
                          'div',
                          { className: 'je-report-color' },
                          n.createElement(f.ColorPicker, {
                            disabled: a,
                            value: o || null,
                            onChangeComplete: function (u) {
                              return l(u.toRgbString());
                            },
                          }),
                          c,
                        )
                      : c;
                }
                return n.createElement(
                  'div',
                  { key: u.key, className: 'je-report-style-row' },
                  n.createElement('span', null, u.label),
                  t,
                );
              }),
            );
          }),
          Ke =
            (__webpack_require__(6020),
            {
              top: '上边',
              left: '左边',
              all: '全部',
              right: '右边',
              bottom: '下边',
            }),
          Pe = {
            width: 'borderWidth',
            style: 'borderType',
            color: 'borderColor',
          },
          Je = [
            { label: '实线', value: 'solid' },
            { label: '虚线', value: 'dashed' },
            { label: '点线', value: 'dotted' },
          ],
          Te = [].concat(Je, [
            { label: '双线', value: 'double' },
            { label: '无', value: 'none' },
          ]);
        function Ve(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, D = Array(e); t < e; t++) D[t] = u[t];
          return D;
        }
        (j({
          type: 'border',
          component: function (u) {
            var t,
              D = Au(u),
              a = D.value,
              r = D.update,
              o = D.patch,
              l = 'theme' === u.targetJsonSchema.borderMode,
              i = !!u.targetJsonSchema.readOnly,
              c = n.useState('all'),
              F = c[0],
              E = c[1],
              C = l ? (0, s.readThemeBorder)(a, F) : null;
            function d(u) {
              return C ? C[u] : null == a ? void 0 : a[Pe[u]];
            }
            function m(u, e) {
              var t = '' === e || null == e ? void 0 : e;
              if (!l) return o(Pe[u], t);
              r(function (e) {
                return (0, s.themeBorderValue)(e, {
                  side: F,
                  key: u,
                  value: t,
                });
              });
            }
            var p = d('color');
            return n.createElement(
              Bu,
              e()({}, u),
              n.createElement(
                'div',
                { className: 'je-border-panel' },
                n.createElement(
                  'div',
                  {
                    className: 'je-border-directions',
                    role: 'group',
                    'aria-label': '边框方向',
                  },
                  Object.keys(Ke).map(function (u) {
                    return n.createElement(
                      'button',
                      {
                        type: 'button',
                        key: u,
                        'data-side': u,
                        title:
                          l || 'all' === u ? Ke[u] : '报表描边统一设置四边',
                        'aria-label': Ke[u],
                        'aria-pressed': (l ? F : 'all') === u,
                        disabled: !l && 'all' !== u,
                        onClick: function () {
                          return E(u);
                        },
                      },
                      n.createElement('span', { 'aria-hidden': 'true' }),
                    );
                  }),
                ),
                l
                  ? n.createElement(Re, {
                      key: F,
                      'aria-label': '边框粗细',
                      placeholder: '边框粗细',
                      disabled: i,
                      value: d('width'),
                      onCommit: function (u) {
                        return m('width', u);
                      },
                    })
                  : n.createElement(f.InputNumber, {
                      'aria-label': '边框粗细',
                      placeholder: '边框粗细',
                      min: 0,
                      disabled: i,
                      value:
                        null !== (t = d('width')) && void 0 !== t ? t : null,
                      onChange: function (u) {
                        return m('width', u);
                      },
                    }),
                n.createElement(
                  'div',
                  { className: 'je-border-line' },
                  n.createElement(f.Select, {
                    'aria-label': '边框样式',
                    placeholder: '边框样式',
                    allowClear: !0,
                    disabled: i,
                    value: d('style'),
                    options: l ? Te : Je,
                    onChange: function (u) {
                      return m('style', u);
                    },
                  }),
                  n.createElement(
                    f.ColorPicker,
                    {
                      value: p || null,
                      disabled: i,
                      onChangeComplete: function (u) {
                        return m('color', u.toRgbString());
                      },
                      panelRender: function (u) {
                        return n.createElement(
                          n.Fragment,
                          null,
                          u,
                          n.createElement(f.Input, {
                            'aria-label': '边框颜色值',
                            placeholder: 'CSS 颜色',
                            value: null != p ? p : '',
                            onChange: function (u) {
                              return m('color', u.target.value);
                            },
                          }),
                        );
                      },
                    },
                    n.createElement(
                      'button',
                      {
                        type: 'button',
                        'aria-label': '边框颜色',
                        title: p || '边框颜色',
                        className: 'je-border-color',
                        disabled: i,
                      },
                      n.createElement('span', {
                        style: { backgroundColor: p },
                      }),
                    ),
                  ),
                ),
              ),
            );
          },
        }),
          __webpack_require__(646));
        var Ie = [
          ['top-left', '左上'],
          ['top-right', '右上'],
          ['bottom-left', '左下'],
          ['bottom-right', '右下'],
        ];
        j({
          type: 'border-radius',
          component: function (u) {
            var t = Au(u),
              D = t.value,
              a = t.save,
              r = t.patch,
              o = null != D && 'object' == typeof D && !Array.isArray(D),
              l = u.targetJsonSchema.readOnly;
            return n.createElement(
              Bu,
              e()({}, u),
              n.createElement(
                'div',
                { className: 'je-radius-panel' },
                n.createElement(
                  'div',
                  { className: 'je-radius-header' },
                  n.createElement(
                    'div',
                    {
                      className: 'je-radius-modes',
                      role: 'group',
                      'aria-label': '圆角设置方式',
                    },
                    ['统一圆角', '独立四角'].map(function (u, e) {
                      return n.createElement(
                        'button',
                        {
                          key: u,
                          type: 'button',
                          'aria-label': u,
                          title: u,
                          disabled: l,
                          'aria-pressed': o === (1 === e),
                          onClick: function () {
                            return (function (u) {
                              if (u !== o)
                                if (u) {
                                  for (
                                    var e,
                                      t = {},
                                      n = (function (u, e) {
                                        var t =
                                          ('undefined' != typeof Symbol &&
                                            u[Symbol.iterator]) ||
                                          u['@@iterator'];
                                        if (t)
                                          return (t = t.call(u)).next.bind(t);
                                        if (
                                          Array.isArray(u) ||
                                          (t = (function (u, e) {
                                            if (u) {
                                              if ('string' == typeof u)
                                                return Ve(u, e);
                                              var t = {}.toString
                                                .call(u)
                                                .slice(8, -1);
                                              return (
                                                'Object' === t &&
                                                  u.constructor &&
                                                  (t = u.constructor.name),
                                                'Map' === t || 'Set' === t
                                                  ? Array.from(u)
                                                  : 'Arguments' === t ||
                                                      /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(
                                                        t,
                                                      )
                                                    ? Ve(u, e)
                                                    : void 0
                                              );
                                            }
                                          })(u)) ||
                                          (e &&
                                            u &&
                                            'number' == typeof u.length)
                                        ) {
                                          t && (u = t);
                                          var D = 0;
                                          return function () {
                                            return D >= u.length
                                              ? { done: !0 }
                                              : { done: !1, value: u[D++] };
                                          };
                                        }
                                        throw new TypeError(
                                          'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
                                        );
                                      })(Ie);
                                    !(e = n()).done;
                                  )
                                    t[e.value[0] + '-border-radius'] =
                                      null != D ? D : 0;
                                  a(t);
                                } else {
                                  var r;
                                  a(
                                    null !==
                                      (r = D['top-left-border-radius']) &&
                                      void 0 !== r
                                      ? r
                                      : 0,
                                  );
                                }
                            })(1 === e);
                          },
                        },
                        n.createElement('span', {
                          className: 1 === e ? 'je-radius-split' : void 0,
                          'aria-hidden': 'true',
                        }),
                      );
                    }),
                  ),
                  n.createElement(Re, {
                    'aria-label': '圆角',
                    placeholder: '圆角',
                    disabled: l || o,
                    value: o ? void 0 : D,
                    onCommit: a,
                  }),
                ),
                o &&
                  n.createElement(
                    'div',
                    { className: 'je-radius-corners' },
                    Ie.map(function (u) {
                      var e = u[0],
                        t = u[1],
                        a = e + '-border-radius';
                      return n.createElement(
                        'label',
                        { key: a, title: t },
                        n.createElement(Re, {
                          'aria-label': t,
                          disabled: l,
                          value: D[a],
                          onCommit: function (u) {
                            return r(a, '' === u ? void 0 : u);
                          },
                        }),
                        n.createElement('span', {
                          'aria-hidden': 'true',
                          'data-corner': e,
                        }),
                      );
                    }),
                  ),
              ),
            );
          },
        });
        var qe = require('postcss/lib/parse'),
          Le = __webpack_require__.n(qe);
        function We(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, D = Array(e); t < e; t++) D[t] = u[t];
          return D;
        }
        function ze(u, e) {
          return (
            void 0 === e && (e = ''),
            Object.entries(u || {})
              .map(function (u) {
                var t = u[0],
                  D = u[1];
                return null != D && 'object' == typeof D
                  ? e + t + ' {\n' + ze(D, e + '  ') + '\n' + e + '}'
                  : e + t + ': ' + D + ';';
              })
              .join('\n')
          );
        }
        function He(u) {
          var e = u.source,
            t = u.readOnly,
            D = u.onSave,
            a = n.useState(e),
            r = a[0],
            o = a[1],
            l = n.useState(''),
            i = l[0],
            c = l[1];
          return n.createElement(
            n.Fragment,
            null,
            n.createElement(f.Input.TextArea, {
              'aria-label': '自定义 CSS',
              value: r,
              readOnly: t,
              autoSize: { minRows: 4, maxRows: 16 },
              onChange: function (u) {
                (o(u.target.value), c(''));
              },
            }),
            i && n.createElement('div', { role: 'alert' }, i),
            n.createElement(
              f.Button,
              {
                disabled: t || r === e,
                onClick: function () {
                  var u;
                  try {
                    u = (function (u) {
                      var e = Le()(u, { from: void 0 });
                      if ('root' !== e.type)
                        throw new Error('请输入一组 CSS 规则');
                      return (function u(e) {
                        for (
                          var t,
                            D = Object.create(null),
                            n = (function (u, e) {
                              var t =
                                ('undefined' != typeof Symbol &&
                                  u[Symbol.iterator]) ||
                                u['@@iterator'];
                              if (t) return (t = t.call(u)).next.bind(t);
                              if (
                                Array.isArray(u) ||
                                (t = (function (u, e) {
                                  if (u) {
                                    if ('string' == typeof u) return We(u, e);
                                    var t = {}.toString.call(u).slice(8, -1);
                                    return (
                                      'Object' === t &&
                                        u.constructor &&
                                        (t = u.constructor.name),
                                      'Map' === t || 'Set' === t
                                        ? Array.from(u)
                                        : 'Arguments' === t ||
                                            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(
                                              t,
                                            )
                                          ? We(u, e)
                                          : void 0
                                    );
                                  }
                                })(u)) ||
                                (e && u && 'number' == typeof u.length)
                              ) {
                                t && (u = t);
                                var D = 0;
                                return function () {
                                  return D >= u.length
                                    ? { done: !0 }
                                    : { done: !1, value: u[D++] };
                                };
                              }
                              throw new TypeError(
                                'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
                              );
                            })(e);
                          !(t = n()).done;
                        ) {
                          var a = t.value;
                          if ('comment' !== a.type)
                            if ('decl' === a.type)
                              D[a.prop] =
                                a.value + (a.important ? ' !important' : '');
                            else if ('rule' === a.type)
                              D[a.selector] = u(a.nodes);
                            else {
                              if ('atrule' !== a.type || !a.nodes)
                                throw new Error('该规则无法保存为样式对象');
                              D[
                                '@' + a.name + (a.params ? ' ' + a.params : '')
                              ] = u(a.nodes);
                            }
                        }
                        return D;
                      })(e.nodes);
                    })(r);
                  } catch (u) {
                    return void c(
                      u instanceof Error ? u.message : 'CSS 格式错误',
                    );
                  }
                  (D(u), c(''));
                },
              },
              '应用 CSS',
            ),
          );
        }
        __webpack_require__(2565);
        var Ue = [
            { key: 'backgroundColor', label: '背景颜色', kind: 'color' },
            { key: 'shadowColor', label: '阴影颜色', kind: 'color' },
            { key: 'shadowBlur', label: '模糊半径', kind: 'number', min: 0 },
            { key: 'shadowOffsetX', label: '水平偏移', kind: 'number' },
            { key: 'shadowOffsetY', label: '垂直偏移', kind: 'number' },
          ],
          $e = [
            { label: '无', value: 'none', initial: '' },
            { label: '纯色', value: 'color', initial: '#ffffff' },
            {
              label: '渐变',
              value: 'gradient',
              initial: 'linear-gradient(90deg, #ffffff, #000000)',
            },
            { label: '图片', value: 'image', initial: 'url("")' },
          ],
          Ge = [
            { label: '无阴影', value: 'none' },
            { label: '阴影sm', value: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' },
            {
              label: '阴影',
              value:
                '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
            },
            {
              label: '阴影md',
              value:
                '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            },
            {
              label: '阴影lg',
              value:
                '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
            },
            {
              label: '阴影xl',
              value:
                '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
            },
            {
              label: '阴影2xl',
              value: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            },
          ];
        j({
          type: 'background-style',
          component: function (u) {
            var t,
              D = Au(u),
              a = D.value,
              r = D.save,
              o = D.patch,
              l = u.targetJsonSchema,
              i = l.styleMode,
              c = l.readOnly;
            if ('chart' === i)
              return n.createElement(
                Bu,
                e()({}, u),
                n.createElement(Me, {
                  fields: Ue,
                  value: a,
                  readOnly: c,
                  onEdit: o,
                }),
              );
            if ('custom-css' === i) {
              var s = ze(a);
              return n.createElement(
                Bu,
                e()({}, u),
                n.createElement(He, {
                  key: s,
                  source: s,
                  readOnly: c,
                  onSave: r,
                }),
              );
            }
            var F =
                null !== (t = null == a ? void 0 : a.background) && void 0 !== t
                  ? t
                  : '',
              E = null == a ? void 0 : a.boxShadow,
              C = F
                ? /^url\(/i.test(F)
                  ? 'image'
                  : /gradient\(/i.test(F)
                    ? 'gradient'
                    : 'color'
                : 'none';
            function d(u, e) {
              o(u, e || void 0);
            }
            var m = /^url\("([^"\\]*)"\)$/.exec(F);
            return n.createElement(
              Bu,
              e()({}, u),
              n.createElement(
                'div',
                { className: 'je-background-panel' },
                n.createElement(
                  'div',
                  { className: 'je-background-row' },
                  n.createElement(f.Select, {
                    'aria-label': '背景类型',
                    disabled: c,
                    value: C,
                    options: $e,
                    onChange: function (u) {
                      var e;
                      return d(
                        'background',
                        null ===
                          (e = $e.find(function (e) {
                            return e.value === u;
                          })) || void 0 === e
                          ? void 0
                          : e.initial,
                      );
                    },
                  }),
                  ('none' === C || 'color' === C) &&
                    n.createElement(
                      'div',
                      { className: 'je-background-color' },
                      n.createElement(f.ColorPicker, {
                        'aria-label': '选择背景颜色',
                        disabled: c,
                        value: F || null,
                        onChangeComplete: function (u) {
                          return d('background', u.toRgbString());
                        },
                      }),
                      n.createElement(f.Input, {
                        'aria-label': '背景颜色',
                        placeholder: '输入颜色',
                        disabled: c,
                        value: F,
                        onChange: function (u) {
                          return d('background', u.target.value);
                        },
                      }),
                    ),
                  ('gradient' === C || 'image' === C) &&
                    n.createElement(f.Input, {
                      key: F,
                      disabled: c,
                      'aria-label': 'image' === C ? '背景图片' : '渐变',
                      placeholder:
                        'image' === C ? '输入图片 URL' : '输入 CSS 渐变',
                      defaultValue: 'image' === C && m ? m[1] : F,
                      onPressEnter: function (u) {
                        return u.currentTarget.blur();
                      },
                      onBlur: function (u) {
                        var e = u.target.value;
                        if ('gradient' === C) e !== F && d('background', e);
                        else {
                          var t,
                            D = e.trim();
                          D !==
                            (null !== (t = null == m ? void 0 : m[1]) &&
                            void 0 !== t
                              ? t
                              : F) &&
                            d(
                              'background',
                              !D || /^url\(/i.test(D)
                                ? D
                                : 'url(' + JSON.stringify(D) + ')',
                            );
                        }
                      },
                    }),
                ),
                n.createElement(
                  'div',
                  { className: 'je-shadow-row' },
                  n.createElement(
                    'span',
                    { className: 'je-shadow-preview', 'aria-hidden': 'true' },
                    E &&
                      'none' !== E &&
                      n.createElement('i', { style: { boxShadow: E } }),
                  ),
                  n.createElement(f.Select, {
                    'aria-label': '阴影',
                    disabled: c,
                    allowClear: !0,
                    placeholder: '无阴影',
                    value: E || void 0,
                    options: Ge,
                    onChange: function (u) {
                      return d('boxShadow', u);
                    },
                  }),
                ),
              ),
            );
          },
        });
        var Ye = (0, l.observer)(function (u) {
          var t = u.schemaStore,
            D = u.jsonStore,
            n = u.nodeKey,
            r = u.keyRoute,
            o = u.targetJsonSchema,
            l = u.rendererType;
          if (!o) return null;
          var i,
            c = o.onShow,
            F = o.typeOn;
          if (!1 === c || 'false' === c) return null;
          var E = function (u) {
            return (i || (i = b(D, r)), (0, w.p)(u, i));
          };
          if ((0, s.isString)(c) && c && !E(c)) return null;
          var C = l || (F ? E(F) : o.type),
            d = n,
            m = e()({}, u, {
              nodeKey: d,
              key: d,
              renderChild: function (u) {
                return Ze(e()({}, u, { schemaStore: t, jsonStore: D }));
              },
            }),
            p = N[C] || iu;
          return a().createElement(p, e()({}, m));
        });
        function Ze(u) {
          return a().createElement(Ye, e()({ key: u.nodeKey }, u));
        }
        function Qe(u) {
          var t = u.theme,
            D = u.children,
            a = Uu(
              'string' == typeof t
                ? t
                : (null == t ? void 0 : t.brandColor) || '',
            ),
            o = Uu(
              ('object' == typeof t &&
                (null == t ? void 0 : t.primaryButtonColor)) ||
                '',
            ),
            l = n.useState(function () {
              return Xu('--brand-color');
            }),
            i = l[0],
            c = l[1];
          n.useEffect(function () {
            var u = function () {
              return c(Xu('--brand-color'));
            };
            return (
              u(),
              document.addEventListener(ue, u),
              function () {
                return document.removeEventListener(ue, u);
              }
            );
          }, []);
          var s = n.useMemo(
              function () {
                return e()({}, a && te(a), o && De(o));
              },
              [a, o],
            ),
            F = [a && 'je-theme-brand', o && 'je-theme-button']
              .filter(Boolean)
              .join(' '),
            E = n.useRef(null),
            C = n.useCallback(function () {
              return E.current || document.body;
            }, []),
            d = a || i,
            m = n.useMemo(
              function () {
                return {
                  token: d ? { colorPrimary: d } : {},
                  components: {
                    Button: {
                      colorPrimary: 'var(--color-button-primary)',
                      colorPrimaryHover: 'var(--color-button-primary-hover)',
                      colorPrimaryActive: 'var(--color-button-primary-active)',
                      primaryColor: 'var(--color-button-primary-color)',
                    },
                  },
                };
              },
              [d],
            );
          return n.createElement(
            f.ConfigProvider,
            { theme: m, getPopupContainer: F ? C : void 0 },
            F &&
              'undefined' != typeof document &&
              (0, r.createPortal)(
                n.createElement('div', { className: F, style: s, ref: E }),
                document.body,
              ),
            n.createElement(
              'div',
              {
                className: F
                  ? 'json-editor-container ' + F
                  : 'json-editor-container',
                style: s,
              },
              D,
            ),
          );
        }
        __webpack_require__(8104);
        var Xe = f.Collapse.Panel,
          ut = f.Tabs.TabPane,
          et = (function (u) {
            function e(e) {
              var t, D;
              (((D = u.call(this, e) || this).catchViewStyle = function (u) {
                switch (u) {
                  case 'fold':
                  default:
                    return 'fold';
                  case 'tabs':
                    return 'tabs';
                }
              }),
                (D.renderHeader = function (u) {
                  switch (u) {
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
              var n = D.props.schemaStore || {},
                a = n.initJSONSchemaData,
                r = n.setPageScreen,
                o = D.props.jsonStore || {},
                l = o.initJSONData,
                i = o.initOnChange,
                c = o.setOptions,
                F = o.initEditorKey;
              return (
                e.schemaData
                  ? (a(e.schemaData), l(e.jsonData))
                  : e.jsonData &&
                    (a((0, s.json2schema)(e.jsonData)), l(e.jsonData)),
                null !== (t = e.options) &&
                  void 0 !== t &&
                  t.wideScreen &&
                  r(e.options.wideScreen),
                e.onChange && i(e.onChange),
                e.options && c(e.options),
                F(e.editorKey),
                D
              );
            }
            D()(e, u);
            var t = e.prototype;
            return (
              (t.componentWillUnmount = function () {
                (0, K.OY)();
              }),
              (t.componentWillReceiveProps = function (u) {
                var e,
                  t,
                  D = this.props.schemaStore || {},
                  n = D.JSONSchemaChange,
                  a = D.setPageScreen,
                  r = this.props.jsonStore,
                  o = r.initJSONData,
                  l = r.initOnChange,
                  i = r.setOptions;
                u.onChange !== this.props.onChange && l(u.onChange);
                var c,
                  F = u.jsonData !== this.props.jsonData,
                  C = !E()(u.schemaData, this.props.schemaData),
                  d = u.schemaData;
                (d ||
                  null == u.jsonData ||
                  (!F && !C) ||
                  ((d = (0, s.json2schema)(u.jsonData)),
                  (C = C || !E()(d, (0, s.json2schema)(this.props.jsonData)))),
                  C ? (F ? n(d, u.jsonData) : n(d)) : F && o(u.jsonData),
                  (null === (e = u.options) || void 0 === e
                    ? void 0
                    : e.wideScreen) !==
                    (null === (t = this.props.options) || void 0 === t
                      ? void 0
                      : t.wideScreen) &&
                    a(
                      null === (c = u.options) || void 0 === c
                        ? void 0
                        : c.wideScreen,
                    ),
                  E()(u.options, this.props.options) || i(u.options));
              }),
              (t.render = function () {
                var u = this,
                  e = this.props,
                  t = e.schemaStore,
                  D = e.jsonStore,
                  a = e.options,
                  r = void 0 === a ? {} : a,
                  o = r.jsonView,
                  l = r.jsonViewReadOnly,
                  i = r.tabPosition,
                  c = r.tabType,
                  F = r.viewStyle,
                  E = (t || {}).jsonSchema,
                  C = (D || {}).jsonChange,
                  d = this.catchViewStyle(F),
                  m = (0, s.isEmptySchema)(E),
                  p = (0, s.isStructuredSchema)(E);
                return n.createElement(
                  Qe,
                  { theme: r.theme },
                  m &&
                    n.createElement(
                      'p',
                      { className: 'json-editor-empty' },
                      '当前jsonSchema没有数据内容',
                    ),
                  !m &&
                    !o &&
                    n.createElement(
                      n.Fragment,
                      null,
                      p &&
                        n.createElement(
                          n.Fragment,
                          null,
                          'fold' === d &&
                            n.createElement(
                              f.Collapse,
                              {
                                defaultActiveKey: E.propertyOrder,
                                expandIconPosition: 'right',
                                bordered: !1,
                              },
                              E.propertyOrder.map(function (e, a) {
                                var r = String(a),
                                  o = e,
                                  l = e,
                                  i = E.properties[l],
                                  c = i.type,
                                  s = c + '-' + l;
                                return i.propertyOrder &&
                                  i.propertyOrder.length > 0
                                  ? n.createElement(
                                      Xe,
                                      {
                                        header: i.title || u.renderHeader(c),
                                        key: e,
                                      },
                                      Ze({
                                        parentType: c,
                                        jsonKey: l,
                                        indexRoute: r,
                                        keyRoute: o,
                                        nodeKey: s,
                                        targetJsonSchema: i,
                                        wrapWithPanel: !1,
                                        schemaStore: t,
                                        jsonStore: D,
                                      }),
                                    )
                                  : '';
                              }),
                            ),
                          'tabs' === d &&
                            n.createElement(
                              f.Tabs,
                              {
                                className: 'tabs-schema-box',
                                defaultActiveKey: E.propertyOrder[0],
                                centered: !0,
                                hideAdd: !0,
                                tabPosition: null != i ? i : 'center',
                                type: null != c ? c : 'line',
                              },
                              E.propertyOrder.map(function (e, a) {
                                var r = String(a),
                                  o = e,
                                  l = e,
                                  i = E.properties[l],
                                  c = i.type,
                                  s = c + '-' + l;
                                return i.propertyOrder &&
                                  i.propertyOrder.length > 0
                                  ? n.createElement(
                                      ut,
                                      {
                                        tab: i.title || u.renderHeader(c),
                                        key: e,
                                        closable: !1,
                                        className: 'tabs-schema-item',
                                      },
                                      Ze({
                                        parentType: c,
                                        jsonKey: l,
                                        indexRoute: r,
                                        keyRoute: o,
                                        nodeKey: s,
                                        targetJsonSchema: i,
                                        wrapWithPanel: !1,
                                        schemaStore: t,
                                        jsonStore: D,
                                      }),
                                    )
                                  : '';
                              }),
                            ),
                        ),
                      !p &&
                        n.createElement(
                          n.Fragment,
                          null,
                          Ze({
                            parentType: '',
                            jsonKey: '',
                            indexRoute: '',
                            keyRoute: '',
                            nodeKey: '',
                            targetJsonSchema: E,
                            schemaStore: t,
                            jsonStore: D,
                          }),
                        ),
                    ),
                  !m &&
                    o &&
                    n.createElement(q, {
                      root: !0,
                      kind: 'object',
                      jsonData: null == D ? void 0 : D.JSONEditorObj,
                      readOnly: null == l || l,
                      onChange: C,
                      maxLines: 30,
                    }),
                );
              }),
              e
            );
          })(n.PureComponent),
          tt = (0, l.inject)(function (u) {
            return {
              schemaStore: u.JSONSchemaStore,
              jsonStore: u.JSONEditorStore,
            };
          })((0, l.observer)(et));
        function Dt(u, e) {
          if (
            (window &&
              !window.JSONEditorCustomRenderers &&
              (window.JSONEditorCustomRenderers = {}),
            window.JSONEditorCustomRenderers &&
              !window.JSONEditorCustomRenderers[u])
          )
            return ((window.JSONEditorCustomRenderers[u] = e), u);
          console.error(
            '[json-editor]：注册渲染器失败，存在重名渲染器(' + u + ')。',
          );
        }
        function nt(u) {
          if (
            window &&
            window.JSONEditorCustomRenderers &&
            window.JSONEditorCustomRenderers[u]
          )
            return window.JSONEditorCustomRenderers[u].component;
        }
        (__webpack_require__(232),
          __webpack_require__(4410),
          window.JSONEditorCustomRenderers &&
            Object.keys(window.JSONEditorCustomRenderers).forEach(function (u) {
              if (N[u])
                console.warn(
                  '[json-editor]：预注册渲染器失败，当前存在重名渲染器（' +
                    u +
                    '）。',
                );
              else {
                var e,
                  t =
                    null === (e = window.JSONEditorCustomRenderers) ||
                    void 0 === e
                      ? void 0
                      : e[u];
                t && j({ type: u, component: t });
              }
            }),
          window.addEventListener(
            'message',
            function (u) {
              if (
                u.data &&
                'json-editor-renderer-register-event' === u.data.type &&
                u.data.jsonRenderer &&
                u.data.jsonRenderer.type
              ) {
                var e = u.data.jsonRenderer.type;
                if (N[e])
                  console.warn(
                    '[json-editor]: 动态注册渲染器失败，当前存在重名渲染器（' +
                      e +
                      '）。',
                  );
                else {
                  console.info('[json-editor]: 响应动态注册渲染器事件：', e);
                  var t = nt(e);
                  t && j({ type: e, component: t });
                }
              }
            },
            !1,
          ));
        var at = (function (u) {
          function t(e) {
            var t;
            return (
              ((t = u.call(this, e) || this).state = {
                editorKey: e.editorKey,
                rootJSONStore: new S(),
              }),
              t
            );
          }
          return (
            D()(t, u),
            (t.getDerivedStateFromProps = function (u, e) {
              return u.editorKey === e.editorKey
                ? null
                : { editorKey: u.editorKey, rootJSONStore: new S() };
            }),
            (t.prototype.render = function () {
              var u = this.props.element,
                t = this.state.rootJSONStore,
                D = n.createElement(
                  l.Provider,
                  {
                    key: this.props.editorKey,
                    JSONSchemaStore: t.JSONSchemaStore,
                    JSONEditorStore: t.JSONEditorStore,
                  },
                  n.createElement(tt, e()({}, this.props)),
                );
              return u ? (o().render(D, u), '') : D;
            }),
            t
          );
        })(n.PureComponent);
      })(),
      __webpack_exports__
    );
  })();
});
