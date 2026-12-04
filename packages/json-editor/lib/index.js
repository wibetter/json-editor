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
        881: function (e, t, u) {
          'use strict';
          u.d(t, {
            x: function () {
              return a;
            },
          });
          var n = u(3037);
          function a(e) {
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
              var u = this.props.targetJsonSchema,
                a = this.props.jsonStore || {},
                o = a.editorKey,
                r = void 0 === o ? 'json-editor' : o,
                l = a.lastUpdateTime,
                i = void 0 === l ? 0 : l,
                s = a.getJSONDataByKeyRoute,
                D = a.getInitJsonDataByKeyRoute,
                c = a.updateFormValueData,
                p = u.type,
                d = e || this.props.keyRoute,
                m = (0, n.TA)(r + '-' + d + '-' + p);
              if (m && void 0 !== m.value && null !== m.value)
                if (m.timestamp > i) {
                  var E = s(d);
                  JSON.stringify(E) !== JSON.stringify(m.value) &&
                    c(d, m.value);
                } else {
                  var y = s(d);
                  (null == y && (y = D(d)), null == y && c(d, m.value));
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
                    var u = t.props,
                      n = u.keyRoute,
                      a = (u.jsonStore || {}).updateFormValueData;
                    a && n && a(n, e);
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
        6043: function (e, t, u) {
          'use strict';
          function n(e, t) {
            (null == t || t > e.length) && (t = e.length);
            for (var u = 0, n = Array(t); u < t; u++) n[u] = e[u];
            return n;
          }
          u.d(t, {
            p: function () {
              return F;
            },
          });
          var a = new (require('expr-eval').Parser)({
              operators: { assignment: !1, fndef: !1 },
            }),
            o = a.binaryOps,
            r = new Map(),
            l = function () {
              return '';
            },
            i = 64,
            s = new Set(['__proto__', 'constructor', 'prototype']);
          function D(e, t) {
            if (
              ('string' != typeof t && 'number' != typeof t) ||
              s.has(String(t)) ||
              null == e ||
              !Object.prototype.hasOwnProperty.call(e, t)
            )
              throw Error('未知字段');
            var u = e[t];
            if ('function' == typeof u) throw Error('字段必须是数据');
            return u;
          }
          function c(e) {
            if (null !== e && 'object' == typeof e) throw Error('需要标量');
            return e;
          }
          for (
            var p = new Map(Object.entries(a.unaryOps)),
              d = 0,
              m = [
                'min',
                'max',
                'pow',
                'hypot',
                'atan2',
                'roundTo',
                'fac',
                'if',
              ];
            d < m.length;
            d++
          ) {
            var E = m[d];
            p.set(E, a.functions[E]);
          }
          var y = new Map([
            ['&&', 'and'],
            ['||', 'or'],
            ['??', 'or'],
            ['===', '=='],
            ['!==', '!='],
          ]);
          function F(e, t) {
            if (!e) return !1;
            if ('string' != typeof e || e.length > 4096) return '';
            var u = r.get(e);
            if (!u) {
              try {
                u = (function (e) {
                  for (
                    var t,
                      u = [],
                      r = [],
                      l = !1,
                      s = !1,
                      d = 0,
                      m = [],
                      E = (function (e, t) {
                        var u =
                          ('undefined' != typeof Symbol &&
                            e[Symbol.iterator]) ||
                          e['@@iterator'];
                        if (u) return (u = u.call(e)).next.bind(u);
                        if (
                          Array.isArray(e) ||
                          (u = (function (e, t) {
                            if (e) {
                              if ('string' == typeof e) return n(e, t);
                              var u = {}.toString.call(e).slice(8, -1);
                              return (
                                'Object' === u &&
                                  e.constructor &&
                                  (u = e.constructor.name),
                                'Map' === u || 'Set' === u
                                  ? Array.from(e)
                                  : 'Arguments' === u ||
                                      /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(
                                        u,
                                      )
                                    ? n(e, t)
                                    : void 0
                              );
                            }
                          })(e)) ||
                          (t && e && 'number' == typeof e.length)
                        ) {
                          u && (e = u);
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
                      })(
                        e.match(
                          /"(?:\\(?:[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])|(?:[\0-!#-\[\]-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]))*"|'(?:\\(?:[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])|(?:[\0-&\(-\[\]-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]))*'|\/\*(?:[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])*?\*\/|\/\/(?:[\0-\t\x0B\f\x0E-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])*|0[Xx][0-9A-Fa-f]+|0[Bb][01]+|(?:[0-9]+\.?[0-9]*|\.[0-9]+)(?:[Ee][\+\x2D]?[0-9]+)?|(?:[\$A-Z_a-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0558\u0559\u0560-\u0588\u058B\u058C\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u208F-\u209F\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309B-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DD\uA7E2\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB6C\uAB6D\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBF]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDED9-\uDEEE\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDF0A\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDB0-\uDDDB\uDDF1\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6F\uDC75-\uDD43\uDD50-\uDE86]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C\uD8B4-\uD8BE][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2-\uDFF6]|\uD823[\uDC00-\uDCDA\uDCFF-\uDD20\uDD80-\uDDF2\uDE00-\uDFFF]|\uD824[\uDC00-\uDD91\uDDA0-\uDDD2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD28\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD68\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA6\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF81\uDF90-\uDF96\uDFCD-\uDFFF]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1E\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]|\uD8BF[\uDC00-\uDC3F])(?:[\$0-9A-Z_a-z\xAA\xB5\xB7\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0300-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u0483-\u0487\u048A-\u052F\u0531-\u0556\u0558\u0559\u0560-\u0588\u058B\u058C\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7-\u05C9\u05D0-\u05EA\u05EF-\u05F2\u0610-\u061A\u0620-\u0669\u066E-\u06D3\u06D5-\u06DC\u06DF-\u06E8\u06EA-\u06FC\u06FF\u0710-\u074A\u074D-\u07B1\u07C0-\u07F5\u07FA\u07FD\u0800-\u082D\u0840-\u085B\u0860-\u086A\u0870-\u0887\u0889-\u088F\u0897-\u08E1\u08E3-\u0963\u0966-\u096F\u0971-\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BC-\u09C4\u09C7\u09C8\u09CB-\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E3\u09E6-\u09F1\u09FC\u09FE\u0A01-\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A59-\u0A5C\u0A5E\u0A66-\u0A75\u0A81-\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABC-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AD0\u0AE0-\u0AE3\u0AE6-\u0AEF\u0AF9-\u0AFF\u0B01-\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3C-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B53-\u0B57\u0B5C\u0B5D\u0B5F-\u0B63\u0B66-\u0B6F\u0B71\u0B82\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD0\u0BD7\u0BE6-\u0BEF\u0C00-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3C-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C58-\u0C5A\u0C5C\u0C5D\u0C60-\u0C63\u0C66-\u0C6F\u0C80-\u0C83\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBC-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CDC-\u0CDE\u0CE0-\u0CE3\u0CE6-\u0CEF\u0CF1-\u0CF3\u0D00-\u0D0C\u0D0E-\u0D10\u0D12-\u0D44\u0D46-\u0D48\u0D4A-\u0D4E\u0D54-\u0D57\u0D5F-\u0D63\u0D66-\u0D6F\u0D7A-\u0D7F\u0D81-\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E01-\u0E3A\u0E40-\u0E4E\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECE\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F18\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E-\u0F47\u0F49-\u0F6C\u0F71-\u0F84\u0F86-\u0F97\u0F99-\u0FBC\u0FC6\u1000-\u1049\u1050-\u109D\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u135D-\u135F\u1369-\u1371\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1715\u171F-\u1734\u1740-\u1753\u1760-\u176C\u176E-\u1770\u1772\u1773\u1780-\u17D3\u17D7\u17DC\u17DD\u17E0-\u17E9\u180B-\u180D\u180F-\u1819\u1820-\u1878\u1880-\u18AA\u18B0-\u18F5\u1900-\u191E\u1920-\u192B\u1930-\u193B\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A1B\u1A20-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AA7\u1AB0-\u1ABD\u1ABF-\u1AF0\u1B00-\u1B4C\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1BF3\u1C00-\u1C37\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CD0-\u1CD2\u1CD4-\u1CFA\u1D00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u200C\u200D\u203F\u2040\u2054\u2071\u207F\u208F-\u209F\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D7F-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2DE0-\u2DFF\u3005-\u3007\u3021-\u302F\u3031-\u3035\u3038-\u303C\u3041-\u3096\u3099-\u309F\u30A1-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66F\uA674-\uA67D\uA67F-\uA6F1\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DD\uA7E2\uA7F1-\uA827\uA82C\uA840-\uA873\uA880-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F7\uA8FB\uA8FD-\uA92D\uA930-\uA953\uA960-\uA97C\uA980-\uA9C0\uA9CF-\uA9D9\uA9E0-\uA9FE\uAA00-\uAA36\uAA40-\uAA4D\uAA50-\uAA59\uAA60-\uAA76\uAA7A-\uAAC2\uAADB-\uAADD\uAAE0-\uAAEF\uAAF2-\uAAF6\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB6C\uAB6D\uAB70-\uABEA\uABEC\uABED\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE00-\uFE0F\uFE20-\uFE2F\uFE33\uFE34\uFE4D-\uFE4F\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF3F\uFF41-\uFF5A\uFF65-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDDFD\uDE80-\uDE9C\uDEA0-\uDED0\uDEE0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF7A\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBF]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00-\uDE03\uDE05\uDE06\uDE0C-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE38-\uDE3A\uDE3F\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE6\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD27\uDD30-\uDD39\uDD40-\uDD65\uDD69-\uDD6D\uDD6F-\uDD85\uDE80-\uDEA9\uDEAB\uDEAC\uDEB0\uDEB1\uDEC2-\uDEC7\uDECB-\uDECF\uDED9-\uDEEE\uDEF0-\uDF1C\uDF27\uDF30-\uDF50\uDF70-\uDF85\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC00-\uDC46\uDC66-\uDC75\uDC7F-\uDCBA\uDCC2\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD00-\uDD34\uDD36-\uDD3F\uDD44-\uDD47\uDD50-\uDD73\uDD76\uDD80-\uDDC4\uDDC9-\uDDCC\uDDCE-\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE37\uDE3E-\uDE41\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEEA\uDEF0-\uDEF9\uDF00-\uDF03\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3B-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF50\uDF57\uDF5D-\uDF63\uDF66-\uDF6C\uDF70-\uDF74\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7-\uDFC0\uDFC2\uDFC5\uDFC7-\uDFCA\uDFCC-\uDFD3\uDFE1\uDFE2]|\uD805[\uDC00-\uDC4A\uDC50-\uDC59\uDC5E-\uDC61\uDC80-\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDB5\uDDB8-\uDDC0\uDDD8-\uDDDD\uDE00-\uDE40\uDE44\uDE50-\uDE59\uDE80-\uDEB8\uDEC0-\uDEC9\uDED0-\uDEE3\uDF00-\uDF1A\uDF1D-\uDF2B\uDF30-\uDF39\uDF40-\uDF46]|\uD806[\uDC00-\uDC3A\uDCA0-\uDCE9\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD35\uDD37\uDD38\uDD3B-\uDD43\uDD50-\uDD59\uDDA0-\uDDA7\uDDAA-\uDDD7\uDDDA-\uDDE1\uDDE3\uDDE4\uDE00-\uDE3E\uDE47\uDE50-\uDE99\uDE9D\uDEB0-\uDEF8\uDF0A\uDF60-\uDF67\uDFC0-\uDFE0\uDFF0-\uDFF9]|\uD807[\uDC00-\uDC08\uDC0A-\uDC36\uDC38-\uDC40\uDC50-\uDC59\uDC72-\uDC8F\uDC92-\uDCA7\uDCA9-\uDCB6\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD47\uDD50-\uDD59\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD8E\uDD90\uDD91\uDD93-\uDD98\uDDA0-\uDDA9\uDDB0-\uDDDB\uDDE0-\uDDE9\uDDF0\uDDF1\uDEE0-\uDEF6\uDF00-\uDF10\uDF12-\uDF3A\uDF3E-\uDF42\uDF50-\uDF5A\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6F\uDC75-\uDD43\uDD50-\uDE86]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C\uD8B4-\uD8BE][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC40-\uDC55\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD39]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDE70-\uDEBE\uDEC0-\uDEC9\uDED0-\uDEED\uDEF0-\uDEF4\uDF00-\uDF36\uDF40-\uDF43\uDF50-\uDF59\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDD70-\uDD79\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF4F-\uDF87\uDF8F-\uDF9F\uDFE0\uDFE1\uDFE3\uDFE4\uDFF0-\uDFF6]|\uD823[\uDC00-\uDCDA\uDCFF-\uDD20\uDD80-\uDDF2\uDE00-\uDFFF]|\uD824[\uDC00-\uDD91\uDDA0-\uDDD2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD28\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD68\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99\uDC9D\uDC9E]|\uD833[\uDCF0-\uDCF9\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD27\uDD28\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44\uDE50-\uDE52\uDE5B\uDE5C\uDE5F\uDE80\uDE81]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA6\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD837[\uDF00-\uDF81\uDF90-\uDF96\uDFCD-\uDFFF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC30-\uDC6D\uDC8F\uDD00-\uDD2C\uDD30-\uDD3D\uDD40-\uDD49\uDD4E\uDE90-\uDEAE\uDEC0-\uDEF9]|\uD839[\uDCD0-\uDCF9\uDDD0-\uDDFA\uDEC0-\uDEDE\uDEE0-\uDEF5\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDCD0-\uDCD6\uDD00-\uDD4B\uDD50-\uDD59]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD83E[\uDFF0-\uDFF9]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1E\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]|\uD8BF[\uDC00-\uDC3F]|\uDB40[\uDD00-\uDDEF])*|===|!==|==|!=|>=|<=|&&|\|\||\?\?|(?:[\0-\x08\x0E-\x1F!-\x9F\xA1-\u167F\u1681-\u1FFF\u200B-\u2027\u202A-\u202E\u2030-\u205E\u2060-\u2FFF\u3001-\uD7FF\uE000-\uFEFE\uFF00-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g,
                        ) || [],
                      );
                    !(t = E()).done;
                  ) {
                    var F = t.value;
                    if (!F.startsWith('/*') && !F.startsWith('//')) {
                      if (';' === F) throw Error('只支持单个公式');
                      if ('(' === F || '[' === F) {
                        if (++d > i) throw Error('公式嵌套过深');
                      } else (')' !== F && ']' !== F) || d--;
                      var C = F;
                      (l ||
                      (!y.has(F) && !['and', 'or', '==', '!='].includes(F))
                        ? '!' !== F || s
                          ? !/^(?:[\$A-Z_a-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0558\u0559\u0560-\u0588\u058B\u058C\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u208F-\u209F\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309B-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DD\uA7E2\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB6C\uAB6D\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBF]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDED9-\uDEEE\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDF0A\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDB0-\uDDDB\uDDF1\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6F\uDC75-\uDD43\uDD50-\uDE86]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C\uD8B4-\uD8BE][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2-\uDFF6]|\uD823[\uDC00-\uDCDA\uDCFF-\uDD20\uDD80-\uDDF2\uDE00-\uDFFF]|\uD824[\uDC00-\uDD91\uDDA0-\uDDD2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD28\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD68\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA6\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF81\uDF90-\uDF96\uDFCD-\uDFFF]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1E\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]|\uD8BF[\uDC00-\uDC3F])/.test(
                              F,
                            ) ||
                            (!l &&
                              [
                                'not',
                                'in',
                                'true',
                                'false',
                                'PI',
                                'E',
                              ].includes(F)) ||
                            ((C = 'field' + u.length), u.push(F))
                          : (C = 'not')
                        : (r.push(F), (C = y.get(F) || F)),
                        m.push(C),
                        (l = '.' === F),
                        (s =
                          /^(?:field\d+|true|false|PI|E)$/.test(C) ||
                          /^['"\d.]/.test(C) ||
                          [')', ']', '!'].includes(C)));
                    }
                  }
                  var h = a.parse(m.join(' ')),
                    A = function (e) {
                      return u[Number(e.slice(5))];
                    };
                  return (function e(t, u) {
                    var n = t.length,
                      l = (function u(l) {
                        if (l > i || !n) throw Error('无效公式');
                        var s = t[--n],
                          d = s.type,
                          m = s.value,
                          E = function () {
                            return u(l + 1);
                          };
                        switch (d) {
                          case 'INUMBER':
                            return function () {
                              return m;
                            };
                          case 'IVAR':
                            var y = A(m);
                            return 'null' === y
                              ? function () {
                                  return null;
                                }
                              : 'undefined' === y
                                ? function () {}
                                : function (e) {
                                    return D(e, y);
                                  };
                          case 'IMEMBER':
                            var F = A(m),
                              C = E();
                            return function (e) {
                              return D(C(e), F);
                            };
                          case 'IEXPR':
                            return e(m, l);
                          case 'IOP1':
                            var h = E(),
                              f = a.unaryOps[m];
                            return function (e) {
                              return 'not' === m ? !h(e) : f(c(h(e)));
                            };
                          case 'IOP2':
                            var S = E(),
                              g = ['and', 'or', '==', '!='].includes(m)
                                ? r.pop()
                                : m,
                              v = E();
                            switch (g) {
                              case 'and':
                                return function (e) {
                                  return !!v(e) && !!S(e);
                                };
                              case 'or':
                                return function (e) {
                                  return !!v(e) || !!S(e);
                                };
                              case '&&':
                                return function (e) {
                                  return v(e) && S(e);
                                };
                              case '||':
                                return function (e) {
                                  return v(e) || S(e);
                                };
                              case '??':
                                return function (e) {
                                  var t;
                                  return null !== (t = v(e)) && void 0 !== t
                                    ? t
                                    : S(e);
                                };
                              case '[':
                                return function (e) {
                                  return D(v(e), S(e));
                                };
                              case '===':
                                return function (e) {
                                  return v(e) === S(e);
                                };
                              case '!==':
                                return function (e) {
                                  return v(e) !== S(e);
                                };
                              case '==':
                                return function (e) {
                                  return c(v(e)) == c(S(e));
                                };
                              case '!=':
                                return function (e) {
                                  return c(v(e)) != c(S(e));
                                };
                              case '+':
                                return function (e) {
                                  return c(v(e)) + c(S(e));
                                };
                              case 'in':
                                return function (e) {
                                  var t = v(e),
                                    u = S(e);
                                  if (!Array.isArray(u) && 'string' != typeof u)
                                    throw Error('in 需要数组或字符串');
                                  return o.in(t, u);
                                };
                              default:
                                return function (e) {
                                  return o[m](c(v(e)), c(S(e)));
                                };
                            }
                          case 'IOP3':
                            var B = E(),
                              _ = E(),
                              b = E();
                            return function (e) {
                              return b(e) ? _(e) : B(e);
                            };
                          case 'IARRAY':
                          case 'IFUNCALL':
                            var w = Array.from({ length: m }, E).reverse();
                            if ('IARRAY' === d)
                              return function (e) {
                                return w.map(function (t) {
                                  return t(e);
                                });
                              };
                            var x = t[--n],
                              O =
                                'IVAR' === (null == x ? void 0 : x.type) &&
                                p.get(A(x.value));
                            if (!O) throw Error('未知公式函数');
                            return O === a.unaryOps.length && 1 === w.length
                              ? function (e) {
                                  var t = w[0](e);
                                  return Array.isArray(t) ? t.length : O(c(t));
                                }
                              : function (e) {
                                  return (
                                    (t = O),
                                    (u = w.map(function (t) {
                                      return c(t(e));
                                    })),
                                    t.apply(void 0, u)
                                  );
                                  var t, u;
                                };
                          default:
                            throw Error('不支持的公式语法');
                        }
                      })(u);
                    if (0 !== n) throw Error('无效公式');
                    return l;
                  })(h.tokens, 0);
                })(e);
              } catch (e) {
                u = l;
              }
              (r.size >= 256 && r.delete(r.keys().next().value), r.set(e, u));
            }
            try {
              return u(t);
            } catch (e) {
              return '';
            }
          }
        },
        3037: function (e, t, u) {
          'use strict';
          (u.d(t, {
            K8: function () {
              return l;
            },
            or: function () {
              return d;
            },
            TA: function () {
              return p;
            },
            GT: function () {
              return s;
            },
            y8: function () {
              return D;
            },
            bQ: function () {
              return i;
            },
            mq: function () {
              return c;
            },
          }),
            u(6043));
          var n = u(5085),
            a = require('lodash/camelCase'),
            o = u.n(a),
            r = u(5670);
          function l(e) {
            var t = {};
            return (
              e &&
                Object.keys(e).forEach(function (u) {
                  u.indexOf('-') > 0 ? (t[o()(u)] = e[u]) : (t[u] = e[u]);
                }),
              t
            );
          }
          function i(e) {
            return (0, n.objClone)(e);
          }
          function s(e) {
            var t = !1;
            return (null != e && (t = !0), t);
          }
          function D(e) {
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
          function c(e, t) {
            (0, r.PM)(e, t, 'json-editor-formData');
          }
          function p(e) {
            return (0, r.Gz)(e, 'json-editor-formData');
          }
          function d(e) {
            var t = [],
              u = {};
            if ((0, n.isArray)(e))
              e.forEach(function (e) {
                if ((0, n.isObject)(e.value)) {
                  var a = JSON.stringify(e.value);
                  (t.push({ label: e.label || e.name, value: a }),
                    (u[a] = e.value));
                } else t.push(e);
              });
            else if ((0, n.isString)(e))
              try {
                var a = d((t = JSON.parse(e)));
                ((t = a.options), (u = a.optionValue));
              } catch (t) {
                console.warn('options 异常数据格式转换失败：', e);
              }
            return { options: t, optionValue: u };
          }
        },
        3991: function (e, t, u) {
          'use strict';
          function n(e) {
            return /^http[s]?:\/\/.*/.test(e);
          }
          function a(e) {
            return 'String' === Object.prototype.toString.call(e).slice(8, -1);
          }
          function o(e) {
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
          function l(e) {
            return /^#[0-9a-f]{3,6}$/.test(e);
          }
          (u.d(t, {
            Gv: function () {
              return r;
            },
            Kg: function () {
              return a;
            },
            _o: function () {
              return l;
            },
            cy: function () {
              return o;
            },
            mv: function () {
              return n;
            },
          }),
            u(5085));
        },
        5670: function (e, t, u) {
          'use strict';
          function n(e, t) {
            (null == t || t > e.length) && (t = e.length);
            for (var u = 0, n = Array(t); u < t; u++) n[u] = e[u];
            return n;
          }
          u.d(t, {
            Gz: function () {
              return D;
            },
            OY: function () {
              return i;
            },
            PM: function () {
              return s;
            },
          });
          var a,
            o = new Map(),
            r = new Set();
          function l(e) {
            var t = o.get(e);
            if (!t) {
              t = Object.create(null);
              try {
                var u = window.sessionStorage.getItem(e);
                u && Object.assign(t, JSON.parse(u));
              } catch (e) {}
              o.set(e, t);
            }
            return t;
          }
          function i() {
            var e, t;
            if ((clearTimeout(a), (a = void 0), 'undefined' != typeof window)) {
              null === (e = (t = window).removeEventListener) ||
                void 0 === e ||
                e.call(t, 'pagehide', i);
              for (
                var u,
                  o = (function (e, t) {
                    var u =
                      ('undefined' != typeof Symbol && e[Symbol.iterator]) ||
                      e['@@iterator'];
                    if (u) return (u = u.call(e)).next.bind(u);
                    if (
                      Array.isArray(e) ||
                      (u = (function (e, t) {
                        if (e) {
                          if ('string' == typeof e) return n(e, t);
                          var u = {}.toString.call(e).slice(8, -1);
                          return (
                            'Object' === u &&
                              e.constructor &&
                              (u = e.constructor.name),
                            'Map' === u || 'Set' === u
                              ? Array.from(e)
                              : 'Arguments' === u ||
                                  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(
                                    u,
                                  )
                                ? n(e, t)
                                : void 0
                          );
                        }
                      })(e)) ||
                      (t && e && 'number' == typeof e.length)
                    ) {
                      u && (e = u);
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
                  })(r);
                !(u = o()).done;
              ) {
                var s = u.value;
                try {
                  window.sessionStorage.setItem(s, JSON.stringify(l(s)));
                } catch (e) {}
              }
              r.clear();
            }
          }
          function s(e, t, u) {
            if (
              (void 0 === u && (u = 'json-editor-cache'),
              e && 'undefined' != typeof window)
            ) {
              var n = l(u);
              Object.is(n[e], t) ||
                ((n[e] = t),
                (function (e) {
                  var t, u;
                  (r.add(e),
                    void 0 === a &&
                      (null === (t = (u = window).addEventListener) ||
                        void 0 === t ||
                        t.call(u, 'pagehide', i),
                      (a = setTimeout(i, 150))));
                })(u));
            }
          }
          function D(e, t) {
            if (
              (void 0 === t && (t = 'json-editor-cache'),
              e && 'undefined' != typeof window)
            )
              return l(t)[e];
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
        8104: function (e, t, u) {
          var n = u(641);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[e.id, n, '']]),
            n.locals && (e.exports = n.locals),
            (0, u(611).A)('1fb1d0ec', n, !1, { sourceMap: !1 }));
        },
        5040: function (e, t, u) {
          var n = u(2961);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[e.id, n, '']]),
            n.locals && (e.exports = n.locals),
            (0, u(611).A)('5c4a563c', n, !1, { sourceMap: !1 }));
        },
        5096: function (e, t, u) {
          var n = u(9815);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[e.id, n, '']]),
            n.locals && (e.exports = n.locals),
            (0, u(611).A)('139d163e', n, !1, { sourceMap: !1 }));
        },
        5584: function (e, t, u) {
          var n = u(3219);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[e.id, n, '']]),
            n.locals && (e.exports = n.locals),
            (0, u(611).A)('8bb90504', n, !1, { sourceMap: !1 }));
        },
        8678: function (e, t, u) {
          var n = u(7551);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[e.id, n, '']]),
            n.locals && (e.exports = n.locals),
            (0, u(611).A)('aed4b9b0', n, !1, { sourceMap: !1 }));
        },
        4410: function (e, t, u) {
          var n = u(3997);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[e.id, n, '']]),
            n.locals && (e.exports = n.locals),
            (0, u(611).A)('220f768b', n, !1, { sourceMap: !1 }));
        },
        1417: function (e, t, u) {
          var n = u(6088);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[e.id, n, '']]),
            n.locals && (e.exports = n.locals),
            (0, u(611).A)('e4d608f2', n, !1, { sourceMap: !1 }));
        },
        800: function (e, t, u) {
          var n = u(4461);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[e.id, n, '']]),
            n.locals && (e.exports = n.locals),
            (0, u(611).A)('62f77730', n, !1, { sourceMap: !1 }));
        },
        3431: function (e, t, u) {
          var n = u(5262);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[e.id, n, '']]),
            n.locals && (e.exports = n.locals),
            (0, u(611).A)('7e87eb55', n, !1, { sourceMap: !1 }));
        },
        3014: function (e, t, u) {
          var n = u(4163);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[e.id, n, '']]),
            n.locals && (e.exports = n.locals),
            (0, u(611).A)('2cbf0410', n, !1, { sourceMap: !1 }));
        },
        2153: function (e, t, u) {
          var n = u(414);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[e.id, n, '']]),
            n.locals && (e.exports = n.locals),
            (0, u(611).A)('46adb657', n, !1, { sourceMap: !1 }));
        },
        7995: function (e, t, u) {
          var n = u(7378);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[e.id, n, '']]),
            n.locals && (e.exports = n.locals),
            (0, u(611).A)('28c48c86', n, !1, { sourceMap: !1 }));
        },
        978: function (e, t, u) {
          var n = u(5745);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[e.id, n, '']]),
            n.locals && (e.exports = n.locals),
            (0, u(611).A)('cf5865f0', n, !1, { sourceMap: !1 }));
        },
        5654: function (e, t, u) {
          var n = u(1485);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[e.id, n, '']]),
            n.locals && (e.exports = n.locals),
            (0, u(611).A)('0d61c736', n, !1, { sourceMap: !1 }));
        },
        1369: function (e, t, u) {
          var n = u(7530);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[e.id, n, '']]),
            n.locals && (e.exports = n.locals),
            (0, u(611).A)('fd34e4fe', n, !1, { sourceMap: !1 }));
        },
        1621: function (e, t, u) {
          var n = u(3558);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[e.id, n, '']]),
            n.locals && (e.exports = n.locals),
            (0, u(611).A)('cfeccdde', n, !1, { sourceMap: !1 }));
        },
        8849: function (e, t, u) {
          var n = u(2670);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[e.id, n, '']]),
            n.locals && (e.exports = n.locals),
            (0, u(611).A)('af14a54e', n, !1, { sourceMap: !1 }));
        },
        1783: function (e, t, u) {
          var n = u(3628);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[e.id, n, '']]),
            n.locals && (e.exports = n.locals),
            (0, u(611).A)('972404ca', n, !1, { sourceMap: !1 }));
        },
        611: function (e, t, u) {
          'use strict';
          function n(e, t) {
            for (var u = [], n = {}, a = 0; a < t.length; a++) {
              var o = t[a],
                r = o[0],
                l = {
                  id: e + ':' + a,
                  css: o[1],
                  media: o[2],
                  sourceMap: o[3],
                };
              n[r]
                ? n[r].parts.push(l)
                : u.push((n[r] = { id: r, parts: [l] }));
            }
            return u;
          }
          u.d(t, {
            A: function () {
              return m;
            },
          });
          var a = 'undefined' != typeof document;
          if ('undefined' != typeof DEBUG && DEBUG && !a)
            throw new Error(
              "vue-style-loader cannot be used in a non-browser environment. Use { target: 'node' } in your Webpack config to indicate a server-rendering environment.",
            );
          var o = {},
            r =
              a && (document.head || document.getElementsByTagName('head')[0]),
            l = null,
            i = 0,
            s = !1,
            D = function () {},
            c = null,
            p = 'data-vue-ssr-id',
            d =
              'undefined' != typeof navigator &&
              /msie [6-9]\b/.test(navigator.userAgent.toLowerCase());
          function m(e, t, u, a) {
            ((s = u), (c = a || {}));
            var r = n(e, t);
            return (
              E(r),
              function (t) {
                for (var u = [], a = 0; a < r.length; a++) {
                  var l = r[a];
                  ((i = o[l.id]).refs--, u.push(i));
                }
                for (
                  t ? E((r = n(e, t))) : (r = []), a = 0;
                  a < u.length;
                  a++
                ) {
                  var i;
                  if (0 === (i = u[a]).refs) {
                    for (var s = 0; s < i.parts.length; s++) i.parts[s]();
                    delete o[i.id];
                  }
                }
              }
            );
          }
          function E(e) {
            for (var t = 0; t < e.length; t++) {
              var u = e[t],
                n = o[u.id];
              if (n) {
                n.refs++;
                for (var a = 0; a < n.parts.length; a++) n.parts[a](u.parts[a]);
                for (; a < u.parts.length; a++) n.parts.push(F(u.parts[a]));
                n.parts.length > u.parts.length &&
                  (n.parts.length = u.parts.length);
              } else {
                var r = [];
                for (a = 0; a < u.parts.length; a++) r.push(F(u.parts[a]));
                o[u.id] = { id: u.id, refs: 1, parts: r };
              }
            }
          }
          function y() {
            var e = document.createElement('style');
            return ((e.type = 'text/css'), r.appendChild(e), e);
          }
          function F(e) {
            var t,
              u,
              n = document.querySelector('style[' + p + '~="' + e.id + '"]');
            if (n) {
              if (s) return D;
              n.parentNode.removeChild(n);
            }
            if (d) {
              var a = i++;
              ((n = l || (l = y())),
                (t = A.bind(null, n, a, !1)),
                (u = A.bind(null, n, a, !0)));
            } else
              ((n = y()),
                (t = f.bind(null, n)),
                (u = function () {
                  n.parentNode.removeChild(n);
                }));
            return (
              t(e),
              function (n) {
                if (n) {
                  if (
                    n.css === e.css &&
                    n.media === e.media &&
                    n.sourceMap === e.sourceMap
                  )
                    return;
                  t((e = n));
                } else u();
              }
            );
          }
          var C,
            h =
              ((C = []),
              function (e, t) {
                return ((C[e] = t), C.filter(Boolean).join('\n'));
              });
          function A(e, t, u, n) {
            var a = u ? '' : n.css;
            if (e.styleSheet) e.styleSheet.cssText = h(t, a);
            else {
              var o = document.createTextNode(a),
                r = e.childNodes;
              (r[t] && e.removeChild(r[t]),
                r.length ? e.insertBefore(o, r[t]) : e.appendChild(o));
            }
          }
          function f(e, t) {
            var u = t.css,
              n = t.media,
              a = t.sourceMap;
            if (
              (n && e.setAttribute('media', n),
              c.ssrId && e.setAttribute(p, t.id),
              a &&
                ((u += '\n/*# sourceURL=' + a.sources[0] + ' */'),
                (u +=
                  '\n/*# sourceMappingURL=data:application/json;base64,' +
                  btoa(unescape(encodeURIComponent(JSON.stringify(a)))) +
                  ' */')),
              e.styleSheet)
            )
              e.styleSheet.cssText = u;
            else {
              for (; e.firstChild;) e.removeChild(e.firstChild);
              e.appendChild(document.createTextNode(u));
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
      var u = (__webpack_module_cache__[e] = { id: e, exports: {} });
      return (
        __webpack_modules__[e](u, u.exports, __webpack_require__),
        u.exports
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
        for (var u in t)
          __webpack_require__.o(t, u) &&
            !__webpack_require__.o(e, u) &&
            Object.defineProperty(e, u, { enumerable: !0, get: t[u] });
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
              return Te;
            },
            Renderer: function () {
              return N;
            },
            default: function () {
              return Ve;
            },
            evalExpression: function () {
              return w.p;
            },
            getJSONCustomRenderer: function () {
              return Me;
            },
            loadRenderer: function () {
              return R;
            },
            registerRenderer: function () {
              return k;
            },
            unRegisterRenderer: function () {
              return j;
            },
            withStore: function () {
              return x;
            },
          }));
        var e = require('@babel/runtime/helpers/extends'),
          t = __webpack_require__.n(e),
          u = __webpack_require__(5820),
          n = __webpack_require__.n(u),
          a = __webpack_require__(2015),
          o = __webpack_require__.n(a),
          r = require('react-dom'),
          l = __webpack_require__.n(r),
          i = require('mobx-react'),
          s = require('tslib'),
          D = __webpack_require__(7222),
          c = __webpack_require__(5085),
          p = require('lodash/isEqual'),
          d = __webpack_require__.n(p);
        function m(e, t, u, n) {
          var a = { configurable: !0, enumerable: !0 };
          return ((a[e] = n), Object.defineProperty(t, u, a));
        }
        var E = c.TypeDataList.jsonschema,
          y = (function () {
            function e(e) {
              ((this.state = void 0),
                (this.pageScreen = 'mobileScreen'),
                (this.jsonSchema = {}),
                (this.state = { rootJSONStore: e }),
                (0, D.makeObservable)(this));
            }
            var t = e.prototype;
            return (
              (t.setPageScreen = function (e) {
                this.pageScreen =
                  'wideScreen' === e || e ? 'wideScreen' : 'mobileScreen';
              }),
              (t.initJSONSchemaData = function (e) {
                if (e && '{}' !== JSON.stringify(e)) {
                  if (!d()(e, this.jsonSchema))
                    if (e && (0, c.isNewSchemaData)(e)) this.jsonSchema = e;
                    else {
                      var t = (0, c.oldSchemaToNewSchema)(e);
                      this.jsonSchema = t;
                    }
                } else this.jsonSchema = (0, c.objClone)(E);
              }),
              (t.JSONSchemaChange = function (e, t) {
                if (e && '{}' !== JSON.stringify(e))
                  if (e && (0, c.isNewSchemaData)(e)) this.jsonSchema = e;
                  else {
                    var u = (0, c.oldSchemaToNewSchema)(e);
                    this.jsonSchema = u;
                  }
                else this.jsonSchema = (0, c.objClone)(E);
                var n,
                  a = this.state.rootJSONStore.JSONEditorStore,
                  o = arguments.length > 1,
                  r = o ? t : null == a ? void 0 : a.JSONEditorObj;
                ((n =
                  this.jsonSchema.reset && !o
                    ? (0, c.schema2json)(this.jsonSchema, {})
                    : (0, c.schema2json)(this.jsonSchema, r)),
                  a &&
                    ((a.jsonData = o ? Object.assign({}, t, n) : n),
                    (a.initJsonData = (0, c.objClone)(r))));
              }),
              m('get', t, 'JSONSchemaObj', function () {
                return (0, D.toJS)(this.jsonSchema);
              }),
              m('get', t, 'lastUpdateTime', function () {
                var e = this.jsonSchema.lastUpdateTime;
                return e ? new Date(e).getTime() : new Date().getTime();
              }),
              (t.indexRoute2keyRoute = function (e) {
                return (0, c.indexRoute2keyRoute)(e, this.jsonSchema);
              }),
              (t.keyRoute2indexRoute = function (e) {
                return (0, c.keyRoute2indexRoute)(e, this.jsonSchema);
              }),
              (t.getSchemaByIndexRoute = function (e) {
                return (0, c.getSchemaByIndexRoute)(e, this.jsonSchema, !0);
              }),
              (t.getSchemaByKeyRoute = function (e) {
                var t = this.keyRoute2indexRoute(e);
                return (0, c.getSchemaByIndexRoute)(t, this.jsonSchema, !0);
              }),
              e
            );
          })();
        ((0, s.__decorate)([D.observable], y.prototype, 'pageScreen', void 0),
          (0, s.__decorate)([D.observable], y.prototype, 'jsonSchema', void 0),
          (0, s.__decorate)(
            [D.action.bound],
            y.prototype,
            'setPageScreen',
            null,
          ),
          (0, s.__decorate)(
            [D.action.bound],
            y.prototype,
            'initJSONSchemaData',
            null,
          ),
          (0, s.__decorate)(
            [D.action.bound],
            y.prototype,
            'JSONSchemaChange',
            null,
          ),
          (0, s.__decorate)([D.computed], y.prototype, 'JSONSchemaObj', null),
          (0, s.__decorate)([D.computed], y.prototype, 'lastUpdateTime', null),
          (0, s.__decorate)(
            [D.action.bound],
            y.prototype,
            'indexRoute2keyRoute',
            null,
          ),
          (0, s.__decorate)(
            [D.action.bound],
            y.prototype,
            'keyRoute2indexRoute',
            null,
          ),
          (0, s.__decorate)(
            [D.action.bound],
            y.prototype,
            'getSchemaByIndexRoute',
            null,
          ),
          (0, s.__decorate)(
            [D.action.bound],
            y.prototype,
            'getSchemaByKeyRoute',
            null,
          ));
        var F = 100;
        function C(e, t) {
          var u = Math.max(1, Math.min(t, Math.ceil(e / F))),
            n = (u - 1) * F;
          return { page: u, start: n, end: n + F };
        }
        var h = new WeakMap(),
          A = 1;
        function f(e) {
          var t = h.get(e);
          for (t || ((t = []), h.set(e, t)); t.length < e.length;) t.push(A++);
          return t;
        }
        var S = __webpack_require__(6375),
          g = __webpack_require__(3037),
          v = __webpack_require__(3991),
          B = (function () {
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
                  return (0, c.getJsonDataByKeyRoute)(e, t.jsonData);
                }),
                (this.getJSONDataByKeyRoute = function (e, u) {
                  var n = u || t.jsonData;
                  return (0, c.getJsonDataByKeyRoute)(e, n, !0);
                }),
                (this.state = { rootJSONStore: e }),
                (0, D.makeObservable)(this));
            }
            var t,
              u,
              n = e.prototype;
            return (
              (n.initEditorKey = function (e) {
                this.editorKey = e ? 'json-editor-' + e : 'json-editor';
              }),
              (n.updateLastTime = function (e) {
                this.lastUpdateTime = e || new Date().getTime();
              }),
              (n.triggerChangeAction = function () {
                this.triggerChange = !this.triggerChange;
              }),
              (n.initJSONData = function (e) {
                var t,
                  u =
                    (null === (t = this.state.rootJSONStore.JSONSchemaStore) ||
                    void 0 === t
                      ? void 0
                      : t.jsonSchema) || {};
                if (
                  !d()(e, this.jsonData) &&
                  ((this.initJsonData = (0, g.bQ)(this.jsonData)),
                  u && !(0, c.isEmptySchema)(u))
                ) {
                  var n = (0, c.schema2json)(u, e || {});
                  ((this.jsonData = Object.assign({}, e, n)),
                    this.updateLastTime(this.jsonData.lastUpdateTime));
                }
              }),
              (n.initOnChange = function (e) {
                this.onChange = 'function' == typeof e ? e : function () {};
              }),
              (n.setOptions = function (e) {
                this.options = e || {};
              }),
              (t = n),
              ((u = { configurable: !0, enumerable: !0 }).get = function () {
                return (0, D.toJS)(this.jsonData);
              }),
              Object.defineProperty(t, 'JSONEditorObj', u),
              (n.jsonDataChange = function () {
                (this.jsonData &&
                  (this.jsonData.lastUpdateTime = new Date().getTime()),
                  this.onChange(this.JSONEditorObj));
              }),
              (n.jsonChange = function (e) {
                ((this.jsonData = e), this.jsonDataChange());
              }),
              (n.getInitJsonDataByKeyRoute = function (e, t) {
                var u = t || this.initJsonData;
                return (0, c.getJsonDataByKeyRoute)(e, u, !0);
              }),
              (n.updateFormValueData = function (e, t, u) {
                var n,
                  a = null;
                if (
                  (null !== (n = this.state.rootJSONStore.JSONSchemaStore) &&
                    void 0 !== n &&
                    n.getSchemaByKeyRoute &&
                    (a =
                      this.state.rootJSONStore.JSONSchemaStore.getSchemaByKeyRoute(
                        e,
                      )),
                  !1 !== this.options.cache &&
                    '' !== e &&
                    void 0 !== t &&
                    a &&
                    a &&
                    a.type &&
                    (0, g.mq)(this.editorKey + '-' + e + '-' + a.type, {
                      value: t,
                      timestamp: Date.now(),
                    }),
                  '' !== e)
                ) {
                  var o,
                    r = (0, c.getParentKeyRoute_CurKey)(e),
                    l = r[0],
                    i = r[1],
                    s = (0, c.getJsonDataByKeyRoute)(l, this.jsonData);
                  s
                    ? (s[i] = t)
                    : this.updateFormValueData(l, (((o = {})[i] = t), o), !0);
                } else this.jsonData = t;
                u || this.jsonDataChange();
              }),
              (n.deleteArrayIndex = function (e, t) {
                var u = (0, c.getJsonDataByKeyRoute)(e, this.jsonData);
                (0, v.cy)(u) &&
                  (u.length > 0
                    ? (f(u).splice(t, 1),
                      u.splice(t, 1),
                      this.triggerChangeAction(),
                      this.jsonDataChange())
                    : S.message.warning(
                        '删除失败，空数组对象暂无可删除子项。',
                      ));
              }),
              (n.addArrayItem = function (e, t) {
                var u = (0, c.getJsonDataByKeyRoute)(e, this.jsonData);
                if ((0, v.cy)(u)) {
                  var n = u[t || 0];
                  (0, v.Gv)(n) && (n = Object.assign({}, n));
                  var a = null == t ? u.length : Math.min(t + 1, u.length);
                  (!(function (e, t) {
                    f(e).splice(t, 0, A++);
                  })(u, a),
                    u.splice(a, 0, n),
                    this.triggerChangeAction(),
                    this.jsonDataChange());
                } else
                  S.message.warning('数据操作异常：当前元素不是数组类型。');
              }),
              (n.sortArrayItem = function (e, t, u) {
                var n = (0, c.getJsonDataByKeyRoute)(e, this.jsonData);
                if ((0, v.cy)(n)) {
                  var a = (0, g.bQ)(n[t || 0]),
                    o = t;
                  if ('up' === u && o > 0) o -= 1;
                  else {
                    if ('up' === u && 0 === o)
                      return void S.message.warning(
                        '数据操作异常：当前数组项已经是第一个元素了。',
                      );
                    if (
                      ('down' === u || !u) &&
                      ((o += 1), 'down' === u && o > n.length - 1)
                    )
                      return void S.message.warning(
                        '数据操作异常：当前数组项已经是最后一个元素了。',
                      );
                  }
                  var r = (0, g.bQ)(n[o]);
                  if (void 0 !== a && void 0 !== r) {
                    var l = f(n),
                      i = [l[o], l[t]];
                    ((l[t] = i[0]),
                      (l[o] = i[1]),
                      (n[t] = r),
                      (n[o] = a),
                      S.message.success(
                        '原有数据项' +
                          (t + 1) +
                          '对应的数据内容已' +
                          ('up' === u ? '向上' : '向下') +
                          '移动一级',
                        5,
                      ),
                      this.updateLastTime(),
                      this.triggerChangeAction(),
                      this.jsonDataChange());
                  }
                } else
                  S.message.warning('数据操作异常：当前元素不是数组类型。');
              }),
              e
            );
          })();
        ((0, s.__decorate)(
          [D.observable],
          B.prototype,
          'rootJSONStore',
          void 0,
        ),
          (0, s.__decorate)(
            [D.observable],
            B.prototype,
            'triggerChange',
            void 0,
          ),
          (0, s.__decorate)(
            [D.observable],
            B.prototype,
            'lastUpdateTime',
            void 0,
          ),
          (0, s.__decorate)([D.observable], B.prototype, 'jsonData', void 0),
          (0, s.__decorate)(
            [D.observable],
            B.prototype,
            'initJsonData',
            void 0,
          ),
          (0, s.__decorate)([D.observable], B.prototype, 'options', void 0),
          (0, s.__decorate)([D.observable], B.prototype, 'onChange', void 0),
          (0, s.__decorate)(
            [D.action.bound],
            B.prototype,
            'initEditorKey',
            null,
          ),
          (0, s.__decorate)(
            [D.action.bound],
            B.prototype,
            'updateLastTime',
            null,
          ),
          (0, s.__decorate)(
            [D.action.bound],
            B.prototype,
            'triggerChangeAction',
            null,
          ),
          (0, s.__decorate)(
            [D.action.bound],
            B.prototype,
            'initJSONData',
            null,
          ),
          (0, s.__decorate)(
            [D.action.bound],
            B.prototype,
            'initOnChange',
            null,
          ),
          (0, s.__decorate)([D.action.bound], B.prototype, 'setOptions', null),
          (0, s.__decorate)([D.computed], B.prototype, 'JSONEditorObj', null),
          (0, s.__decorate)(
            [D.action.bound],
            B.prototype,
            'jsonDataChange',
            null,
          ),
          (0, s.__decorate)([D.action.bound], B.prototype, 'jsonChange', null),
          (0, s.__decorate)(
            [D.action.bound],
            B.prototype,
            'getInitJsonDataByKeyRoute',
            null,
          ),
          (0, s.__decorate)(
            [D.action.bound],
            B.prototype,
            'updateFormValueData',
            null,
          ),
          (0, s.__decorate)(
            [D.action.bound],
            B.prototype,
            'deleteArrayIndex',
            null,
          ),
          (0, s.__decorate)(
            [D.action.bound],
            B.prototype,
            'addArrayItem',
            null,
          ),
          (0, s.__decorate)(
            [D.action.bound],
            B.prototype,
            'sortArrayItem',
            null,
          ));
        var _ = function () {
            ((this.JSONSchemaStore = void 0),
              (this.JSONEditorStore = void 0),
              (this.JSONSchemaStore = new y(this)),
              (this.JSONEditorStore = new B(this)));
          },
          b = function (e, t) {
            return (
              null != e && Object.prototype.propertyIsEnumerable.call(e, t)
            );
          },
          w = __webpack_require__(6043);
        function x(e) {
          return (0, i.inject)(function (e) {
            return {
              schemaStore: e.JSONSchemaStore,
              jsonStore: e.JSONEditorStore,
            };
          })((0, i.observer)(e));
        }
        var O = {};
        function N(e) {
          return function (u) {
            var n = k(t()({}, e, { component: u }));
            return null == n ? void 0 : n.component;
          };
        }
        function k(e) {
          if (e.type)
            if (e.component) {
              if (
                (e.type &&
                  'string' == typeof e.type &&
                  (e.type = e.type.toLowerCase()),
                !O[e.type])
              ) {
                var t = x(e.component);
                return ((O[e.type] = t), e);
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
        function j(e) {
          var t = (0, v.Gv)(e) ? e.type : 'string' == typeof e ? e : '';
          t && 'string' == typeof t && delete O[t];
        }
        function R(e, t) {
          return a.createElement(
            'div',
            { className: 'RuntimeError' },
            a.createElement('p', null, 'Error: 找不到对应的渲染器'),
            a.createElement('p', null, 'Path: ', t),
            a.createElement(
              'pre',
              null,
              a.createElement('code', null, JSON.stringify(e, null, 2)),
            ),
          );
        }
        var K = __webpack_require__(2347),
          J = __webpack_require__(5670),
          P = __webpack_require__(2813),
          T = __webpack_require__.n(P);
        function M(e) {
          return JSON.stringify(void 0 === e ? {} : e, null, 2);
        }
        (require('ace-builds/src-noconflict/mode-json'),
          require('ace-builds/src-noconflict/theme-solarized_light'),
          __webpack_require__(5040));
        var V,
          I = (function (e) {
            function u() {
              for (
                var t, u = arguments.length, n = new Array(u), a = 0;
                a < u;
                a++
              )
                n[a] = arguments[a];
              return (
                ((t = e.call.apply(e, [this].concat(n)) || this).state = {
                  draft: M(t.props.jsonData),
                  error: '',
                }),
                (t.timer = void 0),
                (t.pending = void 0),
                (t.emitted = void 0),
                (t.hasEmitted = !1),
                (t.flush = function (e) {
                  var u, n;
                  (void 0 === e && (e = !0), clearTimeout(t.timer));
                  var a = t.pending;
                  if (
                    ((t.pending = void 0), void 0 !== a && !t.props.readOnly)
                  ) {
                    var o;
                    try {
                      o = JSON.parse(a);
                      var r = t.props.kind;
                      if ('array' === r && !Array.isArray(o))
                        throw new Error('请输入 JSON 数组');
                      if (
                        ('object' === r || 'schema' === r) &&
                        (!o || 'object' != typeof o || Array.isArray(o))
                      )
                        throw new Error('请输入 JSON 对象');
                      if ('schema' === r && 'string' != typeof o.type)
                        throw new Error('Schema 缺少 type 字段');
                    } catch (u) {
                      return void (e && t.setState({ error: u.message }));
                    }
                    ((t.emitted = o),
                      (t.hasEmitted = !0),
                      e && t.setState({ error: '' }),
                      null === (u = (n = t.props).onChange) ||
                        void 0 === u ||
                        u.call(n, o));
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
            n()(u, e);
            var o = u.prototype;
            return (
              (o.componentDidUpdate = function (e) {
                if (
                  !d()(e.jsonData, this.props.jsonData) ||
                  e.readOnly !== this.props.readOnly
                ) {
                  var u = this.props.jsonData,
                    n =
                      this.props.root &&
                      u &&
                      this.emitted &&
                      'object' == typeof this.emitted
                        ? t()({}, this.emitted, {
                            lastUpdateTime: u.lastUpdateTime,
                          })
                        : this.emitted;
                  (!this.props.readOnly && this.hasEmitted && d()(u, n)) ||
                    (clearTimeout(this.timer),
                    (this.pending = void 0),
                    (this.hasEmitted = !1),
                    this.setState({ draft: M(u), error: '' }));
                }
              }),
              (o.componentWillUnmount = function () {
                this.flush(!1);
              }),
              (o.render = function () {
                var e = this,
                  t = this.props,
                  u = t.readOnly,
                  n = t.maxLines,
                  o = this.state,
                  r = o.error,
                  l = o.draft;
                return a.createElement(
                  'div',
                  { className: 'json-view-box' },
                  u &&
                    a.createElement(
                      'div',
                      { className: 'readOnly-btn' },
                      '[只读]',
                    ),
                  r &&
                    a.createElement(
                      'div',
                      { className: 'warning-box code-area-item' },
                      a.createElement('div', { className: 'warning-img' }, 'X'),
                      a.createElement('div', { className: 'warning-text' }, r),
                    ),
                  a.createElement(T(), {
                    value: l,
                    className: 'json-view-ace',
                    mode: 'json',
                    theme: 'solarized_light',
                    name: 'JSON_CODE_EDIT',
                    fontSize: 14,
                    showPrintMargin: !0,
                    showGutter: !0,
                    highlightActiveLine: !0,
                    readOnly: u,
                    minLines: 5,
                    maxLines: n || 33,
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
              u
            );
          })(a.PureComponent),
          q = I,
          L = __webpack_require__(881);
        function W() {
          return (
            (W = Object.assign
              ? Object.assign.bind()
              : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                    var u = arguments[t];
                    for (var n in u)
                      ({}).hasOwnProperty.call(u, n) && (e[n] = u[n]);
                  }
                  return e;
                }),
            W.apply(null, arguments)
          );
        }
        __webpack_require__(800);
        var U,
          z = function (e) {
            return a.createElement(
              'svg',
              W(
                { width: 16, height: 16, xmlns: 'http://www.w3.org/2000/svg' },
                e,
              ),
              V ||
                (V = a.createElement('path', {
                  d: 'M15.5 2a.5.5 0 0 1 .09.992L15.5 3H14v10.6a2.4 2.4 0 0 1-2.4 2.4H4.4A2.4 2.4 0 0 1 2 13.6V3H.5a.5.5 0 0 1-.09-.992L.5 2h15ZM13 3H3v10.6a1.4 1.4 0 0 0 1.265 1.394L4.4 15h7.2a1.4 1.4 0 0 0 1.394-1.265L13 13.6V3ZM6 6a.5.5 0 0 1 .492.41l.008.09v5a.5.5 0 0 1-.992.09L5.5 11.5v-5A.5.5 0 0 1 6 6Zm4 0a.5.5 0 0 1 .492.41l.008.09v5a.5.5 0 0 1-.992.09L9.5 11.5v-5A.5.5 0 0 1 10 6Zm.5-6a.5.5 0 0 1 .09.992L10.5 1h-5a.5.5 0 0 1-.09-.992L5.5 0h5Z',
                  fill: 'currentColor',
                  fillRule: 'evenodd',
                })),
            );
          };
        function G() {
          return (
            (G = Object.assign
              ? Object.assign.bind()
              : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                    var u = arguments[t];
                    for (var n in u)
                      ({}).hasOwnProperty.call(u, n) && (e[n] = u[n]);
                  }
                  return e;
                }),
            G.apply(null, arguments)
          );
        }
        var H,
          $ = function (e) {
            return a.createElement(
              'svg',
              G(
                { width: 16, height: 16, xmlns: 'http://www.w3.org/2000/svg' },
                e,
              ),
              U ||
                (U = a.createElement('path', {
                  d: 'M10.286 4C11.232 4 12 4.768 12 5.714v8.572c0 .946-.768 1.714-1.714 1.714H1.714A1.714 1.714 0 0 1 0 14.286V5.714C0 4.768.768 4 1.714 4h8.572Zm-.12 1H1.834A.833.833 0 0 0 1 5.833v8.334c0 .46.373.833.833.833h8.334c.46 0 .833-.373.833-.833V5.833A.833.833 0 0 0 10.167 5ZM6 7.429c.237 0 .429.191.429.428l-.001 1.714h1.715a.429.429 0 0 1 0 .858H6.428v1.714a.429.429 0 1 1-.857 0v-1.714H3.857a.429.429 0 1 1 0-.858h1.714V7.857c0-.237.192-.428.429-.428ZM14.286 0C15.232 0 16 .768 16 1.714v8.572c0 .946-.768 1.714-1.714 1.714H13v-1h1.167c.46 0 .833-.373.833-.833V1.833A.833.833 0 0 0 14.167 1H5.833A.833.833 0 0 0 5 1.833V3H4V1.714C4 .768 4.768 0 5.714 0h8.572Z',
                  fill: 'currentColor',
                  fillRule: 'evenodd',
                })),
            );
          };
        function Z() {
          return (
            (Z = Object.assign
              ? Object.assign.bind()
              : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                    var u = arguments[t];
                    for (var n in u)
                      ({}).hasOwnProperty.call(u, n) && (e[n] = u[n]);
                  }
                  return e;
                }),
            Z.apply(null, arguments)
          );
        }
        var Y = function (e) {
            return a.createElement(
              'svg',
              Z(
                {
                  viewBox: '0 0 1025 1024',
                  xmlns: 'http://www.w3.org/2000/svg',
                },
                e,
              ),
              H ||
                (H = a.createElement('path', {
                  d: 'M293.069 755.2c-12.083 0-24.269-4.25-33.997-12.902L0 512l273.46-243.098c21.094-18.688 53.452-16.896 72.242 4.25 18.79 21.146 16.896 53.504-4.25 72.294L154.113 512l172.954 153.702c21.145 18.79 23.04 51.15 4.25 72.295-10.087 11.417-24.167 17.203-38.247 17.203zm457.984-.102L1024.512 512 765.44 281.702c-21.146-18.79-53.504-16.896-72.243 4.25-18.79 21.146-16.896 53.504 4.25 72.294L870.4 512 683.06 678.502c-21.146 18.79-23.04 51.15-4.25 72.295C688.896 762.214 702.976 768 717.056 768c12.083 0 24.269-4.25 33.997-12.902zm-239.514 72.55 102.4-614.4c4.66-27.904-14.182-54.272-42.086-58.931-28.007-4.71-54.323 14.182-58.88 42.086l-102.4 614.4c-4.66 27.904 14.182 54.272 42.086 58.931a52.65 52.65 0 0 0 8.448.666c24.576 0 46.285-17.766 50.432-42.752z',
                  fill: 'currentColor',
                })),
            );
          },
          Q = [{}];
        k({
          type: 'array',
          component: (function (e) {
            function t(t) {
              var u;
              return (
                ((u = e.call(this, t) || this).addArrayItem = function (
                  e,
                  t,
                  n,
                ) {
                  var a = (u.props.jsonStore || {}).addArrayItem,
                    o = u.props.targetJsonSchema['maximum-child'];
                  t && o && t.length >= o
                    ? S.message.warning('添加失败，最多可添加' + o + '个子项')
                    : a(e, n);
                }),
                (u.deleteArrItem = function (e, t, n) {
                  var a = (u.props.jsonStore || {}).deleteArrayIndex,
                    o = u.props.targetJsonSchema['minimum-child'];
                  n && o && n.length <= o
                    ? S.message.warning('删除失败，至少需要保留' + o + '个子项')
                    : a(e, t);
                }),
                (u.elemHoverEnterEvent = function (e, t) {
                  (e.stopPropagation(),
                    t !== u.state.hoverIndex && u.setState({ hoverIndex: t }));
                }),
                (u.elemHoverLeaveEvent = function (e, t) {
                  (e.stopPropagation(),
                    t === u.state.hoverIndex && u.setState({ hoverIndex: -1 }));
                }),
                (u.getArrItemTitle = function (e) {
                  if (!e || !(0, v.Gv)(e)) return e;
                  for (
                    var t = Object.keys(e), u = 0, n = t.length;
                    u < n;
                    u++
                  ) {
                    var a = e[t[u]];
                    if (a && (0, v.Kg)(a) && !(0, v.mv)(a) && !(0, v._o)(a))
                      return a;
                  }
                  return '';
                }),
                (u.state = {
                  currentActiveArrIndex: -1,
                  page: 1,
                  jsonView: !1,
                  isClosed: !1,
                  hoverIndex: -1,
                }),
                (u.addArrayItem = u.addArrayItem.bind(u)),
                (u.deleteArrItem = u.deleteArrItem.bind(u)),
                (u.elemHoverEnterEvent = u.elemHoverEnterEvent.bind(u)),
                (u.elemHoverLeaveEvent = u.elemHoverLeaveEvent.bind(u)),
                (u.collapseChange = u.collapseChange.bind(u)),
                (u.arrayCollapseChange = u.arrayCollapseChange.bind(u)),
                u
              );
            }
            n()(t, e);
            var u = t.prototype;
            return (
              (u.componentWillMount = function () {
                L.x.call(this);
              }),
              (u.componentWillReceiveProps = function (e) {
                e.keyRoute !== this.props.keyRoute &&
                  L.x.call(this, e.keyRoute);
              }),
              (u.collapseChange = function (e) {
                var t,
                  u = this.props.keyRoute,
                  n = this.state.isClosed;
                (this.setState({ isClosed: !n }),
                  e.preventDefault(),
                  e.stopPropagation(),
                  !1 !==
                    (null === (t = this.props.jsonStore) ||
                    void 0 === t ||
                    null === (t = t.options) ||
                    void 0 === t
                      ? void 0
                      : t.cache) && (0, J.PM)(u, !n));
              }),
              (u.arrayCollapseChange = function (e, t, u, n) {
                var a,
                  o = this.props.keyRoute,
                  r = n ? -1 : t;
                (this.setState({
                  activeRowId: n ? null : u,
                  currentActiveArrIndex: r,
                }),
                  e.preventDefault(),
                  e.stopPropagation(),
                  !1 !==
                    (null === (a = this.props.jsonStore) ||
                    void 0 === a ||
                    null === (a = a.options) ||
                    void 0 === a
                      ? void 0
                      : a.cache) && (0, J.PM)(o + '-activeArrIndex', r));
              }),
              (u.render = function () {
                var e,
                  t,
                  u,
                  n,
                  o = this,
                  r = this.props,
                  l = r.schemaStore,
                  i = r.jsonStore,
                  s = (l || {}).pageScreen,
                  p = i || {},
                  d = p.getJSONDataByKeyRoute,
                  m = p.sortArrayItem,
                  E = this.props,
                  y = E.keyRoute,
                  h = E.jsonKey,
                  A = E.nodeKey,
                  B = E.indexRoute,
                  _ = E.targetJsonSchema,
                  b = E.renderChild,
                  w = this.state,
                  x = w.jsonView,
                  O = w.isClosed,
                  N = w.currentActiveArrIndex,
                  k = _.type,
                  j = null === (e = _.showCodeViewBtn) || void 0 === e || e,
                  R = (i.readField || d)(y);
                (R && 0 !== R.length && (0, v.cy)(R)) || (R = Q);
                var P = f(R),
                  T = C(R.length, this.state.page),
                  M = T.page,
                  V = T.start,
                  I = T.end,
                  L = _.items,
                  W = O,
                  U =
                    !1 ===
                    (null === (t = this.props.jsonStore) ||
                    void 0 === t ||
                    null === (t = t.options) ||
                    void 0 === t
                      ? void 0
                      : t.cache)
                      ? void 0
                      : (0, J.Gz)(y);
                void 0 !== U && (W = U);
                var G = N,
                  H =
                    !1 ===
                    (null === (u = this.props.jsonStore) ||
                    void 0 === u ||
                    null === (u = u.options) ||
                    void 0 === u
                      ? void 0
                      : u.cache)
                      ? void 0
                      : (0, J.Gz)(y + '-activeArrIndex');
                void 0 !== H && (G = H);
                var Z = this.state.activeRowId,
                  X = void 0 === Z ? P[G] : Z,
                  ee =
                    null !== (n = _.boxTitle) && void 0 !== n ? n : '数据配置',
                  te = _.style ? (0, g.K8)((0, D.toJS)(_.style)) : {},
                  ue = _.titleStyle ? (0, g.K8)((0, D.toJS)(_.titleStyle)) : {},
                  ne = _.contentStyle
                    ? (0, g.K8)((0, D.toJS)(_.contentStyle))
                    : {};
                return a.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === s
                        ? 'wide-screen-element-warp'
                        : 'mobile-screen-element-warp',
                    id: A,
                    style: te,
                  },
                  a.createElement(
                    'div',
                    { className: 'element-title', style: ue },
                    a.createElement(
                      S.Tooltip,
                      {
                        title: 'wideScreen' === s ? _.description : '',
                        placement: 'top',
                      },
                      a.createElement(
                        'span',
                        { className: 'title-text', title: _.title },
                        _.title,
                        _.showKey &&
                          a.createElement(
                            'span',
                            null,
                            '（',
                            (0, c.truncate)(h, { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === s &&
                      _.description &&
                      a.createElement(
                        S.Tooltip,
                        { title: _.description, placement: 'top' },
                        a.createElement(K.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  a.createElement(
                    'div',
                    { className: 'array-schema-box content-item', style: ne },
                    a.createElement(
                      'div',
                      {
                        className: 'element-title',
                        onClick: this.collapseChange,
                      },
                      a.createElement(
                        'span',
                        { className: 'title-text' },
                        ee,
                        ' ',
                      ),
                      W
                        ? a.createElement(K.RightOutlined, {
                            className: 'close-operate-btn',
                          })
                        : a.createElement(K.DownOutlined, {
                            className: 'close-operate-btn',
                          }),
                      j &&
                        a.createElement(
                          'div',
                          {
                            className: 'display-source-btn',
                            onClick: function (e) {
                              (o.setState({ jsonView: !x }),
                                e.preventDefault(),
                                e.stopPropagation());
                            },
                          },
                          a.createElement(
                            S.Tooltip,
                            { title: x ? '关闭源码模式' : '开启源码模式' },
                            a.createElement(Y, {
                              className: x ? 'info-icon active' : 'info-icon',
                            }),
                          ),
                        ),
                      a.createElement(
                        S.Tooltip,
                        { title: '添加数据项' },
                        a.createElement(K.PlusOutlined, {
                          className: 'array-add-child-btn',
                          onClick: function (e) {
                            (o.addArrayItem(y, R, R.length),
                              e.preventDefault(),
                              e.stopPropagation());
                          },
                        }),
                      ),
                    ),
                    a.createElement(
                      'div',
                      {
                        className:
                          'array-content ' +
                          (x ? 'json-view-array' : '') +
                          ' ' +
                          (W ? 'closed' : ''),
                      },
                      !x &&
                        (0, v.cy)(R) &&
                        R.slice(V, I).map(function (e, t) {
                          var u = V + t,
                            n = A + '-array-items-' + P[u],
                            r = B ? B + '-0' : '0',
                            l = y ? y + '-' + u : '' + u;
                          return a.createElement(
                            'div',
                            { className: 'array-item', key: n },
                            a.createElement(
                              'div',
                              {
                                className: 'array-item-header',
                                onClick: function (e) {
                                  o.arrayCollapseChange(e, u, P[u], X === P[u]);
                                },
                                onMouseMove: function (e) {
                                  o.elemHoverEnterEvent(e, u);
                                },
                                onMouseLeave: function (e) {
                                  o.elemHoverLeaveEvent(e, u);
                                },
                              },
                              a.createElement(
                                'div',
                                { className: 'array-title-text' },
                                L.title,
                                '/',
                                u + 1,
                              ),
                              a.createElement(
                                'div',
                                { className: 'array-operate-box' },
                                X !== P[u]
                                  ? a.createElement(K.RightOutlined, {
                                      className:
                                        'close-operate-btn array-operate-btn',
                                    })
                                  : a.createElement(K.DownOutlined, {
                                      className:
                                        'close-operate-btn array-operate-btn',
                                    }),
                                a.createElement(
                                  S.Tooltip,
                                  { title: '删除' + L.title + '/' + (u + 1) },
                                  a.createElement(
                                    S.Popconfirm,
                                    {
                                      placement: 'top',
                                      title:
                                        '确定要删除' +
                                        L.title +
                                        '/' +
                                        (u + 1) +
                                        '吗？',
                                      onCancel: function (e) {
                                        (null == e || e.preventDefault(),
                                          null == e || e.stopPropagation());
                                      },
                                      onConfirm: function (e) {
                                        (o.deleteArrItem(y, u, R),
                                          null == e || e.preventDefault(),
                                          null == e || e.stopPropagation());
                                      },
                                      okText: '确定',
                                      cancelText: '取消',
                                    },
                                    a.createElement(z, {
                                      className:
                                        'delete-operate-btn array-operate-btn',
                                      onClick: function (e) {
                                        (null == e || e.preventDefault(),
                                          null == e || e.stopPropagation());
                                      },
                                    }),
                                  ),
                                ),
                                a.createElement(
                                  S.Tooltip,
                                  { title: '复制' + L.title + '/' + (u + 1) },
                                  a.createElement($, {
                                    className: 'array-operate-btn',
                                    onClick: function (e) {
                                      (o.addArrayItem(y, R, u),
                                        e.preventDefault(),
                                        e.stopPropagation());
                                    },
                                  }),
                                ),
                                0 !== u &&
                                  a.createElement(
                                    S.Tooltip,
                                    { title: '向上移动' },
                                    a.createElement(K.ArrowUpOutlined, {
                                      className: 'array-operate-btn',
                                      onClick: function (e) {
                                        (m(y, u, 'up'),
                                          null == e || e.preventDefault(),
                                          null == e || e.stopPropagation());
                                      },
                                    }),
                                  ),
                                u !== R.length - 1 &&
                                  a.createElement(
                                    S.Tooltip,
                                    { title: '向下移动' },
                                    a.createElement(K.ArrowDownOutlined, {
                                      className: 'array-operate-btn',
                                      onClick: function (e) {
                                        (y && (null == m || m(y, u, 'down')),
                                          null == e || e.preventDefault(),
                                          null == e || e.stopPropagation());
                                      },
                                    }),
                                  ),
                              ),
                            ),
                            a.createElement(
                              'div',
                              {
                                className:
                                  'array-item-content ' +
                                  (X === P[u] ? 'open' : 'closed'),
                              },
                              b({
                                parentType: k,
                                jsonKey: 'items',
                                indexRoute: r,
                                keyRoute: l,
                                nodeKey: n,
                                targetJsonSchema: L,
                                isArrayItem: !0,
                                arrIndex: u,
                              }),
                            ),
                          );
                        }),
                      !x &&
                        R.length > F &&
                        a.createElement(S.Pagination, {
                          current: M,
                          pageSize: F,
                          total: R.length,
                          showSizeChanger: !1,
                          onChange: function (e) {
                            return o.setState({ page: e });
                          },
                        }),
                      x &&
                        a.createElement(q, {
                          kind: 'array',
                          jsonData: i.getJSONDataByKeyRoute(y),
                          readOnly: _.readOnly,
                          onChange: function (e) {
                            return y
                              ? i.updateFormValueData(y, e)
                              : i.jsonChange(e);
                          },
                          maxLines: 33,
                        }),
                    ),
                  ),
                );
              }),
              t
            );
          })(a.PureComponent),
        });
        var X = require('lodash');
        k({
          type: 'object',
          component:
            (__webpack_require__(5654),
            (function (e) {
              function u(t) {
                var u;
                return (
                  ((u = e.call(this, t) || this).state = {
                    page: 1,
                    jsonView: !1,
                    isClosed: !1,
                  }),
                  (u.collapseChange = u.collapseChange.bind(u)),
                  u
                );
              }
              n()(u, e);
              var o = u.prototype;
              return (
                (o.componentWillMount = function () {
                  L.x.call(this);
                }),
                (o.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (o.collapseChange = function (e) {
                  var t,
                    u = this.props.keyRoute,
                    n = this.state.isClosed;
                  (this.setState({ isClosed: !n }),
                    e.preventDefault(),
                    e.stopPropagation(),
                    !1 !==
                      (null === (t = this.props.jsonStore) ||
                      void 0 === t ||
                      null === (t = t.options) ||
                      void 0 === t
                        ? void 0
                        : t.cache) && (0, J.PM)(u, !n));
                }),
                (o.render = function () {
                  var e,
                    u,
                    n,
                    o,
                    r,
                    l,
                    i = this,
                    s = this.props,
                    p = s.schemaStore,
                    d = s.jsonStore,
                    m = (p || {}).pageScreen,
                    E = ((d || {}).getJSONDataByKeyRoute, this.props),
                    y = E.indexRoute,
                    h = E.jsonKey,
                    A = E.nodeKey,
                    f = E.keyRoute,
                    v = E.targetJsonSchema,
                    B = E.isArrayItem,
                    _ = E.renderChild,
                    b = this.state,
                    w = b.jsonView,
                    x = b.isClosed,
                    O = null === (e = v.showCodeViewBtn) || void 0 === e || e,
                    N =
                      null ===
                        (u =
                          null !== (n = this.props.wrapWithPanel) &&
                          void 0 !== n
                            ? n
                            : v.wrapWithPanel) ||
                      void 0 === u ||
                      u,
                    k = x,
                    j =
                      !1 ===
                      (null === (o = this.props.jsonStore) ||
                      void 0 === o ||
                      null === (o = o.options) ||
                      void 0 === o
                        ? void 0
                        : o.cache)
                        ? void 0
                        : (0, J.Gz)(f);
                  void 0 !== j && (k = j);
                  var R =
                      null !== (r = v.boxTitle) && void 0 !== r
                        ? r
                        : '对象配置',
                    P =
                      (null === (l = v.propertyOrder) || void 0 === l
                        ? void 0
                        : l.length) || 0,
                    T = C(P, this.state.page),
                    M = T.page,
                    V = T.start,
                    I = T.end,
                    L = v.style ? (0, g.K8)((0, D.toJS)(v.style)) : {},
                    W = v.titleStyle
                      ? (0, g.K8)((0, D.toJS)(v.titleStyle))
                      : {},
                    U = v.contentStyle
                      ? (0, g.K8)((0, D.toJS)(v.contentStyle))
                      : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === m
                          ? 'object-schema-warp wide-screen-element-warp'
                          : 'object-schema-warp mobile-screen-element-warp',
                      id: A,
                      style: L,
                    },
                    !B &&
                      N &&
                      a.createElement(
                        'div',
                        { className: 'element-title', style: W },
                        a.createElement(
                          S.Tooltip,
                          {
                            title: 'wideScreen' === m ? v.description : '',
                            placement: 'top',
                          },
                          a.createElement(
                            'span',
                            { className: 'title-text', title: v.title },
                            v.title,
                            v.showKey &&
                              a.createElement(
                                'span',
                                null,
                                '（',
                                (0, c.truncate)(h || '', { length: 15 }),
                                '）',
                              ),
                          ),
                        ),
                        'mobileScreen' === m &&
                          v.description &&
                          a.createElement(
                            S.Tooltip,
                            { title: v.description, placement: 'top' },
                            a.createElement(K.InfoCircleOutlined, {
                              className: 'info-icon',
                            }),
                          ),
                      ),
                    a.createElement(
                      'div',
                      {
                        className: 'element-title-card-warp content-item',
                        style: U,
                      },
                      !B &&
                        N &&
                        a.createElement(
                          'div',
                          {
                            className: 'element-title',
                            onClick: this.collapseChange,
                          },
                          a.createElement(
                            'span',
                            { className: 'title-text' },
                            R,
                            ' ',
                          ),
                          k
                            ? a.createElement(K.RightOutlined, {
                                className: 'close-operate-btn',
                              })
                            : a.createElement(K.DownOutlined, {
                                className: 'close-operate-btn',
                              }),
                          O &&
                            a.createElement(
                              'div',
                              {
                                className: 'display-source-btn',
                                onClick: function (e) {
                                  (i.setState({ jsonView: !w }),
                                    e.preventDefault(),
                                    e.stopPropagation());
                                },
                              },
                              a.createElement(
                                S.Tooltip,
                                { title: w ? '关闭源码模式' : '开启源码模式' },
                                a.createElement(Y, {
                                  className: w
                                    ? 'info-icon active'
                                    : 'info-icon',
                                }),
                              ),
                            ),
                        ),
                      a.createElement(
                        'div',
                        {
                          className:
                            'content-item ' +
                            (!B && N ? 'object-content' : '') +
                            ' ' +
                            (w ? 'json-view-array' : '') +
                            ' ' +
                            (k ? 'closed' : ''),
                        },
                        !w &&
                          v.propertyOrder &&
                          v.propertyOrder.slice(V, I).map(function (e, u) {
                            var n = V + u,
                              a = y ? y + '-' + n : '' + n,
                              o = f ? f + '-' + e : '' + e,
                              r = e,
                              l = v.properties[r],
                              s = l.type,
                              D = A + '-' + s + '-' + r;
                            return _(
                              t()({}, (0, X.omit)(i.props, ['wrapWithPanel']), {
                                parentType: s,
                                jsonKey: r,
                                indexRoute: a,
                                keyRoute: o,
                                nodeKey: D,
                                targetJsonSchema: l,
                              }),
                            );
                          }),
                        !w &&
                          P > F &&
                          a.createElement(S.Pagination, {
                            current: M,
                            pageSize: F,
                            total: P,
                            showSizeChanger: !1,
                            onChange: function (e) {
                              return i.setState({ page: e });
                            },
                          }),
                        w &&
                          a.createElement(q, {
                            kind: 'object',
                            jsonData: d.getJSONDataByKeyRoute(f),
                            readOnly: v.readOnly,
                            onChange: function (e) {
                              return f
                                ? d.updateFormValueData(f, e)
                                : d.jsonChange(e);
                            },
                            maxLines: 10,
                          }),
                      ),
                    ),
                  );
                }),
                u
              );
            })(a.PureComponent)),
        });
        var ee = S.Select.Option,
          te = function (e, t) {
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
            var u = String(e).match(/^(-?\d*\.?\d+)([a-zA-Z%]*)$/);
            return u
              ? { num: u[1], unit: u[2] || t }
              : { num: String(e), unit: t };
          },
          ue = (function (e) {
            function t() {
              for (
                var t, u = arguments.length, n = new Array(u), o = 0;
                o < u;
                o++
              )
                n[o] = arguments[o];
              return (
                ((t =
                  e.call.apply(e, [this].concat(n)) || this).getDefaultUnit =
                  function () {
                    var e = t.props.targetJsonSchema.properties.quantity;
                    return (e && e.default) || 'px';
                  }),
                (t.getCurQuantityString = function () {
                  var e = t.props,
                    u = e.keyRoute,
                    n = (e.jsonStore || {}).getJSONDataByKeyRoute;
                  return (n && u && n(u)) || '';
                }),
                (t.handleInputChange = function (e) {
                  var u = e.target.value;
                  t.handleValueChange(u);
                }),
                (t.handleValueChange = function (e) {
                  var u = t.props,
                    n = u.keyRoute,
                    a = (u.jsonStore || {}).updateFormValueData,
                    o =
                      '' +
                      e +
                      te(t.getCurQuantityString(), t.getDefaultUnit()).unit;
                  t.props.onChange ? t.props.onChange(o) : a(n, o);
                }),
                (t.handleUnitChange = function (e) {
                  var u = t.props,
                    n = u.keyRoute,
                    a = (u.jsonStore || {}).updateFormValueData,
                    o =
                      '' +
                      te(t.getCurQuantityString(), t.getDefaultUnit()).num +
                      e;
                  t.props.onChange ? t.props.onChange(o) : a(n, o);
                }),
                (t.getUnitSelect = function (e) {
                  var u = t.props.targetJsonSchema.properties.quantity,
                    n = [{ label: 'px', value: 'px' }];
                  return (
                    u && u.options && (n = u.options),
                    a.createElement(
                      S.Select,
                      {
                        className: 'autoComplete-unit-suffix',
                        style: { display: 'inline-block' },
                        value: e,
                        onChange: t.handleUnitChange,
                      },
                      n.map(function (e) {
                        return a.createElement(
                          ee,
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
            n()(t, e);
            var u = t.prototype;
            return (
              (u.componentWillMount = function () {
                L.x.call(this);
              }),
              (u.componentWillReceiveProps = function (e) {
                e.keyRoute !== this.props.keyRoute &&
                  L.x.call(this, e.keyRoute);
              }),
              (u.render = function () {
                var e = this.props,
                  t = e.schemaStore,
                  u = e.jsonStore,
                  n = (t || {}).pageScreen,
                  o = (u || {}).options,
                  r = this.props,
                  l = (r.keyRoute, r.jsonKey),
                  i = r.nodeKey,
                  s = r.targetJsonSchema,
                  p = s.readOnly || !1,
                  d = s.properties.unit,
                  m = this.getDefaultUnit(),
                  E = this.getCurQuantityString(),
                  y = te(E, m),
                  F = y.num,
                  C = y.unit,
                  h = (0, g.y8)(s.type),
                  A = s.autoComplete || !1,
                  f = o || {},
                  v = [];
                f.GlobalOptions &&
                  (0, c.isArray)(f.GlobalOptions) &&
                  (v = f.GlobalOptions);
                var B = s.options || v,
                  _ = s.style ? (0, g.K8)((0, D.toJS)(s.style)) : {},
                  b = s.titleStyle ? (0, g.K8)((0, D.toJS)(s.titleStyle)) : {},
                  w = s.contentStyle
                    ? (0, g.K8)((0, D.toJS)(s.contentStyle))
                    : {};
                return a.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === n
                        ? 'wide-screen-element-warp'
                        : 'mobile-screen-element-warp ' +
                          (h ? 'two-col-element-warp' : ''),
                    id: i,
                    style: _,
                  },
                  a.createElement(
                    'div',
                    { className: 'element-title', style: b },
                    a.createElement(
                      S.Tooltip,
                      {
                        title: 'wideScreen' === n ? s.description : '',
                        placement: 'top',
                      },
                      a.createElement(
                        'span',
                        { className: 'title-text', title: s.title },
                        s.title,
                        s.showKey &&
                          a.createElement(
                            'span',
                            null,
                            '（',
                            (0, c.truncate)(l || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === n &&
                      s.description &&
                      a.createElement(
                        S.Tooltip,
                        { title: s.description, placement: 'top' },
                        a.createElement(K.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  a.createElement(
                    'div',
                    { className: 'content-item', style: w },
                    a.createElement(
                      'div',
                      { className: 'form-item-box' },
                      A &&
                        a.createElement(
                          a.Fragment,
                          null,
                          a.createElement(S.AutoComplete, {
                            className: 'ant-input autoComplete-unit',
                            style: { display: 'inline-block' },
                            options: B,
                            disabled: p,
                            allowClear: !0,
                            placeholder:
                              d.placeholder ||
                              s.placeholder ||
                              '请输入' + d.title ||
                              0,
                            value: F || d.default,
                            onChange: this.handleValueChange,
                          }),
                          this.getUnitSelect(C),
                        ),
                      !A &&
                        a.createElement(S.InputNumber, {
                          style: { display: 'inline-block', width: '120px' },
                          addonAfter: this.getUnitSelect(C),
                          disabled: p,
                          placeholder:
                            d.placeholder ||
                            s.placeholder ||
                            '请输入' + d.title ||
                            0,
                          value: '' !== F ? Number(F) : void 0,
                          onPressEnter: this.handleInputChange,
                          onBlur: this.handleInputChange,
                        }),
                    ),
                  ),
                );
              }),
              t
            );
          })(a.PureComponent);
        (k({ type: 'quantity', component: ue }), __webpack_require__(1369));
        var ne = S.Select.Option;
        (k({
          type: 'padding-margin',
          component: (function (e) {
            function t(t) {
              var u;
              return (
                ((u = e.call(this, t) || this).boxStyle = {
                  margin: { top: '', right: '', bottom: '', left: '' },
                  padding: { top: '', right: '', bottom: '', left: '' },
                  quantity: 'px',
                }),
                (u.initBoxStyle = function () {
                  var e = (u.props.jsonStore || {}).getJSONDataByKeyRoute,
                    t = u.props,
                    n = t.keyRoute,
                    a = t.targetJsonSchema,
                    o = e && n && e(n),
                    r = a.properties.margin,
                    l = a.properties.padding,
                    i = a.properties.quantity,
                    s = o.quantity || i.default,
                    D = o.margin || r.default,
                    p = o.padding || l.default;
                  ((D = (0, c.isNumber)(D) ? D.toString() : D || 'auto'),
                    (p = (0, c.isNumber)(p) ? p.toString() : p || 'auto'),
                    (u.boxStyle.quantity = s));
                  var d = D.split(' ');
                  ((u.boxStyle.margin.top = u.getStyleValText(d[0])),
                    (u.boxStyle.margin.right = u.getStyleValText(d[1], p)),
                    (u.boxStyle.margin.bottom = u.getStyleValText(
                      d[2] || d[0],
                    )),
                    (u.boxStyle.margin.left = u.getStyleValText(
                      d[3] || d[1],
                      p,
                    )));
                  var m = p.split(' ');
                  ((u.boxStyle.padding.top = u.getStyleValText(m[0])),
                    (u.boxStyle.padding.right = u.getStyleValText(m[1], p)),
                    (u.boxStyle.padding.bottom = u.getStyleValText(
                      m[2] || m[0],
                    )),
                    (u.boxStyle.padding.left = u.getStyleValText(
                      m[3] || m[1],
                      p,
                    )));
                }),
                (u.getStyleValText = function (e, t) {
                  var u = 'auto';
                  return (
                    'auto' === e ||
                    0 === e ||
                    '' === e ||
                    '0' === e ||
                    /^\$/.test(e)
                      ? (u = e)
                      : e
                        ? ((u = parseInt(e)),
                          (u = (0, c.isNumber)(u) ? u : 'auto'))
                        : void 0 !== t && (u = t),
                    u
                  );
                }),
                (u.getStyleVal = function (e) {
                  var t = '';
                  if ('auto' === e || 0 === e) t = e;
                  else {
                    if (/^\$/.test(e)) return e;
                    '' === e
                      ? (t = 'auto')
                      : e &&
                        ((t = parseInt(e)),
                        (t = (0, c.isNumber)(t) ? t : 'auto'));
                  }
                  return 'auto' === t || 0 === t
                    ? t
                    : '' + t + u.boxStyle.quantity;
                }),
                (u.setLayoutBoxStyle = function (e, t, n, a) {
                  if (t) u.linkLayoutBoxStyle(e, n);
                  else {
                    var o = u.getStyleValText(e);
                    ((u.boxStyle[n][a] = void 0 !== o ? o : ''),
                      u.updateBoxStyleState());
                  }
                }),
                (u.linkLayoutBoxStyle = function (e, t) {
                  var n = u.getStyleValText(e);
                  (void 0 !== n
                    ? ((u.boxStyle[t].top = n),
                      (u.boxStyle[t].right = n),
                      (u.boxStyle[t].bottom = n),
                      (u.boxStyle[t].left = n))
                    : ((u.boxStyle[t].top = ''),
                      (u.boxStyle[t].right = ''),
                      (u.boxStyle[t].bottom = ''),
                      (u.boxStyle[t].left = '')),
                    u.updateBoxStyleState());
                }),
                (u.updateBoxStyleState = function () {
                  var e = u.props,
                    t = e.keyRoute,
                    n = (e.jsonStore || {}).updateFormValueData,
                    a = u.state.renderAction,
                    o = {
                      margin: u.getMarginValue(),
                      padding: u.getPaddingValue(),
                      quantity: u.boxStyle.quantity,
                    };
                  (n && t && n(t, o), u.setState({ renderAction: !a }));
                }),
                (u.getQuantity = function (e) {
                  var t = u.props.targetJsonSchema.properties.quantity;
                  return e.quantity || t.default;
                }),
                (u.getSelectAfter = function (e) {
                  return a.createElement('span', null, u.getQuantity(e));
                }),
                (u.quantityChange = function (e) {
                  var t = u.props,
                    n = t.keyRoute,
                    a = (t.jsonStore || {}).updateFormValueData,
                    o = {
                      margin: u.getMarginValue(),
                      padding: u.getPaddingValue(),
                      quantity: e,
                    };
                  a && n && a(n, o);
                }),
                (u.setType = function (e) {
                  u.setState({ type: e });
                }),
                (u.getMarginValue = function () {
                  return (
                    u.getStyleVal(u.boxStyle.margin.top) +
                    ' ' +
                    u.getStyleVal(u.boxStyle.margin.right) +
                    ' ' +
                    u.getStyleVal(u.boxStyle.margin.bottom) +
                    ' ' +
                    u.getStyleVal(u.boxStyle.margin.left)
                  );
                }),
                (u.getPaddingValue = function () {
                  return (
                    u.getStyleVal(u.boxStyle.padding.top) +
                    ' ' +
                    u.getStyleVal(u.boxStyle.padding.right) +
                    ' ' +
                    u.getStyleVal(u.boxStyle.padding.bottom) +
                    ' ' +
                    u.getStyleVal(u.boxStyle.padding.left)
                  );
                }),
                (u.state = { type: 'all', renderAction: !1 }),
                (u.updateBoxStyleState = u.updateBoxStyleState.bind(u)),
                (u.initBoxStyle = u.initBoxStyle.bind(u)),
                (u.getStyleValText = u.getStyleValText.bind(u)),
                (u.getSelectAfter = u.getSelectAfter.bind(u)),
                (u.setLayoutBoxStyle = u.setLayoutBoxStyle.bind(u)),
                (u.linkLayoutBoxStyle = u.linkLayoutBoxStyle.bind(u)),
                (u.getSelectAfter = u.getSelectAfter.bind(u)),
                (u.quantityChange = u.quantityChange.bind(u)),
                u
              );
            }
            n()(t, e);
            var u = t.prototype;
            return (
              (u.componentWillMount = function () {
                this.initBoxStyle();
              }),
              (u.componentWillReceiveProps = function (e) {
                this.initBoxStyle();
              }),
              (u.render = function () {
                var e = this,
                  t = this.props,
                  u = t.nodeKey,
                  n = t.jsonKey,
                  o = t.targetJsonSchema,
                  r = t.keyRoute,
                  l = this.props,
                  i = l.schemaStore,
                  s = l.jsonStore,
                  p = (i || {}).pageScreen,
                  d = s || {},
                  m = d.options,
                  E = d.getJSONDataByKeyRoute,
                  y = this.state,
                  F = y.renderAction,
                  C = y.type,
                  h = E(r) || {},
                  A = o.autoComplete || !1,
                  f = this.getQuantity(h),
                  v = m || {},
                  B = [];
                v.GlobalOptions &&
                  (0, c.isArray)(v.GlobalOptions) &&
                  (B = v.GlobalOptions);
                var _ = o.options || B,
                  b = o.style ? (0, g.K8)((0, D.toJS)(o.style)) : {},
                  w = o.titleStyle ? (0, g.K8)((0, D.toJS)(o.titleStyle)) : {},
                  x = o.contentStyle
                    ? (0, g.K8)((0, D.toJS)(o.contentStyle))
                    : {};
                return a.createElement(
                  'div',
                  {
                    className:
                      ('wideScreen' === p
                        ? 'wide-screen-element-warp'
                        : 'mobile-screen-element-warp') +
                      ' ' +
                      (F ? 'render-mark' : ''),
                    id: u,
                    style: b,
                  },
                  a.createElement(
                    'div',
                    { className: 'element-title', style: w },
                    a.createElement(
                      S.Tooltip,
                      {
                        title: 'wideScreen' === p ? o.description : '',
                        placement: 'top',
                      },
                      a.createElement(
                        'span',
                        { className: 'title-text', title: o.title },
                        o.title,
                        o.showKey &&
                          a.createElement(
                            'span',
                            null,
                            '（',
                            (0, c.truncate)(n || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === p &&
                      o.description &&
                      a.createElement(
                        S.Tooltip,
                        { title: o.description, placement: 'top' },
                        a.createElement(K.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  a.createElement(
                    'div',
                    {
                      className: 'content-item Style-PaddingAndMargin',
                      style: x,
                    },
                    a.createElement(
                      'div',
                      { className: 'Style-PaddingAndMargin-inner' },
                      a.createElement(
                        'div',
                        {
                          className:
                            'Style-PaddingAndMargin-label Style-PaddingAndMargin-label--custom',
                        },
                        a.createElement('div', {
                          className:
                            '\n                  Style-PaddingAndMargin-label-all\n                  ' +
                            ('all' === C
                              ? 'Style-PaddingAndMargin-label-all--active'
                              : ''),
                          onClick: function (t) {
                            return e.setType('all');
                          },
                        }),
                        a.createElement(
                          'div',
                          {
                            className:
                              '\n                Style-PaddingAndMargin-label-custom\n                ' +
                              ('custom' === C
                                ? 'Style-PaddingAndMargin-label-custom--active'
                                : ''),
                            onClick: function (t) {
                              return e.setType('custom');
                            },
                          },
                          a.createElement('div', null),
                          a.createElement('div', null),
                        ),
                      ),
                      'all' === C &&
                        a.createElement(
                          'div',
                          { style: { display: 'flex', marginTop: '5px' } },
                          a.createElement(
                            'div',
                            { className: 'Style-PaddingAndMargin-input' },
                            A &&
                              a.createElement(
                                'div',
                                { style: { display: 'flex' } },
                                a.createElement(S.AutoComplete, {
                                  className:
                                    'ant-input layout-item-margin autoComplete-unit',
                                  style: { display: 'inline-block' },
                                  options: _,
                                  allowClear: !0,
                                  defaultValue: this.boxStyle.margin.top,
                                  onChange: function (t) {
                                    e.linkLayoutBoxStyle(t, 'margin');
                                  },
                                }),
                                a.createElement(
                                  S.Select,
                                  {
                                    className: 'autoComplete-unit-suffix',
                                    style: { display: 'inline-block' },
                                    defaultValue: f || 'px',
                                  },
                                  a.createElement(ne, { value: f }, f),
                                ),
                              ),
                            !A &&
                              a.createElement(S.Input, {
                                name: 'layoutMargin',
                                addonAfter: this.getSelectAfter(h),
                                className: 'layout-item-margin',
                                size: 'small',
                                defaultValue: this.boxStyle.margin.top,
                                onChange: function (t) {
                                  var u = t.target.value;
                                  e.linkLayoutBoxStyle(u, 'margin');
                                },
                              }),
                            a.createElement(
                              'div',
                              {
                                className: 'Style-PaddingAndMargin-input-label',
                              },
                              '外边距',
                            ),
                          ),
                          a.createElement(
                            'div',
                            { className: 'Style-PaddingAndMargin-input' },
                            A &&
                              a.createElement(
                                'div',
                                { style: { display: 'flex' } },
                                a.createElement(S.AutoComplete, {
                                  className:
                                    'ant-input layout-item-padding autoComplete-unit',
                                  style: { display: 'inline-block' },
                                  options: _,
                                  allowClear: !0,
                                  defaultValue: this.boxStyle.padding.top,
                                  onChange: function (t) {
                                    e.linkLayoutBoxStyle(t, 'padding');
                                  },
                                }),
                                a.createElement(
                                  S.Select,
                                  {
                                    className: 'autoComplete-unit-suffix',
                                    style: { display: 'inline-block' },
                                    defaultValue: f || 'px',
                                  },
                                  a.createElement(ne, { value: f }, f),
                                ),
                              ),
                            !A &&
                              a.createElement(S.Input, {
                                name: 'layoutPadding',
                                addonAfter: this.getSelectAfter(h),
                                className: 'layout-item-padding',
                                size: 'small',
                                defaultValue: this.boxStyle.padding.top,
                                onChange: function (t) {
                                  var u = t.target.value;
                                  e.linkLayoutBoxStyle(u, 'padding');
                                },
                              }),
                            a.createElement(
                              'div',
                              {
                                className: 'Style-PaddingAndMargin-input-label',
                              },
                              '内边距',
                            ),
                          ),
                        ),
                    ),
                    'all' !== C &&
                      a.createElement(
                        'div',
                        {
                          className:
                            'Style-PaddingAndMargin-custom Style-PaddingAndMargin-custom--padding Style-PaddingAndMargin-custom--margin',
                        },
                        a.createElement(
                          S.Popover,
                          {
                            content: function () {
                              return a.createElement(
                                a.Fragment,
                                null,
                                A &&
                                  a.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    a.createElement(S.AutoComplete, {
                                      className:
                                        'ant-input layout-item-padding autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: _,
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
                                    a.createElement(
                                      S.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: f || 'px',
                                      },
                                      a.createElement(ne, { value: f }, f),
                                    ),
                                  ),
                                !A &&
                                  a.createElement(S.Input, {
                                    name: 'layoutPaddingTop',
                                    addonAfter: e.getSelectAfter(h),
                                    className: 'layout-item-padding',
                                    size: 'small',
                                    defaultValue: e.boxStyle.padding.top,
                                    onChange: function (t) {
                                      var u = t.target.value;
                                      e.setLayoutBoxStyle(
                                        u,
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
                          a.createElement(
                            'div',
                            {
                              className:
                                'Style-PaddingAndMargin-custom-paddingTop',
                            },
                            a.createElement(
                              'div',
                              { className: 'Style-PaddingAndMargin-value' },
                              this.getStyleVal(this.boxStyle.padding.top) ||
                                '-',
                            ),
                          ),
                        ),
                        a.createElement(
                          S.Popover,
                          {
                            content: function () {
                              return a.createElement(
                                a.Fragment,
                                null,
                                A &&
                                  a.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    a.createElement(S.AutoComplete, {
                                      className:
                                        'ant-input layout-item-padding autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: _,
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
                                    a.createElement(
                                      S.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: f || 'px',
                                      },
                                      a.createElement(ne, { value: f }, f),
                                    ),
                                  ),
                                !A &&
                                  a.createElement(S.Input, {
                                    name: 'layoutPaddingTop',
                                    addonAfter: e.getSelectAfter(h),
                                    className: 'layout-item-padding',
                                    size: 'small',
                                    defaultValue: e.boxStyle.padding.right,
                                    onChange: function (t) {
                                      var u = t.target.value;
                                      e.setLayoutBoxStyle(
                                        u,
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
                          a.createElement(
                            'div',
                            {
                              className:
                                'Style-PaddingAndMargin-custom-paddingRight',
                            },
                            a.createElement(
                              'div',
                              { className: 'Style-PaddingAndMargin-value' },
                              this.getStyleVal(this.boxStyle.padding.right) ||
                                '-',
                            ),
                          ),
                        ),
                        a.createElement(
                          S.Popover,
                          {
                            content: function () {
                              return a.createElement(
                                a.Fragment,
                                null,
                                A &&
                                  a.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    a.createElement(S.AutoComplete, {
                                      className:
                                        'ant-input layout-item-padding autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: _,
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
                                    a.createElement(
                                      S.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: f || 'px',
                                      },
                                      a.createElement(ne, { value: f }, f),
                                    ),
                                  ),
                                !A &&
                                  a.createElement(S.Input, {
                                    name: 'layoutPaddingBottom',
                                    addonAfter: e.getSelectAfter(h),
                                    className: 'layout-item-padding',
                                    size: 'small',
                                    defaultValue: e.boxStyle.padding.bottom,
                                    onChange: function (t) {
                                      var u = t.target.value;
                                      e.setLayoutBoxStyle(
                                        u,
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
                          a.createElement(
                            'div',
                            {
                              className:
                                'Style-PaddingAndMargin-custom-paddingBottom',
                            },
                            a.createElement(
                              'div',
                              { className: 'Style-PaddingAndMargin-value' },
                              this.getStyleVal(this.boxStyle.padding.bottom) ||
                                '-',
                            ),
                          ),
                        ),
                        a.createElement(
                          S.Popover,
                          {
                            content: function () {
                              return a.createElement(
                                a.Fragment,
                                null,
                                A &&
                                  a.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    a.createElement(S.AutoComplete, {
                                      className:
                                        'ant-input layout-item-padding autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: _,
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
                                    a.createElement(
                                      S.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: f || 'px',
                                      },
                                      a.createElement(ne, { value: f }, f),
                                    ),
                                  ),
                                !A &&
                                  a.createElement(S.Input, {
                                    name: 'layoutPaddingLeft',
                                    addonAfter: e.getSelectAfter(h),
                                    className: 'layout-item-padding',
                                    size: 'small',
                                    defaultValue: e.boxStyle.padding.left,
                                    onChange: function (t) {
                                      var u = t.target.value;
                                      e.setLayoutBoxStyle(
                                        u,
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
                          a.createElement(
                            'div',
                            {
                              className:
                                'Style-PaddingAndMargin-custom-paddingLeft',
                            },
                            a.createElement(
                              'div',
                              { className: 'Style-PaddingAndMargin-value' },
                              this.getStyleVal(this.boxStyle.padding.left) ||
                                '-',
                            ),
                          ),
                        ),
                        a.createElement(
                          S.Popover,
                          {
                            content: function () {
                              return a.createElement(
                                a.Fragment,
                                null,
                                A &&
                                  a.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    a.createElement(S.AutoComplete, {
                                      className:
                                        'ant-input layout-item-margin autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: _,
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
                                    a.createElement(
                                      S.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: f || 'px',
                                      },
                                      a.createElement(ne, { value: f }, f),
                                    ),
                                  ),
                                !A &&
                                  a.createElement(S.Input, {
                                    name: 'layoutMarginTop',
                                    addonAfter: e.getSelectAfter(h),
                                    className: 'layout-item-margin',
                                    size: 'small',
                                    defaultValue: e.boxStyle.margin.top,
                                    onChange: function (t) {
                                      var u = t.target.value;
                                      e.setLayoutBoxStyle(
                                        u,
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
                          a.createElement(
                            'div',
                            {
                              className:
                                'Style-PaddingAndMargin-custom-marginTop',
                            },
                            a.createElement(
                              'div',
                              { className: 'Style-PaddingAndMargin-value' },
                              this.getStyleVal(this.boxStyle.margin.top) || '-',
                            ),
                          ),
                        ),
                        a.createElement(
                          S.Popover,
                          {
                            content: function () {
                              return a.createElement(
                                a.Fragment,
                                null,
                                A &&
                                  a.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    a.createElement(S.AutoComplete, {
                                      className:
                                        'ant-input layout-item-margin autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: _,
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
                                    a.createElement(
                                      S.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: f || 'px',
                                      },
                                      a.createElement(ne, { value: f }, f),
                                    ),
                                  ),
                                !A &&
                                  a.createElement(S.Input, {
                                    name: 'layoutMarginRight',
                                    addonAfter: e.getSelectAfter(h),
                                    className: 'layout-item-margin',
                                    size: 'small',
                                    defaultValue: e.boxStyle.margin.right,
                                    onChange: function (t) {
                                      var u = t.target.value;
                                      e.setLayoutBoxStyle(
                                        u,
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
                          a.createElement(
                            'div',
                            {
                              className:
                                'Style-PaddingAndMargin-custom-marginRight',
                            },
                            a.createElement(
                              'div',
                              { className: 'Style-PaddingAndMargin-value' },
                              this.getStyleVal(this.boxStyle.margin.right) ||
                                '-',
                            ),
                          ),
                        ),
                        a.createElement(
                          S.Popover,
                          {
                            content: function () {
                              return a.createElement(
                                a.Fragment,
                                null,
                                A &&
                                  a.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    a.createElement(S.AutoComplete, {
                                      className:
                                        'ant-input layout-item-margin autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: _,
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
                                    a.createElement(
                                      S.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: f || 'px',
                                      },
                                      a.createElement(ne, { value: f }, f),
                                    ),
                                  ),
                                !A &&
                                  a.createElement(S.Input, {
                                    name: 'layoutMarginBottom',
                                    addonAfter: e.getSelectAfter(h),
                                    className: 'layout-item-margin',
                                    size: 'small',
                                    defaultValue: e.boxStyle.margin.bottom,
                                    onChange: function (t) {
                                      var u = t.target.value;
                                      e.setLayoutBoxStyle(
                                        u,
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
                          a.createElement(
                            'div',
                            {
                              className:
                                'Style-PaddingAndMargin-custom-marginBottom',
                            },
                            a.createElement(
                              'div',
                              { className: 'Style-PaddingAndMargin-value' },
                              this.getStyleVal(this.boxStyle.margin.bottom) ||
                                '-',
                            ),
                          ),
                        ),
                        a.createElement(
                          S.Popover,
                          {
                            content: function () {
                              return a.createElement(
                                a.Fragment,
                                null,
                                A &&
                                  a.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    a.createElement(S.AutoComplete, {
                                      className:
                                        'ant-input layout-item-margin autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: _,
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
                                    a.createElement(
                                      S.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: f || 'px',
                                      },
                                      a.createElement(ne, { value: f }, f),
                                    ),
                                  ),
                                !A &&
                                  a.createElement(S.Input, {
                                    name: 'layoutMarginLeft',
                                    addonAfter: e.getSelectAfter(h),
                                    className: 'layout-item-margin',
                                    size: 'small',
                                    defaultValue: e.boxStyle.margin.left,
                                    onChange: function (t) {
                                      var u = t.target.value;
                                      e.setLayoutBoxStyle(
                                        u,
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
                          a.createElement(
                            'div',
                            {
                              className:
                                'Style-PaddingAndMargin-custom-marginLeft',
                            },
                            a.createElement(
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
          })(a.PureComponent),
        }),
          k({
            type: 'radio',
            component: (function (e) {
              function t(t) {
                var u;
                return (
                  ((u = e.call(this, t) || this).handleValueChange = function (
                    e,
                  ) {
                    var t = u.props,
                      n = t.keyRoute,
                      a = (t.jsonStore || {}).updateFormValueData,
                      o = e.target.value;
                    a && n && a(n, o);
                  }),
                  (u.handleValueChange = u.handleValueChange.bind(u)),
                  u
                );
              }
              n()(t, e);
              var u = t.prototype;
              return (
                (u.componentWillMount = function () {
                  L.x.call(this);
                }),
                (u.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (u.render = function () {
                  var e = this.props,
                    t = e.schemaStore,
                    u = e.jsonStore,
                    n = (t || {}).pageScreen,
                    o = (u || {}).getJSONDataByKeyRoute,
                    r = this.props,
                    l = r.nodeKey,
                    i = r.jsonKey,
                    s = r.keyRoute,
                    p = r.targetJsonSchema,
                    d = o && s && o(s),
                    m = p.options,
                    E = p.style ? (0, g.K8)((0, D.toJS)(p.style)) : {},
                    y = p.titleStyle
                      ? (0, g.K8)((0, D.toJS)(p.titleStyle))
                      : {},
                    F = p.contentStyle
                      ? (0, g.K8)((0, D.toJS)(p.contentStyle))
                      : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === n
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: l,
                      style: E,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: y },
                      a.createElement(
                        S.Tooltip,
                        {
                          title: 'wideScreen' === n ? p.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: p.title },
                          p.title,
                          p.showKey &&
                            a.createElement(
                              'span',
                              null,
                              '（',
                              (0, c.truncate)(i || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === n &&
                        p.description &&
                        a.createElement(
                          S.Tooltip,
                          { title: p.description, placement: 'top' },
                          a.createElement(K.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    a.createElement(
                      'div',
                      { className: 'content-item', style: F },
                      a.createElement(
                        'div',
                        { className: 'form-item-box' },
                        a.createElement(
                          S.Radio.Group,
                          {
                            style: { display: 'inline-block' },
                            onChange: this.handleValueChange,
                            defaultValue: null != d ? d : p.default,
                            disabled: p.readOnly,
                          },
                          m &&
                            m.length > 0 &&
                            m.map(function (e, t) {
                              var u = 'radio-' + t + '-' + (e.label || e.name);
                              return a.createElement(
                                S.Radio,
                                { value: e.value, key: u },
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
            })(a.PureComponent),
          }),
          __webpack_require__(3014),
          k({
            type: 'button-group-select',
            component: (function (e) {
              function t(t) {
                var u;
                return (
                  ((u = e.call(this, t) || this).handleValueChange = function (
                    e,
                  ) {
                    var t = u.props,
                      n = t.keyRoute,
                      a = (t.jsonStore || {}).updateFormValueData,
                      o = e.target.value;
                    a && n && a(n, o);
                  }),
                  (u.handleValueChange = u.handleValueChange.bind(u)),
                  u
                );
              }
              n()(t, e);
              var u = t.prototype;
              return (
                (u.componentWillMount = function () {
                  L.x.call(this);
                }),
                (u.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (u.render = function () {
                  var e = this.props,
                    t = e.schemaStore,
                    u = e.jsonStore,
                    n = (t || {}).pageScreen,
                    o = (u || {}).getJSONDataByKeyRoute,
                    r = this.props,
                    l = r.nodeKey,
                    i = r.jsonKey,
                    s = r.keyRoute,
                    p = r.targetJsonSchema,
                    d = o && s && o(s),
                    m = p.options,
                    E = p.vertical || !1,
                    y = p.defaultActiveFirstOption || !1,
                    F = null != d ? d : p.default;
                  y &&
                    (null == F || '' === F) &&
                    m &&
                    m.length > 0 &&
                    (F = m[0].value);
                  var C = p.style ? (0, g.K8)((0, D.toJS)(p.style)) : {},
                    h = p.titleStyle
                      ? (0, g.K8)((0, D.toJS)(p.titleStyle))
                      : {},
                    A = p.contentStyle
                      ? (0, g.K8)((0, D.toJS)(p.contentStyle))
                      : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === n
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: l,
                      style: C,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: h },
                      a.createElement(
                        S.Tooltip,
                        {
                          title: 'wideScreen' === n ? p.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: p.title },
                          p.title,
                          p.showKey &&
                            a.createElement(
                              'span',
                              null,
                              '（',
                              (0, c.truncate)(i || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === n &&
                        p.description &&
                        a.createElement(
                          S.Tooltip,
                          { title: p.description, placement: 'top' },
                          a.createElement(K.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    a.createElement(
                      'div',
                      { className: 'content-item', style: A },
                      a.createElement(
                        'div',
                        {
                          className:
                            'form-item-box button-group-select-box' +
                            (E ? ' vertical' : ''),
                        },
                        a.createElement(
                          S.Radio.Group,
                          {
                            onChange: this.handleValueChange,
                            defaultValue: F,
                            disabled: p.readOnly,
                          },
                          m &&
                            m.length > 0 &&
                            m.map(function (e, t) {
                              var u = e.label || e.name,
                                n = 'btn-group-' + t + '-' + u;
                              return a.createElement(
                                S.Radio.Button,
                                { value: e.value, key: n },
                                u,
                              );
                            }),
                        ),
                      ),
                    ),
                  );
                }),
                t
              );
            })(a.PureComponent),
          }),
          k({
            type: 'checkboxes',
            component: (function (e) {
              function t(t) {
                var u;
                return (
                  ((u = e.call(this, t) || this).handleValueChange = function (
                    e,
                  ) {
                    var t = u.props,
                      n = t.keyRoute,
                      a = (t.jsonStore || {}).updateFormValueData;
                    a && n && a(n, e);
                  }),
                  (u.handleValueChange = u.handleValueChange.bind(u)),
                  u
                );
              }
              n()(t, e);
              var u = t.prototype;
              return (
                (u.componentWillMount = function () {
                  L.x.call(this);
                }),
                (u.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (u.render = function () {
                  var e = this.props,
                    t = e.schemaStore,
                    u = e.jsonStore,
                    n = (t || {}).pageScreen,
                    o = (u || {}).getJSONDataByKeyRoute,
                    r = this.props,
                    l = r.nodeKey,
                    i = r.jsonKey,
                    s = r.keyRoute,
                    p = r.targetJsonSchema,
                    d = (p.readOnly, o && s && o(s)),
                    m = p.options,
                    E = p.style ? (0, g.K8)((0, D.toJS)(p.style)) : {},
                    y = p.titleStyle
                      ? (0, g.K8)((0, D.toJS)(p.titleStyle))
                      : {},
                    F = p.contentStyle
                      ? (0, g.K8)((0, D.toJS)(p.contentStyle))
                      : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === n
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: l,
                      style: E,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: y },
                      a.createElement(
                        S.Tooltip,
                        {
                          title: 'wideScreen' === n ? p.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: p.title },
                          p.title,
                          p.showKey &&
                            a.createElement(
                              'span',
                              null,
                              '（',
                              (0, c.truncate)(i || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === n &&
                        p.description &&
                        a.createElement(
                          S.Tooltip,
                          { title: p.description, placement: 'top' },
                          a.createElement(K.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    a.createElement(
                      'div',
                      { className: 'content-item', style: F },
                      a.createElement(
                        'div',
                        { className: 'form-item-box' },
                        a.createElement(
                          S.Checkbox.Group,
                          {
                            style: { display: 'inline-block' },
                            onChange: this.handleValueChange,
                            defaultValue: null != d ? d : p.default,
                            disabled: p.readOnly,
                          },
                          m &&
                            m.length > 0 &&
                            m.map(function (e, t) {
                              var u = e.label || e.name,
                                n = 'select-' + t + '-' + u;
                              return a.createElement(
                                S.Checkbox,
                                { value: e.value, key: n },
                                u,
                              );
                            }),
                        ),
                      ),
                    ),
                  );
                }),
                t
              );
            })(a.PureComponent),
          }));
        var ae = (function (e) {
          function t(t) {
            var u;
            return (
              ((u = e.call(this, t) || this).handleInputChange = function (e) {
                var t = e.target.value;
                u.handleValueChange(t);
              }),
              (u.handleValueChange = function (e) {
                var t = u.props,
                  n = t.keyRoute,
                  a = (t.jsonStore || {}).updateFormValueData;
                u.props.onChange ? u.props.onChange(e) : a(n, e);
              }),
              (u.handleInputChange = u.handleInputChange.bind(u)),
              (u.handleValueChange = u.handleValueChange.bind(u)),
              u
            );
          }
          n()(t, e);
          var u = t.prototype;
          return (
            (u.componentWillMount = function () {
              L.x.call(this);
            }),
            (u.componentWillReceiveProps = function (e) {
              e.keyRoute !== this.props.keyRoute && L.x.call(this, e.keyRoute);
            }),
            (u.render = function () {
              var e = this.props,
                t = e.schemaStore,
                u = e.jsonStore,
                n = (t || {}).pageScreen,
                o = u || {},
                r = o.options,
                l = o.readField,
                i =
                  void 0 === l
                    ? null == u
                      ? void 0
                      : u.getJSONDataByKeyRoute
                    : l,
                s = this.props,
                p = s.nodeKey,
                d = s.jsonKey,
                m = s.keyRoute,
                E = s.targetJsonSchema,
                y = m && i(m),
                F = E.readOnly || !1,
                C = E.isRequired || !1,
                h = E.autoComplete || !1,
                A = r || {},
                f = [];
              A.GlobalOptions &&
                (0, c.isArray)(A.GlobalOptions) &&
                (f = A.GlobalOptions);
              var v = E.options || f,
                B = E.style ? (0, g.K8)((0, D.toJS)(E.style)) : {},
                _ = E.titleStyle ? (0, g.K8)((0, D.toJS)(E.titleStyle)) : {},
                b = E.contentStyle
                  ? (0, g.K8)((0, D.toJS)(E.contentStyle))
                  : {};
              return a.createElement(
                'div',
                {
                  className:
                    'wideScreen' === n
                      ? 'wide-screen-element-warp'
                      : 'mobile-screen-element-warp',
                  id: p,
                  style: B,
                },
                a.createElement(
                  'div',
                  { className: 'element-title', style: _ },
                  a.createElement(
                    S.Tooltip,
                    {
                      title: 'wideScreen' === n ? E.description : '',
                      placement: 'top',
                    },
                    a.createElement(
                      'span',
                      { className: 'title-text', title: E.title },
                      E.title,
                      E.showKey &&
                        a.createElement(
                          'span',
                          null,
                          '（',
                          (0, c.truncate)(d || '', { length: 15 }),
                          '）',
                        ),
                    ),
                  ),
                  'mobileScreen' === n &&
                    E.description &&
                    a.createElement(
                      S.Tooltip,
                      { title: E.description, placement: 'top' },
                      a.createElement(K.InfoCircleOutlined, {
                        className: 'info-icon',
                      }),
                    ),
                ),
                a.createElement(
                  'div',
                  { className: 'content-item', style: b },
                  a.createElement(
                    'div',
                    { className: 'form-item-box' },
                    h &&
                      a.createElement(S.AutoComplete, {
                        className: 'ant-input',
                        style: { display: 'inline-block' },
                        options: v,
                        disabled: F,
                        allowClear: !0,
                        placeholder: E.placeholder || '请输入' + E.title,
                        defaultValue: null != y ? y : E.default,
                        onChange: this.handleValueChange,
                      }),
                    !h &&
                      a.createElement(S.Input, {
                        style: { display: 'inline-flex' },
                        disabled: F,
                        required: C,
                        allowClear: !0,
                        placeholder: E.placeholder || '请输入' + E.title,
                        defaultValue: null != y ? y : E.default,
                        onPressEnter: this.handleInputChange,
                        onBlur: this.handleInputChange,
                      }),
                  ),
                ),
              );
            }),
            t
          );
        })(a.PureComponent);
        k({ type: 'input', component: ae });
        var oe = ae,
          re = S.Input.TextArea;
        (k({
          type: 'textarea',
          component: (function (e) {
            function t(t) {
              var u;
              return (
                ((u = e.call(this, t) || this).handleValueChange = function (
                  e,
                ) {
                  var t = u.props,
                    n = t.keyRoute,
                    a = (t.jsonStore || {}).updateFormValueData,
                    o = e.target.value;
                  a && n && a(n, o);
                }),
                (u.handleValueChange = u.handleValueChange.bind(u)),
                u
              );
            }
            n()(t, e);
            var u = t.prototype;
            return (
              (u.componentWillMount = function () {
                L.x.call(this);
              }),
              (u.componentWillReceiveProps = function (e) {
                e.keyRoute !== this.props.keyRoute &&
                  L.x.call(this, e.keyRoute);
              }),
              (u.render = function () {
                var e = this.props,
                  t = e.schemaStore,
                  u = e.jsonStore,
                  n = (t || {}).pageScreen,
                  o = (u || {}).readField,
                  r =
                    void 0 === o
                      ? null == u
                        ? void 0
                        : u.getJSONDataByKeyRoute
                      : o,
                  l = this.props,
                  i = l.keyRoute,
                  s = l.jsonKey,
                  p = l.nodeKey,
                  d = l.targetJsonSchema,
                  m = r && i && r(i),
                  E = d.readOnly || !1,
                  y = d.isRequired || !1,
                  F = d.style ? (0, g.K8)((0, D.toJS)(d.style)) : {},
                  C = d.titleStyle ? (0, g.K8)((0, D.toJS)(d.titleStyle)) : {},
                  h = d.contentStyle
                    ? (0, g.K8)((0, D.toJS)(d.contentStyle))
                    : {};
                return a.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === n
                        ? 'wide-screen-element-warp container-warp'
                        : 'mobile-screen-element-warp',
                    id: p,
                    style: F,
                  },
                  a.createElement(
                    'div',
                    { className: 'element-title', style: C },
                    a.createElement(
                      S.Tooltip,
                      {
                        title: 'wideScreen' === n ? d.description : '',
                        placement: 'top',
                      },
                      a.createElement(
                        'span',
                        { className: 'title-text', title: d.title },
                        d.title,
                        d.showKey &&
                          a.createElement(
                            'span',
                            null,
                            '（',
                            (0, c.truncate)(s || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === n &&
                      d.description &&
                      a.createElement(
                        S.Tooltip,
                        { title: d.description, placement: 'top' },
                        a.createElement(K.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  a.createElement(
                    'div',
                    { className: 'content-item', style: h },
                    a.createElement(
                      'div',
                      { className: 'form-item-box' },
                      a.createElement(re, {
                        style: { display: 'inline-block' },
                        rows: 4,
                        disabled: E,
                        required: y,
                        placeholder: d.placeholder || '请输入' + d.title,
                        defaultValue: null != m ? m : d.default,
                        onPressEnter: this.handleValueChange,
                        onBlur: this.handleValueChange,
                      }),
                    ),
                  ),
                );
              }),
              t
            );
          })(a.PureComponent),
        }),
          __webpack_require__(978),
          k({
            type: 'number',
            component: (function (e) {
              function t(t) {
                var u;
                return (
                  ((u = e.call(this, t) || this).handleValueChange = function (
                    e,
                  ) {
                    var t = u.props,
                      n = t.keyRoute,
                      a = t.jsonStore,
                      o = t.targetJsonSchema,
                      r = (a || {}).updateFormValueData;
                    e && e < o.minimum
                      ? S.message.warning(
                          '小于设定的最小数值' + o.minimum + '，请重新输入。',
                        )
                      : e && e > o.maximum
                        ? S.message.warning(
                            '超过设定的最大数值' + o.maximum + '，请重新输入。',
                          )
                        : r && n && r(n, e);
                  }),
                  (u.numberChange = function (e, t) {
                    var n = u.props.keyRoute,
                      a = 0;
                    (t && (a = t),
                      'plus' === e ? (a += 1) : 'minus' === e && (a -= 1),
                      u.handleValueChange(a),
                      u.setState({ renderTime: new Date().getTime() }));
                    var o = document.getElementById('inputNumber-' + n);
                    o && (o.value = a);
                  }),
                  (u.state = { renderTime: new Date().getTime() }),
                  (u.handleValueChange = u.handleValueChange.bind(u)),
                  u
                );
              }
              n()(t, e);
              var u = t.prototype;
              return (
                (u.componentWillMount = function () {
                  L.x.call(this);
                }),
                (u.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (u.render = function () {
                  var e = this,
                    t = this.props,
                    u = t.schemaStore,
                    n = t.jsonStore,
                    o = (u || {}).pageScreen,
                    r = (n || {}).readField,
                    l =
                      void 0 === r
                        ? null == n
                          ? void 0
                          : n.getJSONDataByKeyRoute
                        : r,
                    i = this.props,
                    s = i.keyRoute,
                    p = i.jsonKey,
                    d = i.targetJsonSchema,
                    m = this.state.renderTime,
                    E = l && s && l(s),
                    y = d.readOnly || !1,
                    F = d.isRequired || !1,
                    C = (0, g.y8)(d.type),
                    h = d.style ? (0, g.K8)((0, D.toJS)(d.style)) : {},
                    A = d.titleStyle
                      ? (0, g.K8)((0, D.toJS)(d.titleStyle))
                      : {},
                    f = d.contentStyle
                      ? (0, g.K8)((0, D.toJS)(d.contentStyle))
                      : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === o
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp ' +
                            (C ? 'two-col-element-warp' : ''),
                      style: h,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: A },
                      a.createElement(
                        S.Tooltip,
                        {
                          title: 'wideScreen' === o ? d.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: d.title },
                          d.title,
                          d.showKey &&
                            a.createElement(
                              'span',
                              null,
                              '（',
                              (0, c.truncate)(p || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === o &&
                        d.description &&
                        a.createElement(
                          S.Tooltip,
                          { title: d.description, placement: 'top' },
                          a.createElement(K.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    a.createElement(
                      'div',
                      { className: 'content-item', style: f },
                      a.createElement(
                        'div',
                        { className: 'form-item-box' },
                        a.createElement(
                          'div',
                          { className: 'input-number-wrap' },
                          a.createElement(
                            'div',
                            {
                              className: 'number-btn minus',
                              title: '点击减1',
                              onClick: function (t) {
                                e.numberChange(
                                  'minus',
                                  (0, g.GT)(E) ? E : d.default,
                                );
                              },
                            },
                            '-',
                          ),
                          a.createElement(S.InputNumber, {
                            key: 'inputNumber-' + m,
                            id: 'inputNumber-' + s,
                            className: 'number-cont',
                            style: { display: 'inline-block' },
                            disabled: y,
                            required: F,
                            placeholder: d.placeholder || '请输入' + d.title,
                            min: d.minimum || 0,
                            max: d.maximum || 1e6,
                            defaultValue: (0, g.GT)(E) ? E : d.default,
                            onChange: this.handleValueChange,
                          }),
                          a.createElement(
                            'div',
                            {
                              className: 'number-btn plus',
                              title: '点击加1',
                              onClick: function (t) {
                                e.numberChange(
                                  'plus',
                                  (0, g.GT)(E) ? E : d.default,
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
            })(a.PureComponent),
          }));
        var le = require('rc-switch'),
          ie = __webpack_require__.n(le);
        (k({
          type: 'boolean',
          component:
            (require('rc-switch/assets/index.css'),
            __webpack_require__(3431),
            (function (e) {
              function t(t) {
                var u;
                return (
                  ((u = e.call(this, t) || this).handleValueChange = function (
                    e,
                  ) {
                    var t = u.props,
                      n = t.keyRoute,
                      a = (t.jsonStore || {}).updateFormValueData;
                    a && n && a(n, e);
                  }),
                  (u.handleValueChange = u.handleValueChange.bind(u)),
                  u
                );
              }
              n()(t, e);
              var u = t.prototype;
              return (
                (u.componentWillMount = function () {
                  L.x.call(this);
                }),
                (u.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (u.render = function () {
                  var e = this.props,
                    t = e.schemaStore,
                    u = e.jsonStore,
                    n = (t || {}).pageScreen,
                    o = (u || {}).readField,
                    r =
                      void 0 === o
                        ? null == u
                          ? void 0
                          : u.getJSONDataByKeyRoute
                        : o,
                    l = this.props,
                    i = l.keyRoute,
                    s = l.jsonKey,
                    p = l.nodeKey,
                    d = l.targetJsonSchema,
                    m = r && i && r(i),
                    E = (0, g.y8)(d.type),
                    y = d.style ? (0, g.K8)((0, D.toJS)(d.style)) : {},
                    F = d.titleStyle
                      ? (0, g.K8)((0, D.toJS)(d.titleStyle))
                      : {},
                    C = d.contentStyle
                      ? (0, g.K8)((0, D.toJS)(d.contentStyle))
                      : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === n
                          ? 'boolean-form-item wide-screen-element-warp'
                          : 'boolean-form-item mobile-screen-element-warp ' +
                            (E ? 'two-col-element-warp' : ''),
                      id: p,
                      style: y,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: F },
                      a.createElement(
                        S.Tooltip,
                        {
                          title: 'wideScreen' === n ? d.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: d.title },
                          d.title,
                          d.showKey &&
                            a.createElement(
                              'span',
                              null,
                              '（',
                              (0, c.truncate)(s || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === n &&
                        d.description &&
                        a.createElement(
                          S.Tooltip,
                          { title: d.description, placement: 'top' },
                          a.createElement(K.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    a.createElement(
                      'div',
                      { className: 'content-item', style: C },
                      a.createElement(
                        'div',
                        { className: 'form-item-box' },
                        a.createElement(ie(), {
                          style: { display: 'inline-block' },
                          defaultChecked: void 0 !== m ? m : d.default,
                          checkedChildren: 'true',
                          unCheckedChildren: 'false',
                          onChange: this.handleValueChange,
                          disabled: d.readOnly,
                        }),
                      ),
                    ),
                  );
                }),
                t
              );
            })(a.PureComponent)),
        }),
          __webpack_require__(8849));
        var se = S.Select.Option;
        (k({
          type: 'select',
          component: (function (e) {
            function t(t) {
              var u;
              return (
                ((u = e.call(this, t) || this).optionValue = {}),
                (u.handleValueChange = function (e, t) {
                  var n = u.props,
                    a = n.keyRoute,
                    o = n.jsonStore,
                    r = n.targetJsonSchema,
                    l = (o || {}).updateFormValueData,
                    i = e,
                    s = r.withLabel;
                  if ((0, c.isArray)(e)) {
                    var D = [];
                    (e.forEach(function (e, n) {
                      var a,
                        o = e;
                      (0, c.isObject)(o) &&
                        (o = JSON.stringify(e)).replaceAll(' ', '');
                      var r =
                        null !== (a = u.optionValue[o]) && void 0 !== a ? a : e;
                      (s &&
                        t &&
                        (0, c.isArray)(t) &&
                        (r = { value: r, label: t[n].children || t[n].label }),
                        D.push(r));
                    }),
                      (i = D));
                  } else {
                    var p;
                    ((i =
                      null !== (p = u.optionValue[e]) && void 0 !== p ? p : e),
                      s &&
                        t &&
                        (i = { value: i, label: t.children || t.label }));
                  }
                  l && a && l(a, i);
                }),
                (u.handleValueChange = u.handleValueChange.bind(u)),
                u
              );
            }
            n()(t, e);
            var u = t.prototype;
            return (
              (u.componentWillMount = function () {
                L.x.call(this);
              }),
              (u.componentWillReceiveProps = function (e) {
                e.keyRoute !== this.props.keyRoute &&
                  L.x.call(this, e.keyRoute);
              }),
              (u.render = function () {
                var e,
                  t,
                  u,
                  n = this.props,
                  o = n.schemaStore,
                  r = n.jsonStore,
                  l = (o || {}).pageScreen,
                  i = (r || {}).getJSONDataByKeyRoute,
                  s = this.props,
                  p = s.nodeKey,
                  d = s.jsonKey,
                  m = s.keyRoute,
                  E = s.targetJsonSchema,
                  y = E.readOnly || !1,
                  F = i(m),
                  C = E.options,
                  h = (0, g.y8)(E.type),
                  A = (0, g.or)((0, D.toJS)(C));
                if (
                  ((C = A.options),
                  (this.optionValue = A.optionValue),
                  (0, c.isArray)(F))
                ) {
                  var f = [];
                  (F.forEach(function (e) {
                    var t = e;
                    ((0, c.isObject)(t) && (t = JSON.stringify(e)), f.push(t));
                  }),
                    (F = f));
                }
                var v = null != F ? F : E.default;
                (0, c.isObject)(v) && (v = JSON.stringify(v));
                var B = E.style ? (0, g.K8)((0, D.toJS)(E.style)) : {},
                  _ = E.titleStyle ? (0, g.K8)((0, D.toJS)(E.titleStyle)) : {},
                  b = E.contentStyle
                    ? (0, g.K8)((0, D.toJS)(E.contentStyle))
                    : {};
                return a.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === l
                        ? 'wide-screen-element-warp'
                        : 'mobile-screen-element-warp ' +
                          (h ? 'two-col-element-warp' : ''),
                    id: p,
                    style: B,
                  },
                  a.createElement(
                    'div',
                    { className: 'element-title', style: _ },
                    a.createElement(
                      S.Tooltip,
                      {
                        title: 'wideScreen' === l ? E.description : '',
                        placement: 'top',
                      },
                      a.createElement(
                        'span',
                        { className: 'title-text', title: E.title },
                        E.title,
                        E.showKey &&
                          a.createElement(
                            'span',
                            null,
                            '（',
                            (0, c.truncate)(d || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === l &&
                      E.description &&
                      a.createElement(
                        S.Tooltip,
                        { title: E.description, placement: 'top' },
                        a.createElement(K.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  a.createElement(
                    'div',
                    { className: 'content-item', style: b },
                    a.createElement(
                      'div',
                      { className: 'form-item-box select-box' },
                      a.createElement(
                        S.Select,
                        {
                          showSearch:
                            null === (e = E.showSearch) || void 0 === e || e,
                          mode: E.multiple ? 'multiple' : void 0,
                          defaultActiveFirstOption:
                            null !== (t = E.defaultActiveFirstOption) &&
                            void 0 !== t &&
                            t,
                          style: { display: 'inline-block', minWidth: '120px' },
                          onChange: this.handleValueChange,
                          defaultValue: v,
                          disabled: y,
                          allowClear:
                            null === (u = E.allowClear) || void 0 === u || u,
                        },
                        C &&
                          C.length > 0 &&
                          C.map(function (e, t) {
                            var u = e.label || e.name,
                              n = p + '-select-' + u;
                            return a.createElement(
                              se,
                              { value: e.value, key: n },
                              u,
                            );
                          }),
                      ),
                    ),
                  ),
                );
              }),
              t
            );
          })(a.PureComponent),
        }),
          __webpack_require__(2153),
          k({
            type: 'cascader',
            component: (function (e) {
              function t(t) {
                var u;
                return (
                  ((u = e.call(this, t) || this).handleValueChange = function (
                    e,
                  ) {
                    var t = u.props,
                      n = t.keyRoute,
                      a = (t.jsonStore || {}).updateFormValueData;
                    a && n && a(n, e);
                  }),
                  (u.handleValueChange = u.handleValueChange.bind(u)),
                  u
                );
              }
              n()(t, e);
              var u = t.prototype;
              return (
                (u.componentWillMount = function () {
                  L.x.call(this);
                }),
                (u.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (u.render = function () {
                  var e,
                    t,
                    u,
                    n = this.props,
                    o = n.schemaStore,
                    r = n.jsonStore,
                    l = (o || {}).pageScreen,
                    i = (r || {}).getJSONDataByKeyRoute,
                    s = this.props,
                    p = s.nodeKey,
                    d = s.jsonKey,
                    m = s.keyRoute,
                    E = s.targetJsonSchema,
                    y = i && m && i(m),
                    F = E.options || [],
                    C = (0, g.y8)(E.type),
                    h =
                      (E.readOnly,
                      E.style ? (0, g.K8)((0, D.toJS)(E.style)) : {}),
                    A = E.titleStyle
                      ? (0, g.K8)((0, D.toJS)(E.titleStyle))
                      : {},
                    f = E.contentStyle
                      ? (0, g.K8)((0, D.toJS)(E.contentStyle))
                      : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === l
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp ' +
                            (C ? 'two-col-element-warp' : ''),
                      id: p,
                      style: h,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: A },
                      a.createElement(
                        S.Tooltip,
                        {
                          title: 'wideScreen' === l ? E.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: E.title },
                          E.title,
                          E.showKey &&
                            a.createElement(
                              'span',
                              null,
                              '（',
                              (0, c.truncate)(d || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === l &&
                        E.description &&
                        a.createElement(
                          S.Tooltip,
                          { title: E.description, placement: 'top' },
                          a.createElement(K.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    a.createElement(
                      'div',
                      { className: 'content-item', style: f },
                      a.createElement(
                        'div',
                        { className: 'form-item-box select-box' },
                        a.createElement(S.Cascader, {
                          showSearch:
                            null === (e = E.showSearch) || void 0 === e || e,
                          style: { display: 'inline-block', minWidth: '120px' },
                          options: F,
                          onChange: this.handleValueChange,
                          defaultValue: null != y ? y : E.default,
                          disabled: E.readOnly,
                          allowClear:
                            null === (t = E.allowClear) || void 0 === t || t,
                          multiple:
                            null !== (u = E.multiple) && void 0 !== u && u,
                        }),
                      ),
                    ),
                  );
                }),
                t
              );
            })(a.PureComponent),
          }),
          k({
            type: 'input-image',
            component: (function (e) {
              function u(t) {
                var u;
                return (
                  ((u = e.call(this, t) || this).handleImageChange = function (
                    e,
                  ) {
                    var t = u.props,
                      n = t.keyRoute,
                      a = (t.jsonStore || {}).updateFormValueData;
                    if ('uploading' !== e.file.status) {
                      if ('done' === e.file.status) {
                        var o = e.file.response || {};
                        o.url && a && n && a(n, o.url);
                      } else
                        'error' === e.file.status &&
                          S.message.error(e.file.name + ' 图片上传失败。');
                      u.setState({ loading: !1 });
                    } else u.setState({ loading: !0 });
                  }),
                  (u.handleDeleteChange = function () {
                    var e = u.props,
                      t = e.keyRoute,
                      n = (e.jsonStore || {}).updateFormValueData;
                    n && t && n(t, '');
                  }),
                  (u.state = { loading: !1 }),
                  (u.handleImageChange = u.handleImageChange.bind(u)),
                  (u.handleDeleteChange = u.handleDeleteChange.bind(u)),
                  u
                );
              }
              n()(u, e);
              var o = u.prototype;
              return (
                (o.componentWillMount = function () {
                  L.x.call(this);
                }),
                (o.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (o.render = function () {
                  var e,
                    u = this.props,
                    n = u.schemaStore,
                    o = u.jsonStore,
                    r = (n || {}).pageScreen,
                    l = o || {},
                    i = l.getJSONDataByKeyRoute,
                    s = l.options,
                    p = this.props,
                    d = p.nodeKey,
                    m = p.jsonKey,
                    E = p.keyRoute,
                    y = p.targetJsonSchema,
                    F = s || {},
                    C = this.state.loading,
                    h = E && i(E),
                    A = y.readOnly || !1,
                    f = [];
                  h && (0, c.isArray)(h)
                    ? (f = h)
                    : h && (0, c.isString)(h) && f.push(h);
                  var v = {
                      name: 'file',
                      action: y.uploadAction || F.uploadAction,
                      accept: y.accept || F.uploadAccept || '.jpeg,.jpg,.png',
                      maxCount: (y.multiple && y.maxCount) || 1,
                      defaultFileList: f,
                      listType:
                        null !== (e = y.listType) && void 0 !== e
                          ? e
                          : 'picture-card',
                      withCredentials: !0,
                      method: y.uploadMethod || F.uploadMethod || 'POST',
                      headers: {},
                      onChange: this.handleImageChange,
                      onRemove: this.handleDeleteChange,
                    },
                    B = y.style ? (0, g.K8)((0, D.toJS)(y.style)) : {},
                    _ = y.titleStyle
                      ? (0, g.K8)((0, D.toJS)(y.titleStyle))
                      : {},
                    b = y.contentStyle
                      ? (0, g.K8)((0, D.toJS)(y.contentStyle))
                      : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === r
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: d,
                      style: B,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: _ },
                      a.createElement(
                        S.Tooltip,
                        {
                          title: 'wideScreen' === r ? y.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: y.title },
                          y.title,
                          y.showKey &&
                            a.createElement(
                              'span',
                              null,
                              '（',
                              (0, c.truncate)(m || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === r &&
                        y.description &&
                        a.createElement(
                          S.Tooltip,
                          { title: y.description, placement: 'top' },
                          a.createElement(K.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    a.createElement(
                      'div',
                      { className: 'content-item', style: b },
                      a.createElement(
                        'div',
                        { className: 'form-item-box' },
                        a.createElement(
                          S.Upload,
                          t()({}, v, { disabled: A }),
                          a.createElement(
                            'button',
                            {
                              style: {
                                border: 0,
                                background: 'none',
                                cursor: 'pointer',
                              },
                              type: 'button',
                            },
                            C
                              ? a.createElement(K.LoadingOutlined, null)
                              : a.createElement(K.PlusOutlined, null),
                            a.createElement(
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
                u
              );
            })(a.PureComponent),
          }));
        var De = require('moment'),
          ce = __webpack_require__.n(De),
          pe = {
            'date-time': 'YYYY-MM-DD HH:mm',
            date: 'YYYY-MM-DD',
            time: 'HH:mm',
          },
          de = (function (e) {
            function t(t) {
              var u;
              return (
                ((u = e.call(this, t) || this).handleValueChange = function (
                  e,
                  t,
                ) {
                  var n = u.props,
                    a = n.keyRoute,
                    o = (n.jsonStore || {}).updateFormValueData;
                  o && a && o(a, t);
                }),
                (u.handleValueChange = u.handleValueChange.bind(u)),
                u
              );
            }
            n()(t, e);
            var u = t.prototype;
            return (
              (u.componentWillMount = function () {
                L.x.call(this);
              }),
              (u.componentWillReceiveProps = function (e) {
                e.keyRoute !== this.props.keyRoute &&
                  L.x.call(this, e.keyRoute);
              }),
              (u.render = function () {
                var e = this.props,
                  t = e.schemaStore,
                  u = e.jsonStore,
                  n = (t || {}).pageScreen,
                  o = (u || {}).readField,
                  r =
                    void 0 === o
                      ? null == u
                        ? void 0
                        : u.getJSONDataByKeyRoute
                      : o,
                  l = this.props,
                  i = l.keyRoute,
                  s = l.jsonKey,
                  p = l.nodeKey,
                  d = l.targetJsonSchema,
                  m = d.type,
                  E = d.readOnly || !1,
                  y = d.isRequired || !1,
                  F = pe[m] || pe[0],
                  C = r && i && r(i),
                  h = null != C ? C : d.default,
                  A = (0, g.y8)(m),
                  f = d.style ? (0, g.K8)((0, D.toJS)(d.style)) : {},
                  v = d.titleStyle ? (0, g.K8)((0, D.toJS)(d.titleStyle)) : {},
                  B = d.contentStyle
                    ? (0, g.K8)((0, D.toJS)(d.contentStyle))
                    : {};
                return a.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === n
                        ? 'wide-screen-element-warp'
                        : 'mobile-screen-element-warp ' +
                          (A ? 'two-col-element-warp' : ''),
                    id: p,
                    style: f,
                  },
                  a.createElement(
                    'div',
                    { className: 'element-title', style: v },
                    a.createElement(
                      S.Tooltip,
                      {
                        title: 'wideScreen' === n ? d.description : '',
                        placement: 'top',
                      },
                      a.createElement(
                        'span',
                        { className: 'title-text', title: d.title },
                        d.title,
                        d.showKey &&
                          a.createElement(
                            'span',
                            null,
                            '（',
                            (0, c.truncate)(s || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === n &&
                      d.description &&
                      a.createElement(
                        S.Tooltip,
                        { title: d.description, placement: 'top' },
                        a.createElement(K.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  a.createElement(
                    'div',
                    { className: 'content-item', style: B },
                    a.createElement(
                      'div',
                      { className: 'form-item-box' },
                      a.createElement(S.DatePicker, {
                        style: { display: 'inline-block' },
                        disabled: E,
                        required: y,
                        showTime: 'date-time' === m,
                        format: F,
                        placeholder: d.placeholder || '请输入' + d.title,
                        defaultValue: h && ce()(h, F),
                        onChange: this.handleValueChange,
                      }),
                    ),
                  ),
                );
              }),
              t
            );
          })(a.PureComponent);
        (k({ type: 'date', component: de }),
          k({ type: 'date-time', component: de }),
          k({
            type: 'time',
            component: (function (e) {
              function t(t) {
                var u;
                return (
                  ((u = e.call(this, t) || this).handleValueChange = function (
                    e,
                    t,
                  ) {
                    var n = u.props,
                      a = n.keyRoute,
                      o = (n.jsonStore || {}).updateFormValueData;
                    o && a && o(a, t);
                  }),
                  (u.handleValueChange = u.handleValueChange.bind(u)),
                  u
                );
              }
              n()(t, e);
              var u = t.prototype;
              return (
                (u.componentWillMount = function () {
                  L.x.call(this);
                }),
                (u.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (u.render = function () {
                  var e = this.props,
                    t = e.schemaStore,
                    u = e.jsonStore,
                    n = (t || {}).pageScreen,
                    o = (u || {}).readField,
                    r =
                      void 0 === o
                        ? null == u
                          ? void 0
                          : u.getJSONDataByKeyRoute
                        : o,
                    l = this.props,
                    i = l.nodeKey,
                    s = l.jsonKey,
                    p = l.keyRoute,
                    d = l.targetJsonSchema,
                    m = r && p && r(p),
                    E = null != m ? m : d.default,
                    y = d.readOnly || !1,
                    F = d.isRequired || !1,
                    C = (0, g.y8)(d.type),
                    h = d.style ? (0, g.K8)((0, D.toJS)(d.style)) : {},
                    A = d.titleStyle
                      ? (0, g.K8)((0, D.toJS)(d.titleStyle))
                      : {},
                    f = d.contentStyle
                      ? (0, g.K8)((0, D.toJS)(d.contentStyle))
                      : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === n
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp ' +
                            (C ? 'two-col-element-warp' : ''),
                      id: i,
                      style: h,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: A },
                      a.createElement(
                        S.Tooltip,
                        {
                          title: 'wideScreen' === n ? d.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: d.title },
                          d.title,
                          d.showKey &&
                            a.createElement(
                              'span',
                              null,
                              '（',
                              (0, c.truncate)(s || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === n &&
                        d.description &&
                        a.createElement(
                          S.Tooltip,
                          { title: d.description, placement: 'top' },
                          a.createElement(K.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    a.createElement(
                      'div',
                      { className: 'content-item', style: f },
                      a.createElement(
                        'div',
                        { className: 'form-item-box' },
                        a.createElement(S.TimePicker, {
                          style: { display: 'inline-block' },
                          disabled: y,
                          required: F,
                          placeholder: d.placeholder || '请输入' + d.title,
                          defaultValue: E && ce()(E, 'HH:mm'),
                          onChange: this.handleValueChange,
                        }),
                      ),
                    ),
                  );
                }),
                t
              );
            })(a.PureComponent),
          }),
          k({
            type: 'url',
            component: (function (e) {
              function t(t) {
                var u;
                return (
                  ((u = e.call(this, t) || this).handleValueChange = function (
                    e,
                  ) {
                    var t = u.props,
                      n = t.keyRoute,
                      a = (t.jsonStore || {}).updateFormValueData,
                      o = e.target.value;
                    a && n && a(n, o);
                  }),
                  (u.handleValueChange = u.handleValueChange.bind(u)),
                  u
                );
              }
              n()(t, e);
              var u = t.prototype;
              return (
                (u.componentWillMount = function () {
                  L.x.call(this);
                }),
                (u.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (u.render = function () {
                  var e = this.props,
                    t = e.schemaStore,
                    u = e.jsonStore,
                    n = (t || {}).pageScreen,
                    o = (u || {}).readField,
                    r =
                      void 0 === o
                        ? null == u
                          ? void 0
                          : u.getJSONDataByKeyRoute
                        : o,
                    l = this.props,
                    i = l.keyRoute,
                    s = l.jsonKey,
                    p = l.nodeKey,
                    d = l.targetJsonSchema,
                    m = r && i && r(i),
                    E = d.readOnly || !1,
                    y = d.isRequired || !1,
                    F = d.style ? (0, g.K8)((0, D.toJS)(d.style)) : {},
                    C = d.titleStyle
                      ? (0, g.K8)((0, D.toJS)(d.titleStyle))
                      : {},
                    h = d.contentStyle
                      ? (0, g.K8)((0, D.toJS)(d.contentStyle))
                      : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === n
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: p,
                      style: F,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: C },
                      a.createElement(
                        S.Tooltip,
                        {
                          title: 'wideScreen' === n ? d.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: d.title },
                          d.title,
                          d.showKey &&
                            a.createElement(
                              'span',
                              null,
                              '（',
                              (0, c.truncate)(s || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === n &&
                        d.description &&
                        a.createElement(
                          S.Tooltip,
                          { title: d.description, placement: 'top' },
                          a.createElement(K.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    a.createElement(
                      'div',
                      { className: 'content-item', style: h },
                      a.createElement(
                        'div',
                        { className: 'form-item-box' },
                        a.createElement(S.Input, {
                          style: { display: 'inline-block' },
                          disabled: E,
                          required: y,
                          placeholder: d.placeholder || '请输入' + d.title,
                          defaultValue: null != m ? m : d.default,
                          onPressEnter: this.handleValueChange,
                          onBlur: this.handleValueChange,
                        }),
                      ),
                    ),
                  );
                }),
                t
              );
            })(a.PureComponent),
          }));
        var me = require('@babel/runtime/helpers/objectWithoutPropertiesLoose'),
          Ee = __webpack_require__.n(me),
          ye = (__webpack_require__(1417), ['key', 'name']),
          Fe = ['key', 'name'],
          Ce = S.Tabs.TabPane;
        (k({
          type: 'api',
          component: (function (e) {
            function u(t) {
              var u;
              return (
                ((u = e.call(this, t) || this).form = void 0),
                (u.showModal = function () {
                  u.setState({ visible: !0 });
                }),
                (u.handleOk = function () {
                  u.form.validateFields().then(function (e) {
                    var t = u.props,
                      n = t.keyRoute,
                      a = t.jsonStore;
                    if (e.headers && Array.isArray(e.headers)) {
                      var o = {};
                      (e.headers.forEach(function (e) {
                        e.key && (o[e.key] = e.value || '');
                      }),
                        (e.headers = o));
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
                      u.props.onChange
                        ? u.props.onChange(e)
                        : a.updateFormValueData(n, e),
                      u.setState({ visible: !1 }));
                  });
                }),
                (u.handleCancel = function () {
                  u.setState({ visible: !1 });
                }),
                (u.showModal = u.showModal.bind(u)),
                (u.handleOk = u.handleOk.bind(u)),
                (u.handleCancel = u.handleCancel.bind(u)),
                u
              );
            }
            return (
              n()(u, e),
              (u.prototype.render = function () {
                var e,
                  u,
                  n,
                  a,
                  r = this,
                  l = this.props,
                  i = l.schemaStore,
                  s = l.jsonStore,
                  c = (i || {}).pageScreen,
                  p = this.props,
                  d = p.keyRoute,
                  m = p.targetJsonSchema,
                  E = p.nodeKey,
                  y = (this.state || {}).visible;
                if (!m) return null;
                var F,
                  C,
                  h =
                    (d && s
                      ? null === (e = s.getJSONDataByKeyRoute) || void 0 === e
                        ? void 0
                        : e.call(s, d)
                      : {}) || {},
                  A = m.properties || {},
                  f = A.url || {},
                  v = A.method || {},
                  B = A.headers || {},
                  _ = A.data || {},
                  b = A.dataType || {},
                  w = A.cache || {},
                  x = A.cacheTime || {},
                  O = m.style ? (0, g.K8)((0, D.toJS)(m.style)) : {},
                  N = m.titleStyle ? (0, g.K8)((0, D.toJS)(m.titleStyle)) : {},
                  k = m.contentStyle
                    ? (0, g.K8)((0, D.toJS)(m.contentStyle))
                    : {},
                  j =
                    (null === (u = h.method) || void 0 === u
                      ? void 0
                      : u.toUpperCase()) || 'GET',
                  R = ('GET' !== j ? j + ': ' : '') + (h.url || '');
                return o().createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === c
                        ? 'wide-screen-element-warp'
                        : 'mobile-screen-element-warp',
                    id: E,
                    style: O,
                  },
                  o().createElement(
                    'div',
                    { className: 'element-title', style: N },
                    o().createElement(
                      'span',
                      { className: 'title-text', title: m.title },
                      m.title,
                      m.showKey &&
                        o().createElement('span', null, '（', m.jsonKey, '）'),
                    ),
                  ),
                  o().createElement(
                    'div',
                    { className: 'content-item', style: k },
                    o().createElement(S.Input, {
                      className: 'api-schema-input',
                      value: R,
                      placeholder: '点击右侧设置图标配置 API 接口',
                      readOnly: !0,
                      addonAfter: o().createElement(K.SettingOutlined, {
                        onClick: this.showModal,
                      }),
                    }),
                  ),
                  o().createElement(
                    S.Modal,
                    {
                      title: m.title || 'API 配置',
                      visible: y,
                      onOk: this.handleOk,
                      onCancel: this.handleCancel,
                      width: 800,
                      okText: '确定',
                      cancelText: '取消',
                    },
                    o().createElement(
                      S.Form,
                      {
                        ref: function (e) {
                          return (r.form = e);
                        },
                        initialValues: {
                          url: h.url || '',
                          method: h.method || 'get',
                          dataType: h.dataType || 'json',
                          cache: !!h.cache,
                          cacheTime: 'number' == typeof h.cache ? h.cache : 3e3,
                          headers:
                            ((C = h.headers),
                            C && 'object' == typeof C
                              ? Object.keys(C).map(function (e) {
                                  return {
                                    key: e,
                                    value:
                                      'string' == typeof C[e]
                                        ? C[e]
                                        : JSON.stringify(C[e]),
                                  };
                                })
                              : []),
                          data:
                            ((F = h.data),
                            F && 'object' == typeof F
                              ? Object.keys(F).map(function (e) {
                                  return {
                                    key: e,
                                    value:
                                      'string' == typeof F[e]
                                        ? F[e]
                                        : JSON.stringify(F[e]),
                                  };
                                })
                              : []),
                        },
                        layout: 'vertical',
                      },
                      o().createElement(
                        S.Tabs,
                        { defaultActiveKey: '1' },
                        o().createElement(
                          Ce,
                          {
                            tab:
                              (null === (n = m.tabTitles) || void 0 === n
                                ? void 0
                                : n.basic) || '接口设置',
                            key: '1',
                          },
                          o().createElement(
                            S.Form.Item,
                            {
                              name: 'method',
                              label: v.title || '发送方式',
                              rules: [{ required: !1 !== v.isRequired }],
                            },
                            o().createElement(
                              S.Select,
                              null,
                              o().createElement(
                                S.Select.Option,
                                { value: 'get' },
                                'GET',
                              ),
                              o().createElement(
                                S.Select.Option,
                                { value: 'post' },
                                'POST',
                              ),
                              o().createElement(
                                S.Select.Option,
                                { value: 'put' },
                                'PUT',
                              ),
                              o().createElement(
                                S.Select.Option,
                                { value: 'patch' },
                                'PATCH',
                              ),
                              o().createElement(
                                S.Select.Option,
                                { value: 'delete' },
                                'DELETE',
                              ),
                            ),
                          ),
                          o().createElement(
                            S.Form.Item,
                            {
                              name: 'url',
                              label: f.title || '接口地址',
                              rules: [{ required: !1 !== f.isRequired }],
                            },
                            o().createElement(S.Input, {
                              placeholder: f.placeholder || 'http://',
                            }),
                          ),
                          o().createElement(
                            S.Form.Item,
                            { name: 'dataType', label: b.title || '数据格式' },
                            o().createElement(
                              S.Select,
                              null,
                              o().createElement(
                                S.Select.Option,
                                { value: 'json' },
                                'JSON',
                              ),
                              o().createElement(
                                S.Select.Option,
                                { value: 'form-data' },
                                'FormData',
                              ),
                              o().createElement(
                                S.Select.Option,
                                { value: 'form' },
                                'Form',
                              ),
                            ),
                            o().createElement(
                              S.Form.Item,
                              {
                                noStyle: !0,
                                shouldUpdate: function (e, t) {
                                  return e.dataType !== t.dataType;
                                },
                              },
                              function (e) {
                                var t =
                                  (0, e.getFieldValue)('dataType') || 'json';
                                return o().createElement(
                                  'div',
                                  {
                                    style: {
                                      fontSize: '12px',
                                      color: '#999',
                                      marginTop: '4px',
                                    },
                                  },
                                  b.description ||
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
                          o().createElement(
                            S.Form.Item,
                            {
                              name: 'cache',
                              label: w.title || '是否设置缓存',
                              valuePropName: 'checked',
                            },
                            o().createElement(S.Switch, null),
                          ),
                          o().createElement(
                            S.Form.Item,
                            {
                              noStyle: !0,
                              shouldUpdate: function (e, t) {
                                return e.cache !== t.cache;
                              },
                            },
                            function (e) {
                              return (0, e.getFieldValue)('cache')
                                ? o().createElement(
                                    S.Form.Item,
                                    {
                                      name: 'cacheTime',
                                      label: x.title || '缓存时间（ms）',
                                    },
                                    o().createElement(S.InputNumber, {
                                      min: 0,
                                      step: 500,
                                      style: { width: '100%' },
                                    }),
                                    o().createElement(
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
                        o().createElement(
                          Ce,
                          {
                            tab:
                              (null === (a = m.tabTitles) || void 0 === a
                                ? void 0
                                : a.http) || 'HTTP配置',
                            key: '2',
                          },
                          o().createElement(
                            'div',
                            { style: { marginBottom: '16px' } },
                            o().createElement(
                              'h4',
                              { style: { marginBottom: '12px' } },
                              B.title || '请求头 (Headers)',
                            ),
                            o().createElement(
                              S.Form.List,
                              { name: 'headers' },
                              function (e, u) {
                                var n = u.add,
                                  a = u.remove;
                                return o().createElement(
                                  o().Fragment,
                                  null,
                                  e.map(function (e) {
                                    var u = e.key,
                                      n = e.name,
                                      r = Ee()(e, ye);
                                    return o().createElement(
                                      S.Space,
                                      {
                                        key: u,
                                        style: {
                                          display: 'flex',
                                          marginBottom: 8,
                                        },
                                        align: 'baseline',
                                      },
                                      o().createElement(
                                        S.Form.Item,
                                        t()({}, r, {
                                          name: [n, 'key'],
                                          rules: [
                                            {
                                              required: !0,
                                              message: '请输入Key',
                                            },
                                          ],
                                          style: { flex: 1 },
                                        }),
                                        o().createElement(S.Input, {
                                          placeholder: 'Key',
                                        }),
                                      ),
                                      o().createElement(
                                        S.Form.Item,
                                        t()({}, r, {
                                          name: [n, 'value'],
                                          style: { flex: 1 },
                                        }),
                                        o().createElement(S.Input, {
                                          placeholder: 'Value',
                                        }),
                                      ),
                                      o().createElement(K.MinusCircleOutlined, {
                                        onClick: function (e) {
                                          return a(n);
                                        },
                                      }),
                                    );
                                  }),
                                  o().createElement(
                                    S.Form.Item,
                                    null,
                                    o().createElement(
                                      S.Button,
                                      {
                                        type: 'dashed',
                                        onClick: function (e) {
                                          return n();
                                        },
                                        block: !0,
                                        icon: o().createElement(
                                          K.PlusOutlined,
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
                          o().createElement(
                            'div',
                            { style: { marginBottom: '16px' } },
                            o().createElement(
                              'h4',
                              { style: { marginBottom: '12px' } },
                              _.title || '发送数据 (Data)',
                            ),
                            o().createElement(
                              S.Form.List,
                              { name: 'data' },
                              function (e, u) {
                                var n = u.add,
                                  a = u.remove;
                                return o().createElement(
                                  o().Fragment,
                                  null,
                                  e.map(function (e) {
                                    var u = e.key,
                                      n = e.name,
                                      r = Ee()(e, Fe);
                                    return o().createElement(
                                      S.Space,
                                      {
                                        key: u,
                                        style: {
                                          display: 'flex',
                                          marginBottom: 8,
                                        },
                                        align: 'baseline',
                                      },
                                      o().createElement(
                                        S.Form.Item,
                                        t()({}, r, {
                                          name: [n, 'key'],
                                          rules: [
                                            {
                                              required: !0,
                                              message: '请输入Key',
                                            },
                                          ],
                                          style: { flex: 1 },
                                        }),
                                        o().createElement(S.Input, {
                                          placeholder: 'Key',
                                        }),
                                      ),
                                      o().createElement(
                                        S.Form.Item,
                                        t()({}, r, {
                                          name: [n, 'value'],
                                          style: { flex: 1 },
                                        }),
                                        o().createElement(S.Input, {
                                          placeholder: 'Value (支持JSON)',
                                        }),
                                      ),
                                      o().createElement(K.MinusCircleOutlined, {
                                        onClick: function (e) {
                                          return a(n);
                                        },
                                      }),
                                    );
                                  }),
                                  o().createElement(
                                    S.Form.Item,
                                    null,
                                    o().createElement(
                                      S.Button,
                                      {
                                        type: 'dashed',
                                        onClick: function (e) {
                                          return n();
                                        },
                                        block: !0,
                                        icon: o().createElement(
                                          K.PlusOutlined,
                                          null,
                                        ),
                                      },
                                      '添加发送数据',
                                    ),
                                  ),
                                  _.description &&
                                    o().createElement(
                                      'div',
                                      {
                                        style: {
                                          fontSize: '12px',
                                          color: '#999',
                                          marginTop: '8px',
                                        },
                                      },
                                      _.description,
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
              u
            );
          })(o().PureComponent),
        }),
          __webpack_require__(1621),
          k({
            type: 'input-rate',
            component: (function (e) {
              function t(t) {
                var u;
                return (
                  ((u = e.call(this, t) || this).handleValueChange = function (
                    e,
                  ) {
                    var t = u.props,
                      n = t.keyRoute,
                      a = (t.jsonStore || {}).updateFormValueData;
                    a && n && a(n, e);
                  }),
                  (u.handleValueChange = u.handleValueChange.bind(u)),
                  u
                );
              }
              n()(t, e);
              var u = t.prototype;
              return (
                (u.componentWillMount = function () {
                  L.x.call(this);
                }),
                (u.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (u.render = function () {
                  var e = this.props,
                    t = e.schemaStore,
                    u = e.jsonStore,
                    n = (t || {}).pageScreen,
                    o = (u || {}).readField,
                    r =
                      void 0 === o
                        ? null == u
                          ? void 0
                          : u.getJSONDataByKeyRoute
                        : o,
                    l = this.props,
                    i = l.keyRoute,
                    s = l.jsonKey,
                    p = l.nodeKey,
                    d = l.targetJsonSchema,
                    m = r && i && r(i),
                    E = (0, g.y8)(d.type),
                    y = d.style ? (0, g.K8)((0, D.toJS)(d.style)) : {},
                    F = d.titleStyle
                      ? (0, g.K8)((0, D.toJS)(d.titleStyle))
                      : {},
                    C = d.contentStyle
                      ? (0, g.K8)((0, D.toJS)(d.contentStyle))
                      : {},
                    h = d.readOnly || !1,
                    A = d.isRequired || !1,
                    f = d.count || 5,
                    v = d.allowHalf || !1,
                    B = void 0 === d.allowClear || d.allowClear,
                    _ = d.size || 'default',
                    b = d.tooltips,
                    w =
                      b && 'string' == typeof b
                        ? b.split(',').map(function (e) {
                            return e.trim();
                          })
                        : void 0,
                    x = null != m ? m : d.default;
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === n
                          ? 'rate-form-item wide-screen-element-warp'
                          : 'rate-form-item mobile-screen-element-warp ' +
                            (E ? 'two-col-element-warp' : ''),
                      id: p,
                      style: y,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: F },
                      a.createElement(
                        S.Tooltip,
                        {
                          title: 'wideScreen' === n ? d.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: d.title },
                          d.title,
                          A &&
                            a.createElement(
                              'span',
                              { className: 'required-mark' },
                              '*',
                            ),
                          d.showKey &&
                            a.createElement(
                              'span',
                              null,
                              '（',
                              (0, c.truncate)(s || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === n &&
                        d.description &&
                        a.createElement(
                          S.Tooltip,
                          { title: d.description, placement: 'top' },
                          a.createElement(K.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    a.createElement(
                      'div',
                      { className: 'content-item', style: C },
                      a.createElement(
                        'div',
                        { className: 'form-item-box rate-form-box' },
                        a.createElement(S.Rate, {
                          count: f,
                          allowHalf: v,
                          allowClear: B,
                          disabled: h,
                          value: x,
                          tooltips: w,
                          className: 'rate-input rate-size-' + _,
                          onChange: this.handleValueChange,
                        }),
                        null != x &&
                          a.createElement(
                            'span',
                            { className: 'rate-value-text' },
                            x,
                            ' 分',
                          ),
                      ),
                    ),
                  );
                }),
                t
              );
            })(a.PureComponent),
          }));
        var he = require('braft-editor'),
          Ae = __webpack_require__.n(he),
          fe = require('braft-extensions/dist/color-picker'),
          Se = __webpack_require__.n(fe),
          ge =
            (require('braft-extensions/dist/color-picker.css'),
            require('braft-extensions/dist/table')),
          ve = __webpack_require__.n(ge);
        (require('braft-extensions/dist/table.css'),
          require('braft-editor/dist/index.css'),
          __webpack_require__(1783),
          Ae().use([Se()({ theme: 'light' })]),
          Ae().use(
            ve()({
              defaultColumns: 3,
              defaultRows: 3,
              withDropdown: !1,
              columnResizable: !1,
              exportAttrString: 'border="1" style="border-collapse: collapse"',
            }),
          ));
        var Be = (function (e) {
            function t(t) {
              var u;
              return (
                ((u = e.call(this, t) || this).editorState = void 0),
                (u.html = void 0),
                (u.handleEditorChange = function (e) {
                  var t,
                    n = u.props,
                    a = n.keyRoute,
                    o = (n.jsonStore || {}).updateFormValueData,
                    r =
                      (null === (t = u.editorState) || void 0 === t
                        ? void 0
                        : t.getCurrentContent()) !== e.getCurrentContent();
                  if (((u.editorState = e), r)) {
                    var l = e.toHTML();
                    l !== u.html && ((u.html = l), a && (null == o || o(a, l)));
                  }
                  u.forceUpdate();
                }),
                (u.state = {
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
                (u.handleEditorChange = u.handleEditorChange.bind(u)),
                u
              );
            }
            n()(t, e);
            var u = t.prototype;
            return (
              (u.componentWillMount = function () {
                var e = (this.props.schemaStore || {}).pageScreen;
                (L.x.call(this),
                  e && 'wideScreen' === e && this.setState({ isClosed: !1 }));
              }),
              (u.componentWillReceiveProps = function (e) {
                e.keyRoute !== this.props.keyRoute
                  ? L.x.call(this, e.keyRoute)
                  : e.schemaStore.pageScreen !==
                      this.props.schemaStore.pageScreen &&
                    e.schemaStore.pageScreen &&
                    'wideScreen' === e.schemaStore.pageScreen &&
                    this.setState({ isClosed: !1 });
              }),
              (u.render = function () {
                var e = this,
                  t = this.props,
                  u = t.schemaStore,
                  n = t.jsonStore,
                  o = (u || {}).pageScreen,
                  r = (n || {}).getJSONDataByKeyRoute,
                  l = this.props,
                  i = l.keyRoute,
                  s = l.jsonKey,
                  p = l.nodeKey,
                  d = l.targetJsonSchema,
                  m = this.state.isClosed,
                  E = r && i && r(i);
                m ||
                  (this.editorState && E === this.html) ||
                  ((this.html = E),
                  (this.editorState = Ae().createEditorState(E)));
                var y = d.readOnly || !1,
                  F = d.style ? (0, g.K8)((0, D.toJS)(d.style)) : {},
                  C = d.titleStyle ? (0, g.K8)((0, D.toJS)(d.titleStyle)) : {},
                  h = d.contentStyle
                    ? (0, g.K8)((0, D.toJS)(d.contentStyle))
                    : {};
                return a.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === o
                        ? 'text-editor-box wide-screen-element-warp'
                        : 'text-editor-box mobile-screen-element-warp',
                    id: p,
                    style: F,
                  },
                  a.createElement(
                    'div',
                    {
                      className: 'element-title',
                      onClick: function (t) {
                        (e.setState({ isClosed: !m }),
                          t.preventDefault(),
                          t.stopPropagation());
                      },
                      style: C,
                    },
                    a.createElement(
                      S.Tooltip,
                      {
                        title: 'wideScreen' === o ? d.description : '',
                        placement: 'top',
                      },
                      a.createElement(
                        'span',
                        { className: 'title-text', title: d.title },
                        d.title,
                        d.showKey &&
                          a.createElement(
                            'span',
                            null,
                            '（',
                            (0, c.truncate)(s || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === o &&
                      d.description &&
                      a.createElement(
                        S.Tooltip,
                        { title: d.description, placement: 'top' },
                        a.createElement(K.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                    m
                      ? a.createElement(K.RightOutlined, {
                          className: 'close-operate-btn',
                        })
                      : a.createElement(K.DownOutlined, {
                          className: 'close-operate-btn',
                        }),
                  ),
                  a.createElement(
                    'div',
                    {
                      className: 'content-item ' + (m ? 'closed' : ''),
                      style: h,
                    },
                    a.createElement(
                      'div',
                      { className: 'form-item-box' },
                      !m &&
                        a.createElement(Ae(), {
                          key: p + '-textEditor',
                          controls:
                            'wideScreen' === o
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
                          readOnly: y,
                          placeholder: d.placeholder || '请输入' + d.title,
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
          })(a.PureComponent),
          _e = require('react-color'),
          be =
            (__webpack_require__(7995),
            (function (e) {
              function t(t) {
                var u;
                return (
                  ((u = e.call(this, t) || this).handleValueChange = function (
                    e,
                  ) {
                    var t = u.props,
                      n = t.keyRoute,
                      a = (t.jsonStore || {}).updateFormValueData,
                      o = e.rgb,
                      r =
                        'rgba(' + o.r + ',' + o.g + ',' + o.b + ',' + o.a + ')';
                    (a && n && a(n, r),
                      u.setState({ renderState: !u.state.renderState }));
                  }),
                  (u.deleteColor = function () {
                    var e = u.props,
                      t = e.keyRoute,
                      n = (e.jsonStore || {}).updateFormValueData;
                    (n && t && n(t, 'initial'),
                      S.message.success('已移除当前设置的颜色值'),
                      u.setState({ renderState: !u.state.renderState }));
                  }),
                  (u.state = { renderState: !1, displayColorPicker: !1 }),
                  (u.handleValueChange = u.handleValueChange.bind(u)),
                  u
                );
              }
              n()(t, e);
              var u = t.prototype;
              return (
                (u.componentWillMount = function () {
                  L.x.call(this);
                }),
                (u.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (u.render = function () {
                  var e = this,
                    t = this.props,
                    u = t.schemaStore,
                    n = t.jsonStore,
                    o = (u || {}).pageScreen,
                    r = (n || {}).getJSONDataByKeyRoute,
                    l = this.props,
                    i = l.keyRoute,
                    s = l.jsonKey,
                    p = l.nodeKey,
                    d = l.targetJsonSchema,
                    m = this.state,
                    E = m.renderState,
                    y = m.displayColorPicker,
                    F = d.readOnly || !1,
                    C = r && i && r(i),
                    h = (0, g.y8)(d.type),
                    A = d.style ? (0, g.K8)((0, D.toJS)(d.style)) : {},
                    f = d.titleStyle
                      ? (0, g.K8)((0, D.toJS)(d.titleStyle))
                      : {},
                    v = d.contentStyle
                      ? (0, g.K8)((0, D.toJS)(d.contentStyle))
                      : {},
                    B = a.createElement(_e.SketchPicker, {
                      className: 'color-sketch-picker',
                      key: p + '-SketchPicker',
                      color: null != C ? C : d.default,
                      onChange: this.handleValueChange,
                    });
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === o
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp ' +
                            (h ? 'two-col-element-warp' : ''),
                      id: p,
                      style: A,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: f },
                      a.createElement(
                        S.Tooltip,
                        {
                          title: 'wideScreen' === o ? d.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: d.title },
                          d.title,
                          d.showKey &&
                            a.createElement(
                              'span',
                              null,
                              '（',
                              (0, c.truncate)(s || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === o &&
                        d.description &&
                        a.createElement(
                          S.Tooltip,
                          { title: d.description, placement: 'top' },
                          a.createElement(K.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    a.createElement(
                      'div',
                      { className: 'content-item', style: v },
                      a.createElement(
                        'div',
                        { className: 'form-item-box render-dom-' + E },
                        a.createElement(
                          'div',
                          {
                            className:
                              'color-btn-wrap color-item-form ' +
                              (y ? 'selected' : '') +
                              ' ' +
                              (F ? 'disabled' : ''),
                            onClick: function (t) {
                              F || e.setState({ displayColorPicker: !y });
                            },
                          },
                          F &&
                            a.createElement('button', {
                              className: 'ant-input color-btn',
                              style: {
                                backgroundColor: null != C ? C : d.default,
                              },
                            }),
                          !F &&
                            a.createElement(
                              a.Fragment,
                              null,
                              a.createElement(
                                S.Popover,
                                {
                                  content: B,
                                  title: '颜色选择器',
                                  trigger: 'click',
                                },
                                a.createElement('button', {
                                  className: 'ant-input color-btn',
                                  style: {
                                    backgroundColor: null != C ? C : d.default,
                                  },
                                }),
                              ),
                              a.createElement(
                                S.Tooltip,
                                {
                                  title: '点击移除当前颜色值',
                                  placement: 'top',
                                },
                                a.createElement(K.CloseOutlined, {
                                  className: 'delete-bgColor-btn',
                                  onClick: function (t) {
                                    e.deleteColor();
                                  },
                                }),
                              ),
                              a.createElement('span', { className: 'arrow' }),
                            ),
                        ),
                      ),
                    ),
                  );
                }),
                t
              );
            })(a.PureComponent)),
          we = (function (e) {
            function t() {
              for (
                var t, u = arguments.length, n = new Array(u), a = 0;
                a < u;
                a++
              )
                n[a] = arguments[a];
              return (
                ((t =
                  e.call.apply(e, [this].concat(n)) || this).handleValueChange =
                  function (e) {
                    var u = t.props,
                      n = u.keyRoute,
                      a = (u.jsonStore || {}).updateFormValueData;
                    n && (null == a || a(n, e));
                  }),
                t
              );
            }
            n()(t, e);
            var u = t.prototype;
            return (
              (u.componentWillMount = function () {
                L.x.call(this);
              }),
              (u.componentWillReceiveProps = function (e) {
                e.keyRoute !== this.props.keyRoute &&
                  L.x.call(this, e.keyRoute);
              }),
              (u.render = function () {
                var e,
                  t = this.props,
                  u = t.schemaStore,
                  n = t.jsonStore,
                  o = (u || {}).pageScreen,
                  r = (n || {}).getJSONDataByKeyRoute,
                  l = this.props,
                  i = l.nodeKey,
                  s = l.jsonKey,
                  p = l.keyRoute,
                  d = l.targetJsonSchema,
                  m = d.readOnly || !1,
                  E = r(p);
                void 0 === E &&
                  (E = null !== (e = d.default) && void 0 !== e ? e : {});
                var y = d.style ? (0, g.K8)((0, D.toJS)(d.style)) : {},
                  F = d.titleStyle ? (0, g.K8)((0, D.toJS)(d.titleStyle)) : {},
                  C = d.contentStyle
                    ? (0, g.K8)((0, D.toJS)(d.contentStyle))
                    : {};
                return a.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === o
                        ? 'wide-screen-element-warp container-warp'
                        : 'mobile-screen-element-warp',
                    id: i,
                    style: y,
                  },
                  a.createElement(
                    'div',
                    { className: 'element-title', style: F },
                    a.createElement(
                      S.Tooltip,
                      {
                        title: 'wideScreen' === o ? d.description : '',
                        placement: 'top',
                      },
                      a.createElement(
                        'span',
                        { className: 'title-text', title: d.title },
                        d.title,
                        d.showKey &&
                          a.createElement(
                            'span',
                            null,
                            '（',
                            (0, c.truncate)(s || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === o &&
                      d.description &&
                      a.createElement(
                        S.Tooltip,
                        { title: d.description, placement: 'top' },
                        a.createElement(K.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  a.createElement(
                    'div',
                    { className: 'content-item', style: C },
                    a.createElement(q, {
                      jsonData: E,
                      readOnly: m,
                      onChange: this.handleValueChange,
                      maxLines: 30,
                    }),
                  ),
                );
              }),
              t
            );
          })(a.PureComponent),
          xe = we,
          Oe = __webpack_require__(4940),
          Ne =
            (require('ace-builds/src-noconflict/mode-html'),
            __webpack_require__(6953),
            (function (e) {
              function t(t) {
                var u;
                return (
                  ((u = e.call(this, t) || this).handleValueChange = function (
                    e,
                  ) {
                    var t = u.props,
                      n = t.keyRoute,
                      a = (t.jsonStore || {}).updateFormValueData;
                    a && n && a(n, e);
                  }),
                  (u.state = { isShowWarn: !1, warnText: '' }),
                  (u.handleValueChange = u.handleValueChange.bind(u)),
                  u
                );
              }
              n()(t, e);
              var u = t.prototype;
              return (
                (u.componentWillMount = function () {
                  L.x.call(this);
                }),
                (u.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (u.render = function () {
                  var e = this,
                    t = this.props,
                    u = t.schemaStore,
                    n = t.jsonStore,
                    o = (u || {}).pageScreen,
                    r = (n || {}).getJSONDataByKeyRoute,
                    l = this.props,
                    i = l.nodeKey,
                    s = l.jsonKey,
                    p = l.keyRoute,
                    d = l.targetJsonSchema,
                    m = this.state,
                    E = m.isShowWarn,
                    y = m.warnText,
                    F = d.readOnly || !1,
                    C = r && p && r(p);
                  ((C = void 0 !== C ? C : d.default || '<p>hello</p>'),
                    (0, v.Gv)(C) && (C = JSON.stringify(C, null, 2)));
                  var h = d.style ? (0, g.K8)((0, D.toJS)(d.style)) : {},
                    A = d.titleStyle
                      ? (0, g.K8)((0, D.toJS)(d.titleStyle))
                      : {},
                    f = d.contentStyle
                      ? (0, g.K8)((0, D.toJS)(d.contentStyle))
                      : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === o
                          ? 'wide-screen-element-warp container-warp'
                          : 'mobile-screen-element-warp',
                      id: i,
                      style: h,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: A },
                      a.createElement(
                        S.Tooltip,
                        {
                          title: 'wideScreen' === o ? d.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: d.title },
                          d.title,
                          d.showKey &&
                            a.createElement(
                              'span',
                              null,
                              '（',
                              (0, c.truncate)(s || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === o &&
                        d.description &&
                        a.createElement(
                          S.Tooltip,
                          { title: d.description, placement: 'top' },
                          a.createElement(K.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    a.createElement(
                      'div',
                      { className: 'content-item', style: f },
                      E &&
                        a.createElement(
                          'div',
                          { className: 'warning-box code-area-item' },
                          a.createElement(
                            'div',
                            { className: 'warning-img' },
                            'X',
                          ),
                          a.createElement(
                            'div',
                            { className: 'warning-text' },
                            y,
                          ),
                        ),
                      a.createElement(T(), {
                        key: i + '-ace',
                        className: 'code-area-item',
                        value: C,
                        mode: 'html',
                        theme: 'monokai',
                        name: 'JS_CODE_EDIT',
                        fontSize: 14,
                        showPrintMargin: !0,
                        showGutter: !0,
                        highlightActiveLine: !0,
                        readOnly: F,
                        minLines: 5,
                        maxLines: 30,
                        width: '100%',
                        onChange: function (t) {
                          try {
                            (e.handleValueChange(t),
                              e.setState({ isShowWarn: !1 }));
                          } catch (u) {
                            (e.handleValueChange(t),
                              e.setState({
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
                      }),
                    ),
                  );
                }),
                t
              );
            })(a.PureComponent));
        (k({ type: 'text-editor', component: Be }),
          k({ type: 'color', component: be }),
          k({ type: 'json', component: xe }),
          k({ type: 'codearea', component: Oe.A }),
          k({ type: 'htmlarea', component: Ne }),
          __webpack_require__(5096),
          k({
            type: 'box-style',
            component: (function (e) {
              function t(t) {
                var u;
                return (
                  ((u = e.call(this, t) || this).layoutStyleObj = {
                    top: '',
                    right: '',
                    bottom: '',
                    left: '',
                    quantity: 'px',
                  }),
                  (u.initBoxStyle = function () {
                    var e = (u.props.jsonStore || {}).getJSONDataByKeyRoute,
                      t = u.props,
                      n = t.keyRoute,
                      a = t.targetJsonSchema,
                      o = e && n && e(n),
                      r = a.properties.unit,
                      l = o.quantity,
                      i = o.unit || r.default;
                    if (
                      ((u.layoutStyleObj = {
                        top: '',
                        right: '',
                        bottom: '',
                        left: '',
                        quantity: l,
                      }),
                      i)
                    ) {
                      var s = i.split(' ');
                      1 === s.length
                        ? s[0] && s[0].indexOf(l) >= 0
                          ? ((u.layoutStyleObj.top = s[0]),
                            (u.layoutStyleObj.right = s[0]),
                            (u.layoutStyleObj.bottom = s[0]),
                            (u.layoutStyleObj.left = s[0]))
                          : 'auto' === s[0]
                            ? ((u.layoutStyleObj.top = 'auto'),
                              (u.layoutStyleObj.right = 'auto'),
                              (u.layoutStyleObj.bottom = 'auto'),
                              (u.layoutStyleObj.left = 'auto'))
                            : ((u.layoutStyleObj.top = '' + s[0] + l),
                              (u.layoutStyleObj.right = '' + s[0] + l),
                              (u.layoutStyleObj.bottom = '' + s[0] + l),
                              (u.layoutStyleObj.left = '' + s[0] + l))
                        : ((u.layoutStyleObj.top = s[0]),
                          (u.layoutStyleObj.right = s[1]),
                          (u.layoutStyleObj.bottom = s[2] || s[0]),
                          (u.layoutStyleObj.left = s[3] || s[1]));
                    } else
                      0 === i
                        ? ((u.layoutStyleObj.top = '' + i + l),
                          (u.layoutStyleObj.right = '' + i + l),
                          (u.layoutStyleObj.bottom = '' + i + l),
                          (u.layoutStyleObj.left = '' + i + l))
                        : ((u.layoutStyleObj.top = 'auto'),
                          (u.layoutStyleObj.right = 'auto'),
                          (u.layoutStyleObj.bottom = 'auto'),
                          (u.layoutStyleObj.left = 'auto'));
                  }),
                  (u.setLayoutBoxStyle = function (e, t, n) {
                    t
                      ? u.linkLayoutBoxStyle(e)
                      : ((u.layoutStyleObj[n] =
                          'auto' === e
                            ? 'auto'
                            : e
                              ? '' + e + u.layoutStyleObj.quantity
                              : 0 === e || '0' === e
                                ? '0' + u.layoutStyleObj.quantity
                                : 'auto'),
                        u.updateBoxStyleState());
                  }),
                  (u.linkLayoutBoxStyle = function (e) {
                    var t;
                    ((t =
                      'auto' === e
                        ? 'auto'
                        : 0 === e
                          ? '0' + u.layoutStyleObj.quantity
                          : e
                            ? '' + e + u.layoutStyleObj.quantity
                            : 'auto'),
                      (u.layoutStyleObj.top = t),
                      (u.layoutStyleObj.right = t),
                      (u.layoutStyleObj.bottom = t),
                      (u.layoutStyleObj.left = t),
                      u.updateBoxStyleState());
                  }),
                  (u.getStyleValNum = function (e) {
                    if ('auto' === e) return '';
                    if (e === '0' + u.layoutStyleObj.quantity || '0' === e)
                      return 0;
                    if (e) {
                      var t = e.indexOf(u.layoutStyleObj.quantity);
                      return t > -1 ? parseInt(e.substring(0, t)) : parseInt(e);
                    }
                    return 0;
                  }),
                  (u.updateBoxStyleState = function () {
                    var e = u.props,
                      t = e.keyRoute,
                      n = (e.jsonStore || {}).updateFormValueData,
                      a = u.state.renderAction;
                    (n(
                      t ? t + '-unit' : 'unit',
                      u.layoutStyleObj.top +
                        ' ' +
                        u.layoutStyleObj.right +
                        ' ' +
                        u.layoutStyleObj.bottom +
                        ' ' +
                        u.layoutStyleObj.left,
                    ),
                      u.setState({ renderAction: !a }));
                  }),
                  (u.state = { layoutStyleLock: !1, renderAction: !1 }),
                  (u.updateBoxStyleState = u.updateBoxStyleState.bind(u)),
                  (u.initBoxStyle = u.initBoxStyle.bind(u)),
                  u
                );
              }
              n()(t, e);
              var u = t.prototype;
              return (
                (u.componentWillMount = function () {
                  this.initBoxStyle();
                }),
                (u.componentWillReceiveProps = function (e) {
                  this.initBoxStyle();
                }),
                (u.render = function () {
                  var e = this,
                    t = this.props,
                    u = t.nodeKey,
                    n = t.jsonKey,
                    o = t.targetJsonSchema,
                    r = this.props,
                    l = r.schemaStore,
                    i = (r.jsonStore, (l || {}).pageScreen),
                    s = this.state,
                    p = s.renderAction,
                    d = s.layoutStyleLock,
                    m =
                      (o.readOnly,
                      o.style ? (0, g.K8)((0, D.toJS)(o.style)) : {}),
                    E = o.titleStyle
                      ? (0, g.K8)((0, D.toJS)(o.titleStyle))
                      : {},
                    y = o.contentStyle
                      ? (0, g.K8)((0, D.toJS)(o.contentStyle))
                      : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        ('wideScreen' === i
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp') +
                        ' ' +
                        (p ? 'render-mark' : ''),
                      id: u,
                      style: m,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: E },
                      a.createElement(
                        S.Tooltip,
                        {
                          title: 'wideScreen' === i ? o.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: o.title },
                          o.title,
                          o.showKey &&
                            a.createElement(
                              'span',
                              null,
                              '（',
                              (0, c.truncate)(n || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === i &&
                        o.description &&
                        a.createElement(
                          S.Tooltip,
                          { title: o.description, placement: 'top' },
                          a.createElement(K.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    a.createElement(
                      'div',
                      {
                        className: 'content-item layout-box-style-container',
                        style: y,
                      },
                      a.createElement(
                        'div',
                        { className: 'center-box' },
                        a.createElement(
                          S.Tooltip,
                          {
                            placement: 'top',
                            title: d ? '点击解锁联动' : '点击联动',
                          },
                          a.createElement('div', {
                            className: d ? 'lock-icon' : 'lock-icon unlock',
                            onClick: function (t) {
                              e.setState({ layoutStyleLock: !d });
                            },
                          }),
                        ),
                      ),
                      a.createElement(S.InputNumber, {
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
                          var u = t.target.value;
                          e.setLayoutBoxStyle(u, d, 'top');
                        },
                        onBlur: function (t) {
                          var u = t.target.value;
                          e.setLayoutBoxStyle(u, d, 'top');
                        },
                      }),
                      a.createElement(S.InputNumber, {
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
                          var u = t.target.value;
                          e.setLayoutBoxStyle(u, d, 'right');
                        },
                        onBlur: function (t) {
                          var u = t.target.value;
                          e.setLayoutBoxStyle(u, d, 'right');
                        },
                      }),
                      a.createElement(S.InputNumber, {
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
                          var u = t.target.value;
                          e.setLayoutBoxStyle(u, d, 'bottom');
                        },
                        onBlur: function (t) {
                          var u = t.target.value;
                          e.setLayoutBoxStyle(u, d, 'bottom');
                        },
                      }),
                      a.createElement(S.InputNumber, {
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
                          var u = t.target.value;
                          e.setLayoutBoxStyle(u, d, 'left');
                        },
                        onBlur: function (t) {
                          var u = t.target.value;
                          e.setLayoutBoxStyle(u, d, 'left');
                        },
                      }),
                    ),
                  );
                }),
                t
              );
            })(a.PureComponent),
          }),
          __webpack_require__(8678),
          k({
            type: 'dynamic-data',
            component: (function (e) {
              function t(t) {
                var u;
                return (
                  ((u = e.call(this, t) || this).handleValueChange = function (
                    e,
                    t,
                  ) {
                    (0, (u.props.jsonStore || {}).updateFormValueData)(e, t);
                  }),
                  (u.switchFilterBtn = function () {
                    var e = u.state.isShowFilter;
                    u.setState({ isShowFilter: !e });
                  }),
                  (u.tabChange = function (e) {
                    var t = u.props,
                      n = t.keyRoute,
                      a = (t.jsonStore || {}).triggerChangeAction;
                    (u.handleValueChange(n + '-type', e),
                      setTimeout(function () {
                        a();
                      }, 100));
                  }),
                  (u.handleApiConfigChange = function (e) {
                    var t = u.props,
                      n = t.keyRoute,
                      a = (t.jsonStore || {}).triggerChangeAction;
                    (u.handleValueChange(n + '-config', e),
                      setTimeout(function () {
                        a();
                      }, 100));
                  }),
                  (u.state = { isShowFilter: !1 }),
                  (u.switchFilterBtn = u.switchFilterBtn.bind(u)),
                  u
                );
              }
              n()(t, e);
              var u = t.prototype;
              return (
                (u.componentWillMount = function () {
                  L.x.call(this);
                }),
                (u.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (u.render = function () {
                  var e = this,
                    t = this.props,
                    u = t.schemaStore,
                    n = t.jsonStore,
                    o = (u || {}).pageScreen,
                    r = n || {},
                    l = r.getJSONDataByKeyRoute,
                    i = r.triggerChange,
                    s = this.props,
                    p = s.keyRoute,
                    d = s.jsonKey,
                    m = s.nodeKey,
                    E = s.indexRoute,
                    y = s.targetJsonSchema,
                    F = s.renderChild,
                    C = this.state.isShowFilter,
                    h = y.type,
                    A = l(p) || {},
                    f = y.properties.type || {},
                    v = A.type || f.default,
                    B = (A.config, y.properties.data || {}),
                    _ = y.properties.config || {},
                    b = y.style ? (0, g.K8)((0, D.toJS)(y.style)) : {},
                    w = y.titleStyle
                      ? (0, g.K8)((0, D.toJS)(y.titleStyle))
                      : {},
                    x = y.contentStyle
                      ? (0, g.K8)((0, D.toJS)(y.contentStyle))
                      : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'mobile-screen-element-warp dynamic-data-schema',
                      key: m + '-' + i,
                      id: m,
                      style: b,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: w },
                      a.createElement(
                        S.Tooltip,
                        {
                          title: 'wideScreen' === o ? y.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: y.title },
                          y.title,
                          y.showKey &&
                            a.createElement(
                              'span',
                              null,
                              '（',
                              (0, c.truncate)(d || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === o &&
                        y.description &&
                        a.createElement(
                          S.Tooltip,
                          { title: y.description, placement: 'top' },
                          a.createElement(K.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    a.createElement(
                      'div',
                      { className: 'content-item', style: x },
                      a.createElement(
                        'div',
                        { className: 'dynamic-data-tab-radio-box' },
                        a.createElement(
                          'div',
                          { className: 'dynamic-data-tab-radio' },
                          a.createElement(
                            'div',
                            {
                              className:
                                'tab-radio ' +
                                ('local' === v ? 'tab-radio-active' : ''),
                              onClick: function (t) {
                                e.tabChange('local');
                              },
                            },
                            '本地数据',
                          ),
                          a.createElement(
                            'div',
                            {
                              className:
                                'tab-radio ' +
                                ('remote' === v ? 'tab-radio-active' : ''),
                              onClick: function (t) {
                                e.tabChange('remote');
                              },
                            },
                            '接口数据',
                          ),
                        ),
                      ),
                      a.createElement(
                        'div',
                        {
                          className:
                            'dynamic-dat-tabPane ' +
                            ('local' === v ? 'dynamic-dat-tabPane-active' : ''),
                        },
                        a.createElement(
                          'div',
                          { className: 'json-form-box' },
                          a.createElement(
                            S.Tooltip,
                            {
                              title: C
                                ? '点击隐藏数据过滤器'
                                : '点击显示数据过滤器',
                              placement: 'top',
                            },
                            a.createElement(K.FilterOutlined, {
                              className: 'filter-btn',
                              onClick: this.switchFilterBtn,
                            }),
                          ),
                          F({
                            rendererType: 'json',
                            parentType: h,
                            jsonKey: 'data',
                            indexRoute: E ? E + '-2' : '2',
                            keyRoute: p ? p + '-data' : 'data',
                            nodeKey: m + '-data',
                            targetJsonSchema: B,
                          }),
                          a.createElement(
                            'div',
                            { className: 'filter-func-box' },
                            C &&
                              F({
                                rendererType: 'codearea',
                                isIgnoreWarn: !0,
                                parentType: h,
                                jsonKey: 'localFilter',
                                indexRoute: E ? E + '-3' : '3',
                                keyRoute: p
                                  ? p + '-localFilter'
                                  : 'localFilter',
                                nodeKey: m + '-localFilter',
                                targetJsonSchema: y.properties.localFilter,
                              }),
                          ),
                        ),
                      ),
                      a.createElement(
                        'div',
                        {
                          className:
                            'dynamic-dat-tabPane ' +
                            ('remote' === v
                              ? 'dynamic-dat-tabPane-active'
                              : ''),
                        },
                        a.createElement(
                          'div',
                          { className: 'json-form-box' },
                          F({
                            rendererType: 'api',
                            parentType: h,
                            jsonKey: 'config',
                            indexRoute: E ? E + '-1' : '1',
                            keyRoute: p ? p + '-config' : 'config',
                            nodeKey: m + '-config',
                            targetJsonSchema: _,
                            onChange: this.handleApiConfigChange,
                          }),
                        ),
                      ),
                    ),
                  );
                }),
                t
              );
            })(a.PureComponent),
          }),
          k({
            type: 'event',
            component: (function (e) {
              function t(t) {
                var u;
                return (
                  ((u = e.call(this, t) || this).state = {
                    jsonView: !1,
                    isClosed: !1,
                  }),
                  u
                );
              }
              n()(t, e);
              var u = t.prototype;
              return (
                (u.componentWillMount = function () {
                  L.x.call(this);
                }),
                (u.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (u.render = function () {
                  var e,
                    t = this,
                    u = this.props,
                    n = u.schemaStore,
                    o = u.jsonStore,
                    r = (n || {}).pageScreen,
                    l = this.props,
                    i = l.keyRoute,
                    s = l.jsonKey,
                    p = l.nodeKey,
                    d = l.indexRoute,
                    m = l.targetJsonSchema,
                    E = l.renderChild,
                    y = m.type,
                    F = this.state,
                    C = F.jsonView,
                    h = F.isClosed,
                    A = m.properties.type || {},
                    f = m.properties.register || {},
                    v = m.properties.actionFunc || {},
                    B = m.properties.trigger || {},
                    _ = m.properties.eventData || {},
                    b = A.default,
                    w = null === (e = m.showCodeViewBtn) || void 0 === e || e,
                    x = m.style ? (0, g.K8)((0, D.toJS)(m.style)) : {},
                    O = m.titleStyle
                      ? (0, g.K8)((0, D.toJS)(m.titleStyle))
                      : {},
                    N = m.contentStyle
                      ? (0, g.K8)((0, D.toJS)(m.contentStyle))
                      : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === r
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: p,
                      style: x,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: O },
                      a.createElement(
                        S.Tooltip,
                        {
                          title: 'wideScreen' === r ? m.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: m.title },
                          m.title,
                          m.showKey &&
                            a.createElement(
                              'span',
                              null,
                              '（',
                              (0, c.truncate)(s || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === r &&
                        m.description &&
                        a.createElement(
                          S.Tooltip,
                          { title: m.description, placement: 'top' },
                          a.createElement(K.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    a.createElement(
                      'div',
                      {
                        className: 'element-title-card-warp content-item',
                        style: N,
                      },
                      a.createElement(
                        'div',
                        {
                          className: 'element-title',
                          onClick: function (e) {
                            (t.setState({ isClosed: !h }),
                              e.preventDefault(),
                              e.stopPropagation());
                          },
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text' },
                          '事件配置',
                        ),
                        h
                          ? a.createElement(K.RightOutlined, {
                              className: 'close-operate-btn',
                            })
                          : a.createElement(K.DownOutlined, {
                              className: 'close-operate-btn',
                            }),
                        w &&
                          a.createElement(
                            'div',
                            {
                              className: 'display-source-btn',
                              onClick: function (e) {
                                (t.setState({ jsonView: !C }),
                                  e.preventDefault(),
                                  e.stopPropagation());
                              },
                            },
                            a.createElement(
                              S.Tooltip,
                              { title: C ? '关闭源码模式' : '开启源码模式' },
                              a.createElement(Y, {
                                className: C ? 'info-icon active' : 'info-icon',
                              }),
                            ),
                          ),
                      ),
                      a.createElement(
                        'div',
                        {
                          className:
                            'content-item object-content ' +
                            (C ? 'json-view-array' : '') +
                            ' ' +
                            (h ? 'closed' : ''),
                        },
                        !C &&
                          'on' === b &&
                          a.createElement(
                            a.Fragment,
                            null,
                            f &&
                              E({
                                rendererType: 'input',
                                parentType: y,
                                jsonKey: 'register',
                                indexRoute: d ? d + '-1' : '1',
                                keyRoute: i ? i + '-register' : 'register',
                                nodeKey: p + '-register',
                                targetJsonSchema: f,
                              }),
                            v &&
                              E({
                                rendererType: 'codearea',
                                parentType: y,
                                jsonKey: 'actionFunc',
                                indexRoute: d ? d + '-2' : '2',
                                keyRoute: i ? i + '-actionFunc' : 'actionFunc',
                                nodeKey: p + '-actionFunc',
                                targetJsonSchema: v,
                              }),
                          ),
                        !C &&
                          'emit' === b &&
                          a.createElement(
                            a.Fragment,
                            null,
                            B &&
                              E({
                                rendererType: 'input',
                                parentType: y,
                                jsonKey: 'trigger',
                                indexRoute: d ? d + '-1' : '1',
                                keyRoute: i ? i + '-trigger' : 'trigger',
                                nodeKey: p + '-trigger',
                                targetJsonSchema: B,
                              }),
                            _ &&
                              E({
                                rendererType: 'json',
                                parentType: y,
                                jsonKey: 'eventData',
                                indexRoute: d ? d + '-2' : '2',
                                keyRoute: i ? i + '-eventData' : 'eventData',
                                nodeKey: p + '-eventData',
                                targetJsonSchema: _,
                              }),
                          ),
                        C &&
                          a.createElement(q, {
                            kind: 'object',
                            jsonData: o.getJSONDataByKeyRoute(i),
                            readOnly: m.readOnly,
                            onChange: function (e) {
                              return i
                                ? o.updateFormValueData(i, e)
                                : o.jsonChange(e);
                            },
                            maxLines: 33,
                          }),
                      ),
                    ),
                  );
                }),
                t
              );
            })(a.PureComponent),
          }),
          __webpack_require__(5584),
          k({
            type: 'datasource',
            component: (function (e) {
              function t(t) {
                var u;
                return (
                  ((u = e.call(this, t) || this).switchFilterBtn = function () {
                    var e = u.state.isShowFilter;
                    u.setState({ isShowFilter: !e });
                  }),
                  (u.state = { isShowFilter: !1, jsonView: !1, isClosed: !1 }),
                  (u.switchFilterBtn = u.switchFilterBtn.bind(u)),
                  u
                );
              }
              n()(t, e);
              var u = t.prototype;
              return (
                (u.componentWillMount = function () {
                  L.x.call(this);
                }),
                (u.componentWillReceiveProps = function (e) {
                  e.keyRoute !== this.props.keyRoute &&
                    L.x.call(this, e.keyRoute);
                }),
                (u.render = function () {
                  var e,
                    t = this,
                    u = this.props,
                    n = u.schemaStore,
                    o = u.jsonStore,
                    r = u.renderChild,
                    l = (n || {}).pageScreen,
                    i = this.props,
                    s = i.keyRoute,
                    p = i.jsonKey,
                    d = i.nodeKey,
                    m = i.indexRoute,
                    E = i.targetJsonSchema,
                    y = this.state,
                    F = y.jsonView,
                    C = y.isClosed,
                    h = y.isShowFilter,
                    A = E.type,
                    f = (E.readOnly, E.properties.type || {}),
                    v = E.properties.data || {},
                    B = E.properties.filter || {},
                    _ = f.default,
                    b = null === (e = E.showCodeViewBtn) || void 0 === e || e,
                    w = E.style ? (0, g.K8)((0, D.toJS)(E.style)) : {},
                    x = E.titleStyle
                      ? (0, g.K8)((0, D.toJS)(E.titleStyle))
                      : {},
                    O = E.contentStyle
                      ? (0, g.K8)((0, D.toJS)(E.contentStyle))
                      : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === l
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: d,
                      style: w,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: x },
                      a.createElement(
                        S.Tooltip,
                        {
                          title: 'wideScreen' === l ? E.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: E.title },
                          E.title,
                          E.showKey &&
                            a.createElement(
                              'span',
                              null,
                              '（',
                              (0, c.truncate)(p || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === l &&
                        E.description &&
                        a.createElement(
                          S.Tooltip,
                          { title: E.description, placement: 'top' },
                          a.createElement(K.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    a.createElement(
                      'div',
                      {
                        className: 'element-title-card-warp content-item',
                        style: O,
                      },
                      a.createElement(
                        'div',
                        {
                          className: 'element-title',
                          onClick: function (e) {
                            (t.setState({ isClosed: !C }),
                              e.preventDefault(),
                              e.stopPropagation());
                          },
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text' },
                          '数据源配置',
                        ),
                        C
                          ? a.createElement(K.RightOutlined, {
                              className: 'close-operate-btn',
                            })
                          : a.createElement(K.DownOutlined, {
                              className: 'close-operate-btn',
                            }),
                        b &&
                          a.createElement(
                            'div',
                            {
                              className: 'display-source-btn',
                              onClick: function (e) {
                                (t.setState({ jsonView: !F }),
                                  e.preventDefault(),
                                  e.stopPropagation());
                              },
                            },
                            a.createElement(
                              S.Tooltip,
                              { title: F ? '关闭源码模式' : '开启源码模式' },
                              a.createElement(Y, {
                                className: F ? 'info-icon active' : 'info-icon',
                              }),
                            ),
                          ),
                      ),
                      a.createElement(
                        'div',
                        {
                          className:
                            'content-item object-content ' +
                            (F ? 'json-view-array' : '') +
                            ' ' +
                            (C ? 'closed' : ''),
                        },
                        !F &&
                          'local' === _ &&
                          a.createElement(
                            a.Fragment,
                            null,
                            a.createElement(
                              'div',
                              { className: 'ace-editor-box code-area-item' },
                              a.createElement(
                                S.Tooltip,
                                {
                                  title: h
                                    ? '点击隐藏数据过滤器'
                                    : '点击显示数据过滤器',
                                  placement: 'top',
                                },
                                a.createElement(K.FilterOutlined, {
                                  className: 'filter-btn',
                                  onClick: this.switchFilterBtn,
                                }),
                              ),
                              r({
                                rendererType: 'json',
                                parentType: A,
                                jsonKey: 'data',
                                indexRoute: m ? m + '-1' : '1',
                                keyRoute: s ? s + '-data' : 'data',
                                nodeKey: d + '-data',
                                targetJsonSchema: v,
                                key: d + '-data',
                              }),
                            ),
                            h &&
                              r({
                                rendererType: 'codearea',
                                parentType: A,
                                jsonKey: 'filter',
                                indexRoute: m ? m + '-2' : '2',
                                keyRoute: s ? s + '-filter' : 'filter',
                                nodeKey: d + '-filter',
                                targetJsonSchema: B,
                              }),
                          ),
                        !F &&
                          'remote' === _ &&
                          a.createElement(
                            a.Fragment,
                            null,
                            a.createElement(
                              'div',
                              { className: 'url-editor-box' },
                              r({
                                rendererType: 'url',
                                parentType: A,
                                jsonKey: 'data',
                                indexRoute: m ? m + '-1' : '1',
                                keyRoute: s ? s + '-data' : 'data',
                                nodeKey: d + '-data',
                                targetJsonSchema: v,
                              }),
                              a.createElement(
                                S.Tooltip,
                                {
                                  title: '点击设置数据过滤器',
                                  placement: 'top',
                                },
                                a.createElement(K.FilterOutlined, {
                                  className: 'filter-url-btn',
                                  onClick: this.switchFilterBtn,
                                }),
                              ),
                            ),
                            h &&
                              r({
                                rendererType: 'codearea',
                                parentType: A,
                                jsonKey: 'filter',
                                indexRoute: m ? m + '-2' : '2',
                                keyRoute: s ? s + '-filter' : 'filter',
                                nodeKey: d + '-filter',
                                targetJsonSchema: B,
                              }),
                          ),
                        F &&
                          a.createElement(q, {
                            kind: 'object',
                            jsonData: o.getJSONDataByKeyRoute(s),
                            readOnly: E.readOnly,
                            onChange: function (e) {
                              return s
                                ? o.updateFormValueData(s, e)
                                : o.jsonChange(e);
                            },
                            maxLines: 33,
                          }),
                      ),
                    ),
                  );
                }),
                t
              );
            })(a.PureComponent),
          }));
        var ke = (0, i.observer)(function (e) {
          var u = e.schemaStore,
            n = e.jsonStore,
            a = e.nodeKey,
            r = e.keyRoute,
            l = e.targetJsonSchema,
            i = e.rendererType;
          if (!l) return null;
          var s,
            D = l.onShow,
            p = l.typeOn;
          if (!1 === D || 'false' === D) return null;
          var d = function (e) {
            if (!s) {
              var t,
                u = null == n ? void 0 : n.readField,
                a = r && (0, c.getParentKeyRoute)(r),
                o = u ? u('') : null == n ? void 0 : n.JSONEditorObj,
                l = a
                  ? null ===
                      (t =
                        u || (null == n ? void 0 : n.getJSONDataByKeyRoute)) ||
                    void 0 === t
                    ? void 0
                    : t(a)
                  : void 0;
              s = (function (e, t) {
                if ('undefined' == typeof Proxy)
                  return Object.assign(
                    {},
                    (0, c.objClone)(e),
                    (0, c.objClone)(t),
                  );
                var u = {},
                  n = function (u) {
                    return b(t, u) ? t : e;
                  },
                  a = function (e) {
                    return (
                      !b(u, e) &&
                        b(n(e), e) &&
                        Object.defineProperty(u, e, {
                          configurable: !0,
                          enumerable: !0,
                          writable: !0,
                          value: (0, c.objClone)(n(e)[e]),
                        }),
                      Reflect.get(u, e)
                    );
                  };
                return new Proxy(u, {
                  get: function (e, t) {
                    return a(t);
                  },
                  has: function (n, a) {
                    return Reflect.has(u, a) || b(t, a) || b(e, a);
                  },
                  ownKeys: function () {
                    return Array.from(
                      new Set(
                        [].concat(
                          Object.keys(e || {}).slice(),
                          Object.keys(t || {}).slice(),
                          Reflect.ownKeys(u),
                        ),
                      ),
                    );
                  },
                  getOwnPropertyDescriptor: function (e, t) {
                    return (a(t), Reflect.getOwnPropertyDescriptor(u, t));
                  },
                });
              })(o, l);
            }
            return (0, w.p)(e, s);
          };
          if ((0, c.isString)(D) && D && !d(D)) return null;
          var m = i || (p ? d(p) : l.type),
            E = a,
            y = t()({}, e, {
              nodeKey: E,
              key: E,
              renderChild: function (e) {
                return je(t()({}, e, { schemaStore: u, jsonStore: n }));
              },
            }),
            F = O[m] || oe;
          return o().createElement(F, t()({}, y));
        });
        function je(e) {
          return o().createElement(ke, t()({ key: e.nodeKey }, e));
        }
        __webpack_require__(8104);
        var Re = S.Collapse.Panel,
          Ke = S.Tabs.TabPane,
          Je = (function (e) {
            function t(t) {
              var u, n;
              (((n = e.call(this, t) || this).catchViewStyle = function (e) {
                switch (e) {
                  case 'fold':
                  default:
                    return 'fold';
                  case 'tabs':
                    return 'tabs';
                }
              }),
                (n.renderHeader = function (e) {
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
              var a = n.props.schemaStore || {},
                o = a.initJSONSchemaData,
                r = a.setPageScreen,
                l = n.props.jsonStore || {},
                i = l.initJSONData,
                s = l.initOnChange,
                D = l.setOptions,
                p = l.initEditorKey;
              return (
                t.schemaData
                  ? (o(t.schemaData), i(t.jsonData))
                  : t.jsonData &&
                    (o((0, c.json2schema)(t.jsonData)), i(t.jsonData)),
                null !== (u = t.options) &&
                  void 0 !== u &&
                  u.wideScreen &&
                  r(t.options.wideScreen),
                t.onChange && s(t.onChange),
                t.options && D(t.options),
                p(t.editorKey),
                n
              );
            }
            n()(t, e);
            var u = t.prototype;
            return (
              (u.componentWillUnmount = function () {
                (0, J.OY)();
              }),
              (u.componentWillReceiveProps = function (e) {
                var t,
                  u,
                  n = this.props.schemaStore || {},
                  a = n.JSONSchemaChange,
                  o = n.setPageScreen,
                  r = this.props.jsonStore,
                  l = r.initJSONData,
                  i = r.initOnChange,
                  s = r.setOptions;
                e.onChange !== this.props.onChange && i(e.onChange);
                var D,
                  p = e.jsonData !== this.props.jsonData,
                  m = !d()(e.schemaData, this.props.schemaData),
                  E = e.schemaData;
                (E ||
                  null == e.jsonData ||
                  (!p && !m) ||
                  ((E = (0, c.json2schema)(e.jsonData)),
                  (m = m || !d()(E, (0, c.json2schema)(this.props.jsonData)))),
                  m ? (p ? a(E, e.jsonData) : a(E)) : p && l(e.jsonData),
                  (null === (t = e.options) || void 0 === t
                    ? void 0
                    : t.wideScreen) !==
                    (null === (u = this.props.options) || void 0 === u
                      ? void 0
                      : u.wideScreen) &&
                    o(
                      null === (D = e.options) || void 0 === D
                        ? void 0
                        : D.wideScreen,
                    ),
                  d()(e.options, this.props.options) || s(e.options));
              }),
              (u.render = function () {
                var e = this,
                  t = this.props,
                  u = t.schemaStore,
                  n = t.jsonStore,
                  o = t.options,
                  r = void 0 === o ? {} : o,
                  l = r.jsonView,
                  i = r.jsonViewReadOnly,
                  s = r.tabPosition,
                  D = r.tabType,
                  p = r.viewStyle,
                  d = (u || {}).jsonSchema,
                  m = (n || {}).jsonChange,
                  E = this.catchViewStyle(p),
                  y = (0, c.isEmptySchema)(d),
                  F = (0, c.isStructuredSchema)(d);
                return a.createElement(
                  'div',
                  { className: 'json-editor-container' },
                  y &&
                    a.createElement(
                      'p',
                      { className: 'json-editor-empty' },
                      '当前jsonSchema没有数据内容',
                    ),
                  !y &&
                    !l &&
                    a.createElement(
                      a.Fragment,
                      null,
                      F &&
                        a.createElement(
                          a.Fragment,
                          null,
                          'fold' === E &&
                            a.createElement(
                              S.Collapse,
                              {
                                defaultActiveKey: d.propertyOrder,
                                expandIconPosition: 'right',
                                bordered: !1,
                              },
                              d.propertyOrder.map(function (t, o) {
                                var r = o,
                                  l = t,
                                  i = t,
                                  s = d.properties[i],
                                  D = s.type,
                                  c = D + '-' + i;
                                return s.propertyOrder &&
                                  s.propertyOrder.length > 0
                                  ? a.createElement(
                                      Re,
                                      {
                                        header: s.title || e.renderHeader(D),
                                        key: t,
                                      },
                                      je({
                                        parentType: D,
                                        jsonKey: i,
                                        indexRoute: r,
                                        keyRoute: l,
                                        nodeKey: c,
                                        targetJsonSchema: s,
                                        wrapWithPanel: !1,
                                        schemaStore: u,
                                        jsonStore: n,
                                      }),
                                    )
                                  : '';
                              }),
                            ),
                          'tabs' === E &&
                            a.createElement(
                              S.Tabs,
                              {
                                className: 'tabs-schema-box',
                                defaultActiveKey: d.propertyOrder[0],
                                centered: !0,
                                hideAdd: !0,
                                tabPosition: null != s ? s : 'center',
                                type: null != D ? D : 'line',
                              },
                              d.propertyOrder.map(function (t, o) {
                                var r = o,
                                  l = t,
                                  i = t,
                                  s = d.properties[i],
                                  D = s.type,
                                  c = D + '-' + i;
                                return s.propertyOrder &&
                                  s.propertyOrder.length > 0
                                  ? a.createElement(
                                      Ke,
                                      {
                                        tab: s.title || e.renderHeader(D),
                                        key: t,
                                        closable: !1,
                                        className: 'tabs-schema-item',
                                      },
                                      je({
                                        parentType: D,
                                        jsonKey: i,
                                        indexRoute: r,
                                        keyRoute: l,
                                        nodeKey: c,
                                        targetJsonSchema: s,
                                        wrapWithPanel: !1,
                                        schemaStore: u,
                                        jsonStore: n,
                                      }),
                                    )
                                  : '';
                              }),
                            ),
                        ),
                      !F &&
                        a.createElement(
                          a.Fragment,
                          null,
                          je({
                            parentType: '',
                            jsonKey: '',
                            indexRoute: '',
                            keyRoute: '',
                            nodeKey: '',
                            targetJsonSchema: d,
                            schemaStore: u,
                            jsonStore: n,
                          }),
                        ),
                    ),
                  !y &&
                    l &&
                    a.createElement(q, {
                      root: !0,
                      kind: 'object',
                      jsonData: null == n ? void 0 : n.JSONEditorObj,
                      readOnly: null == i || i,
                      onChange: m,
                      maxLines: 30,
                    }),
                );
              }),
              t
            );
          })(a.PureComponent),
          Pe = (0, i.inject)(function (e) {
            return {
              schemaStore: e.JSONSchemaStore,
              jsonStore: e.JSONEditorStore,
            };
          })((0, i.observer)(Je));
        function Te(e, t) {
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
        function Me(e) {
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
              if (O[e])
                console.warn(
                  '[json-editor]：预注册渲染器失败，当前存在重名渲染器（' +
                    e +
                    '）。',
                );
              else {
                var t,
                  u =
                    null === (t = window.JSONEditorCustomRenderers) ||
                    void 0 === t
                      ? void 0
                      : t[e];
                u && k({ type: e, component: u });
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
                if (O[t])
                  console.warn(
                    '[json-editor]: 动态注册渲染器失败，当前存在重名渲染器（' +
                      t +
                      '）。',
                  );
                else {
                  console.info('[json-editor]: 响应动态注册渲染器事件：', t);
                  var u = Me(t);
                  u && k({ type: t, component: u });
                }
              }
            },
            !1,
          ));
        var Ve = (function (e) {
          function u(t) {
            var u;
            return (
              ((u = e.call(this, t) || this).state = {
                editorKey: t.editorKey,
                rootJSONStore: new _(),
              }),
              u
            );
          }
          return (
            n()(u, e),
            (u.getDerivedStateFromProps = function (e, t) {
              return e.editorKey === t.editorKey
                ? null
                : { editorKey: e.editorKey, rootJSONStore: new _() };
            }),
            (u.prototype.render = function () {
              var e = this.props.element,
                u = this.state.rootJSONStore,
                n = a.createElement(
                  i.Provider,
                  {
                    key: this.props.editorKey,
                    JSONSchemaStore: u.JSONSchemaStore,
                    JSONEditorStore: u.JSONEditorStore,
                  },
                  a.createElement(Pe, t()({}, this.props)),
                );
              return e ? (l().render(n, e), '') : n;
            }),
            u
          );
        })(a.PureComponent);
      })(),
      __webpack_exports__
    );
  })();
});
