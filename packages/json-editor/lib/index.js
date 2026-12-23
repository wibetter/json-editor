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
    var u = {
        8359: function (u, e, t) {
          'use strict';
          (t.r(e),
            t.d(e, {
              default: function () {
                return a;
              },
            }));
          var n = t(2015),
            D = require('react-color');
          function r(u) {
            var e = u.rgb;
            return 'rgba(' + e.r + ',' + e.g + ',' + e.b + ',' + e.a + ')';
          }
          function a(u) {
            var e = u.color,
              t = u.onChange,
              a = u.onComplete;
            return n.createElement(D.SketchPicker, {
              color: e || '#fff',
              width: '100%',
              styles: {
                default: { picker: { padding: 0, boxShadow: 'none' } },
              },
              presetColors: [],
              onChange: function (u) {
                return t(r(u));
              },
              onChangeComplete: function (u) {
                return a(r(u));
              },
            });
          }
        },
        1001: function () {},
        641: function () {},
        2961: function () {},
        7288: function () {},
        3848: function () {},
        6628: function () {},
        2995: function () {},
        7293: function () {},
        9695: function () {},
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
        8419: function () {},
        3558: function () {},
        2670: function () {},
        3628: function () {},
        342: function (u, e, t) {
          var n = t(1001);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[u.id, n, '']]),
            n.locals && (u.exports = n.locals),
            (0, t(611).A)('6d46b345', n, !1, { sourceMap: !1 }));
        },
        8104: function (u, e, t) {
          var n = t(641);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[u.id, n, '']]),
            n.locals && (u.exports = n.locals),
            (0, t(611).A)('1fb1d0ec', n, !1, { sourceMap: !1 }));
        },
        5040: function (u, e, t) {
          var n = t(2961);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[u.id, n, '']]),
            n.locals && (u.exports = n.locals),
            (0, t(611).A)('5c4a563c', n, !1, { sourceMap: !1 }));
        },
        3659: function (u, e, t) {
          var n = t(7288);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[u.id, n, '']]),
            n.locals && (u.exports = n.locals),
            (0, t(611).A)('fe141aba', n, !1, { sourceMap: !1 }));
        },
        2577: function (u, e, t) {
          var n = t(3848);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[u.id, n, '']]),
            n.locals && (u.exports = n.locals),
            (0, t(611).A)('036c78c1', n, !1, { sourceMap: !1 }));
        },
        2565: function (u, e, t) {
          var n = t(6628);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[u.id, n, '']]),
            n.locals && (u.exports = n.locals),
            (0, t(611).A)('b6ae8ca2', n, !1, { sourceMap: !1 }));
        },
        6020: function (u, e, t) {
          var n = t(2995);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[u.id, n, '']]),
            n.locals && (u.exports = n.locals),
            (0, t(611).A)('ef016190', n, !1, { sourceMap: !1 }));
        },
        646: function (u, e, t) {
          var n = t(7293);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[u.id, n, '']]),
            n.locals && (u.exports = n.locals),
            (0, t(611).A)('6cbc2186', n, !1, { sourceMap: !1 }));
        },
        3350: function (u, e, t) {
          var n = t(9695);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[u.id, n, '']]),
            n.locals && (u.exports = n.locals),
            (0, t(611).A)('a5e8227c', n, !1, { sourceMap: !1 }));
        },
        2448: function (u, e, t) {
          var n = t(6281);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[u.id, n, '']]),
            n.locals && (u.exports = n.locals),
            (0, t(611).A)('430f988c', n, !1, { sourceMap: !1 }));
        },
        5744: function (u, e, t) {
          var n = t(6273);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[u.id, n, '']]),
            n.locals && (u.exports = n.locals),
            (0, t(611).A)('3dd590ee', n, !1, { sourceMap: !1 }));
        },
        4410: function (u, e, t) {
          var n = t(3997);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[u.id, n, '']]),
            n.locals && (u.exports = n.locals),
            (0, t(611).A)('220f768b', n, !1, { sourceMap: !1 }));
        },
        1417: function (u, e, t) {
          var n = t(6088);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[u.id, n, '']]),
            n.locals && (u.exports = n.locals),
            (0, t(611).A)('e4d608f2', n, !1, { sourceMap: !1 }));
        },
        800: function (u, e, t) {
          var n = t(4461);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[u.id, n, '']]),
            n.locals && (u.exports = n.locals),
            (0, t(611).A)('62f77730', n, !1, { sourceMap: !1 }));
        },
        3431: function (u, e, t) {
          var n = t(5262);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[u.id, n, '']]),
            n.locals && (u.exports = n.locals),
            (0, t(611).A)('7e87eb55', n, !1, { sourceMap: !1 }));
        },
        3014: function (u, e, t) {
          var n = t(4163);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[u.id, n, '']]),
            n.locals && (u.exports = n.locals),
            (0, t(611).A)('2cbf0410', n, !1, { sourceMap: !1 }));
        },
        2153: function (u, e, t) {
          var n = t(414);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[u.id, n, '']]),
            n.locals && (u.exports = n.locals),
            (0, t(611).A)('46adb657', n, !1, { sourceMap: !1 }));
        },
        7251: function (u, e, t) {
          var n = t(7208);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[u.id, n, '']]),
            n.locals && (u.exports = n.locals),
            (0, t(611).A)('5ef18499', n, !1, { sourceMap: !1 }));
        },
        6689: function (u, e, t) {
          var n = t(6118);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[u.id, n, '']]),
            n.locals && (u.exports = n.locals),
            (0, t(611).A)('7bdaba31', n, !1, { sourceMap: !1 }));
        },
        978: function (u, e, t) {
          var n = t(5745);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[u.id, n, '']]),
            n.locals && (u.exports = n.locals),
            (0, t(611).A)('cf5865f0', n, !1, { sourceMap: !1 }));
        },
        5654: function (u, e, t) {
          var n = t(1485);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[u.id, n, '']]),
            n.locals && (u.exports = n.locals),
            (0, t(611).A)('0d61c736', n, !1, { sourceMap: !1 }));
        },
        1369: function (u, e, t) {
          var n = t(7530);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[u.id, n, '']]),
            n.locals && (u.exports = n.locals),
            (0, t(611).A)('fd34e4fe', n, !1, { sourceMap: !1 }));
        },
        7976: function (u, e, t) {
          var n = t(8419);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[u.id, n, '']]),
            n.locals && (u.exports = n.locals),
            (0, t(611).A)('2ade5fea', n, !1, { sourceMap: !1 }));
        },
        1621: function (u, e, t) {
          var n = t(3558);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[u.id, n, '']]),
            n.locals && (u.exports = n.locals),
            (0, t(611).A)('cfeccdde', n, !1, { sourceMap: !1 }));
        },
        8849: function (u, e, t) {
          var n = t(2670);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[u.id, n, '']]),
            n.locals && (u.exports = n.locals),
            (0, t(611).A)('af14a54e', n, !1, { sourceMap: !1 }));
        },
        1783: function (u, e, t) {
          var n = t(3628);
          (n.__esModule && (n = n.default),
            'string' == typeof n && (n = [[u.id, n, '']]),
            n.locals && (u.exports = n.locals),
            (0, t(611).A)('972404ca', n, !1, { sourceMap: !1 }));
        },
        611: function (u, e, t) {
          'use strict';
          function n(u, e) {
            for (var t = [], n = {}, D = 0; D < e.length; D++) {
              var r = e[D],
                a = r[0],
                o = {
                  id: u + ':' + D,
                  css: r[1],
                  media: r[2],
                  sourceMap: r[3],
                };
              n[a]
                ? n[a].parts.push(o)
                : t.push((n[a] = { id: a, parts: [o] }));
            }
            return t;
          }
          t.d(e, {
            A: function () {
              return C;
            },
          });
          var D = 'undefined' != typeof document;
          if ('undefined' != typeof DEBUG && DEBUG && !D)
            throw new Error(
              "vue-style-loader cannot be used in a non-browser environment. Use { target: 'node' } in your Webpack config to indicate a server-rendering environment.",
            );
          var r = {},
            a =
              D && (document.head || document.getElementsByTagName('head')[0]),
            o = null,
            l = 0,
            i = !1,
            s = function () {},
            c = null,
            F = 'data-vue-ssr-id',
            E =
              'undefined' != typeof navigator &&
              /msie [6-9]\b/.test(navigator.userAgent.toLowerCase());
          function C(u, e, t, D) {
            ((i = t), (c = D || {}));
            var a = n(u, e);
            return (
              d(a),
              function (e) {
                for (var t = [], D = 0; D < a.length; D++) {
                  var o = a[D];
                  ((l = r[o.id]).refs--, t.push(l));
                }
                for (
                  e ? d((a = n(u, e))) : (a = []), D = 0;
                  D < t.length;
                  D++
                ) {
                  var l;
                  if (0 === (l = t[D]).refs) {
                    for (var i = 0; i < l.parts.length; i++) l.parts[i]();
                    delete r[l.id];
                  }
                }
              }
            );
          }
          function d(u) {
            for (var e = 0; e < u.length; e++) {
              var t = u[e],
                n = r[t.id];
              if (n) {
                n.refs++;
                for (var D = 0; D < n.parts.length; D++) n.parts[D](t.parts[D]);
                for (; D < t.parts.length; D++) n.parts.push(p(t.parts[D]));
                n.parts.length > t.parts.length &&
                  (n.parts.length = t.parts.length);
              } else {
                var a = [];
                for (D = 0; D < t.parts.length; D++) a.push(p(t.parts[D]));
                r[t.id] = { id: t.id, refs: 1, parts: a };
              }
            }
          }
          function A() {
            var u = document.createElement('style');
            return ((u.type = 'text/css'), a.appendChild(u), u);
          }
          function p(u) {
            var e,
              t,
              n = document.querySelector('style[' + F + '~="' + u.id + '"]');
            if (n) {
              if (i) return s;
              n.parentNode.removeChild(n);
            }
            if (E) {
              var D = l++;
              ((n = o || (o = A())),
                (e = f.bind(null, n, D, !1)),
                (t = f.bind(null, n, D, !0)));
            } else
              ((n = A()),
                (e = B.bind(null, n)),
                (t = function () {
                  n.parentNode.removeChild(n);
                }));
            return (
              e(u),
              function (n) {
                if (n) {
                  if (
                    n.css === u.css &&
                    n.media === u.media &&
                    n.sourceMap === u.sourceMap
                  )
                    return;
                  e((u = n));
                } else t();
              }
            );
          }
          var m,
            h =
              ((m = []),
              function (u, e) {
                return ((m[u] = e), m.filter(Boolean).join('\n'));
              });
          function f(u, e, t, n) {
            var D = t ? '' : n.css;
            if (u.styleSheet) u.styleSheet.cssText = h(e, D);
            else {
              var r = document.createTextNode(D),
                a = u.childNodes;
              (a[e] && u.removeChild(a[e]),
                a.length ? u.insertBefore(r, a[e]) : u.appendChild(r));
            }
          }
          function B(u, e) {
            var t = e.css,
              n = e.media,
              D = e.sourceMap;
            if (
              (n && u.setAttribute('media', n),
              c.ssrId && u.setAttribute(F, e.id),
              D &&
                ((t += '\n/*# sourceURL=' + D.sources[0] + ' */'),
                (t +=
                  '\n/*# sourceMappingURL=data:application/json;base64,' +
                  btoa(unescape(encodeURIComponent(JSON.stringify(D)))) +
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
        2015: function (u) {
          'use strict';
          u.exports = require('react');
        },
      },
      e = {};
    function t(n) {
      var D = e[n];
      if (void 0 !== D) return D.exports;
      var r = (e[n] = { id: n, exports: {} });
      return (u[n](r, r.exports, t), r.exports);
    }
    ((t.n = function (u) {
      var e =
        u && u.__esModule
          ? function () {
              return u.default;
            }
          : function () {
              return u;
            };
      return (t.d(e, { a: e }), e);
    }),
      (t.d = function (u, e) {
        for (var n in e)
          t.o(e, n) &&
            !t.o(u, n) &&
            Object.defineProperty(u, n, { enumerable: !0, get: e[n] });
      }),
      (t.o = function (u, e) {
        return Object.prototype.hasOwnProperty.call(u, e);
      }),
      (t.r = function (u) {
        ('undefined' != typeof Symbol &&
          Symbol.toStringTag &&
          Object.defineProperty(u, Symbol.toStringTag, { value: 'Module' }),
          Object.defineProperty(u, '__esModule', { value: !0 }));
      }));
    var n = {};
    return (
      (function () {
        'use strict';
        (t.r(n),
          t.d(n, {
            AddJSONCustomRenderer: function () {
              return ND;
            },
            Renderer: function () {
              return fe;
            },
            clearEditorCache: function () {
              return Yu;
            },
            default: function () {
              return jD;
            },
            evalExpression: function () {
              return hu;
            },
            getJSONCustomRenderer: function () {
              return Ae;
            },
            loadRenderer: function () {
              return ye;
            },
            registerEventAction: function () {
              return OD;
            },
            registerRenderer: function () {
              return Be;
            },
            setBrandColor: function () {
              return $e;
            },
            setPrimaryButtonColor: function () {
              return Ye;
            },
            unRegisterRenderer: function () {
              return ve;
            },
            withStore: function () {
              return pe;
            },
          }));
        var u = require('@babel/runtime/helpers/extends'),
          e = t.n(u),
          D = require('@babel/runtime/helpers/inheritsLoose'),
          r = t.n(D),
          a = t(2015),
          o = t.n(a),
          l = require('react-dom'),
          i = t.n(l),
          s = require('mobx-react'),
          c = require('tslib'),
          F = require('@wibetter/json-utils'),
          E = require('mobx'),
          C = require('lodash/isEqual'),
          d = t.n(C);
        class A extends Error {
          code;
          index;
          constructor(u, e, t) {
            (super(e),
              (this.name = 'SafeExprError'),
              (this.code = u),
              (this.index = t));
          }
        }
        const p = Math.sqrt(2 * Math.PI),
          m = [
            0.9999999999998099, 676.5203681218851, -1259.1392167224028,
            771.3234287776531, -176.6150291621406, 12.507343278686905,
            -0.13857109526572012, 9984369578019572e-21, 1.5056327351493116e-7,
          ];
        function h(u) {
          if (Number.isNaN(u)) return NaN;
          if (Number.isInteger(u)) {
            if (u <= 0) return 1 / 0;
            if (u > 171) return 1 / 0;
            let e = 1;
            for (let t = 2; t < u; t++) e *= t;
            return e;
          }
          if (u < 0.5) return Math.PI / (Math.sin(Math.PI * u) * h(1 - u));
          if (u > 171.62) return 1 / 0;
          const e = u - 1;
          let t = m[0];
          for (let u = 1; u < m.length; u++) t += m[u] / (e + u);
          const n = e + 7 + 0.5;
          return p * Math.pow(n, e + 0.5) * Math.exp(-n) * t;
        }
        function f(u, e) {
          const [t, n = '0'] = String(u).split('e');
          return Number(`${t}e${Number(n) + e}`);
        }
        function B(u, e) {
          return (1 === e.length && Array.isArray(e[0]) ? e[0] : e).map((e) => {
            if (Array.isArray(e))
              throw new A('TYPE', `${u}() takes numbers or one array`);
            return Number(e);
          });
        }
        const v = (u) => (e) => u(Number(e)),
          y = Object.freeze({
            abs: v(Math.abs),
            acos: v(Math.acos),
            acosh: v(Math.acosh),
            asin: v(Math.asin),
            asinh: v(Math.asinh),
            atan: v(Math.atan),
            atan2: (u, e) => Math.atan2(Number(u), Number(e)),
            atanh: v(Math.atanh),
            cbrt: v(Math.cbrt),
            ceil: v(Math.ceil),
            cos: v(Math.cos),
            cosh: v(Math.cosh),
            exp: v(Math.exp),
            expm1: v(Math.expm1),
            fac: (u) => h(Number(u) + 1),
            floor: v(Math.floor),
            gamma: v(h),
            hypot: (...u) => Math.hypot(...B('hypot', u)),
            pyt: (...u) => Math.hypot(...B('pyt', u)),
            indexOf: (u, e) =>
              Array.isArray(e) ? e.indexOf(u) : String(e).indexOf(String(u)),
            join: (u, e) => {
              if (!Array.isArray(e))
                throw new A(
                  'TYPE',
                  'join() needs an array as its second argument',
                );
              return e.join(String(u));
            },
            length: (u) => (Array.isArray(u) ? u.length : String(u).length),
            lg: v(Math.log10),
            ln: v(Math.log),
            log: v(Math.log),
            log10: v(Math.log10),
            log1p: v(Math.log1p),
            log2: v(Math.log2),
            max: (...u) => Math.max(...B('max', u)),
            min: (...u) => Math.min(...B('min', u)),
            not: (u) => !u,
            pow: (u, e) => Math.pow(Number(u), Number(e)),
            random: (u) => Math.random() * (Number(u) || 1),
            round: v(Math.round),
            roundTo: function (u, e) {
              const t = Number(u),
                n = void 0 === e ? 0 : Number(e);
              return Number.isFinite(t)
                ? Number.isInteger(n)
                  ? 0 === n
                    ? Math.round(t)
                    : f(Math.round(f(t, n)), -n)
                  : NaN
                : t;
            },
            sign: v(Math.sign),
            sin: v(Math.sin),
            sinh: v(Math.sinh),
            sqrt: v(Math.sqrt),
            sum: (u) => {
              if (!Array.isArray(u))
                throw new A('TYPE', 'sum() needs an array');
              return u.reduce((u, e) => u + Number(e), 0);
            },
            tan: v(Math.tan),
            tanh: v(Math.tanh),
            trunc: v(Math.trunc),
          }),
          g = Object.freeze({ PI: Math.PI, E: Math.E });
        class b {
          static get version() {
            return '1.6.0';
          }
          static toString() {
            return 'JavaScript Expression Parser (JSEP) v' + b.version;
          }
          static addUnaryOp(u) {
            return (
              (b.max_unop_len = Math.max(u.length, b.max_unop_len)),
              (b.unary_ops[u] = 1),
              b
            );
          }
          static addBinaryOp(u, e, t) {
            return (
              (b.max_binop_len = Math.max(u.length, b.max_binop_len)),
              (b.binary_ops[u] = e),
              t ? b.right_associative.add(u) : b.right_associative.delete(u),
              b
            );
          }
          static addIdentifierChar(u) {
            return (b.additional_identifier_chars.add(u), b);
          }
          static addLiteral(u, e) {
            return ((b.literals[u] = e), b);
          }
          static removeUnaryOp(u) {
            return (
              delete b.unary_ops[u],
              u.length === b.max_unop_len &&
                (b.max_unop_len = b.getMaxKeyLen(b.unary_ops)),
              b
            );
          }
          static removeAllUnaryOps() {
            return ((b.unary_ops = {}), (b.max_unop_len = 0), b);
          }
          static removeIdentifierChar(u) {
            return (b.additional_identifier_chars.delete(u), b);
          }
          static removeBinaryOp(u) {
            return (
              delete b.binary_ops[u],
              u.length === b.max_binop_len &&
                (b.max_binop_len = b.getMaxKeyLen(b.binary_ops)),
              b.right_associative.delete(u),
              b
            );
          }
          static removeAllBinaryOps() {
            return ((b.binary_ops = {}), (b.max_binop_len = 0), b);
          }
          static removeLiteral(u) {
            return (delete b.literals[u], b);
          }
          static removeAllLiterals() {
            return ((b.literals = {}), b);
          }
          get char() {
            return this.expr.charAt(this.index);
          }
          get code() {
            return this.expr.charCodeAt(this.index);
          }
          constructor(u) {
            ((this.expr = u), (this.index = 0));
          }
          static parse(u) {
            return new b(u).parse();
          }
          static getMaxKeyLen(u) {
            return Math.max(0, ...Object.keys(u).map((u) => u.length));
          }
          static isDecimalDigit(u) {
            return u >= 48 && u <= 57;
          }
          static binaryPrecedence(u) {
            return b.binary_ops[u] || 0;
          }
          static isIdentifierStart(u) {
            return (
              (u >= 65 && u <= 90) ||
              (u >= 97 && u <= 122) ||
              (u >= 128 && !b.binary_ops[String.fromCharCode(u)]) ||
              b.additional_identifier_chars.has(String.fromCharCode(u))
            );
          }
          static isIdentifierPart(u) {
            return b.isIdentifierStart(u) || b.isDecimalDigit(u);
          }
          throwError(u) {
            const e = new Error(u + ' at character ' + this.index);
            throw ((e.index = this.index), (e.description = u), e);
          }
          runHook(u, e) {
            if (b.hooks[u]) {
              const t = { context: this, node: e };
              return (b.hooks.run(u, t), t.node);
            }
            return e;
          }
          searchHook(u) {
            if (b.hooks[u]) {
              const e = { context: this };
              return (
                b.hooks[u].find(function (u) {
                  return (u.call(e.context, e), e.node);
                }),
                e.node
              );
            }
          }
          gobbleSpaces() {
            let u = this.code;
            for (
              ;
              u === b.SPACE_CODE ||
              u === b.TAB_CODE ||
              u === b.LF_CODE ||
              u === b.CR_CODE;
            )
              u = this.expr.charCodeAt(++this.index);
            this.runHook('gobble-spaces');
          }
          parse() {
            this.runHook('before-all');
            const u = this.gobbleExpressions(),
              e = 1 === u.length ? u[0] : { type: b.COMPOUND, body: u };
            return this.runHook('after-all', e);
          }
          gobbleExpressions(u) {
            let e,
              t,
              n = [];
            for (; this.index < this.expr.length;)
              if (((e = this.code), e === b.SEMCOL_CODE || e === b.COMMA_CODE))
                this.index++;
              else if ((t = this.gobbleExpression())) n.push(t);
              else if (this.index < this.expr.length) {
                if (e === u) break;
                this.throwError('Unexpected "' + this.char + '"');
              }
            return n;
          }
          gobbleExpression() {
            const u =
              this.searchHook('gobble-expression') ||
              this.gobbleBinaryExpression();
            return (this.gobbleSpaces(), this.runHook('after-expression', u));
          }
          gobbleBinaryOp() {
            this.gobbleSpaces();
            let u = this.expr.substr(this.index, b.max_binop_len),
              e = u.length;
            for (; e > 0;) {
              if (
                b.binary_ops.hasOwnProperty(u) &&
                (!b.isIdentifierStart(this.code) ||
                  (this.index + u.length < this.expr.length &&
                    !b.isIdentifierPart(
                      this.expr.charCodeAt(this.index + u.length),
                    )))
              )
                return ((this.index += e), u);
              u = u.substr(0, --e);
            }
            return !1;
          }
          gobbleBinaryExpression() {
            let u, e, t, n, D, r, a, o, l;
            if (((r = this.gobbleToken()), !r)) return r;
            if (((e = this.gobbleBinaryOp()), !e)) return r;
            for (
              D = {
                value: e,
                prec: b.binaryPrecedence(e),
                right_a: b.right_associative.has(e),
              },
                a = this.gobbleToken(),
                a || this.throwError('Expected expression after ' + e),
                n = [r, D, a];
              (e = this.gobbleBinaryOp());
            ) {
              if (((t = b.binaryPrecedence(e)), 0 === t)) {
                this.index -= e.length;
                break;
              }
              ((D = { value: e, prec: t, right_a: b.right_associative.has(e) }),
                (l = e));
              const o = (u) =>
                D.right_a && u.right_a ? t > u.prec : t <= u.prec;
              for (; n.length > 2 && o(n[n.length - 2]);)
                ((a = n.pop()),
                  (e = n.pop().value),
                  (r = n.pop()),
                  (u = { type: b.BINARY_EXP, operator: e, left: r, right: a }),
                  n.push(u));
              ((u = this.gobbleToken()),
                u || this.throwError('Expected expression after ' + l),
                n.push(D, u));
            }
            for (o = n.length - 1, u = n[o]; o > 1;)
              ((u = {
                type: b.BINARY_EXP,
                operator: n[o - 1].value,
                left: n[o - 2],
                right: u,
              }),
                (o -= 2));
            return u;
          }
          gobbleToken() {
            let u, e, t, n;
            if ((this.gobbleSpaces(), (n = this.searchHook('gobble-token')), n))
              return this.runHook('after-token', n);
            if (((u = this.code), b.isDecimalDigit(u) || u === b.PERIOD_CODE))
              return this.gobbleNumericLiteral();
            if (u === b.SQUOTE_CODE || u === b.DQUOTE_CODE)
              n = this.gobbleStringLiteral();
            else if (u === b.OBRACK_CODE) n = this.gobbleArray();
            else {
              for (
                e = this.expr.substr(this.index, b.max_unop_len), t = e.length;
                t > 0;
              ) {
                if (
                  b.unary_ops.hasOwnProperty(e) &&
                  (!b.isIdentifierStart(this.code) ||
                    (this.index + e.length < this.expr.length &&
                      !b.isIdentifierPart(
                        this.expr.charCodeAt(this.index + e.length),
                      )))
                ) {
                  this.index += t;
                  const u = this.gobbleToken();
                  return (
                    u || this.throwError('missing unaryOp argument'),
                    this.runHook('after-token', {
                      type: b.UNARY_EXP,
                      operator: e,
                      argument: u,
                      prefix: !0,
                    })
                  );
                }
                e = e.substr(0, --t);
              }
              b.isIdentifierStart(u)
                ? ((n = this.gobbleIdentifier()),
                  b.literals.hasOwnProperty(n.name)
                    ? (n = {
                        type: b.LITERAL,
                        value: b.literals[n.name],
                        raw: n.name,
                      })
                    : n.name === b.this_str && (n = { type: b.THIS_EXP }))
                : u === b.OPAREN_CODE && (n = this.gobbleGroup());
            }
            return n
              ? ((n = this.gobbleTokenProperty(n)),
                this.runHook('after-token', n))
              : this.runHook('after-token', !1);
          }
          gobbleTokenProperty(u) {
            this.gobbleSpaces();
            let e = this.code;
            for (
              ;
              e === b.PERIOD_CODE ||
              e === b.OBRACK_CODE ||
              e === b.OPAREN_CODE ||
              e === b.QUMARK_CODE;
            ) {
              let t;
              if (e === b.QUMARK_CODE) {
                if (this.expr.charCodeAt(this.index + 1) !== b.PERIOD_CODE)
                  break;
                ((t = !0),
                  (this.index += 2),
                  this.gobbleSpaces(),
                  (e = this.code));
              }
              (this.index++,
                e === b.OBRACK_CODE
                  ? ((u = {
                      type: b.MEMBER_EXP,
                      computed: !0,
                      object: u,
                      property: this.gobbleExpression(),
                    }).property ||
                      this.throwError('Unexpected "' + this.char + '"'),
                    this.gobbleSpaces(),
                    (e = this.code),
                    e !== b.CBRACK_CODE && this.throwError('Unclosed ['),
                    this.index++)
                  : e === b.OPAREN_CODE
                    ? (u = {
                        type: b.CALL_EXP,
                        arguments: this.gobbleArguments(b.CPAREN_CODE),
                        callee: u,
                      })
                    : (e === b.PERIOD_CODE || t) &&
                      (t && this.index--,
                      this.gobbleSpaces(),
                      (u = {
                        type: b.MEMBER_EXP,
                        computed: !1,
                        object: u,
                        property: this.gobbleIdentifier(),
                      })),
                t && (u.optional = !0),
                this.gobbleSpaces(),
                (e = this.code));
            }
            return u;
          }
          gobbleNumericLiteral() {
            let u,
              e,
              t = '';
            for (; b.isDecimalDigit(this.code);)
              t += this.expr.charAt(this.index++);
            if (this.code === b.PERIOD_CODE)
              for (
                t += this.expr.charAt(this.index++);
                b.isDecimalDigit(this.code);
              )
                t += this.expr.charAt(this.index++);
            if (((u = this.char), 'e' === u || 'E' === u)) {
              for (
                t += this.expr.charAt(this.index++),
                  u = this.char,
                  ('+' !== u && '-' !== u) ||
                    (t += this.expr.charAt(this.index++));
                b.isDecimalDigit(this.code);
              )
                t += this.expr.charAt(this.index++);
              b.isDecimalDigit(this.expr.charCodeAt(this.index - 1)) ||
                this.throwError('Expected exponent (' + t + this.char + ')');
            }
            return (
              (e = this.code),
              b.isIdentifierStart(e)
                ? this.throwError(
                    'Variable names cannot start with a number (' +
                      t +
                      this.char +
                      ')',
                  )
                : (e === b.PERIOD_CODE ||
                    (1 === t.length && t.charCodeAt(0) === b.PERIOD_CODE)) &&
                  this.throwError('Unexpected period'),
              { type: b.LITERAL, value: parseFloat(t), raw: t }
            );
          }
          gobbleStringLiteral() {
            let u = '';
            const e = this.index,
              t = this.expr.charAt(this.index++);
            let n = !1;
            for (; this.index < this.expr.length;) {
              let e = this.expr.charAt(this.index++);
              if (e === t) {
                n = !0;
                break;
              }
              if ('\\' === e)
                switch (((e = this.expr.charAt(this.index++)), e)) {
                  case 'n':
                    u += '\n';
                    break;
                  case 'r':
                    u += '\r';
                    break;
                  case 't':
                    u += '\t';
                    break;
                  case 'b':
                    u += '\b';
                    break;
                  case 'f':
                    u += '\f';
                    break;
                  case 'v':
                    u += '\v';
                    break;
                  default:
                    u += e;
                }
              else u += e;
            }
            return (
              n || this.throwError('Unclosed quote after "' + u + '"'),
              {
                type: b.LITERAL,
                value: u,
                raw: this.expr.substring(e, this.index),
              }
            );
          }
          gobbleIdentifier() {
            let u = this.code,
              e = this.index;
            for (
              b.isIdentifierStart(u)
                ? this.index++
                : this.throwError('Unexpected ' + this.char);
              this.index < this.expr.length &&
              ((u = this.code), b.isIdentifierPart(u));
            )
              this.index++;
            return { type: b.IDENTIFIER, name: this.expr.slice(e, this.index) };
          }
          gobbleArguments(u) {
            const e = [];
            let t = !1,
              n = 0;
            for (; this.index < this.expr.length;) {
              this.gobbleSpaces();
              let D = this.code;
              if (D === u) {
                ((t = !0),
                  this.index++,
                  u === b.CPAREN_CODE &&
                    n &&
                    n >= e.length &&
                    this.throwError(
                      'Unexpected token ' + String.fromCharCode(u),
                    ));
                break;
              }
              if (D === b.COMMA_CODE) {
                if ((this.index++, n++, n !== e.length))
                  if (u === b.CPAREN_CODE)
                    this.throwError('Unexpected token ,');
                  else if (u === b.CBRACK_CODE)
                    for (let u = e.length; u < n; u++) e.push(null);
              } else if (e.length !== n && 0 !== n)
                this.throwError('Expected comma');
              else {
                const u = this.gobbleExpression();
                ((u && u.type !== b.COMPOUND) ||
                  this.throwError('Expected comma'),
                  e.push(u));
              }
            }
            return (
              t || this.throwError('Expected ' + String.fromCharCode(u)),
              e
            );
          }
          gobbleGroup() {
            this.index++;
            let u = this.gobbleExpressions(b.CPAREN_CODE);
            if (this.code === b.CPAREN_CODE)
              return (
                this.index++,
                1 === u.length
                  ? u[0]
                  : !!u.length && { type: b.SEQUENCE_EXP, expressions: u }
              );
            this.throwError('Unclosed (');
          }
          gobbleArray() {
            return (
              this.index++,
              {
                type: b.ARRAY_EXP,
                elements: this.gobbleArguments(b.CBRACK_CODE),
              }
            );
          }
        }
        const S = new (class {
          add(u, e, t) {
            if ('string' != typeof arguments[0])
              for (let u in arguments[0])
                this.add(u, arguments[0][u], arguments[1]);
            else
              (Array.isArray(u) ? u : [u]).forEach(function (u) {
                ((this[u] = this[u] || []),
                  e && this[u][t ? 'unshift' : 'push'](e));
              }, this);
          }
          run(u, e) {
            ((this[u] = this[u] || []),
              this[u].forEach(function (u) {
                u.call(e && e.context ? e.context : e, e);
              }));
          }
        })();
        (Object.assign(b, {
          hooks: S,
          plugins: new (class {
            constructor(u) {
              ((this.jsep = u), (this.registered = {}));
            }
            register(...u) {
              u.forEach((u) => {
                if ('object' != typeof u || !u.name || !u.init)
                  throw new Error('Invalid JSEP plugin format');
                this.registered[u.name] ||
                  (u.init(this.jsep), (this.registered[u.name] = u));
              });
            }
          })(b),
          COMPOUND: 'Compound',
          SEQUENCE_EXP: 'SequenceExpression',
          IDENTIFIER: 'Identifier',
          MEMBER_EXP: 'MemberExpression',
          LITERAL: 'Literal',
          THIS_EXP: 'ThisExpression',
          CALL_EXP: 'CallExpression',
          UNARY_EXP: 'UnaryExpression',
          BINARY_EXP: 'BinaryExpression',
          ARRAY_EXP: 'ArrayExpression',
          TAB_CODE: 9,
          LF_CODE: 10,
          CR_CODE: 13,
          SPACE_CODE: 32,
          PERIOD_CODE: 46,
          COMMA_CODE: 44,
          SQUOTE_CODE: 39,
          DQUOTE_CODE: 34,
          OPAREN_CODE: 40,
          CPAREN_CODE: 41,
          OBRACK_CODE: 91,
          CBRACK_CODE: 93,
          QUMARK_CODE: 63,
          SEMCOL_CODE: 59,
          COLON_CODE: 58,
          unary_ops: { '-': 1, '!': 1, '~': 1, '+': 1 },
          binary_ops: {
            '||': 1,
            '??': 1,
            '&&': 2,
            '|': 3,
            '^': 4,
            '&': 5,
            '==': 6,
            '!=': 6,
            '===': 6,
            '!==': 6,
            '<': 7,
            '>': 7,
            '<=': 7,
            '>=': 7,
            '<<': 8,
            '>>': 8,
            '>>>': 8,
            '+': 9,
            '-': 9,
            '*': 10,
            '/': 10,
            '%': 10,
            '**': 11,
          },
          right_associative: new Set(['**']),
          additional_identifier_chars: new Set(['$', '_']),
          literals: { true: !0, false: !1, null: null },
          this_str: 'this',
        }),
          (b.max_unop_len = b.getMaxKeyLen(b.unary_ops)),
          (b.max_binop_len = b.getMaxKeyLen(b.binary_ops)));
        const w = (u) => new b(u).parse(),
          x = Object.getOwnPropertyNames(class {});
        (Object.getOwnPropertyNames(b)
          .filter((u) => !x.includes(u) && void 0 === w[u])
          .forEach((u) => {
            w[u] = b[u];
          }),
          (w.Jsep = b));
        var N = {
          name: 'ternary',
          init(u) {
            u.hooks.add('after-expression', function (e) {
              if (e.node && this.code === u.QUMARK_CODE) {
                this.index++;
                const t = e.node,
                  n = this.gobbleExpression();
                if (
                  (n || this.throwError('Expected expression'),
                  this.gobbleSpaces(),
                  this.code === u.COLON_CODE)
                ) {
                  this.index++;
                  const D = this.gobbleExpression();
                  if (
                    (D || this.throwError('Expected expression'),
                    (e.node = {
                      type: 'ConditionalExpression',
                      test: t,
                      consequent: n,
                      alternate: D,
                    }),
                    t.operator && u.binary_ops[t.operator] <= 0.9)
                  ) {
                    let n = t;
                    for (
                      ;
                      n.right.operator && u.binary_ops[n.right.operator] <= 0.9;
                    )
                      n = n.right;
                    ((e.node.test = n.right), (n.right = e.node), (e.node = t));
                  }
                } else this.throwError('Expected :');
              }
            });
          },
        };
        w.plugins.register(N);
        const O = new Set(['__proto__', 'constructor', 'prototype']),
          j = {
            or: 1,
            and: 2,
            '==': 3,
            '!=': 3,
            '<': 3,
            '>': 3,
            '<=': 3,
            '>=': 3,
            '+': 4,
            '-': 4,
            '||': 4,
            '*': 5,
            '/': 5,
            '%': 5,
            '^': 6,
          },
          k = new Set(['^']),
          R = { '-': 1, '+': 1, not: 1 },
          M = {
            '&&': { prec: 2, hint: 'use "and"' },
            '===': { prec: 3, hint: 'use "=="' },
            '!==': { prec: 3, hint: 'use "!="' },
            '**': { prec: 6, hint: 'use "^"' },
            '??': { prec: 1, hint: 'use if() or "? :"' },
            '&': { prec: 2, hint: 'bitwise operators are not supported' },
            '|': { prec: 1, hint: 'bitwise operators are not supported' },
            '<<': { prec: 4, hint: 'bitwise operators are not supported' },
            '>>': { prec: 4, hint: 'bitwise operators are not supported' },
            '>>>': { prec: 4, hint: 'bitwise operators are not supported' },
          },
          P = { '!': 'use "not"', '~': 'bitwise operators are not supported' },
          _ = { true: !0, false: !1 };
        function I(u, e) {
          if ('string' != typeof u)
            throw new A('TYPE', 'expression must be a string');
          if (u.length > e.maxLength)
            throw new A(
              'LIMIT',
              `expression is longer than ${e.maxLength} characters`,
            );
          if ('' === u.trim()) throw new A('PARSE', 'expression is empty');
          let t;
          try {
            t = (function () {
              const e = w.Jsep,
                t = {
                  binary_ops: e.binary_ops,
                  unary_ops: e.unary_ops,
                  right_associative: e.right_associative,
                  literals: e.literals,
                  this_str: e.this_str,
                  max_binop_len: e.max_binop_len,
                  max_unop_len: e.max_unop_len,
                };
              try {
                e.binary_ops = { ...j };
                for (const [u, { prec: t }] of Object.entries(M))
                  e.binary_ops[u] = t;
                e.unary_ops = { ...R };
                for (const u of Object.keys(P)) e.unary_ops[u] = 1;
                return (
                  (e.right_associative = new Set(k)),
                  (e.literals = { ..._ }),
                  (e.this_str = '\0'),
                  (e.max_binop_len = e.getMaxKeyLen(e.binary_ops)),
                  (e.max_unop_len = e.getMaxKeyLen(e.unary_ops)),
                  w(u)
                );
              } finally {
                Object.assign(e, t);
              }
            })();
          } catch (u) {
            const e = u;
            throw new A('PARSE', e.message ?? 'invalid expression', e.index);
          }
          return J(T(t, 0, e));
        }
        function T(u, e, t) {
          if (e > t.maxDepth)
            throw new A(
              'LIMIT',
              `expression is nested deeper than ${t.maxDepth} levels`,
            );
          const n = u,
            D = (u) => T(u, e + 1, t);
          switch (n.type) {
            case 'Literal': {
              const u = n.value;
              if (
                'string' == typeof u ||
                'number' == typeof u ||
                'boolean' == typeof u
              )
                return { type: 'Literal', value: u };
              throw new A(
                'UNSUPPORTED',
                `unsupported literal ${String(n.raw ?? u)}`,
              );
            }
            case 'Identifier': {
              const u = n.name;
              if (O.has(u)) throw new A('FORBIDDEN', `"${u}" is not allowed`);
              return { type: 'Identifier', name: u };
            }
            case 'MemberExpression': {
              const u = Boolean(n.computed),
                e = u
                  ? D(n.property)
                  : { type: 'Literal', value: n.property.name };
              if (
                'Literal' === e.type &&
                'string' == typeof e.value &&
                O.has(e.value)
              )
                throw new A('FORBIDDEN', `"${e.value}" is not allowed`);
              if (n.optional)
                throw new A(
                  'UNSUPPORTED',
                  'optional chaining is not supported',
                );
              return {
                type: 'Member',
                object: D(n.object),
                property: e,
                computed: u,
              };
            }
            case 'CallExpression': {
              const u = n.callee;
              if ('Identifier' !== u.type || 'string' != typeof u.name)
                throw new A(
                  'UNSUPPORTED',
                  'only a function name can be called',
                );
              if (O.has(u.name))
                throw new A('FORBIDDEN', `"${u.name}" is not allowed`);
              const e = n.arguments.map(D);
              return { type: 'Call', callee: u.name, args: e };
            }
            case 'UnaryExpression': {
              const u = n.operator;
              if (!Object.hasOwn(R, u)) {
                const e = Object.hasOwn(P, u) ? `: ${P[u]}` : '';
                throw new A(
                  'UNSUPPORTED',
                  `operator "${u}" is not supported${e}`,
                );
              }
              return { type: 'Unary', operator: u, argument: D(n.argument) };
            }
            case 'BinaryExpression': {
              const u = n.operator;
              if (!Object.hasOwn(j, u)) {
                const e = Object.hasOwn(M, u) ? `: ${M[u].hint}` : '';
                throw new A(
                  'UNSUPPORTED',
                  `operator "${u}" is not supported${e}`,
                );
              }
              return {
                type: 'Binary',
                operator: u,
                left: D(n.left),
                right: D(n.right),
              };
            }
            case 'ConditionalExpression':
              return {
                type: 'Conditional',
                test: D(n.test),
                consequent: D(n.consequent),
                alternate: D(n.alternate),
              };
            case 'ArrayExpression': {
              const u = n.elements;
              if (u.length > t.maxArrayLiteral)
                throw new A(
                  'LIMIT',
                  `array literal has more than ${t.maxArrayLiteral} elements`,
                );
              if (u.some((u) => null === u))
                throw new A('PARSE', 'array literal has an empty slot');
              return { type: 'Array', elements: u.map(D) };
            }
            case 'Compound':
              throw new A('UNSUPPORTED', 'only one expression is allowed');
            case 'ThisExpression':
              throw new A('UNSUPPORTED', '`this` is not supported');
            default:
              throw new A('UNSUPPORTED', `${n.type} is not supported`);
          }
        }
        function J(u) {
          switch (u.type) {
            case 'Binary': {
              const e = J(u.left),
                t = J(u.right);
              return '^' === u.operator && 'Unary' === e.type
                ? {
                    type: 'Unary',
                    operator: e.operator,
                    argument: J({
                      type: 'Binary',
                      operator: '^',
                      left: e.argument,
                      right: t,
                    }),
                  }
                : { ...u, left: e, right: t };
            }
            case 'Unary':
              return { ...u, argument: J(u.argument) };
            case 'Member':
              return { ...u, object: J(u.object), property: J(u.property) };
            case 'Call':
              return { ...u, args: u.args.map(J) };
            case 'Conditional':
              return {
                ...u,
                test: J(u.test),
                consequent: J(u.consequent),
                alternate: J(u.alternate),
              };
            case 'Array':
              return { ...u, elements: u.elements.map(J) };
            default:
              return u;
          }
        }
        function V(u, e, t) {
          if (null == u)
            throw new A('TYPE', `cannot read "${e}" of ${String(u)}`);
          if ('object' != typeof u) {
            if ('string' == typeof u) {
              if ('length' === e) return u.length;
              if ('number' == typeof e) return u[e];
            }
            return;
          }
          const n = 'number' == typeof e ? String(e) : e;
          if (O.has(n)) throw new A('FORBIDDEN', `"${n}" is not allowed`);
          if (!Object.prototype.hasOwnProperty.call(u, n)) return;
          const D = u[n];
          if ('function' == typeof D)
            throw new A(
              'FORBIDDEN',
              `${t} "${n}" is a function and cannot be used as a value`,
            );
          return D;
        }
        function K(u, e) {
          if ('string' == typeof u && u.length > e.maxStringLength)
            throw new A(
              'LIMIT',
              `a string grew past ${e.maxStringLength} characters`,
            );
          if (Array.isArray(u) && u.length > e.maxArrayLength)
            throw new A(
              'LIMIT',
              `an array grew past ${e.maxArrayLength} elements`,
            );
          return u;
        }
        function L(u, e) {
          switch (u.type) {
            case 'Literal':
              return u.value;
            case 'Identifier': {
              const { name: t } = u;
              if (e.constants.has(t)) return e.constants.get(t);
              if (Object.prototype.hasOwnProperty.call(e.context, t))
                return V(e.context, t, 'variable');
              if (e.functions.has(t) || 'if' === t)
                throw new A(
                  'TYPE',
                  `"${t}" is a function; call it as ${t}(...)`,
                );
              throw new A('UNDEFINED_VARIABLE', `undefined variable: ${t}`);
            }
            case 'Member': {
              const t = L(u.object, e),
                n = L(u.property, e);
              if ('string' != typeof n && 'number' != typeof n)
                throw new A(
                  'TYPE',
                  'a property name must be a string or a number',
                );
              return V(t, n, 'property');
            }
            case 'Array':
              return K(
                u.elements.map((u) => L(u, e)),
                e,
              );
            case 'Conditional':
              return L(u.test, e) ? L(u.consequent, e) : L(u.alternate, e);
            case 'Unary': {
              const t = L(u.argument, e);
              switch (u.operator) {
                case '-':
                  return -t;
                case '+':
                  return Number(t);
                case 'not':
                  return !t;
              }
              break;
            }
            case 'Binary': {
              if ('and' === u.operator)
                return Boolean(L(u.left, e)) && Boolean(L(u.right, e));
              if ('or' === u.operator)
                return Boolean(L(u.left, e)) || Boolean(L(u.right, e));
              const t = L(u.left, e),
                n = L(u.right, e);
              switch (u.operator) {
                case '+':
                  return Number(t) + Number(n);
                case '-':
                  return t - n;
                case '*':
                  return t * n;
                case '/':
                  return t / n;
                case '%':
                  return t % n;
                case '^':
                  return Math.pow(t, n);
                case '||':
                  return Array.isArray(t) && Array.isArray(n)
                    ? K(t.concat(n), e)
                    : K(String(t) + String(n), e);
                case '==':
                  return t === n;
                case '!=':
                  return t !== n;
                case '<':
                  return t < n;
                case '>':
                  return t > n;
                case '<=':
                  return t <= n;
                case '>=':
                  return t >= n;
              }
              break;
            }
            case 'Call': {
              if ('if' === u.callee) {
                if (3 !== u.args.length)
                  throw new A(
                    'TYPE',
                    'if() takes three arguments: if(condition, then, else)',
                  );
                return L(u.args[0], e) ? L(u.args[1], e) : L(u.args[2], e);
              }
              const t = e.functions.get(u.callee);
              if (!t)
                throw new A(
                  'UNKNOWN_FUNCTION',
                  `unknown function: ${u.callee}`,
                );
              const n = t(...u.args.map((u) => L(u, e)));
              if ('function' == typeof n)
                throw new A(
                  'FORBIDDEN',
                  `function ${u.callee} returned a function`,
                );
              return K(n, e);
            }
          }
          throw new A('UNSUPPORTED', 'unsupported expression');
        }
        function z(u, e, t, n) {
          const D = new Map(),
            r = (u) => {
              for (const e of Object.keys(u)) {
                if (O.has(e))
                  throw new A('FORBIDDEN', `a ${n} cannot be named "${e}"`);
                D.set(e, u[e]);
              }
            };
          return (e && r(u), t && r(t), D);
        }
        function U(u, e, t) {
          const n = [],
            D = [],
            r = (u, e) => {
              u.includes(e) || u.push(e);
            },
            a = (u) => {
              if ('Identifier' === u.type) return u.name;
              if (
                'Member' === u.type &&
                !u.computed &&
                'Literal' === u.property.type
              ) {
                const e = a(u.object);
                return null === e ? null : `${e}.${String(u.property.value)}`;
              }
              return null;
            },
            o = (u) => {
              switch (u.type) {
                case 'Identifier':
                  return void (e.has(u.name) || r(n, u.name));
                case 'Member': {
                  const D = t ? a(u) : null,
                    l = D?.split('.')[0];
                  return null == D || void 0 === l || e.has(l)
                    ? (o(u.object), void (u.computed && o(u.property)))
                    : void r(n, D);
                }
                case 'Call':
                  return (r(D, u.callee), void u.args.forEach(o));
                case 'Unary':
                  return void o(u.argument);
                case 'Binary':
                  return (o(u.left), void o(u.right));
                case 'Conditional':
                  return (o(u.test), o(u.consequent), void o(u.alternate));
                case 'Array':
                  return void u.elements.forEach(o);
                case 'Literal':
                  return;
              }
            };
          return (o(u), { variables: n, functions: D });
        }
        var q = require('dayjs'),
          H = t.n(q),
          W = require('dayjs/plugin/customParseFormat.js'),
          $ = t.n(W),
          Y = require('dayjs/plugin/isoWeek.js'),
          X = t.n(Y),
          G = require('dayjs/plugin/utc.js'),
          Z = t.n(G);
        (H().extend($()), H().extend(X()), H().extend(Z()));
        var Q = {
          date: 'YYYY-MM-DD',
          'date-time': 'YYYY-MM-DD HH:mm',
          time: 'HH:mm',
        };
        function uu(u, e) {
          if ('string' != typeof u || !u) return null;
          var t = H()(u, e, !0);
          return t.isValid() ? t : null;
        }
        function eu(u) {
          if (null !== u && 'object' == typeof u) throw Error('需要标量');
          return u;
        }
        function tu(u) {
          return function (e) {
            return function (t) {
              return (
                (n = u),
                (D = e.map(function (u) {
                  return eu(u(t));
                })),
                n.apply(void 0, D)
              );
              var n, D;
            };
          };
        }
        function nu(u, e) {
          return function (t) {
            return function (n) {
              var D = t.map(function (u) {
                return u(n);
              });
              return (1 === D.length && Array.isArray(D[0]) ? D[0] : D).reduce(
                function (e, t) {
                  return u(e, Number(eu(t)));
                },
                e,
              );
            };
          };
        }
        function Du(u) {
          return tu(function (e) {
            var t = (function (u) {
              if ('string' != typeof u) return null;
              var e = /^([^T ]+)(?:[T ](.+))?$/.exec(u);
              if (!e) return null;
              var t = (function (u, e) {
                var t,
                  n = /^([+-]\d{6}|\d{4})(.*)$/.exec(u);
                if (!n) return null;
                var D = Number(n[1]),
                  r = n[2],
                  a = H().utc().startOf('year').year(D);
                if (!r && !e && 4 === n[1].length) return a;
                var o = /^(-?)(\d{2})(?:\1(\d{2}))?$/.exec(r);
                if (o) {
                  var l;
                  if (!o[3] && e) return null;
                  var i = Number(o[2]) - 1,
                    s = Number(null !== (l = o[3]) && void 0 !== l ? l : 1),
                    c = a.month(i).date(s);
                  return c.month() === i && c.date() === s ? c : null;
                }
                var F = /^-?(\d{3})$/.exec(r);
                if (F) {
                  var E = a.add(Number(F[1]) - 1, 'day');
                  return E.year() === D ? E : null;
                }
                var C = /^(-?)W(\d{2})(?:\1([1-7]))?$/.exec(r);
                if (!C || (!C[3] && e)) return null;
                var d = a
                  .date(4)
                  .isoWeek(Number(C[2]))
                  .isoWeekday(
                    Number(null !== (t = C[3]) && void 0 !== t ? t : 1),
                  );
                return d.isoWeekYear() === D ? d : null;
              })(e[1], !!e[2]);
              if (!t || !t.isValid() || !e[2]) return t;
              var n =
                /^(\d{2})(?:(:?)(\d{2})(?:\2(\d{2})(?:[.,](\d+))?)?)?(Z|([+-])(\d{2})(?::?(\d{2}))?)?$/.exec(
                  e[2],
                );
              if (!n) return null;
              var D = n[1],
                r = n[2],
                a = n[3],
                o = void 0 === a ? '0' : a,
                l = n[4],
                i = void 0 === l ? '0' : l,
                s = n[5],
                c = n[6],
                F = n[7],
                E = n[8],
                C = void 0 === E ? '0' : E,
                d = n[9],
                A = void 0 === d ? '0' : d;
              if (void 0 !== r && (':' === r) !== e[1].slice(1).includes('-'))
                return null;
              var p = Number(D),
                m = Number(o),
                h = Number(i);
              if (
                p > 24 ||
                m > 59 ||
                h > 59 ||
                (24 === p && (m || h || Number(s)))
              )
                return null;
              var f = t.hour(p).minute(m).second(h);
              if (!c) return f;
              var B = 60 * Number(C) + Number(A);
              return f.subtract('-' === F ? -B : B, 'minute').local();
            })(e);
            if (null == t || !t.isValid()) throw Error('需要有效的日期文本');
            return t.get(u) + ('month' === u ? 1 : 0);
          });
        }
        var ru = {
            逻辑函数: {
              IF: {
                parameters: '条件, 成立时的值, 否则的值',
                compile: function (u) {
                  if (3 !== u.length) throw Error('IF 需要三个参数');
                  var e = u[0],
                    t = u[1],
                    n = u[2];
                  return function (u) {
                    return e(u) ? t(u) : n(u);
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
                compile: nu(function (u, e) {
                  return u + e;
                }, 0),
              },
              MAX: { parameters: '数值, …', compile: nu(Math.max, -1 / 0) },
              MIN: { parameters: '数值, …', compile: nu(Math.min, 1 / 0) },
              ABS: { parameters: '数值', compile: tu(Math.abs) },
              ROUND: {
                parameters: '数值, 小数位数',
                compile: tu(function (u, e) {
                  void 0 === e && (e = 2);
                  var t = Math.pow(10, Math.round(e));
                  return Math.round(u * t) / t;
                }),
              },
            },
            文本函数: {
              LEN: {
                parameters: '文本',
                compile: tu(function (u) {
                  return String(null != u ? u : '').length;
                }),
              },
              TRIM: {
                parameters: '文本',
                compile: tu(function (u) {
                  return String(null != u ? u : '').trim();
                }),
              },
              UPPER: {
                parameters: '文本',
                compile: tu(function (u) {
                  return String(null != u ? u : '').toUpperCase();
                }),
              },
              LOWER: {
                parameters: '文本',
                compile: tu(function (u) {
                  return String(null != u ? u : '').toLowerCase();
                }),
              },
              CONCATENATE: {
                parameters: '文本, …',
                compile: tu(function () {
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
              YEAR: { parameters: '日期文本', compile: Du('year') },
              MONTH: { parameters: '日期文本', compile: Du('month') },
              DAY: { parameters: '日期文本', compile: Du('date') },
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
          au = new Map(
            Object.values(ru).flatMap(function (u) {
              return Object.entries(u).map(function (u) {
                return [u[0], u[1].compile];
              });
            }),
          );
        function ou(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, n = Array(e); t < e; t++) n[t] = u[t];
          return n;
        }
        var lu = 4096,
          iu = new Map(),
          su = 64,
          cu = new Set(['__proto__', 'constructor', 'prototype']);
        function Fu(u, e) {
          if (
            ('string' != typeof e && 'number' != typeof e) ||
            cu.has(String(e)) ||
            null == u ||
            !Object.prototype.hasOwnProperty.call(u, e)
          )
            throw Error('未知字段');
          var t = u[e];
          if ('function' == typeof t) throw Error('字段必须是数据');
          return t;
        }
        var Eu = new Set([
            'sin',
            'cos',
            'tan',
            'asin',
            'acos',
            'atan',
            'sinh',
            'cosh',
            'tanh',
            'asinh',
            'acosh',
            'atanh',
            'sqrt',
            'cbrt',
            'log',
            'log2',
            'ln',
            'lg',
            'log10',
            'expm1',
            'log1p',
            'abs',
            'ceil',
            'floor',
            'round',
            'trunc',
            'exp',
            'length',
            'sign',
            'min',
            'max',
            'pow',
            'hypot',
            'atan2',
            'roundTo',
            'fac',
          ]),
          Cu = new Map([
            ['&&', 'and'],
            ['||', 'or'],
            ['??', 'or'],
            ['===', '=='],
            ['!==', '!='],
            ['in', '=='],
          ]),
          du = new Set(Cu.values()),
          Au = (function (u = {}) {
            const e = z(y, !1 !== u.defaultFunctions, u.functions, 'function'),
              t = z(g, !1 !== u.defaultConstants, u.constants, 'constant'),
              n = {
                maxLength: u.maxLength ?? 4096,
                maxDepth: u.maxDepth ?? 64,
                maxArrayLiteral: u.maxArrayLiteral ?? 1e3,
              },
              D = u.maxStringLength ?? 1e5,
              r = u.maxArrayLength ?? 1e4,
              a = (u) => {
                const a = I(u, n);
                return Object.freeze({
                  source: u,
                  ast: a,
                  evaluate(u = {}) {
                    if (null === u || 'object' != typeof u)
                      throw new A('TYPE', 'context must be an object');
                    return L(a, {
                      functions: e,
                      constants: t,
                      context: u,
                      maxStringLength: D,
                      maxArrayLength: r,
                    });
                  },
                  variables(u = {}) {
                    return U(a, t, Boolean(u.withMembers)).variables;
                  },
                  functions() {
                    return U(a, t, !1).functions;
                  },
                });
              };
            return Object.freeze({
              compile: a,
              evaluate: (u, e) => a(u).evaluate(e),
              check(u) {
                try {
                  return (a(u), null);
                } catch (u) {
                  if (u instanceof A) return u;
                  throw u;
                }
              },
            });
          })({
            maxLength: 8 * lu,
            maxDepth: 2 * su,
            maxArrayLiteral: Math.ceil(lu / 2),
          });
        function pu(u) {
          var e = [],
            t = [],
            n = Array.from(
              u.matchAll(
                /"(?:\\(?:[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])|(?:[\0-!#-\[\]-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]))*"|'(?:\\(?:[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])|(?:[\0-&\(-\[\]-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]))*'|\/\*(?:[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])*?\*\/|\/\/(?:[\0-\t\x0B\f\x0E-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])*|0[Xx][0-9A-Fa-f]+|0[Bb][01]+|(?:[0-9]+\.?[0-9]*|\.[0-9]+)(?:[Ee][\+\x2D]?[0-9]+)?|(?:[\$A-Z_a-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0558\u0559\u0560-\u0588\u058B\u058C\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u208F-\u209F\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309B-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DD\uA7E2\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB6C\uAB6D\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBF]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDED9-\uDEEE\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDF0A\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDB0-\uDDDB\uDDF1\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6F\uDC75-\uDD43\uDD50-\uDE86]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C\uD8B4-\uD8BE][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2-\uDFF6]|\uD823[\uDC00-\uDCDA\uDCFF-\uDD20\uDD80-\uDDF2\uDE00-\uDFFF]|\uD824[\uDC00-\uDD91\uDDA0-\uDDD2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD28\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD68\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA6\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF81\uDF90-\uDF96\uDFCD-\uDFFF]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1E\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]|\uD8BF[\uDC00-\uDC3F])(?:[\$0-9A-Z_a-z\xAA\xB5\xB7\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0300-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u0483-\u0487\u048A-\u052F\u0531-\u0556\u0558\u0559\u0560-\u0588\u058B\u058C\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7-\u05C9\u05D0-\u05EA\u05EF-\u05F2\u0610-\u061A\u0620-\u0669\u066E-\u06D3\u06D5-\u06DC\u06DF-\u06E8\u06EA-\u06FC\u06FF\u0710-\u074A\u074D-\u07B1\u07C0-\u07F5\u07FA\u07FD\u0800-\u082D\u0840-\u085B\u0860-\u086A\u0870-\u0887\u0889-\u088F\u0897-\u08E1\u08E3-\u0963\u0966-\u096F\u0971-\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BC-\u09C4\u09C7\u09C8\u09CB-\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E3\u09E6-\u09F1\u09FC\u09FE\u0A01-\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A59-\u0A5C\u0A5E\u0A66-\u0A75\u0A81-\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABC-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AD0\u0AE0-\u0AE3\u0AE6-\u0AEF\u0AF9-\u0AFF\u0B01-\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3C-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B53-\u0B57\u0B5C\u0B5D\u0B5F-\u0B63\u0B66-\u0B6F\u0B71\u0B82\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD0\u0BD7\u0BE6-\u0BEF\u0C00-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3C-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C58-\u0C5A\u0C5C\u0C5D\u0C60-\u0C63\u0C66-\u0C6F\u0C80-\u0C83\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBC-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CDC-\u0CDE\u0CE0-\u0CE3\u0CE6-\u0CEF\u0CF1-\u0CF3\u0D00-\u0D0C\u0D0E-\u0D10\u0D12-\u0D44\u0D46-\u0D48\u0D4A-\u0D4E\u0D54-\u0D57\u0D5F-\u0D63\u0D66-\u0D6F\u0D7A-\u0D7F\u0D81-\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E01-\u0E3A\u0E40-\u0E4E\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECE\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F18\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E-\u0F47\u0F49-\u0F6C\u0F71-\u0F84\u0F86-\u0F97\u0F99-\u0FBC\u0FC6\u1000-\u1049\u1050-\u109D\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u135D-\u135F\u1369-\u1371\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1715\u171F-\u1734\u1740-\u1753\u1760-\u176C\u176E-\u1770\u1772\u1773\u1780-\u17D3\u17D7\u17DC\u17DD\u17E0-\u17E9\u180B-\u180D\u180F-\u1819\u1820-\u1878\u1880-\u18AA\u18B0-\u18F5\u1900-\u191E\u1920-\u192B\u1930-\u193B\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A1B\u1A20-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AA7\u1AB0-\u1ABD\u1ABF-\u1AF0\u1B00-\u1B4C\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1BF3\u1C00-\u1C37\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CD0-\u1CD2\u1CD4-\u1CFA\u1D00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u200C\u200D\u203F\u2040\u2054\u2071\u207F\u208F-\u209F\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D7F-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2DE0-\u2DFF\u3005-\u3007\u3021-\u302F\u3031-\u3035\u3038-\u303C\u3041-\u3096\u3099-\u309F\u30A1-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66F\uA674-\uA67D\uA67F-\uA6F1\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DD\uA7E2\uA7F1-\uA827\uA82C\uA840-\uA873\uA880-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F7\uA8FB\uA8FD-\uA92D\uA930-\uA953\uA960-\uA97C\uA980-\uA9C0\uA9CF-\uA9D9\uA9E0-\uA9FE\uAA00-\uAA36\uAA40-\uAA4D\uAA50-\uAA59\uAA60-\uAA76\uAA7A-\uAAC2\uAADB-\uAADD\uAAE0-\uAAEF\uAAF2-\uAAF6\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB6C\uAB6D\uAB70-\uABEA\uABEC\uABED\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE00-\uFE0F\uFE20-\uFE2F\uFE33\uFE34\uFE4D-\uFE4F\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF3F\uFF41-\uFF5A\uFF65-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDDFD\uDE80-\uDE9C\uDEA0-\uDED0\uDEE0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF7A\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBF]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00-\uDE03\uDE05\uDE06\uDE0C-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE38-\uDE3A\uDE3F\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE6\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD27\uDD30-\uDD39\uDD40-\uDD65\uDD69-\uDD6D\uDD6F-\uDD85\uDE80-\uDEA9\uDEAB\uDEAC\uDEB0\uDEB1\uDEC2-\uDEC7\uDECB-\uDECF\uDED9-\uDEEE\uDEF0-\uDF1C\uDF27\uDF30-\uDF50\uDF70-\uDF85\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC00-\uDC46\uDC66-\uDC75\uDC7F-\uDCBA\uDCC2\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD00-\uDD34\uDD36-\uDD3F\uDD44-\uDD47\uDD50-\uDD73\uDD76\uDD80-\uDDC4\uDDC9-\uDDCC\uDDCE-\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE37\uDE3E-\uDE41\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEEA\uDEF0-\uDEF9\uDF00-\uDF03\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3B-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF50\uDF57\uDF5D-\uDF63\uDF66-\uDF6C\uDF70-\uDF74\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7-\uDFC0\uDFC2\uDFC5\uDFC7-\uDFCA\uDFCC-\uDFD3\uDFE1\uDFE2]|\uD805[\uDC00-\uDC4A\uDC50-\uDC59\uDC5E-\uDC61\uDC80-\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDB5\uDDB8-\uDDC0\uDDD8-\uDDDD\uDE00-\uDE40\uDE44\uDE50-\uDE59\uDE80-\uDEB8\uDEC0-\uDEC9\uDED0-\uDEE3\uDF00-\uDF1A\uDF1D-\uDF2B\uDF30-\uDF39\uDF40-\uDF46]|\uD806[\uDC00-\uDC3A\uDCA0-\uDCE9\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD35\uDD37\uDD38\uDD3B-\uDD43\uDD50-\uDD59\uDDA0-\uDDA7\uDDAA-\uDDD7\uDDDA-\uDDE1\uDDE3\uDDE4\uDE00-\uDE3E\uDE47\uDE50-\uDE99\uDE9D\uDEB0-\uDEF8\uDF0A\uDF60-\uDF67\uDFC0-\uDFE0\uDFF0-\uDFF9]|\uD807[\uDC00-\uDC08\uDC0A-\uDC36\uDC38-\uDC40\uDC50-\uDC59\uDC72-\uDC8F\uDC92-\uDCA7\uDCA9-\uDCB6\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD47\uDD50-\uDD59\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD8E\uDD90\uDD91\uDD93-\uDD98\uDDA0-\uDDA9\uDDB0-\uDDDB\uDDE0-\uDDE9\uDDF0\uDDF1\uDEE0-\uDEF6\uDF00-\uDF10\uDF12-\uDF3A\uDF3E-\uDF42\uDF50-\uDF5A\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6F\uDC75-\uDD43\uDD50-\uDE86]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C\uD8B4-\uD8BE][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC40-\uDC55\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD39]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDE70-\uDEBE\uDEC0-\uDEC9\uDED0-\uDEED\uDEF0-\uDEF4\uDF00-\uDF36\uDF40-\uDF43\uDF50-\uDF59\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDD70-\uDD79\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF4F-\uDF87\uDF8F-\uDF9F\uDFE0\uDFE1\uDFE3\uDFE4\uDFF0-\uDFF6]|\uD823[\uDC00-\uDCDA\uDCFF-\uDD20\uDD80-\uDDF2\uDE00-\uDFFF]|\uD824[\uDC00-\uDD91\uDDA0-\uDDD2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD28\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD68\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99\uDC9D\uDC9E]|\uD833[\uDCF0-\uDCF9\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD27\uDD28\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44\uDE50-\uDE52\uDE5B\uDE5C\uDE5F\uDE80\uDE81]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA6\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD837[\uDF00-\uDF81\uDF90-\uDF96\uDFCD-\uDFFF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC30-\uDC6D\uDC8F\uDD00-\uDD2C\uDD30-\uDD3D\uDD40-\uDD49\uDD4E\uDE90-\uDEAE\uDEC0-\uDEF9]|\uD839[\uDCD0-\uDCF9\uDDD0-\uDDFA\uDEC0-\uDEDE\uDEE0-\uDEF5\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDCD0-\uDCD6\uDD00-\uDD4B\uDD50-\uDD59]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD83E[\uDFF0-\uDFF9]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1E\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]|\uD8BF[\uDC00-\uDC3F]|\uDB40[\uDD00-\uDDEF])*|===|!==|==|!=|>=|<=|&&|\|\||\?\?|(?:[\0-\x08\x0E-\x1F!-\x9F\xA1-\u167F\u1681-\u1FFF\u200B-\u2027\u202A-\u202E\u2030-\u205E\u2060-\u2FFF\u3001-\uD7FF\uE000-\uFEFE\uFF00-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g,
              ),
            ).filter(function (u) {
              var e = u[0];
              return !e.startsWith('/*') && !e.startsWith('//');
            }),
            D = n.map(function (u) {
              return u[0];
            });
          function r(u, e) {
            return Object.assign(Error(u), { offset: n[e].index });
          }
          var a,
            o = !1,
            l = 0,
            i = D.map(function (u, n) {
              var a = D[n + 1],
                i = '.' === D[n - 1];
              if (';' === u) throw r('只支持单个公式', n);
              if (',' === u && (!o || !a || [']', ')'].includes(a)))
                throw r('无效公式', n);
              if ('(' === u || '[' === u) {
                if (++l > su) throw Error('公式嵌套过深');
              } else (')' !== u && ']' !== u) || l--;
              var s = u;
              if ('(' !== u || o)
                if (i || (!Cu.has(u) && !du.has(u)))
                  if ('!' === u && o) s = '.factorial';
                  else if (i || ('!' !== u && 'not' !== u))
                    if (
                      !/^(?:[\$A-Z_a-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0558\u0559\u0560-\u0588\u058B\u058C\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u208F-\u209F\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309B-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DD\uA7E2\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB6C\uAB6D\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBF]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDED9-\uDEEE\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDF0A\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDB0-\uDDDB\uDDF1\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6F\uDC75-\uDD43\uDD50-\uDE86]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C\uD8B4-\uD8BE][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2-\uDFF6]|\uD823[\uDC00-\uDCDA\uDCFF-\uDD20\uDD80-\uDDF2\uDE00-\uDFFF]|\uD824[\uDC00-\uDD91\uDDA0-\uDDD2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD28\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD68\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA6\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF81\uDF90-\uDF96\uDFCD-\uDFFF]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1E\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]|\uD8BF[\uDC00-\uDC3F])/.test(
                        u,
                      ) ||
                      (!i && ['true', 'false', 'PI', 'E'].includes(u))
                    )
                      /^['"]/.test(u)
                        ? (s = u.replace(
                            /\\(?:u[\da-fA-F]{4}|[\s\S])/g,
                            function (e) {
                              if ("\\'" === e) return e;
                              var t = JSON.parse('"' + e + '"');
                              return t === u[0] || '\\' === t ? '\\' + t : t;
                            },
                          ))
                        : /^[\d.]/.test(u) &&
                          '.' !== u &&
                          (/^0[xXbB]/.test(u) && (s = String(Number(u))),
                          '!' === a && (s = '(' + s + ')'));
                    else {
                      if (cu.has(u)) throw r('未知字段', n);
                      ((s = 'v' + e.length), e.push(u));
                    }
                  else s = '(' === a ? 'negate' : 'not';
                else (t.push(u), (s = Cu.get(u) || u));
              else s = 'group(';
              return (
                (o =
                  /^(?:v\d+|true|false|PI|E|negate)$/.test(s) ||
                  (/^['"\d.]/.test(u) && '.' !== u) ||
                  [')', ']', '.factorial'].includes(s)),
                s
              );
            }),
            s = i.join(' ');
          try {
            a = Au.compile(s).ast;
          } catch (e) {
            var c = e.index;
            if (!Number.isInteger(c)) throw e;
            for (
              var F,
                E = c === s.length ? u.length : void 0,
                C = 0,
                d = (function (u, e) {
                  var t =
                    ('undefined' != typeof Symbol && u[Symbol.iterator]) ||
                    u['@@iterator'];
                  if (t) return (t = t.call(u)).next.bind(t);
                  if (
                    Array.isArray(u) ||
                    (t = (function (u, e) {
                      if (u) {
                        if ('string' == typeof u) return ou(u, e);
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
                              ? ou(u, e)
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
                })(i.entries());
              !(F = d()).done;
            ) {
              var A = F.value,
                p = A[0],
                m = A[1];
              if (c === C || (c > C && c < C + m.length && m === D[p])) {
                E = n[p].index + c - C;
                break;
              }
              C += m.length + 1;
            }
            throw Object.assign(
              Error(e.message.replace(/ at character \d+$/, '')),
              { offset: E },
            );
          }
          var h = function (u) {
              return e[Number(u.slice(1))];
            },
            f = 0;
          return (function u(e, n) {
            if (n > su) throw Error('公式嵌套过深');
            var D = function (e) {
              return u(e, n + 1);
            };
            switch (e.type) {
              case 'Literal':
                return function () {
                  return e.value;
                };
              case 'Identifier':
                if ('PI' === e.name || 'E' === e.name)
                  return function () {
                    return g[e.name];
                  };
                var r = h(e.name);
                return 'null' === r
                  ? function () {
                      return null;
                    }
                  : 'undefined' === r
                    ? function () {}
                    : function (u) {
                        return Fu(u, r);
                      };
              case 'Member':
                var a = D(e.object);
                if (!e.computed && 'Literal' === e.property.type) {
                  if ('factorial' === e.property.value)
                    return function (u) {
                      return y.fac(eu(a(u)));
                    };
                  var o = h(String(e.property.value));
                  return function (u) {
                    return Fu(a(u), o);
                  };
                }
                var l = D(e.property);
                return function (u) {
                  return Fu(a(u), l(u));
                };
              case 'Unary':
                var i = D(e.argument);
                return 'not' === e.operator
                  ? function (u) {
                      return !i(u);
                    }
                  : '-' === e.operator
                    ? function (u) {
                        return -eu(i(u));
                      }
                    : function (u) {
                        return +eu(i(u));
                      };
              case 'Binary':
                var s = D(e.left);
                return (function (u, e, t) {
                  switch (u) {
                    case 'and':
                      return function (u) {
                        return !!e(u) && !!t(u);
                      };
                    case 'or':
                      return function (u) {
                        return !!e(u) || !!t(u);
                      };
                    case '&&':
                      return function (u) {
                        return e(u) && t(u);
                      };
                    case '||':
                      return function (u) {
                        return e(u) || t(u);
                      };
                    case '??':
                      return function (u) {
                        var n;
                        return null !== (n = e(u)) && void 0 !== n ? n : t(u);
                      };
                    case '===':
                      return function (u) {
                        return e(u) === t(u);
                      };
                    case '!==':
                      return function (u) {
                        return e(u) !== t(u);
                      };
                    case 'in':
                      return function (u) {
                        var n = e(u),
                          D = t(u);
                        if (!Array.isArray(D) && 'string' != typeof D)
                          throw Error('in 需要数组或字符串');
                        return -1 !== Array.prototype.indexOf.call(D, n);
                      };
                  }
                  return function (n) {
                    var D = eu(e(n)),
                      r = eu(t(n));
                    switch (u) {
                      case '==':
                        return D == r;
                      case '!=':
                        return D != r;
                      case '<':
                        return D < r;
                      case '>':
                        return D > r;
                      case '<=':
                        return D <= r;
                      case '>=':
                        return D >= r;
                      case '+':
                        return D + r;
                      case '-':
                        return D - r;
                      case '*':
                        return D * r;
                      case '/':
                        return D / r;
                      case '%':
                        return D % r;
                      case '^':
                        return Math.pow(D, r);
                      default:
                        throw Error('不支持的公式运算符');
                    }
                  };
                })(du.has(e.operator) ? t[f++] : e.operator, s, D(e.right));
              case 'Conditional':
                var c = D(e.test),
                  F = D(e.consequent),
                  E = D(e.alternate);
                return function (u) {
                  return c(u) ? F(u) : E(u);
                };
              case 'Array':
                var C = e.elements.map(D);
                return function (u) {
                  return C.map(function (e) {
                    return e(u);
                  });
                };
              case 'Call':
                if ('group' === e.callee || 'negate' === e.callee) {
                  if (1 !== e.args.length) throw Error('无效公式');
                  if ('group' === e.callee) return u(e.args[0], n);
                  var d = D(e.args[0]);
                  return function (u) {
                    return !d(u);
                  };
                }
                return (function (u, e) {
                  var t = au.get(u);
                  if (t) return t(e);
                  if ('if' === u)
                    return function (u) {
                      var t = e.map(function (e) {
                          return eu(e(u));
                        }),
                        n = t[0],
                        D = t[1],
                        r = t[2];
                      return n ? D : r;
                    };
                  if (!Eu.has(u)) throw Error('未知公式函数');
                  var n = y[u];
                  return 'length' === u && 1 === e.length
                    ? function (u) {
                        var t = e[0](u);
                        return Array.isArray(t) ? t.length : n(eu(t));
                      }
                    : function (u) {
                        return (
                          (t = n),
                          (D = e.map(function (e) {
                            return eu(e(u));
                          })),
                          t.apply(void 0, D)
                        );
                        var t, D;
                      };
                })(h(e.callee), e.args.map(D));
            }
          })(a, 0);
        }
        function mu(u) {
          if ('string' != typeof u || u.length > lu)
            throw Error('单条公式最多支持 4096 个字符');
          var e = iu.get(u);
          if (!e) {
            try {
              e = pu(u);
            } catch (u) {
              e = u instanceof Error ? u : Error('无效公式');
            }
            (iu.size >= 256 && iu.delete(iu.keys().next().value), iu.set(u, e));
          }
          if (e instanceof Error) throw e;
          return e;
        }
        function hu(u, e) {
          if (!u) return !1;
          try {
            return mu(u)(e);
          } catch (u) {
            return '';
          }
        }
        var fu = require('lodash/camelCase'),
          Bu = t.n(fu);
        function vu(u, e, t) {
          return 'input-table' !== t &&
            'event-action' !== t &&
            !(0, F.isBorderType)(t) &&
            (0, F.isObject)(e)
            ? Object.assign({}, u, e)
            : e;
        }
        function yu(u) {
          var e = {};
          return (
            u &&
              Object.keys(u).forEach(function (t) {
                t.indexOf('-') > 0 ? (e[Bu()(t)] = u[t]) : (e[t] = u[t]);
              }),
            e
          );
        }
        function gu(u) {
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
        function bu(u, e, t, n) {
          var D = { configurable: !0, enumerable: !0 };
          return ((D[u] = n), Object.defineProperty(e, t, D));
        }
        var Su = F.TypeDataList.jsonschema,
          wu = (function () {
            function u(u) {
              ((this.state = void 0),
                (this.pageScreen = 'mobileScreen'),
                (this.jsonSchema = {}),
                (this.state = { rootJSONStore: u }),
                (0, E.makeObservable)(this));
            }
            var t = u.prototype;
            return (
              (t.setPageScreen = function (u) {
                this.pageScreen =
                  'wideScreen' === u || u ? 'wideScreen' : 'mobileScreen';
              }),
              (t.initJSONSchemaData = function (u) {
                u && 0 !== Object.keys(u).length
                  ? d()(u, this.jsonSchema) ||
                    (this.jsonSchema = (0, F.normalizeSchema)(u))
                  : (this.jsonSchema = (0, F.objClone)(Su));
              }),
              (t.JSONSchemaChange = function (u, t) {
                var n = this.jsonSchema;
                u && 0 !== Object.keys(u).length
                  ? (this.jsonSchema = (0, F.normalizeSchema)(u))
                  : (this.jsonSchema = (0, F.objClone)(Su));
                var D = this.state.rootJSONStore.JSONEditorStore,
                  r = arguments.length > 1,
                  a = r ? t : null == D ? void 0 : D.jsonData,
                  o = (0, F.schema2json)(
                    this.jsonSchema,
                    this.jsonSchema.reset && !r ? {} : a,
                  );
                if (D)
                  if (
                    'object' !== this.jsonSchema.type ||
                    this.jsonSchema.reset ||
                    r
                  )
                    D.jsonData = r ? vu(t, o, this.jsonSchema.type) : o;
                  else {
                    for (
                      var l = e()({}, a),
                        i = 0,
                        s = Object.keys(
                          null !== (c = null == n ? void 0 : n.properties) &&
                            void 0 !== c
                            ? c
                            : {},
                        );
                      i < s.length;
                      i++
                    ) {
                      var c;
                      delete l[s[i]];
                    }
                    D.jsonData = vu(l, o, 'object');
                  }
              }),
              bu('get', t, 'JSONSchemaObj', function () {
                return (0, E.toJS)(this.jsonSchema);
              }),
              bu('get', t, 'lastUpdateTime', function () {
                var u = this.jsonSchema.lastUpdateTime;
                return u ? new Date(u).getTime() : new Date().getTime();
              }),
              (t.indexRoute2keyRoute = function (u) {
                return (0, F.indexRoute2keyRoute)(u, this.jsonSchema);
              }),
              (t.keyRoute2indexRoute = function (u) {
                return (0, F.keyRoute2indexRoute)(u, this.jsonSchema);
              }),
              (t.getSchemaByIndexRoute = function (u) {
                return (0, F.getSchemaByIndexRoute)(u, this.jsonSchema, !0);
              }),
              (t.getSchemaByKeyRoute = function (u) {
                return (0, F.getSchemaByKeyRoute)(u, this.jsonSchema, !0);
              }),
              u
            );
          })();
        function xu(u) {
          return 'string' == typeof u ? u.trim().toLowerCase() : '';
        }
        function Nu(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, n = Array(e); t < e; t++) n[t] = u[t];
          return n;
        }
        function Ou(u) {
          return !(null == u || !u.readOnly) && 'event-action' !== xu(u.type);
        }
        function ju(u) {
          var e;
          return (
            !!Ou(u) ||
            ('array' === (null == u ? void 0 : u.type)
              ? ju(u.items)
              : 'object' === (null == u ? void 0 : u.type) &&
                Object.values(
                  null !== (e = u.properties) && void 0 !== e ? e : {},
                ).some(ju))
          );
        }
        function ku(u, e, t) {
          void 0 === t && (t = !1);
          for (
            var n,
              D = u,
              r = (function (u, e) {
                var t =
                  ('undefined' != typeof Symbol && u[Symbol.iterator]) ||
                  u['@@iterator'];
                if (t) return (t = t.call(u)).next.bind(t);
                if (
                  Array.isArray(u) ||
                  (t = (function (u, e) {
                    if (u) {
                      if ('string' == typeof u) return Nu(u, e);
                      var t = {}.toString.call(u).slice(8, -1);
                      return (
                        'Object' === t &&
                          u.constructor &&
                          (t = u.constructor.name),
                        'Map' === t || 'Set' === t
                          ? Array.from(u)
                          : 'Arguments' === t ||
                              /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                            ? Nu(u, e)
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
              })(e);
            !(n = r()).done;
          ) {
            var a,
              o = n.value;
            if (Ou(D)) return !0;
            D =
              'array' === (null == D ? void 0 : D.type)
                ? D.items
                : null == D || null === (a = D.properties) || void 0 === a
                  ? void 0
                  : a[o];
          }
          return t ? Ou(D) : ju(D);
        }
        function Ru(u, e) {
          var t =
            ('undefined' != typeof Symbol && u[Symbol.iterator]) ||
            u['@@iterator'];
          if (t) return (t = t.call(u)).next.bind(t);
          if (
            Array.isArray(u) ||
            (t = (function (u, e) {
              if (u) {
                if ('string' == typeof u) return Mu(u, e);
                var t = {}.toString.call(u).slice(8, -1);
                return (
                  'Object' === t && u.constructor && (t = u.constructor.name),
                  'Map' === t || 'Set' === t
                    ? Array.from(u)
                    : 'Arguments' === t ||
                        /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                      ? Mu(u, e)
                      : void 0
                );
              }
            })(u)) ||
            (e && u && 'number' == typeof u.length)
          ) {
            t && (u = t);
            var n = 0;
            return function () {
              return n >= u.length ? { done: !0 } : { done: !1, value: u[n++] };
            };
          }
          throw new TypeError(
            'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
          );
        }
        function Mu(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, n = Array(e); t < e; t++) n[t] = u[t];
          return n;
        }
        ((0, c.__decorate)([E.observable], wu.prototype, 'pageScreen', void 0),
          (0, c.__decorate)([E.observable], wu.prototype, 'jsonSchema', void 0),
          (0, c.__decorate)(
            [E.action.bound],
            wu.prototype,
            'setPageScreen',
            null,
          ),
          (0, c.__decorate)(
            [E.action.bound],
            wu.prototype,
            'initJSONSchemaData',
            null,
          ),
          (0, c.__decorate)(
            [E.action.bound],
            wu.prototype,
            'JSONSchemaChange',
            null,
          ),
          (0, c.__decorate)([E.computed], wu.prototype, 'JSONSchemaObj', null),
          (0, c.__decorate)([E.computed], wu.prototype, 'lastUpdateTime', null),
          (0, c.__decorate)(
            [E.action.bound],
            wu.prototype,
            'indexRoute2keyRoute',
            null,
          ),
          (0, c.__decorate)(
            [E.action.bound],
            wu.prototype,
            'keyRoute2indexRoute',
            null,
          ),
          (0, c.__decorate)(
            [E.action.bound],
            wu.prototype,
            'getSchemaByIndexRoute',
            null,
          ),
          (0, c.__decorate)(
            [E.action.bound],
            wu.prototype,
            'getSchemaByKeyRoute',
            null,
          ));
        var Pu,
          _u = 200,
          Iu = new Map(),
          Tu = new Map();
        function Ju(u) {
          for (var e, t = 0, n = Ru(u.keys()); !(e = n()).done;) {
            var D = e.value;
            if ((u.delete(D), ++t === _u)) break;
          }
        }
        function Vu(u) {
          if (!u || 'object' != typeof u || Array.isArray(u)) return new Map();
          for (var e = new Map(Object.entries(u)); e.size > 500;) Ju(e);
          return e;
        }
        function Ku(u) {
          var e = Iu.get(u);
          if (!e) {
            var t;
            try {
              t = JSON.parse(window.sessionStorage.getItem(u) || 'null');
            } catch (u) {}
            ((e = {
              collapse: Vu(null == t ? void 0 : t.collapse),
              formData: Vu(null == t ? void 0 : t.formData),
              recentColors: Vu(null == t ? void 0 : t.recentColors),
            }),
              Iu.set(u, e));
          }
          return e;
        }
        function Lu(u) {
          var e, t;
          return (
            (null !==
              (e =
                null === (t = u.options) || void 0 === t
                  ? void 0
                  : t.documentVersion) && void 0 !== e
              ? e
              : '1.0') + '|'
          );
        }
        function zu(u) {
          var e;
          if (
            'undefined' != typeof window &&
            !1 !==
              (null == u || null === (e = u.options) || void 0 === e
                ? void 0
                : e.cache)
          )
            return null == u ? void 0 : u.editorKey;
        }
        function Uu(u, e) {
          var t = Iu.get(u);
          function n() {
            window.sessionStorage.setItem(
              u,
              JSON.stringify({
                collapse: Object.fromEntries(t.collapse),
                formData: Object.fromEntries(t.formData),
                recentColors: Object.fromEntries(t.recentColors),
              }),
            );
          }
          try {
            n();
          } catch (u) {
            if (
              !(function (u) {
                var e = u;
                return (
                  'QuotaExceededError' === (null == e ? void 0 : e.name) ||
                  'NS_ERROR_DOM_QUOTA_REACHED' ===
                    (null == e ? void 0 : e.name) ||
                  22 === (null == e ? void 0 : e.code) ||
                  1014 === (null == e ? void 0 : e.code)
                );
              })(u)
            )
              return;
            for (var D, r = Ru(e); !(D = r()).done;) {
              var a = D.value;
              Ju(t[a]);
            }
            try {
              n();
            } catch (u) {}
          }
        }
        function qu() {
          var u, e;
          Tu.size ||
            void 0 === Pu ||
            (clearTimeout(Pu),
            (Pu = void 0),
            null === (u = (e = window).removeEventListener) ||
              void 0 === u ||
              u.call(e, 'pagehide', Hu));
        }
        function Hu() {
          for (var u, e = Ru(Tu); !(u = e()).done;) {
            var t = u.value;
            Uu(t[0], t[1]);
          }
          (Tu.clear(), qu());
        }
        function Wu(u, e) {
          var t,
            n,
            D = Tu.get(u);
          (D || Tu.set(u, (D = new Set())),
            D.add(e),
            void 0 === Pu &&
              (null === (t = (n = window).addEventListener) ||
                void 0 === t ||
                t.call(n, 'pagehide', Hu),
              (Pu = setTimeout(Hu, 150))));
        }
        function $u(u) {
          (Tu.delete(u), Iu.delete(u), qu());
        }
        function Yu(u) {
          if (u && 'undefined' != typeof window) {
            $u(u);
            try {
              window.sessionStorage.removeItem(u);
            } catch (u) {}
          }
        }
        function Xu(u, e, t) {
          var n = zu(u);
          if (n) return Ku(n)[e].get(Lu(u) + t);
        }
        function Gu(u, e, t, n) {
          var D = zu(u);
          if (D) {
            var r = Ku(D)[e],
              a = Lu(u) + t;
            Object.is(r.get(a), n) ||
              (r.delete(a),
              void 0 !== n && r.set(a, n),
              r.size > 500 && Ju(r),
              Wu(D, e));
          }
        }
        function Zu(u, e, t) {
          var n = zu(u);
          if (n) {
            for (
              var D,
                r = Ku(n).formData,
                a = Lu(u) + (e ? e + '-' : ''),
                o = r.size,
                l = Ru(r.keys());
              !(D = l()).done;
            ) {
              var i = D.value;
              if (i.startsWith(a)) {
                var s = i.slice(a.length).split('-')[0];
                /^\d+$/.test(s) && Number(s) >= t && r.delete(i);
              }
            }
            o !== r.size && Wu(n, 'formData');
          }
        }
        function Qu(u, e, t) {
          var n = zu(u);
          if (n) {
            var D,
              r = 'active:' + e,
              a = Xu(u, 'collapse', r);
            Number.isInteger(a) &&
              a >= 0 &&
              Gu(
                u,
                'collapse',
                r,
                null !== (D = t(a)) && void 0 !== D ? D : -1,
              );
            for (
              var o,
                l = Ku(n).collapse,
                i = Lu(u),
                s = e ? e + '-' : '',
                c = ['collapse:', 'active:'].map(function (u) {
                  return i + u + s;
                }),
                F = new Map(),
                E = function () {
                  var u = o.value,
                    e = u[0],
                    D = u[1],
                    r = c.find(function (u) {
                      return e.startsWith(u);
                    });
                  if (!r) return 0;
                  var a = /^(\d+)(-.*)?$/.exec(e.slice(r.length));
                  if (!a) return 0;
                  var i = Number(a[1]),
                    s = t(i);
                  if (s === i) return 0;
                  (l.delete(e),
                    void 0 !== s && F.set(r + s + (a[2] || ''), D),
                    Wu(n, 'collapse'));
                },
                C = Ru(l);
              !(o = C()).done;
            )
              E();
            for (var d, A = Ru(F); !(d = A()).done;) {
              var p = d.value,
                m = p[0],
                h = p[1];
              l.set(m, h);
            }
          }
        }
        function ue(u, e, t, n) {
          (void 0 === t && (t = 5), void 0 === n && (n = !0));
          var D = Number.isSafeInteger(t) && t > 0 ? t : 5,
            r = n ? Math.ceil(u / D) : 1,
            a = Math.max(1, Math.min(e, r)),
            o = (a - 1) * D;
          return { page: a, start: o, end: n ? o + D : u, pageSize: D };
        }
        var ee = new WeakMap(),
          te = 1;
        function ne(u) {
          var e = ee.get(u);
          for (e || ((e = []), ee.set(u, e)); e.length < u.length;)
            e.push(te++);
          return e;
        }
        var De = require('antd');
        function re(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, n = Array(e); t < e; t++) n[t] = u[t];
          return n;
        }
        var ae = 0,
          oe = (function () {
            function u(u) {
              var e = this;
              ((this.state = void 0),
                (this.rootJSONStore = {}),
                (this.editorKey = 'json-editor'),
                (this.triggerChange = !1),
                (this.lastUpdateTime = 0),
                (this.jsonData = null),
                (this.options = {}),
                (this.onChange = function () {}),
                (this.readField = function (u) {
                  return (0, F.getJsonDataByKeyRoute)(u, e.jsonData);
                }),
                (this.getJSONDataByKeyRoute = function (u, t) {
                  var n = t || e.jsonData;
                  return (0, F.getJsonDataByKeyRoute)(u, n, !0);
                }),
                (this.state = { rootJSONStore: u }),
                (0, E.makeObservable)(this));
            }
            var e,
              t,
              n = u.prototype;
            return (
              (n.initEditorKey = function (u) {
                this.editorKey =
                  u || 'json-editor-anonymous:' + Date.now() + ':' + ++ae;
              }),
              (n.updateLastTime = function (u) {
                this.lastUpdateTime = u || new Date().getTime();
              }),
              (n.triggerChangeAction = function () {
                this.triggerChange = !this.triggerChange;
              }),
              (n.initJSONData = function (u) {
                var e,
                  t =
                    (null === (e = this.state.rootJSONStore.JSONSchemaStore) ||
                    void 0 === e
                      ? void 0
                      : e.jsonSchema) || {};
                if (!d()(u, this.jsonData) && t && !(0, F.isEmptySchema)(t)) {
                  var n = (0, F.schema2json)(
                    t,
                    'object' === t.type ? (null != u ? u : {}) : u,
                  );
                  this.jsonData = vu(u, n, t.type);
                }
              }),
              (n.initOnChange = function (u) {
                this.onChange = 'function' == typeof u ? u : function () {};
              }),
              (n.setOptions = function (u) {
                ((this.options = u || {}),
                  Number.isFinite(null == u ? void 0 : u.documentVersion) &&
                    (this.lastUpdateTime = u.documentVersion));
              }),
              (e = n),
              ((t = { configurable: !0, enumerable: !0 }).get = function () {
                return (0, E.toJS)(this.jsonData);
              }),
              Object.defineProperty(e, 'JSONEditorObj', t),
              (n.jsonDataChange = function () {
                (this.updateLastTime(), this.onChange(this.JSONEditorObj));
              }),
              (n.jsonChange = function (u) {
                var e;
                ku(
                  null === (e = this.state.rootJSONStore.JSONSchemaStore) ||
                    void 0 === e
                    ? void 0
                    : e.jsonSchema,
                  [],
                ) || ((this.jsonData = u), this.jsonDataChange());
              }),
              (n.updateFormValueData = function (u, e, t, n) {
                var D;
                void 0 === n && (n = 'input');
                var r = (0, F.fieldPath)(u);
                if (
                  !ku(
                    null === (D = this.state.rootJSONStore.JSONSchemaStore) ||
                      void 0 === D
                      ? void 0
                      : D.jsonSchema,
                    r,
                  ) &&
                  !r.some(function (u) {
                    return !u.trim() || '__proto__' === u;
                  })
                ) {
                  if ('cache' !== n && !1 !== this.options.cache && '' !== u) {
                    var a,
                      o,
                      l =
                        null ===
                          (a = (0, F.getSchemaByKeyRoute)(
                            u,
                            null ===
                              (o = this.state.rootJSONStore.JSONSchemaStore) ||
                              void 0 === o
                              ? void 0
                              : o.jsonSchema,
                          )) || void 0 === a
                          ? void 0
                          : a.type;
                    l &&
                      Gu(
                        this,
                        'formData',
                        u + '-' + l,
                        null == e
                          ? void 0
                          : { value: e, timestamp: Date.now() },
                      );
                  }
                  if ('' !== u) {
                    var i = this.jsonData;
                    if (!i || 'object' != typeof i) return;
                    for (
                      var s,
                        c = r.pop(),
                        E = (function (u, e) {
                          var t =
                            ('undefined' != typeof Symbol &&
                              u[Symbol.iterator]) ||
                            u['@@iterator'];
                          if (t) return (t = t.call(u)).next.bind(t);
                          if (
                            Array.isArray(u) ||
                            (t = (function (u, e) {
                              if (u) {
                                if ('string' == typeof u) return re(u, e);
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
                                      ? re(u, e)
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
                      !(s = E()).done;
                    ) {
                      var C = s.value;
                      if (
                        ((Object.prototype.hasOwnProperty.call(i, C) &&
                          null != i[C]) ||
                          (i[C] = {}),
                        'object' != typeof (i = i[C]))
                      )
                        return;
                    }
                    i[c] = e;
                  } else this.jsonData = e;
                  t || this.jsonDataChange();
                }
              }),
              (n.writableRows = function (u) {
                var e;
                if (
                  !ku(
                    null === (e = this.state.rootJSONStore.JSONSchemaStore) ||
                      void 0 === e
                      ? void 0
                      : e.jsonSchema,
                    (0, F.fieldPath)(u),
                    !0,
                  )
                ) {
                  var t = this.readField(u);
                  if (Array.isArray(t)) return t;
                  De.message.warning('数据操作异常：当前元素不是数组类型。');
                }
              }),
              (n.arrayChanged = function () {
                (this.triggerChangeAction(), this.jsonDataChange());
              }),
              (n.insertRow = function (u, e, t, n, D) {
                var r,
                  a = (0, F.getSchemaByKeyRoute)(
                    u,
                    null === (r = this.state.rootJSONStore.JSONSchemaStore) ||
                      void 0 === r
                      ? void 0
                      : r.jsonSchema,
                  ),
                  o = null == a ? void 0 : a['maximum-child'];
                if (!(null != o && '' !== o && e.length >= o))
                  return (
                    Zu(this, u, t),
                    Qu(this, u, function (u) {
                      return u < t ? u : u + 1;
                    }),
                    void 0 === D
                      ? (function (u, e) {
                          ne(u).splice(e, 0, te++);
                        })(e, t)
                      : ne(e).splice(t, 0, D),
                    e.splice(t, 0, n),
                    this.arrayChanged(),
                    t
                  );
              }),
              (n.deleteArrayIndex = function (u, e) {
                var t,
                  n = this,
                  D = this.writableRows(u);
                if (!(!D || !Number.isInteger(e) || e < 0 || e >= D.length)) {
                  var r = (0, F.getSchemaByKeyRoute)(
                    u,
                    null === (t = this.state.rootJSONStore.JSONSchemaStore) ||
                      void 0 === t
                      ? void 0
                      : t.jsonSchema,
                  );
                  if (
                    !(D.length <= (null == r ? void 0 : r['minimum-child']))
                  ) {
                    (Zu(this, u, e),
                      Qu(this, u, function (u) {
                        return u === e ? void 0 : u > e ? u - 1 : u;
                      }));
                    var a = ne(D).splice(e, 1)[0],
                      o = D.splice(e, 1)[0];
                    this.arrayChanged();
                    var l = ne(D)[e],
                      i = !1;
                    return (0, E.action)(function () {
                      if (!i && n.writableRows(u) === D) {
                        var t = ne(D).indexOf(l),
                          r = t >= 0 ? t : Math.min(e, D.length),
                          s = n.insertRow(u, D, r, o, a);
                        return ((i = void 0 !== s), s);
                      }
                    });
                  }
                }
              }),
              (n.addArrayItem = function (u, e) {
                var t,
                  n,
                  D = this.writableRows(u);
                if (D) {
                  if (null != e) {
                    if (!Number.isInteger(e) || e < 0 || e >= D.length) return;
                    return this.insertRow(u, D, e + 1, (0, E.toJS)(D[e]));
                  }
                  var r = (0, F.getSchemaByKeyRoute)(
                      u,
                      null === (t = this.state.rootJSONStore.JSONSchemaStore) ||
                        void 0 === t
                        ? void 0
                        : t.jsonSchema,
                    ),
                    a =
                      null !== (n = null == r ? void 0 : r.items) &&
                      void 0 !== n
                        ? n
                        : { type: 'object' },
                    o = (0, F.schema2json)(a);
                  return (
                    void 0 === o && (o = 'number' === a.type ? 0 : ''),
                    this.insertRow(u, D, D.length, o)
                  );
                }
              }),
              (n.moveArrayItem = function (u, e, t) {
                var n = this.writableRows(u);
                if (
                  !n ||
                  e === t ||
                  ![e, t].every(function (u) {
                    return Number.isInteger(u) && u >= 0 && u < n.length;
                  })
                )
                  return !1;
                var D = Math.min(e, t),
                  r = Math.max(e, t);
                (Zu(this, u, D),
                  Qu(this, u, function (u) {
                    return u === e
                      ? t
                      : u < D || u > r
                        ? u
                        : u + (e < t ? -1 : 1);
                  }));
                var a = ne(n);
                return (
                  a.splice(t, 0, a.splice(e, 1)[0]),
                  n.splice(t, 0, n.splice(e, 1)[0]),
                  this.arrayChanged(),
                  !0
                );
              }),
              (n.sortArrayItem = function (u, e, t) {
                var n = this.writableRows(u);
                if (!(
                  !n ||
                  !Number.isInteger(e) ||
                  e < 0 ||
                  e >= n.length ||
                  (t && 'up' !== t && 'down' !== t)
                )) {
                  var D = e + ('up' === t ? -1 : 1);
                  D < 0 || D >= n.length
                    ? De.message.warning(
                        D < 0
                          ? '数据操作异常：当前数组项已经是第一个元素了。'
                          : '数据操作异常：当前数组项已经是最后一个元素了。',
                      )
                    : this.moveArrayItem(u, e, D) &&
                      De.message.success(
                        '原有数据项' +
                          (e + 1) +
                          '对应的数据内容已' +
                          ('up' === t ? '向上' : '向下') +
                          '移动一级',
                        5,
                      );
                }
              }),
              u
            );
          })();
        ((0, c.__decorate)(
          [E.observable],
          oe.prototype,
          'rootJSONStore',
          void 0,
        ),
          (0, c.__decorate)(
            [E.observable],
            oe.prototype,
            'triggerChange',
            void 0,
          ),
          (0, c.__decorate)(
            [E.observable],
            oe.prototype,
            'lastUpdateTime',
            void 0,
          ),
          (0, c.__decorate)([E.observable], oe.prototype, 'jsonData', void 0),
          (0, c.__decorate)([E.observable], oe.prototype, 'options', void 0),
          (0, c.__decorate)([E.observable], oe.prototype, 'onChange', void 0),
          (0, c.__decorate)(
            [E.action.bound],
            oe.prototype,
            'initEditorKey',
            null,
          ),
          (0, c.__decorate)(
            [E.action.bound],
            oe.prototype,
            'updateLastTime',
            null,
          ),
          (0, c.__decorate)(
            [E.action.bound],
            oe.prototype,
            'triggerChangeAction',
            null,
          ),
          (0, c.__decorate)(
            [E.action.bound],
            oe.prototype,
            'initJSONData',
            null,
          ),
          (0, c.__decorate)(
            [E.action.bound],
            oe.prototype,
            'initOnChange',
            null,
          ),
          (0, c.__decorate)([E.action.bound], oe.prototype, 'setOptions', null),
          (0, c.__decorate)([E.computed], oe.prototype, 'JSONEditorObj', null),
          (0, c.__decorate)(
            [E.action.bound],
            oe.prototype,
            'jsonDataChange',
            null,
          ),
          (0, c.__decorate)([E.action.bound], oe.prototype, 'jsonChange', null),
          (0, c.__decorate)(
            [E.action.bound],
            oe.prototype,
            'updateFormValueData',
            null,
          ),
          (0, c.__decorate)(
            [E.action.bound],
            oe.prototype,
            'deleteArrayIndex',
            null,
          ),
          (0, c.__decorate)(
            [E.action.bound],
            oe.prototype,
            'addArrayItem',
            null,
          ),
          (0, c.__decorate)(
            [E.action.bound],
            oe.prototype,
            'moveArrayItem',
            null,
          ),
          (0, c.__decorate)(
            [E.action.bound],
            oe.prototype,
            'sortArrayItem',
            null,
          ));
        var le = function () {
          ((this.JSONSchemaStore = void 0),
            (this.JSONEditorStore = void 0),
            (this.JSONSchemaStore = new wu(this)),
            (this.JSONEditorStore = new oe(this)));
        };
        function ie(u, e) {
          var t,
            n = null == u ? void 0 : u.readField,
            D = e && (0, F.getParentKeyRoute)(e);
          return {
            root: n ? n('') : null == u ? void 0 : u.JSONEditorObj,
            parent: D
              ? null ===
                  (t = n || (null == u ? void 0 : u.getJSONDataByKeyRoute)) ||
                void 0 === t
                ? void 0
                : t(D)
              : void 0,
            parentRoute: D,
          };
        }
        var se = function (u, e) {
          return null != u && Object.prototype.propertyIsEnumerable.call(u, e);
        };
        function ce(u, t) {
          if ('undefined' == typeof Proxy)
            return (0, F.objClone)(e()({}, u, t));
          var n = {},
            D = function (e) {
              return se(t, e) ? t : u;
            },
            r = function (u) {
              return (
                !se(n, u) &&
                  se(D(u), u) &&
                  Object.defineProperty(n, u, {
                    configurable: !0,
                    enumerable: !0,
                    writable: !0,
                    value: (0, F.objClone)(D(u)[u]),
                  }),
                Reflect.get(n, u)
              );
            };
          return new Proxy(n, {
            get: function (u, e) {
              return r(e);
            },
            has: function (e, D) {
              return Reflect.has(n, D) || se(t, D) || se(u, D);
            },
            ownKeys: function () {
              return Array.from(
                new Set(
                  [].concat(
                    Object.keys(u || {}).slice(),
                    Object.keys(t || {}).slice(),
                    Reflect.ownKeys(n),
                  ),
                ),
              );
            },
            getOwnPropertyDescriptor: function (u, e) {
              return (r(e), Reflect.getOwnPropertyDescriptor(n, e));
            },
          });
        }
        var Fe = require('@ant-design/icons');
        function Ee(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, n = Array(e); t < e; t++) n[t] = u[t];
          return n;
        }
        function Ce(u) {
          return (
            'function' == typeof u ||
            (null == u ? void 0 : u.$$typeof) ===
              Symbol.for('react.forward_ref') ||
            (null == u ? void 0 : u.$$typeof) === Symbol.for('react.memo') ||
            (null == u ? void 0 : u.$$typeof) === Symbol.for('react.lazy')
          );
        }
        function de(u) {
          if ('undefined' == typeof window) return [];
          var e = xu(u);
          return Object.keys(window.JSONEditorCustomRenderers || {}).filter(
            function (u) {
              return xu(u) === e;
            },
          );
        }
        function Ae(u) {
          var e,
            t = de(u)[0];
          if (t) {
            var n =
                null === (e = window.JSONEditorCustomRenderers) || void 0 === e
                  ? void 0
                  : e[t],
              D = Ce(n) ? n : null == n ? void 0 : n.component;
            return Ce(D) ? D : void 0;
          }
        }
        function pe(u) {
          var e = u.$$typeof,
            t =
              e === Symbol.for('react.memo') || e === Symbol.for('react.lazy')
                ? u
                : (0, s.observer)(u);
          return (0, s.inject)(function (u) {
            return {
              schemaStore: u.JSONSchemaStore,
              jsonStore: u.JSONEditorStore,
            };
          })(t);
        }
        var me = E.observable.map(void 0, { deep: !1 });
        function he(u) {
          return me.get(xu(u));
        }
        function fe(u) {
          return function (t) {
            var n = Be(e()({}, u, { component: t }));
            return null == n ? void 0 : n.component;
          };
        }
        function Be(u) {
          var t = xu(null == u ? void 0 : u.type);
          if (t)
            if (Ce(u.component)) {
              if (!me.has(t)) {
                var n = pe(u.component);
                return (
                  (0, E.runInAction)(function () {
                    return me.set(t, n);
                  }),
                  e()({}, u, { type: t })
                );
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
        function ve(u) {
          var e = xu('string' == typeof u ? u : null == u ? void 0 : u.type);
          e &&
            ((function (u) {
              for (
                var e,
                  t = (function (u, e) {
                    var t =
                      ('undefined' != typeof Symbol && u[Symbol.iterator]) ||
                      u['@@iterator'];
                    if (t) return (t = t.call(u)).next.bind(t);
                    if (
                      Array.isArray(u) ||
                      (t = (function (u, e) {
                        if (u) {
                          if ('string' == typeof u) return Ee(u, e);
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
                                ? Ee(u, e)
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
                  })(de(u));
                !(e = t()).done;
              ) {
                var n = e.value;
                delete window.JSONEditorCustomRenderers[n];
              }
            })(e),
            (0, E.runInAction)(function () {
              return me.delete(e);
            }));
        }
        function ye(u, e) {
          var t = null == u ? void 0 : u.type;
          return a.createElement(
            'div',
            { className: 'RuntimeError', role: 'alert' },
            '字段 ',
            a.createElement('code', null, e || '$'),
            ' 缺少渲染器',
            a.createElement('code', null, xu(t) ? t : '（未指定类型）'),
            '，请检查类型名或加载对应插件。',
          );
        }
        function ge(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, n = Array(e); t < e; t++) n[t] = u[t];
          return n;
        }
        var be = new Set([
            'input',
            'number',
            'boolean',
            'slider',
            'input-rate',
            'quantity',
            'date',
            'time',
            'date-time',
            'radio',
            'select',
            'checkboxes',
            'button-group-select',
            'cascader',
          ]),
          Se =
            /password|passwd|secret|token|api.?key|authorization|credential|private.?key|密码|密钥|口令/i;
        function we(u, e, t, n) {
          return !(
            !u ||
            u.typeOn ||
            u.hidden ||
            u.sensitive ||
            'password' === u.inputType ||
            Se.test(e + ' ' + (u.title || '')) ||
            (u.onShow &&
              ('string' != typeof u.onShow || !hu(u.onShow, ce(t, n))))
          );
        }
        function xe(u) {
          return 'boolean' == typeof u
            ? u
              ? '开启'
              : '关闭'
            : 'number' == typeof u
              ? String(u)
              : 'string' == typeof u
                ? u.trim()
                : '';
        }
        function Ne(u, e) {
          var t = function (u, e) {
            return Array.isArray(u)
              ? u.find(function (u) {
                  return (null == u ? void 0 : u.value) === e;
                })
              : void 0;
          };
          function n(e) {
            var n, D, r, a;
            if ('cascader' === u.type && Array.isArray(e)) {
              var o = u.options;
              return e
                .map(function (u) {
                  var e,
                    n = t(o, u);
                  return (
                    (o = null == n ? void 0 : n.children),
                    xe(
                      null !== (e = null == n ? void 0 : n.label) &&
                        void 0 !== e
                        ? e
                        : u,
                    )
                  );
                })
                .filter(Boolean)
                .join(' / ');
            }
            var l =
              u.withLabel &&
              null !== (n = null == e ? void 0 : e.value) &&
              void 0 !== n
                ? n
                : e;
            return xe(
              null !==
                (D =
                  null !==
                    (r =
                      null === (a = t(u.options, l)) || void 0 === a
                        ? void 0
                        : a.label) && void 0 !== r
                    ? r
                    : u.withLabel
                      ? null == e
                        ? void 0
                        : e.label
                      : void 0) && void 0 !== D
                ? D
                : l,
            );
          }
          return Array.isArray(e) && (u.multiple || 'checkboxes' === u.type)
            ? e.length
              ? e.map(n).filter(Boolean).join('、')
              : xe(u.placeholder)
            : n(e);
        }
        function Oe(u, e, t, n, D, r) {
          for (
            var a,
              o = [],
              l = (function (u, e) {
                var t =
                  ('undefined' != typeof Symbol && u[Symbol.iterator]) ||
                  u['@@iterator'];
                if (t) return (t = t.call(u)).next.bind(t);
                if (
                  Array.isArray(u) ||
                  (t = (function (u, e) {
                    if (u) {
                      if ('string' == typeof u) return ge(u, e);
                      var t = {}.toString.call(u).slice(8, -1);
                      return (
                        'Object' === t &&
                          u.constructor &&
                          (t = u.constructor.name),
                        'Map' === t || 'Set' === t
                          ? Array.from(u)
                          : 'Arguments' === t ||
                              /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                            ? ge(u, e)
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
              })(n);
            !(a = l()).done;
          ) {
            var i,
              s = a.value;
            if (
              'string' == typeof s &&
              Object.prototype.hasOwnProperty.call(
                null !== (i = u.properties) && void 0 !== i ? i : {},
                s,
              ) &&
              (!u.propertyOrder || u.propertyOrder.includes(s))
            ) {
              var c = u.properties[s];
              if (be.has(null == c ? void 0 : c.type) && we(c, s, t, e)) {
                var F = Ne(c, null == e ? void 0 : e[s]);
                if (
                  F &&
                  (o.push(r ? (c.title || s) + ' · ' + F : F), o.length >= D)
                )
                  break;
              }
            }
          }
          return o;
        }
        function je(u, e, t, n, D) {
          void 0 === D && (D = !1);
          var r = u.items,
            a = u.summaryField,
            o = u.summaryFields;
          if (u.sensitive || !1 === o || (D && !1 === a) || !we(r, '', n, e))
            return '';
          var l = e[t];
          if ('object' !== r.type) return be.has(r.type) ? Ne(r, l) : '';
          var i = 'string' == typeof a,
            s = Array.isArray(o),
            c = !i || (!D && s) ? (s ? o : ['name', 'title', 'label']) : [a];
          return Oe(r, l, n, c, D || !s ? 1 : c.length, !1).join(' · ');
        }
        var ke = require('react-ace'),
          Re = t.n(ke),
          Me =
            (require('ace-builds/src-noconflict/mode-json'),
            require('ace-builds/src-noconflict/theme-solarized_light'),
            require('ace-builds/src-noconflict/theme-monokai'),
            require('@ant-design/colors'));
        function Pe(u) {
          var e = (0, F.parseColor)(u);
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
        function _e(u, e) {
          void 0 === e && (e = 128);
          var t = (0, F.parseColor)(u);
          return t ? (299 * t.r + 587 * t.g + 114 * t.b) / 1e3 < e : null;
        }
        function Ie(u, e) {
          void 0 === e && (e = 175);
          var t = _e(u, e);
          return null === t ? null : t ? '#ffffff' : '#333333';
        }
        function Te(u) {
          var e = u / 255;
          return e <= 0.04045 ? e / 12.92 : Math.pow((e + 0.055) / 1.055, 2.4);
        }
        function Je(u) {
          var e = (0, F.parseColor)(u);
          if (!e) return null;
          var t = e.r,
            n = e.g,
            D = e.b;
          return 0.2126 * Te(t) + 0.7152 * Te(n) + 0.0722 * Te(D);
        }
        function Ve(u, e) {
          void 0 === e && (e = '#ffffff');
          var t = Je(u),
            n = Je(e);
          return null === t || null === n
            ? null
            : (Math.max(t, n) + 0.05) / (Math.min(t, n) + 0.05);
        }
        function Ke(u) {
          var e = Pe(u);
          return e ? (0, Me.generate)(e) : null;
        }
        function Le(u, e) {
          return 'undefined' == typeof document ||
            'undefined' == typeof getComputedStyle
            ? null
            : Pe(
                getComputedStyle(
                  e || document.documentElement,
                ).getPropertyValue(u),
              );
        }
        var ze = 'json-editor:theme-change';
        function Ue(u, e, t) {
          var n, D;
          ((u[e] = t),
            (u[e + '-rgb'] =
              ((n = t),
              (D = (0, F.parseColor)(n)) && D.r + ', ' + D.g + ', ' + D.b)));
        }
        function qe(u) {
          var e = Ke(u);
          if (!e) return null;
          var t = _e(u) ? 5 : 7,
            n = {
              '--brand-color-hover': 'var(--brand-color-' + t + ')',
              '--brand-color-hover-rgb': 'var(--brand-color-' + t + '-rgb)',
              '--je-brand-contrast': Ie(e[5]),
            };
          return (
            e.forEach(function (u, e) {
              return Ue(n, '--brand-color-' + (e + 1), u);
            }),
            n
          );
        }
        function He(u) {
          var e = Ke(u);
          if (!e) return null;
          for (
            var t = Ie(e[5]),
              n = {
                '--color-button-primary-color': t,
                '--color-button-primary-color-hover': t,
              },
              D = {
                '': 6,
                '-hover': _e(u) ? 5 : 7,
                '-active': 7,
                '-tint': 1,
                '-disabled': 3,
                '-secondary': 5,
                '-secondary-hover': 4,
                '-secondary-disabled': 2,
              },
              r = 0,
              a = Object.entries(D);
            r < a.length;
            r++
          ) {
            var o = a[r];
            Ue(n, '--color-button-primary' + o[0], e[o[1] - 1]);
          }
          return n;
        }
        function We(u, e) {
          'undefined' != typeof document &&
            ((function (u, e, t) {
              if ('undefined' != typeof document && document.head) {
                var n = document.getElementById(u);
                if (!n || 'STYLE' === n.tagName) {
                  var D = n || document.createElement('style');
                  (t && !D.hasAttribute(t) && D.setAttribute(t, ''),
                    D.textContent !== e && (D.textContent = e),
                    n || ((D.id = u), document.head.appendChild(D)));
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
            document.dispatchEvent(new Event(ze)));
        }
        function $e(u) {
          var e = qe(u);
          if (e) {
            var t = Ve(u);
            (null !== t &&
              t < 3 &&
              console.warn(
                '[ColorHelper] 品牌色 ' +
                  u +
                  ' 与白色的对比度为 ' +
                  t.toFixed(2) +
                  ':1，使用白字时可能难以辨认。',
              ),
              We('json-editor-brand-vars', e));
          }
        }
        function Ye(u) {
          var e = null === u ? {} : He(u);
          e && We('json-editor-button-vars', e);
        }
        var Xe = a.createContext({});
        function Ge(u) {
          var t = u.theme,
            n = u.darkMode,
            D = u.children,
            r = u.className,
            o = void 0 === r ? 'json-editor-container' : r,
            i = a.useMemo(
              function () {
                return { theme: t, darkMode: n };
              },
              [t, n],
            ),
            s = Pe(
              'string' == typeof t
                ? t
                : (null == t ? void 0 : t.brandColor) || '',
            ),
            c = Pe(
              ('object' == typeof t &&
                (null == t ? void 0 : t.primaryButtonColor)) ||
                '',
            ),
            F = a.useState(function () {
              return Le('--brand-color');
            }),
            E = F[0],
            C = F[1];
          a.useEffect(function () {
            var u = function () {
              return C(Le('--brand-color'));
            };
            return (
              u(),
              document.addEventListener(ze, u),
              function () {
                return document.removeEventListener(ze, u);
              }
            );
          }, []);
          var d = s || E,
            A = a.useMemo(
              function () {
                if (n) {
                  var u = Ke(d || '#1890ff');
                  return (
                    (null == u
                      ? void 0
                      : u
                          .slice(0, 6)
                          .reverse()
                          .find(function (u) {
                            var e;
                            return (
                              (null !== (e = Ve(u, '#30343e')) && void 0 !== e
                                ? e
                                : 0) >= 4.5
                            );
                          })) || '#f0f2f5'
                  );
                }
              },
              [n, d],
            ),
            p = a.useMemo(
              function () {
                return e()(
                  {},
                  s && qe(s),
                  c && He(c),
                  A && { '--je-accent': A },
                );
              },
              [s, c, A],
            ),
            m = [
              s && 'je-theme-brand',
              c && 'je-theme-button',
              n && 'je-theme-dark',
            ]
              .filter(Boolean)
              .join(' '),
            h = !!m || void 0 !== n,
            f = a.useRef(null),
            B = a.useCallback(function () {
              return f.current || document.body;
            }, []),
            v = a.useMemo(
              function () {
                return e()({}, n && { algorithm: De.theme.darkAlgorithm }, {
                  token: e()(
                    {},
                    d && { colorPrimary: d },
                    n && {
                      colorBgContainer: '#1b1d22',
                      colorBgElevated: '#252830',
                      colorBorder: '#434853',
                      colorPrimaryText: A,
                      colorLink: A,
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
              [d, n, A],
            );
          return a.createElement(
            De.ConfigProvider,
            { theme: v, getPopupContainer: h ? B : void 0 },
            h &&
              'undefined' != typeof document &&
              (0, l.createPortal)(
                a.createElement('div', { className: m, style: p, ref: f }),
                document.body,
              ),
            a.createElement(
              'div',
              { className: m ? o + ' ' + m : o, style: p },
              a.createElement(Xe.Provider, { value: i }, D),
            ),
          );
        }
        function Ze(u, e) {
          var t = /\bposition (\d+)\b/i.exec(u.message);
          if (t && +t[1] <= e.length) return +t[1];
          var n = /\bline (\d+) column (\d+)/i.exec(u.message);
          if (n) {
            var D = e.split('\n'),
              r = +n[1] - 1,
              a = +n[2] - 1;
            if (r >= 0 && void 0 !== D[r] && a >= 0 && a <= D[r].length)
              return (
                D.slice(0, r).reduce(function (u, e) {
                  return u + e.length + 1;
                }, 0) + a
              );
          }
          return /unexpected end of JSON input/i.test(u.message)
            ? e.length
            : void 0;
        }
        function Qe(u, e) {
          var t = u.slice(0, e).split('\n'),
            n = t.length - 1,
            D = t[n].length;
          return {
            row: n,
            column: D,
            label: '第 ' + (n + 1) + ' 行，第 ' + (D + 1) + ' 列',
          };
        }
        function ut(u, e) {
          var t =
            ('undefined' != typeof Symbol && u[Symbol.iterator]) ||
            u['@@iterator'];
          if (t) return (t = t.call(u)).next.bind(t);
          if (
            Array.isArray(u) ||
            (t = (function (u, e) {
              if (u) {
                if ('string' == typeof u) return et(u, e);
                var t = {}.toString.call(u).slice(8, -1);
                return (
                  'Object' === t && u.constructor && (t = u.constructor.name),
                  'Map' === t || 'Set' === t
                    ? Array.from(u)
                    : 'Arguments' === t ||
                        /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                      ? et(u, e)
                      : void 0
                );
              }
            })(u)) ||
            (e && u && 'number' == typeof u.length)
          ) {
            t && (u = t);
            var n = 0;
            return function () {
              return n >= u.length ? { done: !0 } : { done: !1, value: u[n++] };
            };
          }
          throw new TypeError(
            'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
          );
        }
        function et(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, n = Array(e); t < e; t++) n[t] = u[t];
          return n;
        }
        function tt(u, e) {
          var t;
          try {
            t = JSON.parse(u);
          } catch (e) {
            return { error: e.message, offset: Ze(e, u) };
          }
          var n = null === t ? 'null' : Array.isArray(t) ? 'array' : typeof t,
            D = 'schema' === e ? 'object' : e;
          return D && D !== n
            ? {
                error: '根值应为 ' + D + '，实际为 ' + n,
                offset: u.search(/\S/),
              }
            : 'schema' === e && 'string' != typeof t.type
              ? { error: 'Schema 缺少 type 字段' }
              : { value: t };
        }
        var nt = /"(?:\\[\s\S]|[^"\\])*"|[^\s,{}[\]:"]+|\S/g;
        function Dt(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, n = Array(e); t < e; t++) n[t] = u[t];
          return n;
        }
        function rt(u) {
          return JSON.stringify(void 0 === u ? {} : u, null, 2);
        }
        t(5040);
        var at = (function (u) {
          function e() {
            for (
              var e, t = arguments.length, n = new Array(t), D = 0;
              D < t;
              D++
            )
              n[D] = arguments[D];
            return (
              ((e = u.call.apply(u, [this].concat(n)) || this).state = {
                draft: rt(e.props.jsonData),
                error: '',
              }),
              (e.ace = void 0),
              (e.formatting = !1),
              (e.offset = void 0),
              (e.timer = void 0),
              (e.pending = void 0),
              (e.emitted = void 0),
              (e.hasEmitted = !1),
              (e.flush = function (u) {
                var t, n;
                (void 0 === u && (u = !0), clearTimeout(e.timer));
                var D = e.pending;
                if (((e.pending = void 0), void 0 !== D && !e.props.readOnly)) {
                  var r = tt(D, e.props.kind),
                    a = r.value,
                    o = r.error,
                    l = r.offset;
                  ((e.offset = l),
                    o
                      ? u && e.setState({ error: o })
                      : e.props.tools &&
                          d()(a, e.hasEmitted ? e.emitted : e.props.jsonData)
                        ? u && e.setState({ error: '' })
                        : ((e.emitted = a),
                          (e.hasEmitted = !0),
                          u && e.setState({ error: '' }),
                          null === (t = (n = e.props).onChange) ||
                            void 0 === t ||
                            t.call(n, a)));
                }
              }),
              (e.edit = function (u) {
                e.props.readOnly ||
                  e.formatting ||
                  ((e.offset = void 0),
                  (e.pending = u),
                  e.setState({ draft: u, error: '' }),
                  clearTimeout(e.timer),
                  (e.timer = setTimeout(e.flush, 250)));
              }),
              (e.prettify = function () {
                var u = e.ace;
                if (u && !e.props.readOnly) {
                  var t = u.session,
                    n = u.getValue(),
                    D = tt(n, e.props.kind),
                    r = D.error,
                    a = D.offset;
                  if (((e.offset = a), r)) e.setState({ error: r });
                  else {
                    var o = (function (u) {
                      for (
                        var e,
                          t = 0,
                          n = '',
                          D = '',
                          r = ut(
                            null !== (a = u.match(nt)) && void 0 !== a ? a : [],
                          );
                        !(e = r()).done;
                      ) {
                        var a,
                          o = e.value,
                          l = '}' === o || ']' === o;
                        (l && t--,
                          ':' === n
                            ? (D += ' ')
                            : (',' !== n && ('{' === n || '[' === n) === l) ||
                              (D += '\n' + '  '.repeat(t)),
                          (D += o),
                          ('{' !== o && '[' !== o) || t++,
                          (n = o));
                      }
                      return D;
                    })(n);
                    if (o !== n) {
                      var l = u.getSelectionRange().constructor,
                        i = t.doc.indexToPosition(n.length, 0);
                      (t.unfold(), t.markUndoGroup(), (e.formatting = !0));
                      try {
                        t.replace(new l(0, 0, i.row, i.column), o);
                      } finally {
                        ((e.formatting = !1), t.markUndoGroup());
                      }
                      (void 0 !== e.pending && (e.pending = o),
                        e.setState({ draft: o, error: '' }));
                    }
                  }
                }
              }),
              (e.fold = function (u) {
                var t = e.ace;
                if (t) {
                  var n = t.session;
                  if ((n.unfold(), u)) {
                    var D = t.getValue(),
                      r = tt(D, e.props.kind),
                      a = r.error,
                      o = r.offset;
                    if (a)
                      return ((e.offset = o), void e.setState({ error: a }));
                    for (
                      var l,
                        i = t.getSelectionRange().constructor,
                        s = (function (u, e) {
                          var t =
                            ('undefined' != typeof Symbol &&
                              u[Symbol.iterator]) ||
                            u['@@iterator'];
                          if (t) return (t = t.call(u)).next.bind(t);
                          if (
                            Array.isArray(u) ||
                            (t = (function (u, e) {
                              if (u) {
                                if ('string' == typeof u) return Dt(u, e);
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
                                      ? Dt(u, e)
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
                        })(
                          (function (u, e) {
                            for (
                              var t, n = [], D = [], r = ut(u.matchAll(nt));
                              !(t = r()).done;
                            ) {
                              var a = t.value,
                                o = a.index,
                                l = a[0];
                              if (
                                (('{' !== l && '[' !== l) || D.push(o + 1),
                                '}' === l || ']' === l)
                              ) {
                                var i = D.pop();
                                D.length === e &&
                                  o - i >= 2 &&
                                  n.push({ start: i, end: o });
                              }
                            }
                            return n;
                          })(D, u),
                        );
                      !(l = s()).done;
                    ) {
                      var c = l.value,
                        F = n.doc.indexToPosition(c.start, 0),
                        E = n.doc.indexToPosition(c.end, 0);
                      n.addFold('…', new i(F.row, F.column, E.row, E.column));
                    }
                  }
                }
              }),
              (e.locate = function () {
                if (e.ace && void 0 !== e.offset) {
                  var u = Qe(e.ace.getValue(), e.offset);
                  (e.ace.session.unfold(u),
                    e.ace.gotoLine(u.row + 1, u.column, !0),
                    e.ace.focus());
                }
              }),
              e
            );
          }
          r()(e, u);
          var t = e.prototype;
          return (
            (t.componentDidUpdate = function (u) {
              var e,
                t = this;
              if (
                !d()(u.jsonData, this.props.jsonData) ||
                u.kind !== this.props.kind ||
                u.readOnly !== this.props.readOnly
              ) {
                var n = this.props.jsonData,
                  D = this.emitted;
                (u.kind === this.props.kind &&
                  !this.props.readOnly &&
                  this.hasEmitted &&
                  d()(n, D)) ||
                  (clearTimeout(this.timer),
                  (this.pending = void 0),
                  (this.hasEmitted = !1),
                  (this.offset = void 0),
                  null === (e = this.ace) || void 0 === e || e.session.unfold(),
                  this.setState({ draft: rt(n), error: '' }, function () {
                    var u;
                    return null === (u = t.ace) || void 0 === u
                      ? void 0
                      : u.session.getUndoManager().reset();
                  }));
              }
            }),
            (t.componentWillUnmount = function () {
              this.flush(!1);
            }),
            (t.renderTools = function () {
              var u = this,
                e = [
                  {
                    label: '格式化',
                    Icon: Fe.AlignLeftOutlined,
                    run: this.prettify,
                    disabled: this.props.readOnly,
                  },
                  {
                    label: '只看顶层',
                    Icon: Fe.ShrinkOutlined,
                    run: function () {
                      return u.fold(1);
                    },
                  },
                  {
                    label: '展开至第 2 层',
                    Icon: Fe.ApartmentOutlined,
                    run: function () {
                      return u.fold(2);
                    },
                  },
                  {
                    label: '全部展开',
                    Icon: Fe.ExpandAltOutlined,
                    run: function () {
                      return u.fold();
                    },
                  },
                ];
              return a.createElement(
                'div',
                {
                  className: 'je-json-tools',
                  role: 'group',
                  'aria-label': 'JSON 操作',
                  onMouseDown: function (u) {
                    return u.preventDefault();
                  },
                },
                e.map(function (u) {
                  var e = u.label,
                    t = u.Icon,
                    n = u.run,
                    D = u.disabled;
                  return a.createElement(
                    De.Tooltip,
                    { key: e, title: e, trigger: ['hover', 'focus'] },
                    a.createElement(
                      'span',
                      null,
                      a.createElement(
                        'button',
                        {
                          type: 'button',
                          'aria-label': e,
                          disabled: D,
                          onClick: n,
                        },
                        a.createElement(t, { 'aria-hidden': 'true' }),
                      ),
                    ),
                  );
                }),
              );
            }),
            (t.render = function () {
              var u = this,
                e = this.props,
                t = e.readOnly,
                n = e.maxLines,
                D = e.tools,
                r = this.state,
                o = r.error,
                l = r.draft,
                i = a.createElement(Re(), {
                  onLoad: function (e) {
                    u.ace = e;
                  },
                  value: l,
                  className: 'json-view-ace',
                  mode: 'json',
                  theme: this.context.darkMode ? 'monokai' : 'solarized_light',
                  name: 'JSON_CODE_EDIT',
                  fontSize: 14,
                  showPrintMargin: !0,
                  showGutter: !0,
                  highlightActiveLine: !0,
                  readOnly: t,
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
                    return u.flush();
                  },
                });
              return a.createElement(
                'div',
                { className: 'json-view-box' },
                t &&
                  !D &&
                  a.createElement(
                    'div',
                    { className: 'readOnly-btn' },
                    '[只读]',
                  ),
                o &&
                  a.createElement(
                    'div',
                    { className: 'warning-box code-area-item' },
                    a.createElement('div', { className: 'warning-img' }, 'X'),
                    a.createElement(
                      'div',
                      { className: 'warning-text', role: 'alert' },
                      D && void 0 !== this.offset
                        ? a.createElement(
                            'button',
                            { type: 'button', onClick: this.locate },
                            o,
                            ' · ',
                            Qe(l, this.offset).label,
                          )
                        : o,
                    ),
                  ),
                D
                  ? a.createElement(
                      'div',
                      { className: 'je-json-viewport' },
                      this.renderTools(),
                      i,
                    )
                  : i,
              );
            }),
            e
          );
        })(a.PureComponent);
        at.contextType = Xe;
        var ot,
          lt = at;
        function it() {
          return (
            (it = Object.assign
              ? Object.assign.bind()
              : function (u) {
                  for (var e = 1; e < arguments.length; e++) {
                    var t = arguments[e];
                    for (var n in t)
                      ({}).hasOwnProperty.call(t, n) && (u[n] = t[n]);
                  }
                  return u;
                }),
            it.apply(null, arguments)
          );
        }
        var st = function (u) {
          return a.createElement(
            'svg',
            it(
              { viewBox: '0 0 1025 1024', xmlns: 'http://www.w3.org/2000/svg' },
              u,
            ),
            ot ||
              (ot = a.createElement('path', {
                d: 'M293.069 755.2c-12.083 0-24.269-4.25-33.997-12.902L0 512l273.46-243.098c21.094-18.688 53.452-16.896 72.242 4.25 18.79 21.146 16.896 53.504-4.25 72.294L154.113 512l172.954 153.702c21.145 18.79 23.04 51.15 4.25 72.295-10.087 11.417-24.167 17.203-38.247 17.203zm457.984-.102L1024.512 512 765.44 281.702c-21.146-18.79-53.504-16.896-72.243 4.25-18.79 21.146-16.896 53.504 4.25 72.294L870.4 512 683.06 678.502c-21.146 18.79-23.04 51.15-4.25 72.295C688.896 762.214 702.976 768 717.056 768c12.083 0 24.269-4.25 33.997-12.902zm-239.514 72.55 102.4-614.4c4.66-27.904-14.182-54.272-42.086-58.931-28.007-4.71-54.323 14.182-58.88 42.086l-102.4 614.4c-4.66 27.904 14.182 54.272 42.086 58.931a52.65 52.65 0 0 0 8.448.666c24.576 0 46.285-17.766 50.432-42.752z',
                fill: 'currentColor',
              })),
          );
        };
        function ct(u) {
          var e = u.schema,
            t = u.jsonKey,
            n = u.titleStyle,
            D = u.wideScreen,
            r = e.title,
            o = e.description,
            l = e.showKey;
          return a.createElement(
            'div',
            { className: 'element-title', style: n },
            a.createElement(
              De.Tooltip,
              { title: D ? o : '', placement: 'top' },
              a.createElement(
                'span',
                { className: 'title-text', title: r },
                r,
                l &&
                  t &&
                  a.createElement(
                    'span',
                    null,
                    '（',
                    (0, F.truncate)(t, { length: 15 }),
                    '）',
                  ),
              ),
            ),
            !D &&
              o &&
              a.createElement(
                De.Tooltip,
                {
                  title: o,
                  placement: 'top',
                  trigger: ['hover', 'focus', 'click'],
                },
                a.createElement(Fe.InfoCircleOutlined, {
                  className: 'info-icon',
                  tabIndex: 0,
                  'aria-label': o,
                }),
              ),
          );
        }
        function Ft(u) {
          var e,
            t = u.schema,
            n = u.count,
            D = u.summary,
            r = u.isClosed,
            o = u.onToggle,
            l = u.jsonView,
            i = u.onToggleSource,
            s = u.onAdd,
            c = void 0 !== n,
            F = c ? '数组配置' : '对象配置',
            E = null !== (e = t.boxTitle) && void 0 !== e ? e : F,
            C = t.title || E || F,
            d = r ? Fe.RightOutlined : Fe.DownOutlined;
          return a.createElement(
            a.Fragment,
            null,
            a.createElement(
              'div',
              { className: 'element-title je-panel-header', onClick: o },
              a.createElement(
                'span',
                { className: 'je-panel-kind', 'aria-hidden': 'true' },
                c ? '[]' : '{}',
              ),
              a.createElement('span', { className: 'title-text', title: E }, E),
              c &&
                a.createElement(
                  'span',
                  { className: 'je-panel-count' },
                  n,
                  ' 项',
                ),
              s &&
                a.createElement(
                  'button',
                  {
                    type: 'button',
                    className: 'je-action array-add-child-btn',
                    'aria-label': '添加' + C + '项',
                    onClick: function (u) {
                      (u.stopPropagation(), s());
                    },
                  },
                  a.createElement(Fe.PlusOutlined, { 'aria-hidden': 'true' }),
                  '新增',
                ),
              i &&
                a.createElement(
                  'button',
                  {
                    type: 'button',
                    className: 'je-action display-source-btn',
                    'aria-pressed': l,
                    'aria-label': (l ? '关闭' : '开启') + C + '源码',
                    onClick: function (u) {
                      (u.stopPropagation(), i());
                    },
                  },
                  a.createElement(
                    De.Tooltip,
                    { title: l ? '关闭源码模式' : '开启源码模式' },
                    a.createElement(st, {
                      className: l ? 'info-icon active' : 'info-icon',
                    }),
                  ),
                ),
              a.createElement(
                'button',
                {
                  type: 'button',
                  className: 'je-action je-collapse',
                  'aria-label': (r ? '展开' : '折叠') + C,
                  'aria-expanded': !r,
                },
                a.createElement(d, {
                  className: 'close-operate-btn',
                  'aria-hidden': 'true',
                }),
              ),
            ),
            r &&
              !(null == D || !D.length) &&
              a.createElement(
                'button',
                {
                  type: 'button',
                  className: 'je-action je-panel-summary',
                  onClick: o,
                  'aria-expanded': !1,
                },
                D.map(function (u, e) {
                  return a.createElement('span', { key: e, title: u }, u);
                }),
              ),
          );
        }
        function Et(u) {
          var e,
            t = this.props,
            n = t.targetJsonSchema,
            D = t.jsonStore,
            r = n.type,
            a = u || this.props.keyRoute,
            o = Xu(D, 'formData', a + '-' + r);
          if (o && void 0 !== o.value && null !== o.value) {
            var l = D.options,
              i = D.getJSONDataByKeyRoute,
              s = D.updateFormValueData,
              c = o.value;
            if (
              ('input-table' === r && (c = (0, F.inputTableValue)(n, c)),
              (0, F.isBorderType)(r) &&
                'theme' === n.borderMode &&
                (c = (0, F.themeBorderValue)(c)),
              o.timestamp >
                (null !== (e = null == l ? void 0 : l.documentVersion) &&
                void 0 !== e
                  ? e
                  : 0))
            ) {
              var E = i(a);
              JSON.stringify(E) !== JSON.stringify(c) && s(a, c, !1, 'cache');
            }
          }
        }
        function Ct(u, e, t) {
          ('ArrowUp' !== u.key && 'ArrowDown' !== u.key) ||
            (u.preventDefault(),
            u.stopPropagation(),
            t(e + ('ArrowUp' === u.key ? -1 : 1)));
        }
        function dt(u) {
          var e = u.index,
            t = u.move,
            n = a.useRef();
          function D(u) {
            void 0 === u && (u = !1);
            var e = n.current;
            if (e) {
              ((n.current = void 0), e.row.classList.remove('is-dragging'));
              var D = e.target;
              D &&
                (D.removeAttribute('data-insert'),
                u &&
                  D.isConnected &&
                  D.parentElement === e.row.parentElement &&
                  t(Number(D.dataset.index)));
            }
          }
          return (
            a.useEffect(function () {
              return function () {
                return D();
              };
            }, []),
            a.createElement(
              'button',
              {
                type: 'button',
                className: 'je-action je-drag-handle',
                'aria-label':
                  '拖动第' + (e + 1) + '行排序，也可按上下方向键移动',
                title: '拖动排序，或按 ↑ ↓ 移动',
                onClick: function (u) {
                  return u.stopPropagation();
                },
                onPointerDown: function (u) {
                  if (0 === u.button && u.isPrimary) {
                    var e = u.currentTarget.closest('.array-item');
                    e &&
                      (u.stopPropagation(),
                      u.currentTarget.setPointerCapture(u.pointerId),
                      (n.current = {
                        pointer: u.pointerId,
                        row: e,
                        startY: u.clientY,
                      }));
                  }
                },
                onPointerMove: function (u) {
                  var t,
                    D,
                    r = n.current;
                  if (r && u.pointerId === r.pointer) {
                    var a = r.row,
                      o = r.startY;
                    if (r.target || !(Math.abs(u.clientY - o) < 4)) {
                      a.classList.add('is-dragging');
                      var l =
                          null === (t = a.parentElement) || void 0 === t
                            ? void 0
                            : t.querySelectorAll(':scope > .array-item'),
                        i =
                          l &&
                          Array.from(l).find(function (e) {
                            var t = e.getBoundingClientRect();
                            return (
                              u.clientY >= t.top &&
                              u.clientY < t.bottom &&
                              u.clientX >= t.left &&
                              u.clientX <= t.right
                            );
                          });
                      i !== r.target &&
                        (null === (D = r.target) ||
                          void 0 === D ||
                          D.removeAttribute('data-insert'),
                        (r.target = i),
                        i &&
                          i !== a &&
                          (i.dataset.insert =
                            Number(i.dataset.index) < e ? 'before' : 'after'));
                    }
                  }
                },
                onPointerUp: function (u) {
                  var e;
                  (null === (e = n.current) || void 0 === e
                    ? void 0
                    : e.pointer) === u.pointerId && D(!0);
                },
                onLostPointerCapture: function () {
                  return D();
                },
                onPointerCancel: function () {
                  return D();
                },
                onKeyDown: function (u) {
                  'Escape' === u.key ? D() : n.current || Ct(u, e, t);
                },
              },
              a.createElement(Fe.HolderOutlined, { 'aria-hidden': 'true' }),
            )
          );
        }
        function At(u) {
          var e = u.index,
            t = u.total,
            n = u.label,
            D = u.move,
            r = u.copy,
            o = u.remove,
            l = a.useState(!1),
            i = l[0],
            s = l[1],
            c = a.useState(!1),
            F = c[0],
            E = c[1],
            C = a.useState(!1),
            d = C[0],
            A = C[1],
            p = a.useRef(null),
            m = '第' + (e + 1) + '行';
          function h() {
            var u;
            (s(!1),
              A(!1),
              null === (u = p.current) || void 0 === u || u.focus());
          }
          return a.createElement(
            'div',
            {
              className: 'array-operate-box',
              onClick: function (u) {
                return u.stopPropagation();
              },
              onKeyDown: function (u) {
                'Escape' === u.key && (i || d) && h();
              },
            },
            a.createElement(
              De.Popconfirm,
              {
                placement: 'topRight',
                open: d,
                title: '确定要删除' + n + '（' + m + '）吗？',
                okButtonProps: { autoFocus: !0, danger: !0 },
                okText: '确定',
                cancelText: '取消',
                onOpenChange: function (u) {
                  u || A(!1);
                },
                onConfirm: function () {
                  (A(!1), o());
                },
                onCancel: h,
              },
              a.createElement(
                'span',
                null,
                a.createElement(
                  De.Dropdown,
                  {
                    trigger: ['click'],
                    placement: 'topRight',
                    arrow: { pointAtCenter: !0 },
                    overlayClassName: 'je-array-menu',
                    open: i,
                    autoFocus: F,
                    onOpenChange: function (u) {
                      return s(u && !d);
                    },
                    menu: {
                      'aria-label': m + '操作',
                      items: [
                        {
                          key: 'copy',
                          label: '复制',
                          icon: a.createElement(Fe.CopyOutlined, null),
                        },
                        {
                          key: 'up',
                          label: '上移',
                          icon: a.createElement(Fe.ArrowUpOutlined, null),
                          disabled: 0 === e,
                        },
                        {
                          key: 'down',
                          label: '下移',
                          icon: a.createElement(Fe.ArrowDownOutlined, null),
                          disabled: e === t - 1,
                        },
                        {
                          key: 'delete',
                          label: '删除',
                          icon: a.createElement(Fe.DeleteOutlined, null),
                          danger: !0,
                        },
                      ],
                      onClick: function (u) {
                        return (
                          (t = u.key),
                          s(!1),
                          'copy' === t && r(),
                          'up' === t && D(e - 1),
                          'down' === t && D(e + 1),
                          void ('delete' === t && A(!0))
                        );
                        var t;
                      },
                    },
                  },
                  a.createElement(
                    'button',
                    {
                      type: 'button',
                      ref: p,
                      className: 'je-action je-row-more',
                      title: '更多操作',
                      'aria-label': m + '更多操作',
                      'aria-haspopup': 'menu',
                      'aria-expanded': i,
                      onPointerDown: function () {
                        return E(!1);
                      },
                      onKeyDown: function (u) {
                        (['Enter', ' ', 'ArrowDown'].includes(u.key) && E(!0),
                          'ArrowDown' === u.key && (u.preventDefault(), s(!0)));
                      },
                    },
                    a.createElement(Fe.EllipsisOutlined, {
                      'aria-hidden': 'true',
                    }),
                  ),
                ),
              ),
            ),
          );
        }
        t(800);
        var pt = (function (u) {
          function e() {
            for (
              var e, t = arguments.length, n = new Array(t), D = 0;
              D < t;
              D++
            )
              n[D] = arguments[D];
            return (
              ((e = u.call.apply(u, [this].concat(n)) || this).panel =
                a.createRef()),
              (e.state = { page: 1, jsonView: !1, isClosed: !1 }),
              (e.saveSource = function (u) {
                var t = e.props,
                  n = t.keyRoute,
                  D = t.jsonStore;
                (Zu(D, n, 0),
                  Qu(D, n, function () {}),
                  n ? D.updateFormValueData(n, u) : D.jsonChange(u));
              }),
              e
            );
          }
          r()(e, u);
          var t = e.prototype;
          return (
            (t.componentWillMount = function () {
              Et.call(this);
              var u = this.props,
                e = Xu(u.jsonStore, 'collapse', 'active:' + u.keyRoute);
              Number.isInteger(e) &&
                e >= 0 &&
                this.setState({ page: this.pageOf(e) });
            }),
            (t.componentWillReceiveProps = function (u) {
              u.keyRoute !== this.props.keyRoute &&
                (Et.call(this, u.keyRoute), this.setState({ undo: void 0 }));
            }),
            (t.componentDidUpdate = function () {
              var u = this.props,
                e = u.jsonStore,
                t = u.keyRoute,
                n = this.state.undo;
              n &&
                e.readField &&
                e.readField(t) !== n.rows &&
                this.setState({ undo: void 0 });
            }),
            (t.pageOf = function (u) {
              var e = this.props.targetJsonSchema,
                t = e.pageSize,
                n = e.enablePagination,
                D = ue(0, 1, t).pageSize;
              return !1 === n ? 1 : Math.floor(Math.max(0, u) / D) + 1;
            }),
            (t.setClosed = function (u) {
              var e = this.props;
              (Gu(e.jsonStore, 'collapse', 'collapse:' + e.keyRoute, u),
                this.setState({ isClosed: u }));
            }),
            (t.selectRow = function (u, e) {
              var t,
                n = this.props;
              (Gu(n.jsonStore, 'collapse', 'active:' + n.keyRoute, e),
                this.setState({
                  activeRowId:
                    null !== (t = ne(u)[e]) && void 0 !== t ? t : null,
                }));
            }),
            (t.locate = function (u, e, t) {
              var n = this;
              void 0 === t && (t = !1);
              var D = ne(u)[e];
              this.setState({ page: this.pageOf(e) }, function () {
                var u,
                  e = n.panel.current;
                if (e) {
                  var r = e.querySelector(
                      ':scope > .array-content > .array-item[data-row-id="' +
                        D +
                        '"]',
                    ),
                    a =
                      t &&
                      (null == r
                        ? void 0
                        : r.querySelector(
                            '.array-item-content.open input:not(:disabled):not([readonly]):not([type=hidden]):not([role=combobox])',
                          ));
                  if (
                    a &&
                    a.getClientRects().length &&
                    'visible' === getComputedStyle(a).visibility
                  )
                    return (a.focus(), void ('text' === a.type && a.select()));
                  var o =
                    null !==
                      (u =
                        null == r
                          ? void 0
                          : r.querySelector('.array-title-text')) &&
                    void 0 !== u
                      ? u
                      : e.querySelector(
                          ':scope > .je-panel-header > .array-add-child-btn',
                        );
                  null == o || o.focus();
                }
              });
            }),
            (t.add = function (u, e) {
              var t = this.props,
                n = t.jsonStore,
                D = t.keyRoute,
                r = t.targetJsonSchema['maximum-child'];
              if (null != r && '' !== r && u.length >= r)
                De.message.warning('添加失败，最多可添加' + r + '个子项');
              else {
                var a = n.addArrayItem(D, e);
                void 0 !== a &&
                  (this.setClosed(!1),
                  this.selectRow(u, a),
                  this.locate(u, a, !0));
              }
            }),
            (t.remove = function (u, e, t) {
              var n = this.props,
                D = n.jsonStore,
                r = n.keyRoute,
                a = n.targetJsonSchema['minimum-child'];
              if (a && u.length <= a)
                return (
                  De.message.warning('删除失败，至少需要保留' + a + '个子项'),
                  void this.locate(u, e)
                );
              var o = ne(u)[e],
                l = D.deleteArrayIndex(r, e);
              l &&
                (this.setState({
                  undo: { rows: u, restore: l },
                  activeRowId: o === t ? null : t,
                }),
                this.locate(u, Math.min(e, u.length - 1)));
            }),
            (t.undoDelete = function (u) {
              var e = this.state.undo;
              if ((null == e ? void 0 : e.rows) === u) {
                var t = e.restore();
                void 0 !== t
                  ? (this.setState({ undo: void 0 }),
                    this.selectRow(u, t),
                    this.locate(u, t))
                  : De.message.warning('当前数组无法恢复该项，请检查数量限制');
              }
            }),
            (t.move = function (u, e, t) {
              var n,
                D,
                r = this;
              if (!(e === t || t < 0 || t >= u.length)) {
                var a,
                  o = this.props,
                  l = o.jsonStore,
                  i = o.keyRoute,
                  s = new Map();
                (this.pageOf(e) !== this.pageOf(t) ||
                  (null !== (n = (D = window).matchMedia) &&
                    void 0 !== n &&
                    n.call(D, '(prefers-reduced-motion: reduce)').matches) ||
                  null === (a = this.panel.current) ||
                  void 0 === a ||
                  a
                    .querySelectorAll(':scope > .array-content > .array-item')
                    .forEach(function (u) {
                      return s.set(u, u.offsetTop);
                    }),
                  l.moveArrayItem(i, e, t) &&
                    (this.locate(u, t),
                    s.size &&
                      requestAnimationFrame(function () {
                        s.forEach(function (u, e) {
                          var t, n;
                          if (
                            null !== (t = r.panel.current) &&
                            void 0 !== t &&
                            t.contains(e)
                          ) {
                            var D = u - e.offsetTop;
                            D &&
                              (null === (n = e.animate) ||
                                void 0 === n ||
                                n.call(
                                  e,
                                  [
                                    { transform: 'translateY(' + D + 'px)' },
                                    { transform: 'none' },
                                  ],
                                  { duration: 180, easing: 'ease-out' },
                                ));
                          }
                        });
                      })));
              }
            }),
            (t.render = function () {
              var u,
                e,
                t,
                n,
                D = this,
                r = this.props,
                o = r.schemaStore,
                l = r.jsonStore,
                i = r.keyRoute,
                s = r.jsonKey,
                c = r.nodeKey,
                F = r.indexRoute,
                C = r.targetJsonSchema,
                d = r.renderChild,
                A = l.readField || l.getJSONDataByKeyRoute,
                p = A(i),
                m = Array.isArray(p) ? p : [],
                h = ne(m),
                f = ue(
                  m.length,
                  this.state.page,
                  C.pageSize,
                  null === (u = C.enablePagination) || void 0 === u || u,
                ),
                B = f.page,
                v = f.start,
                y = f.end,
                g = f.pageSize,
                b = C.items,
                S = C.readOnly,
                w =
                  null !== (e = Xu(l, 'collapse', 'collapse:' + i)) &&
                  void 0 !== e
                    ? e
                    : this.state.isClosed,
                x =
                  void 0 === this.state.activeRowId
                    ? h[Xu(l, 'collapse', 'active:' + i)]
                    : this.state.activeRowId,
                N = null === (t = C.showCodeViewBtn) || void 0 === t || t,
                O = N && this.state.jsonView,
                j = A(''),
                k =
                  w && !1 !== C.summaryField && !1 !== C.summaryFields
                    ? m
                        .map(function (u, e) {
                          return je(C, m, e, j, !0);
                        })
                        .filter(Boolean)
                    : void 0;
              return a.createElement(
                'div',
                {
                  className:
                    'je-array-field ' +
                    ('wideScreen' === (null == o ? void 0 : o.pageScreen)
                      ? 'wide-screen-element-warp'
                      : 'mobile-screen-element-warp'),
                  id: c,
                  style: yu((0, E.toJS)(C.style)),
                },
                a.createElement(ct, {
                  schema: C,
                  jsonKey: s,
                  titleStyle: yu((0, E.toJS)(C.titleStyle)),
                  wideScreen:
                    'wideScreen' === (null == o ? void 0 : o.pageScreen),
                }),
                a.createElement(
                  'div',
                  {
                    ref: this.panel,
                    className: 'array-schema-box content-item je-panel',
                    style: yu((0, E.toJS)(C.contentStyle)),
                  },
                  a.createElement(Ft, {
                    schema: C,
                    count: m.length,
                    summary: k,
                    isClosed: w,
                    onToggle: function () {
                      return D.setClosed(!w);
                    },
                    jsonView: O,
                    onToggleSource: N
                      ? function () {
                          (D.setClosed(!1),
                            D.setState({ jsonView: !O, undo: void 0 }));
                        }
                      : void 0,
                    onAdd:
                      S || O
                        ? void 0
                        : function () {
                            return D.add(m);
                          },
                  }),
                  a.createElement(
                    'div',
                    {
                      className:
                        'array-content ' +
                        (O ? 'json-view-array' : '') +
                        ' ' +
                        (w ? 'closed' : ''),
                    },
                    !S &&
                      !O &&
                      (null === (n = this.state.undo) || void 0 === n
                        ? void 0
                        : n.rows) === m &&
                      a.createElement(
                        'div',
                        { className: 'je-array-undo', role: 'status' },
                        '已删除一项',
                        a.createElement(
                          'button',
                          {
                            type: 'button',
                            className: 'je-action',
                            onClick: function () {
                              return D.undoDelete(m);
                            },
                          },
                          a.createElement(Fe.UndoOutlined, null),
                          ' 撤销',
                        ),
                      ),
                    !O &&
                      !m.length &&
                      a.createElement(
                        'div',
                        { className: 'array-empty' },
                        '暂无数据',
                      ),
                    !O &&
                      m.slice(v, y).map(function (u, e) {
                        var t = v + e,
                          n = h[t],
                          r = c + '-array-items-' + n,
                          o = x === n,
                          l = b.title || '数组项',
                          s = je(C, m, t, j),
                          E = o ? Fe.DownOutlined : Fe.RightOutlined,
                          A = function (u) {
                            return D.move(m, t, u);
                          };
                        return a.createElement(
                          'div',
                          {
                            className: 'array-item ' + (o ? 'is-selected' : ''),
                            key: r,
                            'data-row-id': n,
                            'data-index': t,
                          },
                          a.createElement(
                            'div',
                            {
                              className: 'array-item-header',
                              onClick: function () {
                                return D.selectRow(m, o ? -1 : t);
                              },
                            },
                            !S &&
                              m.length > 1 &&
                              a.createElement(dt, { index: t, move: A }),
                            a.createElement(
                              'button',
                              {
                                type: 'button',
                                className: 'je-action array-title-text',
                                'aria-expanded': o,
                                'aria-label':
                                  l +
                                  ' 第' +
                                  (t + 1) +
                                  '行' +
                                  (s ? ' ' + s : ''),
                                title: s || l,
                                onKeyDown: function (u) {
                                  !S && u.altKey && Ct(u, t, A);
                                },
                              },
                              a.createElement(
                                'span',
                                { className: 'je-row-index' },
                                t + 1,
                              ),
                              a.createElement(
                                'span',
                                { className: 'je-row-preview' },
                                s || l,
                              ),
                            ),
                            !S &&
                              a.createElement(At, {
                                index: t,
                                total: m.length,
                                label: s || l,
                                move: A,
                                copy: function () {
                                  return D.add(m, t);
                                },
                                remove: function () {
                                  return D.remove(m, t, x);
                                },
                              }),
                            a.createElement(E, {
                              className: 'close-operate-btn',
                              'aria-hidden': 'true',
                            }),
                          ),
                          a.createElement(
                            'div',
                            {
                              className:
                                'array-item-content ' + (o ? 'open' : 'closed'),
                            },
                            d({
                              parentType: C.type,
                              jsonKey: 'items',
                              indexRoute: F ? F + '-0' : '0',
                              keyRoute: i ? i + '-' + t : String(t),
                              nodeKey: r,
                              targetJsonSchema: b,
                              isArrayItem: !0,
                              arrIndex: t,
                            }),
                          ),
                        );
                      }),
                    !O &&
                      !1 !== C.enablePagination &&
                      m.length > g &&
                      a.createElement(De.Pagination, {
                        align: 'end',
                        current: B,
                        pageSize: g,
                        total: m.length,
                        showSizeChanger: !1,
                        onChange: function (u) {
                          return D.setState({ page: u });
                        },
                      }),
                    O &&
                      a.createElement(lt, {
                        kind: 'array',
                        jsonData: l.getJSONDataByKeyRoute(i),
                        readOnly: ju(C),
                        onChange: this.saveSource,
                        maxLines: 33,
                      }),
                  ),
                ),
              );
            }),
            e
          );
        })(a.PureComponent);
        Be({ type: 'array', component: pt });
        var mt = require('lodash');
        Be({
          type: 'object',
          component:
            (t(5654),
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
              r()(t, u);
              var n = t.prototype;
              return (
                (n.componentWillMount = function () {
                  Et.call(this);
                }),
                (n.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    Et.call(this, u.keyRoute);
                }),
                (n.collapseChange = function (u) {
                  var e = this.props,
                    t = e.keyRoute,
                    n = e.jsonStore,
                    D = Xu(n, 'collapse', 'collapse:' + t),
                    r = null != D ? D : this.state.isClosed;
                  (this.setState({ isClosed: !r }),
                    u.preventDefault(),
                    u.stopPropagation(),
                    Gu(n, 'collapse', 'collapse:' + t, !r));
                }),
                (n.render = function () {
                  var u,
                    t,
                    n,
                    D,
                    r,
                    o,
                    l = this,
                    i = this.props,
                    s = i.schemaStore,
                    c = i.jsonStore,
                    C = (s || {}).pageScreen,
                    d = c.readField || c.getJSONDataByKeyRoute,
                    A = this.props,
                    p = A.indexRoute,
                    m = A.jsonKey,
                    h = A.nodeKey,
                    f = A.keyRoute,
                    B = A.targetJsonSchema,
                    v = A.isArrayItem,
                    y = A.renderChild,
                    g = null === (u = B.showCodeViewBtn) || void 0 === u || u,
                    b =
                      null ===
                        (t =
                          null !== (n = this.props.wrapWithPanel) &&
                          void 0 !== n
                            ? n
                            : B.wrapWithPanel) ||
                      void 0 === t ||
                      t,
                    S = !v && b,
                    w =
                      S &&
                      (null !== (D = Xu(c, 'collapse', 'collapse:' + f)) &&
                      void 0 !== D
                        ? D
                        : this.state.isClosed),
                    x = S && g && this.state.jsonView,
                    N = w
                      ? (function (u, e, t) {
                          var n,
                            D = u.summaryFields;
                          if (!1 === D || u.sensitive) return [];
                          var r = Array.isArray(D);
                          return Oe(
                            u,
                            e,
                            t,
                            r
                              ? D
                              : null !== (n = u.propertyOrder) && void 0 !== n
                                ? n
                                : [],
                            r ? D.length : 2,
                            !0,
                          );
                        })(B, d(f), d(''))
                      : void 0,
                    O =
                      (null === (r = B.propertyOrder) || void 0 === r
                        ? void 0
                        : r.length) || 0,
                    j = null !== (o = B.enablePagination) && void 0 !== o && o,
                    k = ue(O, this.state.page, B.pageSize, j),
                    R = k.page,
                    M = k.start,
                    P = k.end,
                    _ = k.pageSize,
                    I = B.style ? yu((0, E.toJS)(B.style)) : {},
                    T = B.titleStyle ? yu((0, E.toJS)(B.titleStyle)) : {},
                    J = B.contentStyle ? yu((0, E.toJS)(B.contentStyle)) : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === C
                          ? 'object-schema-warp wide-screen-element-warp'
                          : 'object-schema-warp mobile-screen-element-warp',
                      id: h,
                      style: I,
                    },
                    S &&
                      a.createElement(ct, {
                        schema: B,
                        jsonKey: m,
                        titleStyle: T,
                        wideScreen: 'wideScreen' === C,
                      }),
                    a.createElement(
                      'div',
                      {
                        className:
                          'element-title-card-warp content-item ' +
                          (S ? 'je-panel' : ''),
                        style: J,
                      },
                      S &&
                        a.createElement(Ft, {
                          schema: B,
                          summary: N,
                          isClosed: w,
                          onToggle: this.collapseChange,
                          jsonView: x,
                          onToggleSource: g
                            ? function () {
                                (w && Gu(c, 'collapse', 'collapse:' + f, !1),
                                  l.setState({ jsonView: !x, isClosed: !1 }));
                              }
                            : void 0,
                        }),
                      a.createElement(
                        'div',
                        {
                          className:
                            'content-item ' +
                            (S ? 'object-content' : '') +
                            ' ' +
                            (x ? 'json-view-array' : '') +
                            ' ' +
                            (w ? 'closed' : ''),
                        },
                        !x &&
                          B.propertyOrder &&
                          B.propertyOrder.slice(M, P).map(function (u, t) {
                            if (!u.trim())
                              return a.createElement(
                                'p',
                                { role: 'alert', key: u },
                                '空字段名已保留，请在设计器中重命名后编辑。',
                              );
                            var n = M + t,
                              D = p ? p + '-' + n : '' + n,
                              r = f
                                ? f + '-' + (0, F.fieldSegment)(u)
                                : (0, F.fieldSegment)(u),
                              o = u,
                              i = B.properties[o],
                              s = i.type,
                              c = h + '-' + s + '-' + o;
                            return y(
                              e()(
                                {},
                                (0, mt.omit)(l.props, [
                                  'wrapWithPanel',
                                  'isArrayItem',
                                ]),
                                {
                                  parentType: s,
                                  jsonKey: o,
                                  indexRoute: D,
                                  keyRoute: r,
                                  nodeKey: c,
                                  targetJsonSchema: i,
                                },
                              ),
                            );
                          }),
                        !x &&
                          j &&
                          O > _ &&
                          a.createElement(De.Pagination, {
                            align: 'end',
                            current: R,
                            pageSize: _,
                            total: O,
                            showSizeChanger: !1,
                            onChange: function (u) {
                              return l.setState({ page: u });
                            },
                          }),
                        x &&
                          a.createElement(lt, {
                            kind: 'object',
                            jsonData: c.getJSONDataByKeyRoute(f),
                            readOnly: ju(B),
                            onChange: function (u) {
                              return f
                                ? c.updateFormValueData(f, u)
                                : c.jsonChange(u);
                            },
                            maxLines: 10,
                          }),
                      ),
                    ),
                  );
                }),
                t
              );
            })(a.PureComponent)),
        });
        var ht = require('@babel/runtime/helpers/objectWithoutPropertiesLoose'),
          ft = t.n(ht),
          Bt = (t(7976), ['value', 'onCommit']);
        function vt(u) {
          var t = u.value,
            n = u.onCommit,
            D = ft()(u, Bt),
            r = a.useState(t),
            o = r[0],
            l = r[1];
          a.useLayoutEffect(
            function () {
              return l(t);
            },
            [t],
          );
          var i = function () {
            o !== t && n(o);
          };
          return a.createElement(
            De.InputNumber,
            e()({}, D, {
              stringMode: !0,
              controls: !1,
              value: o || null,
              onChange: function (u) {
                return l(null != u ? u : '');
              },
              onStep: n,
              onPressEnter: i,
              onBlur: i,
            }),
          );
        }
        var yt,
          gt = (function (u) {
            function t() {
              for (
                var e, t = arguments.length, n = new Array(t), D = 0;
                D < t;
                D++
              )
                n[D] = arguments[D];
              return (
                ((e = u.call.apply(u, [this].concat(n)) || this).state = {
                  emptyUnit: '',
                }),
                (e.getCurrent = function () {
                  var u,
                    t,
                    n = e.props,
                    D = n.keyRoute,
                    r = n.jsonStore,
                    a = n.targetJsonSchema,
                    o =
                      null !==
                        (u = (r.readField || r.getJSONDataByKeyRoute)(D)) &&
                      void 0 !== u
                        ? u
                        : '',
                    l = (function (u, e) {
                      if (
                        (void 0 === e && (e = 'px'),
                        'string' != typeof u || !u || u === e)
                      )
                        return { num: '', unit: e };
                      var t = u.match(/^(-?\d*\.?\d*)([a-zA-Z%]*)$/);
                      return null != t && t[1]
                        ? { num: t[1], unit: t[2] || e }
                        : { num: u, unit: e };
                    })(
                      o,
                      (null === (t = a.properties) ||
                      void 0 === t ||
                      null === (t = t.quantity) ||
                      void 0 === t
                        ? void 0
                        : t.default) || 'px',
                    ),
                    i = l.num,
                    s = l.unit;
                  return {
                    value: o,
                    num: i,
                    unit: i ? s : e.state.emptyUnit || s,
                  };
                }),
                (e.save = function (u, t) {
                  var n = e.props,
                    D = n.keyRoute,
                    r = n.jsonStore,
                    a = n.targetJsonSchema,
                    o = n.onChange;
                  if (!a.readOnly) {
                    var l = '' === u ? '' : u + t,
                      i = '' === u ? t : '';
                    (e.state.emptyUnit !== i && e.setState({ emptyUnit: i }),
                      l !== e.getCurrent().value &&
                        (o ? o(l) : r.updateFormValueData(D, l)));
                  }
                }),
                (e.handleValueChange = function (u) {
                  e.save(String(null != u ? u : ''), e.getCurrent().unit);
                }),
                (e.handleUnitChange = function (u) {
                  e.save(e.getCurrent().num, u);
                }),
                e
              );
            }
            r()(t, u);
            var n = t.prototype;
            return (
              (n.componentWillMount = function () {
                Et.call(this);
              }),
              (n.componentWillReceiveProps = function (u) {
                u.keyRoute !== this.props.keyRoute &&
                  (this.setState({ emptyUnit: '' }), Et.call(this, u.keyRoute));
              }),
              (n.render = function () {
                var u,
                  t,
                  n,
                  D = this.props,
                  r = D.schemaStore,
                  o = D.jsonStore,
                  l = D.jsonKey,
                  i = D.nodeKey,
                  s = D.targetJsonSchema,
                  c = (r || {}).pageScreen,
                  C = (o || {}).options,
                  d = !!s.readOnly,
                  A =
                    (null === (u = s.properties) || void 0 === u
                      ? void 0
                      : u.unit) || {},
                  p =
                    null === (t = s.properties) || void 0 === t
                      ? void 0
                      : t.quantity,
                  m = this.getCurrent(),
                  h = m.num,
                  f = m.unit,
                  B = Array.isArray(null == p ? void 0 : p.options)
                    ? p.options
                    : [{ label: f, value: f }],
                  v = s.title || l || '计量',
                  y = {
                    className: 'je-quantity-value',
                    'aria-label': v + '数值',
                    variant: 'borderless',
                    disabled: d,
                    placeholder:
                      A.placeholder ||
                      s.placeholder ||
                      '请输入' + (A.title || v),
                  },
                  g = gu(s.type),
                  b = s.autoComplete || !1,
                  S = C || {},
                  w = [];
                S.GlobalOptions &&
                  (0, F.isArray)(S.GlobalOptions) &&
                  (w = S.GlobalOptions);
                var x = s.options || w,
                  N = s.style ? yu((0, E.toJS)(s.style)) : {},
                  O = s.titleStyle ? yu((0, E.toJS)(s.titleStyle)) : {},
                  j = s.contentStyle ? yu((0, E.toJS)(s.contentStyle)) : {};
                return a.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === c
                        ? 'wide-screen-element-warp je-fluid-field je-quantity-field'
                        : 'mobile-screen-element-warp je-fluid-field je-quantity-field ' +
                          (g ? 'two-col-element-warp' : ''),
                    id: i,
                    style: N,
                  },
                  a.createElement(
                    'div',
                    { className: 'element-title', style: O },
                    a.createElement(
                      De.Tooltip,
                      {
                        title: 'wideScreen' === c ? s.description : '',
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
                            (0, F.truncate)(l || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === c &&
                      s.description &&
                      a.createElement(
                        De.Tooltip,
                        { title: s.description, placement: 'top' },
                        a.createElement(Fe.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  a.createElement(
                    'div',
                    { className: 'content-item', style: j },
                    a.createElement(
                      'div',
                      { className: 'form-item-box' },
                      a.createElement(
                        'div',
                        {
                          className: 'je-quantity',
                          role: 'group',
                          'aria-label': v,
                          'aria-disabled': d,
                        },
                        b
                          ? a.createElement(
                              De.AutoComplete,
                              e()({}, y, {
                                options: x,
                                allowClear: !0,
                                value: h,
                                onChange: this.handleValueChange,
                              }),
                            )
                          : a.createElement(
                              vt,
                              e()({}, y, {
                                key: this.props.keyRoute,
                                step:
                                  null !== (n = A.step) && void 0 !== n ? n : 1,
                                value: h,
                                onCommit: this.handleValueChange,
                              }),
                            ),
                        a.createElement(De.Select, {
                          className: 'je-quantity-unit',
                          'aria-label': v + '单位',
                          variant: 'borderless',
                          size: 'small',
                          disabled: d,
                          popupMatchSelectWidth: !1,
                          menuItemSelectedIcon: a.createElement(
                            Fe.CheckOutlined,
                            null,
                          ),
                          placement: 'bottomRight',
                          value: f,
                          options: B,
                          onChange: this.handleUnitChange,
                        }),
                      ),
                    ),
                  ),
                );
              }),
              t
            );
          })(a.PureComponent);
        function bt() {
          return (
            (bt = Object.assign
              ? Object.assign.bind()
              : function (u) {
                  for (var e = 1; e < arguments.length; e++) {
                    var t = arguments[e];
                    for (var n in t)
                      ({}).hasOwnProperty.call(t, n) && (u[n] = t[n]);
                  }
                  return u;
                }),
            bt.apply(null, arguments)
          );
        }
        Be({ type: 'quantity', component: gt });
        var St = function (u) {
            return a.createElement(
              'svg',
              bt(
                {
                  width: 256,
                  height: 132,
                  xmlns: 'http://www.w3.org/2000/svg',
                },
                u,
              ),
              yt ||
                (yt = a.createElement(
                  'g',
                  { fill: 'none', fillRule: 'evenodd' },
                  a.createElement('rect', {
                    fill: 'var(--color-bg-brand-tint)',
                    width: 256,
                    height: 132,
                    rx: 4,
                  }),
                  a.createElement('path', {
                    d: 'M1.58.814 128 66 1.58 131.186A3.994 3.994 0 0 1 0 128V4C0 2.7.62 1.545 1.58.814ZM256 4v124c0 1.3-.62 2.454-1.58 3.185L128 66 254.42.814C255.38 1.544 256 2.7 256 4Z',
                    fill: 'var(--color-bg-brand-tint-light)',
                  }),
                  a.createElement('path', {
                    d: 'M211 23v86H44V23h167Zm-12 6H56v74h143V29Z',
                    fill: '#FFF',
                  }),
                  a.createElement('path', {
                    fill: '#FFF',
                    d: 'M111 57h34v18h-34z',
                  }),
                )),
            );
          },
          wt = (t(1369), De.Select.Option),
          xt = (function (u) {
            function t(t) {
              var n;
              return (
                ((n = u.call(this, t) || this).spacing = {
                  margin: { top: '', right: '', bottom: '', left: '' },
                  padding: { top: '', right: '', bottom: '', left: '' },
                  quantity: 'px',
                }),
                (n.initSpacing = function () {
                  var u,
                    e,
                    t = (n.props.jsonStore || {}).getJSONDataByKeyRoute,
                    D = n.props,
                    r = D.keyRoute,
                    a = D.targetJsonSchema,
                    o = t && null != r && t(r),
                    l = a.properties.margin,
                    i = a.properties.padding,
                    s = a.properties.quantity;
                  n.spacing.quantity =
                    null !==
                      (u =
                        null !== (e = null == o ? void 0 : o.quantity) &&
                        void 0 !== e
                          ? e
                          : null == s
                            ? void 0
                            : s.default) && void 0 !== u
                      ? u
                      : 'px';
                  for (
                    var c = 0, F = ['margin', 'padding'];
                    c < F.length;
                    c++
                  ) {
                    var E,
                      C,
                      d = F[c],
                      A = 'margin' === d ? l : i,
                      p = n
                        .expand(
                          null !==
                            (E =
                              null !== (C = null == o ? void 0 : o[d]) &&
                              void 0 !== C
                                ? C
                                : null == A
                                  ? void 0
                                  : A.default) && void 0 !== E
                            ? E
                            : 0,
                        )
                        .map(function (u) {
                          return u.endsWith(n.spacing.quantity)
                            ? u.slice(0, -n.spacing.quantity.length)
                            : u;
                        }),
                      m = p[0],
                      h = p[1],
                      f = p[2],
                      B = p[3];
                    n.spacing[d] = { top: m, right: h, bottom: f, left: B };
                  }
                }),
                (n.setSpacing = function (u, t, D) {
                  var r,
                    a,
                    o,
                    l,
                    i,
                    s = n.props,
                    c = s.keyRoute,
                    F = s.jsonStore,
                    E = s.targetJsonSchema;
                  if (!E.readOnly) {
                    var C =
                        null !== (r = F.getJSONDataByKeyRoute(c)) &&
                        void 0 !== r
                          ? r
                          : {},
                      d = n.getStyleVal(t),
                      A = n.expand(
                        null !==
                          (a =
                            null !== (o = C[u]) && void 0 !== o
                              ? o
                              : null === (l = E.properties[u]) || void 0 === l
                                ? void 0
                                : l.default) && void 0 !== a
                          ? a
                          : 0,
                      );
                    (D
                      ? (A[['top', 'right', 'bottom', 'left'].indexOf(D)] = d)
                      : A.fill(d),
                      F.updateFormValueData(
                        c,
                        e()({}, C, (((i = {})[u] = A.join(' ')), i)),
                      ),
                      n.initSpacing(),
                      n.setState({ renderAction: !n.state.renderAction }));
                  }
                }),
                (n.getQuantity = function (u) {
                  var e = n.props.targetJsonSchema.properties.quantity;
                  return u.quantity || e.default;
                }),
                (n.getSelectAfter = function (u) {
                  return a.createElement('span', null, n.getQuantity(u));
                }),
                (n.setType = function (u) {
                  n.setState({ type: u });
                }),
                (n.state = { type: 'all', renderAction: !1 }),
                n
              );
            }
            r()(t, u);
            var n = t.prototype;
            return (
              (n.componentWillMount = function () {
                this.initSpacing();
              }),
              (n.componentWillReceiveProps = function (u) {
                this.initSpacing();
              }),
              (n.expand = function (u) {
                var e,
                  t =
                    null !==
                      (e = String(u)
                        .trim()
                        .match(/(?:[^\s()]+\([^)]*\)|\S+)/g)) && void 0 !== e
                      ? e
                      : ['0'],
                  n = t[0],
                  D = t[1],
                  r = void 0 === D ? n : D,
                  a = t[2],
                  o = void 0 === a ? n : a,
                  l = t[3],
                  i = void 0 === l ? r : l;
                return t.length > 4 ? Array(4).fill(String(u)) : [n, r, o, i];
              }),
              (n.getStyleVal = function (u) {
                var e = String(null != u ? u : '').trim();
                return /^[-+]?(?:\d+\.?\d*|\.\d+)$/.test(e) && 0 !== Number(e)
                  ? e + this.spacing.quantity
                  : e || 'auto';
              }),
              (n.render = function () {
                var u = this,
                  e = this.props,
                  t = e.nodeKey,
                  n = e.jsonKey,
                  D = e.targetJsonSchema,
                  r = e.keyRoute,
                  o = this.props,
                  l = o.schemaStore,
                  i = o.jsonStore,
                  s = (l || {}).pageScreen,
                  c = i || {},
                  C = c.options,
                  d = c.getJSONDataByKeyRoute,
                  A = this.state,
                  p = A.renderAction,
                  m = A.type,
                  h = d(r) || {},
                  f = D.autoComplete || !1;
                this.initSpacing();
                var B = this.getQuantity(h),
                  v = C || {},
                  y = [];
                v.GlobalOptions &&
                  (0, F.isArray)(v.GlobalOptions) &&
                  (y = v.GlobalOptions);
                var g = D.options || y,
                  b = D.style ? yu((0, E.toJS)(D.style)) : {},
                  S = D.titleStyle ? yu((0, E.toJS)(D.titleStyle)) : {},
                  w = D.contentStyle ? yu((0, E.toJS)(D.contentStyle)) : {};
                return a.createElement(
                  'div',
                  {
                    className:
                      ('wideScreen' === s
                        ? 'wide-screen-element-warp'
                        : 'mobile-screen-element-warp') +
                      ' ' +
                      (p ? 'render-mark' : ''),
                    id: t,
                    style: b,
                  },
                  a.createElement(
                    'div',
                    { className: 'element-title', style: S },
                    a.createElement(
                      De.Tooltip,
                      {
                        title: 'wideScreen' === s ? D.description : '',
                        placement: 'top',
                      },
                      a.createElement(
                        'span',
                        { className: 'title-text', title: D.title },
                        D.title,
                        D.showKey &&
                          a.createElement(
                            'span',
                            null,
                            '（',
                            (0, F.truncate)(n || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === s &&
                      D.description &&
                      a.createElement(
                        De.Tooltip,
                        { title: D.description, placement: 'top' },
                        a.createElement(Fe.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  a.createElement(
                    'div',
                    {
                      className: 'content-item Style-PaddingAndMargin',
                      style: w,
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
                            ('all' === m
                              ? 'Style-PaddingAndMargin-label-all--active'
                              : ''),
                          onClick: function (e) {
                            return u.setType('all');
                          },
                        }),
                        a.createElement(
                          'div',
                          {
                            className:
                              '\n                Style-PaddingAndMargin-label-custom\n                ' +
                              ('custom' === m
                                ? 'Style-PaddingAndMargin-label-custom--active'
                                : ''),
                            onClick: function (e) {
                              return u.setType('custom');
                            },
                          },
                          a.createElement('div', null),
                          a.createElement('div', null),
                        ),
                      ),
                      'all' === m &&
                        a.createElement(
                          'div',
                          { style: { display: 'flex', marginTop: '5px' } },
                          a.createElement(
                            'div',
                            { className: 'Style-PaddingAndMargin-input' },
                            f &&
                              a.createElement(
                                'div',
                                { style: { display: 'flex' } },
                                a.createElement(De.AutoComplete, {
                                  className:
                                    'ant-input layout-item-margin autoComplete-unit',
                                  style: { display: 'inline-block' },
                                  options: g,
                                  allowClear: !0,
                                  value: this.spacing.margin.top,
                                  onChange: function (e) {
                                    u.setSpacing('margin', e);
                                  },
                                }),
                                a.createElement(
                                  De.Select,
                                  {
                                    className: 'autoComplete-unit-suffix',
                                    style: { display: 'inline-block' },
                                    defaultValue: B || 'px',
                                  },
                                  a.createElement(wt, { value: B }, B),
                                ),
                              ),
                            !f &&
                              a.createElement(De.Input, {
                                name: 'layoutMargin',
                                addonAfter: this.getSelectAfter(h),
                                className: 'layout-item-margin',
                                size: 'small',
                                value: this.spacing.margin.top,
                                onChange: function (e) {
                                  var t = e.target.value;
                                  u.setSpacing('margin', t);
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
                            f &&
                              a.createElement(
                                'div',
                                { style: { display: 'flex' } },
                                a.createElement(De.AutoComplete, {
                                  className:
                                    'ant-input layout-item-padding autoComplete-unit',
                                  style: { display: 'inline-block' },
                                  options: g,
                                  allowClear: !0,
                                  value: this.spacing.padding.top,
                                  onChange: function (e) {
                                    u.setSpacing('padding', e);
                                  },
                                }),
                                a.createElement(
                                  De.Select,
                                  {
                                    className: 'autoComplete-unit-suffix',
                                    style: { display: 'inline-block' },
                                    defaultValue: B || 'px',
                                  },
                                  a.createElement(wt, { value: B }, B),
                                ),
                              ),
                            !f &&
                              a.createElement(De.Input, {
                                name: 'layoutPadding',
                                addonAfter: this.getSelectAfter(h),
                                className: 'layout-item-padding',
                                size: 'small',
                                value: this.spacing.padding.top,
                                onChange: function (e) {
                                  var t = e.target.value;
                                  u.setSpacing('padding', t);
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
                    'all' !== m &&
                      a.createElement(
                        'div',
                        {
                          className:
                            'Style-PaddingAndMargin-custom Style-PaddingAndMargin-custom--padding Style-PaddingAndMargin-custom--margin',
                        },
                        a.createElement(St, {
                          'aria-hidden': 'true',
                          className: 'Style-PaddingAndMargin-diagram',
                        }),
                        a.createElement(
                          De.Popover,
                          {
                            content: function () {
                              return a.createElement(
                                a.Fragment,
                                null,
                                f &&
                                  a.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    a.createElement(De.AutoComplete, {
                                      className:
                                        'ant-input layout-item-padding autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: g,
                                      allowClear: !0,
                                      value: u.spacing.padding.top,
                                      onChange: function (e) {
                                        u.setSpacing('padding', e, 'top');
                                      },
                                    }),
                                    a.createElement(
                                      De.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: B || 'px',
                                      },
                                      a.createElement(wt, { value: B }, B),
                                    ),
                                  ),
                                !f &&
                                  a.createElement(De.Input, {
                                    name: 'layoutPaddingTop',
                                    addonAfter: u.getSelectAfter(h),
                                    className: 'layout-item-padding',
                                    size: 'small',
                                    value: u.spacing.padding.top,
                                    onChange: function (e) {
                                      var t = e.target.value;
                                      u.setSpacing('padding', t, 'top');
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
                              this.getStyleVal(this.spacing.padding.top) || '-',
                            ),
                          ),
                        ),
                        a.createElement(
                          De.Popover,
                          {
                            content: function () {
                              return a.createElement(
                                a.Fragment,
                                null,
                                f &&
                                  a.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    a.createElement(De.AutoComplete, {
                                      className:
                                        'ant-input layout-item-padding autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: g,
                                      allowClear: !0,
                                      value: u.spacing.padding.right,
                                      onChange: function (e) {
                                        u.setSpacing('padding', e, 'right');
                                      },
                                    }),
                                    a.createElement(
                                      De.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: B || 'px',
                                      },
                                      a.createElement(wt, { value: B }, B),
                                    ),
                                  ),
                                !f &&
                                  a.createElement(De.Input, {
                                    name: 'layoutPaddingTop',
                                    addonAfter: u.getSelectAfter(h),
                                    className: 'layout-item-padding',
                                    size: 'small',
                                    value: u.spacing.padding.right,
                                    onChange: function (e) {
                                      var t = e.target.value;
                                      u.setSpacing('padding', t, 'right');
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
                              this.getStyleVal(this.spacing.padding.right) ||
                                '-',
                            ),
                          ),
                        ),
                        a.createElement(
                          De.Popover,
                          {
                            content: function () {
                              return a.createElement(
                                a.Fragment,
                                null,
                                f &&
                                  a.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    a.createElement(De.AutoComplete, {
                                      className:
                                        'ant-input layout-item-padding autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: g,
                                      allowClear: !0,
                                      value: u.spacing.padding.bottom,
                                      onChange: function (e) {
                                        u.setSpacing('padding', e, 'bottom');
                                      },
                                    }),
                                    a.createElement(
                                      De.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: B || 'px',
                                      },
                                      a.createElement(wt, { value: B }, B),
                                    ),
                                  ),
                                !f &&
                                  a.createElement(De.Input, {
                                    name: 'layoutPaddingBottom',
                                    addonAfter: u.getSelectAfter(h),
                                    className: 'layout-item-padding',
                                    size: 'small',
                                    value: u.spacing.padding.bottom,
                                    onChange: function (e) {
                                      var t = e.target.value;
                                      u.setSpacing('padding', t, 'bottom');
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
                              this.getStyleVal(this.spacing.padding.bottom) ||
                                '-',
                            ),
                          ),
                        ),
                        a.createElement(
                          De.Popover,
                          {
                            content: function () {
                              return a.createElement(
                                a.Fragment,
                                null,
                                f &&
                                  a.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    a.createElement(De.AutoComplete, {
                                      className:
                                        'ant-input layout-item-padding autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: g,
                                      allowClear: !0,
                                      value: u.spacing.padding.left,
                                      onChange: function (e) {
                                        u.setSpacing('padding', e, 'left');
                                      },
                                    }),
                                    a.createElement(
                                      De.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: B || 'px',
                                      },
                                      a.createElement(wt, { value: B }, B),
                                    ),
                                  ),
                                !f &&
                                  a.createElement(De.Input, {
                                    name: 'layoutPaddingLeft',
                                    addonAfter: u.getSelectAfter(h),
                                    className: 'layout-item-padding',
                                    size: 'small',
                                    value: u.spacing.padding.left,
                                    onChange: function (e) {
                                      var t = e.target.value;
                                      u.setSpacing('padding', t, 'left');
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
                              this.getStyleVal(this.spacing.padding.left) ||
                                '-',
                            ),
                          ),
                        ),
                        a.createElement(
                          De.Popover,
                          {
                            content: function () {
                              return a.createElement(
                                a.Fragment,
                                null,
                                f &&
                                  a.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    a.createElement(De.AutoComplete, {
                                      className:
                                        'ant-input layout-item-margin autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: g,
                                      allowClear: !0,
                                      value: u.spacing.margin.top,
                                      onChange: function (e) {
                                        u.setSpacing('margin', e, 'top');
                                      },
                                    }),
                                    a.createElement(
                                      De.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: B || 'px',
                                      },
                                      a.createElement(wt, { value: B }, B),
                                    ),
                                  ),
                                !f &&
                                  a.createElement(De.Input, {
                                    name: 'layoutMarginTop',
                                    addonAfter: u.getSelectAfter(h),
                                    className: 'layout-item-margin',
                                    size: 'small',
                                    value: u.spacing.margin.top,
                                    onChange: function (e) {
                                      var t = e.target.value;
                                      u.setSpacing('margin', t, 'top');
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
                              this.getStyleVal(this.spacing.margin.top) || '-',
                            ),
                          ),
                        ),
                        a.createElement(
                          De.Popover,
                          {
                            content: function () {
                              return a.createElement(
                                a.Fragment,
                                null,
                                f &&
                                  a.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    a.createElement(De.AutoComplete, {
                                      className:
                                        'ant-input layout-item-margin autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: g,
                                      allowClear: !0,
                                      value: u.spacing.margin.right,
                                      onChange: function (e) {
                                        u.setSpacing('margin', e, 'right');
                                      },
                                    }),
                                    a.createElement(
                                      De.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: B || 'px',
                                      },
                                      a.createElement(wt, { value: B }, B),
                                    ),
                                  ),
                                !f &&
                                  a.createElement(De.Input, {
                                    name: 'layoutMarginRight',
                                    addonAfter: u.getSelectAfter(h),
                                    className: 'layout-item-margin',
                                    size: 'small',
                                    value: u.spacing.margin.right,
                                    onChange: function (e) {
                                      var t = e.target.value;
                                      u.setSpacing('margin', t, 'right');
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
                              this.getStyleVal(this.spacing.margin.right) ||
                                '-',
                            ),
                          ),
                        ),
                        a.createElement(
                          De.Popover,
                          {
                            content: function () {
                              return a.createElement(
                                a.Fragment,
                                null,
                                f &&
                                  a.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    a.createElement(De.AutoComplete, {
                                      className:
                                        'ant-input layout-item-margin autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: g,
                                      allowClear: !0,
                                      value: u.spacing.margin.bottom,
                                      onChange: function (e) {
                                        u.setSpacing('margin', e, 'bottom');
                                      },
                                    }),
                                    a.createElement(
                                      De.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: B || 'px',
                                      },
                                      a.createElement(wt, { value: B }, B),
                                    ),
                                  ),
                                !f &&
                                  a.createElement(De.Input, {
                                    name: 'layoutMarginBottom',
                                    addonAfter: u.getSelectAfter(h),
                                    className: 'layout-item-margin',
                                    size: 'small',
                                    value: u.spacing.margin.bottom,
                                    onChange: function (e) {
                                      var t = e.target.value;
                                      u.setSpacing('margin', t, 'bottom');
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
                              this.getStyleVal(this.spacing.margin.bottom) ||
                                '-',
                            ),
                          ),
                        ),
                        a.createElement(
                          De.Popover,
                          {
                            content: function () {
                              return a.createElement(
                                a.Fragment,
                                null,
                                f &&
                                  a.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    a.createElement(De.AutoComplete, {
                                      className:
                                        'ant-input layout-item-margin autoComplete-unit',
                                      style: { display: 'inline-block' },
                                      options: g,
                                      allowClear: !0,
                                      value: u.spacing.margin.left,
                                      onChange: function (e) {
                                        u.setSpacing('margin', e, 'left');
                                      },
                                    }),
                                    a.createElement(
                                      De.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: B || 'px',
                                      },
                                      a.createElement(wt, { value: B }, B),
                                    ),
                                  ),
                                !f &&
                                  a.createElement(De.Input, {
                                    name: 'layoutMarginLeft',
                                    addonAfter: u.getSelectAfter(h),
                                    className: 'layout-item-margin',
                                    size: 'small',
                                    value: u.spacing.margin.left,
                                    onChange: function (e) {
                                      var t = e.target.value;
                                      u.setSpacing('margin', t, 'left');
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
                              this.getStyleVal(this.spacing.margin.left) || '-',
                            ),
                          ),
                        ),
                      ),
                  ),
                );
              }),
              t
            );
          })(a.PureComponent);
        (Be({ type: 'padding-margin', component: xt }),
          Be({
            type: 'radio',
            component: (function (u) {
              function e(e) {
                var t;
                return (
                  ((t = u.call(this, e) || this).handleValueChange = function (
                    u,
                  ) {
                    var e = t.props,
                      n = e.keyRoute,
                      D = (e.jsonStore || {}).updateFormValueData,
                      r = u.target.value;
                    D && null != n && D(n, r);
                  }),
                  (t.handleValueChange = t.handleValueChange.bind(t)),
                  t
                );
              }
              r()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  Et.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    Et.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u = this.props,
                    e = u.schemaStore,
                    t = u.jsonStore,
                    n = (e || {}).pageScreen,
                    D = (t || {}).getJSONDataByKeyRoute,
                    r = this.props,
                    o = r.nodeKey,
                    l = r.jsonKey,
                    i = r.keyRoute,
                    s = r.targetJsonSchema,
                    c = D && null != i && D(i),
                    C = Array.isArray(s.options) ? s.options : [],
                    d = s.style ? yu((0, E.toJS)(s.style)) : {},
                    A = s.titleStyle ? yu((0, E.toJS)(s.titleStyle)) : {},
                    p = s.contentStyle ? yu((0, E.toJS)(s.contentStyle)) : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === n
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: o,
                      style: d,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: A },
                      a.createElement(
                        De.Tooltip,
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
                              (0, F.truncate)(l || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === n &&
                        s.description &&
                        a.createElement(
                          De.Tooltip,
                          { title: s.description, placement: 'top' },
                          a.createElement(Fe.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    a.createElement(
                      'div',
                      { className: 'content-item', style: p },
                      a.createElement(
                        'div',
                        { className: 'form-item-box' },
                        a.createElement(
                          De.Radio.Group,
                          {
                            style: { display: 'inline-block' },
                            onChange: this.handleValueChange,
                            value: null != c ? c : s.default,
                            disabled: s.readOnly,
                          },
                          C.map(function (u, e) {
                            var t = 'radio-' + e + '-' + u.label;
                            return a.createElement(
                              De.Radio,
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
            })(a.PureComponent),
          }),
          t(3014));
        var Nt = (function (u) {
          function e(e) {
            var t;
            return (
              ((t = u.call(this, e) || this).handleValueChange = function (u) {
                var e = t.props,
                  n = e.keyRoute,
                  D = (e.jsonStore || {}).updateFormValueData,
                  r = u.target.value;
                D && null != n && D(n, r);
              }),
              (t.handleValueChange = t.handleValueChange.bind(t)),
              t
            );
          }
          r()(e, u);
          var t = e.prototype;
          return (
            (t.componentWillMount = function () {
              Et.call(this);
            }),
            (t.componentWillReceiveProps = function (u) {
              u.keyRoute !== this.props.keyRoute && Et.call(this, u.keyRoute);
            }),
            (t.render = function () {
              var u = this.props,
                e = u.schemaStore,
                t = u.jsonStore,
                n = (e || {}).pageScreen,
                D = (t || {}).getJSONDataByKeyRoute,
                r = this.props,
                o = r.nodeKey,
                l = r.jsonKey,
                i = r.keyRoute,
                s = r.targetJsonSchema,
                c = D && null != i && D(i),
                C = Array.isArray(s.options) ? s.options : [],
                d = s.vertical || !1,
                A = s.defaultActiveFirstOption || !1,
                p = null != c ? c : s.default;
              A &&
                (null == p || '' === p) &&
                C &&
                C.length > 0 &&
                (p = C[0].value);
              var m = s.style ? yu((0, E.toJS)(s.style)) : {},
                h = s.titleStyle ? yu((0, E.toJS)(s.titleStyle)) : {},
                f = s.contentStyle ? yu((0, E.toJS)(s.contentStyle)) : {};
              return a.createElement(
                'div',
                {
                  className:
                    'wideScreen' === n
                      ? 'wide-screen-element-warp'
                      : 'mobile-screen-element-warp',
                  id: o,
                  style: m,
                },
                a.createElement(
                  'div',
                  { className: 'element-title', style: h },
                  a.createElement(
                    De.Tooltip,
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
                          (0, F.truncate)(l || '', { length: 15 }),
                          '）',
                        ),
                    ),
                  ),
                  'mobileScreen' === n &&
                    s.description &&
                    a.createElement(
                      De.Tooltip,
                      { title: s.description, placement: 'top' },
                      a.createElement(Fe.InfoCircleOutlined, {
                        className: 'info-icon',
                      }),
                    ),
                ),
                a.createElement(
                  'div',
                  { className: 'content-item', style: f },
                  a.createElement(
                    'div',
                    {
                      className:
                        'form-item-box button-group-select-box' +
                        (d ? ' vertical' : ''),
                    },
                    a.createElement(
                      De.Radio.Group,
                      {
                        onChange: this.handleValueChange,
                        value: p,
                        disabled: s.readOnly,
                      },
                      C.map(function (u, e) {
                        var t = u.label,
                          n = 'btn-group-' + e + '-' + t;
                        return a.createElement(
                          De.Radio.Button,
                          { value: u.value, key: n },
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
        })(a.PureComponent);
        (Be({ type: 'button-group-select', component: Nt }),
          Be({
            type: 'checkboxes',
            component: (function (u) {
              function e(e) {
                var t;
                return (
                  ((t = u.call(this, e) || this).handleValueChange = function (
                    u,
                  ) {
                    var e = t.props,
                      n = e.keyRoute,
                      D = (e.jsonStore || {}).updateFormValueData;
                    D && null != n && D(n, u);
                  }),
                  (t.handleValueChange = t.handleValueChange.bind(t)),
                  t
                );
              }
              r()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  Et.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    Et.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u = this.props,
                    e = u.schemaStore,
                    t = u.jsonStore,
                    n = (e || {}).pageScreen,
                    D = (t || {}).getJSONDataByKeyRoute,
                    r = this.props,
                    o = r.nodeKey,
                    l = r.jsonKey,
                    i = r.keyRoute,
                    s = r.targetJsonSchema,
                    c = (s.readOnly, D && null != i && D(i)),
                    C = Array.isArray(s.options) ? s.options : [],
                    d = s.style ? yu((0, E.toJS)(s.style)) : {},
                    A = s.titleStyle ? yu((0, E.toJS)(s.titleStyle)) : {},
                    p = s.contentStyle ? yu((0, E.toJS)(s.contentStyle)) : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === n
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: o,
                      style: d,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: A },
                      a.createElement(
                        De.Tooltip,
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
                              (0, F.truncate)(l || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === n &&
                        s.description &&
                        a.createElement(
                          De.Tooltip,
                          { title: s.description, placement: 'top' },
                          a.createElement(Fe.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    a.createElement(
                      'div',
                      { className: 'content-item', style: p },
                      a.createElement(
                        'div',
                        { className: 'form-item-box' },
                        a.createElement(
                          De.Checkbox.Group,
                          {
                            style: { display: 'inline-block' },
                            onChange: this.handleValueChange,
                            value: null != c ? c : s.default,
                            disabled: s.readOnly,
                          },
                          C.map(function (u, e) {
                            var t = u.label,
                              n = 'select-' + e + '-' + t;
                            return a.createElement(
                              De.Checkbox,
                              { value: u.value, key: n },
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
            })(a.PureComponent),
          }));
        var Ot = ['value', 'multiline', 'commit'];
        function jt(u) {
          var t = u.value,
            n = u.multiline,
            D = u.commit,
            r = ft()(u, Ot),
            o = a.useState(String(null != t ? t : '')),
            l = o[0],
            i = o[1],
            s = a.useRef(l);
          a.useLayoutEffect(
            function () {
              ((s.current = String(null != t ? t : '')), i(s.current));
            },
            [t],
          );
          var c = function (u) {
              var e = u.target.value;
              u.nativeEvent.isComposing ||
                229 === u.keyCode ||
                e === s.current ||
                ((s.current = e), D(u));
            },
            F = n ? De.Input.TextArea : De.Input;
          return a.createElement(
            F,
            e()({}, r, {
              value: l,
              onChange: function (u) {
                return i(u.target.value);
              },
              onPressEnter: c,
              onBlur: c,
            }),
          );
        }
        (Be({
          type: 'input',
          component: (function (u) {
            function e(e) {
              var t;
              return (
                ((t = u.call(this, e) || this).handleInputChange = function (
                  u,
                ) {
                  var e = u.target.value;
                  t.handleValueChange(e);
                }),
                (t.handleValueChange = function (u) {
                  var e = t.props,
                    n = e.keyRoute,
                    D = (e.jsonStore || {}).updateFormValueData;
                  t.props.onChange ? t.props.onChange(u) : D(n, u);
                }),
                (t.handleInputChange = t.handleInputChange.bind(t)),
                (t.handleValueChange = t.handleValueChange.bind(t)),
                t
              );
            }
            r()(e, u);
            var t = e.prototype;
            return (
              (t.componentWillMount = function () {
                Et.call(this);
              }),
              (t.componentWillReceiveProps = function (u) {
                u.keyRoute !== this.props.keyRoute && Et.call(this, u.keyRoute);
              }),
              (t.render = function () {
                var u = this.props,
                  e = u.schemaStore,
                  t = u.jsonStore,
                  n = (e || {}).pageScreen,
                  D = t || {},
                  r = D.options,
                  o = D.readField,
                  l =
                    void 0 === o
                      ? null == t
                        ? void 0
                        : t.getJSONDataByKeyRoute
                      : o,
                  i = this.props,
                  s = i.nodeKey,
                  c = i.jsonKey,
                  C = i.keyRoute,
                  d = i.targetJsonSchema,
                  A = null != C && l(C),
                  p = d.readOnly || !1,
                  m = d.isRequired || !1,
                  h = d.autoComplete || !1,
                  f = r || {},
                  B = [];
                f.GlobalOptions &&
                  (0, F.isArray)(f.GlobalOptions) &&
                  (B = f.GlobalOptions);
                var v = d.options || B,
                  y = d.style ? yu((0, E.toJS)(d.style)) : {},
                  g = d.titleStyle ? yu((0, E.toJS)(d.titleStyle)) : {},
                  b = d.contentStyle ? yu((0, E.toJS)(d.contentStyle)) : {};
                return a.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === n
                        ? 'wide-screen-element-warp'
                        : 'mobile-screen-element-warp',
                    id: s,
                    style: y,
                  },
                  a.createElement(
                    'div',
                    { className: 'element-title', style: g },
                    a.createElement(
                      De.Tooltip,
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
                            (0, F.truncate)(c || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === n &&
                      d.description &&
                      a.createElement(
                        De.Tooltip,
                        { title: d.description, placement: 'top' },
                        a.createElement(Fe.InfoCircleOutlined, {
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
                        a.createElement(De.AutoComplete, {
                          className: 'ant-input',
                          style: { display: 'inline-block' },
                          options: v,
                          disabled: p,
                          allowClear: !0,
                          placeholder: d.placeholder || '请输入' + d.title,
                          value: null != A ? A : d.default,
                          onChange: this.handleValueChange,
                        }),
                      !h &&
                        a.createElement(jt, {
                          style: { display: 'inline-flex' },
                          disabled: p,
                          required: m,
                          allowClear: !0,
                          placeholder: d.placeholder || '请输入' + d.title,
                          value: null != A ? A : d.default,
                          commit: this.handleInputChange,
                        }),
                    ),
                  ),
                );
              }),
              e
            );
          })(a.PureComponent),
        }),
          De.Input.TextArea,
          Be({
            type: 'textarea',
            component: (function (u) {
              function e(e) {
                var t;
                return (
                  ((t = u.call(this, e) || this).handleValueChange = function (
                    u,
                  ) {
                    var e = t.props,
                      n = e.keyRoute,
                      D = (e.jsonStore || {}).updateFormValueData,
                      r = u.target.value;
                    D && null != n && D(n, r);
                  }),
                  (t.handleValueChange = t.handleValueChange.bind(t)),
                  t
                );
              }
              r()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  Et.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    Et.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u = this.props,
                    e = u.schemaStore,
                    t = u.jsonStore,
                    n = (e || {}).pageScreen,
                    D = (t || {}).readField,
                    r =
                      void 0 === D
                        ? null == t
                          ? void 0
                          : t.getJSONDataByKeyRoute
                        : D,
                    o = this.props,
                    l = o.keyRoute,
                    i = o.jsonKey,
                    s = o.nodeKey,
                    c = o.targetJsonSchema,
                    C = r && null != l && r(l),
                    d = c.readOnly || !1,
                    A = c.isRequired || !1,
                    p = c.style ? yu((0, E.toJS)(c.style)) : {},
                    m = c.titleStyle ? yu((0, E.toJS)(c.titleStyle)) : {},
                    h = c.contentStyle ? yu((0, E.toJS)(c.contentStyle)) : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === n
                          ? 'wide-screen-element-warp container-warp'
                          : 'mobile-screen-element-warp',
                      id: s,
                      style: p,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: m },
                      a.createElement(
                        De.Tooltip,
                        {
                          title: 'wideScreen' === n ? c.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: c.title },
                          c.title,
                          c.showKey &&
                            a.createElement(
                              'span',
                              null,
                              '（',
                              (0, F.truncate)(i || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === n &&
                        c.description &&
                        a.createElement(
                          De.Tooltip,
                          { title: c.description, placement: 'top' },
                          a.createElement(Fe.InfoCircleOutlined, {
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
                        a.createElement(jt, {
                          multiline: !0,
                          style: { display: 'inline-block' },
                          rows: 4,
                          disabled: d,
                          required: A,
                          placeholder: c.placeholder || '请输入' + c.title,
                          value: null != C ? C : c.default,
                          commit: this.handleValueChange,
                        }),
                      ),
                    ),
                  );
                }),
                e
              );
            })(a.PureComponent),
          }));
        var kt = require('lodash/round'),
          Rt = t.n(kt),
          Mt =
            (t(978),
            (function (u) {
              function e() {
                for (
                  var e, t = arguments.length, n = new Array(t), D = 0;
                  D < t;
                  D++
                )
                  n[D] = arguments[D];
                return (
                  ((e =
                    u.call.apply(u, [this].concat(n)) ||
                    this).handleValueChange = function (u) {
                    var t = e.props,
                      n = t.keyRoute,
                      D = t.jsonStore,
                      r = t.targetJsonSchema,
                      a = (D || {}).updateFormValueData;
                    r.readOnly ||
                      (null != u && u < r.minimum
                        ? De.message.warning(
                            '小于设定的最小数值' + r.minimum + '，请重新输入。',
                          )
                        : null != u && u > r.maximum
                          ? De.message.warning(
                              '超过设定的最大数值' +
                                r.maximum +
                                '，请重新输入。',
                            )
                          : null == a || a(n, u));
                  }),
                  (e.numberChange = function (u, t) {
                    var n = e.props.targetJsonSchema,
                      D = n.step,
                      r = void 0 === D ? 1 : D,
                      a = n.minimum,
                      o = void 0 === a ? 0 : a,
                      l = n.maximum,
                      i = void 0 === l ? 1e6 : l,
                      s = n.precision,
                      c = null != t ? t : 0,
                      F = function (u) {
                        var e,
                          t,
                          n = String(u).split('e'),
                          D = n[0],
                          r = n[1];
                        return Math.max(
                          0,
                          (null !==
                            (e =
                              null === (t = D.split('.')[1]) || void 0 === t
                                ? void 0
                                : t.length) && void 0 !== e
                            ? e
                            : 0) - Number(r || 0),
                        );
                      },
                      E = null != s ? s : Math.max(F(c), F(r)),
                      C = Rt()(c + ('plus' === u ? r : -r), E);
                    e.handleValueChange(Math.min(i, Math.max(o, C)));
                  }),
                  e
                );
              }
              r()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  Et.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    Et.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u,
                    e,
                    t,
                    n = this,
                    D = this.props,
                    r = D.schemaStore,
                    o = D.jsonStore,
                    l = (r || {}).pageScreen,
                    i = (o || {}).readField,
                    s =
                      void 0 === i
                        ? null == o
                          ? void 0
                          : o.getJSONDataByKeyRoute
                        : i,
                    c = this.props,
                    C = c.keyRoute,
                    d = c.jsonKey,
                    A = c.targetJsonSchema,
                    p = null == s ? void 0 : s(C),
                    m = void 0 === p ? A.default : p,
                    h = A.readOnly || !1,
                    f = A.isRequired || !1,
                    B = gu(A.type),
                    v = A.style ? yu((0, E.toJS)(A.style)) : {},
                    y = A.titleStyle ? yu((0, E.toJS)(A.titleStyle)) : {},
                    g = A.contentStyle ? yu((0, E.toJS)(A.contentStyle)) : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === l
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp ' +
                            (B ? 'two-col-element-warp' : ''),
                      style: v,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: y },
                      a.createElement(
                        De.Tooltip,
                        {
                          title: 'wideScreen' === l ? A.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: A.title },
                          A.title,
                          A.showKey &&
                            a.createElement(
                              'span',
                              null,
                              '（',
                              (0, F.truncate)(d || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === l &&
                        A.description &&
                        a.createElement(
                          De.Tooltip,
                          { title: A.description, placement: 'top' },
                          a.createElement(Fe.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    a.createElement(
                      'div',
                      { className: 'content-item', style: g },
                      a.createElement(
                        'div',
                        { className: 'form-item-box' },
                        a.createElement(
                          'div',
                          { className: 'input-number-wrap' },
                          a.createElement(
                            'button',
                            {
                              type: 'button',
                              disabled: h,
                              className: 'number-btn minus',
                              title: '减少一个步长',
                              onClick: function () {
                                n.numberChange('minus', m);
                              },
                            },
                            '-',
                          ),
                          a.createElement(De.InputNumber, {
                            id: 'inputNumber-' + C,
                            className: 'number-cont',
                            style: { display: 'inline-block' },
                            disabled: h,
                            required: f,
                            placeholder: A.placeholder || '请输入' + A.title,
                            min:
                              null !== (u = A.minimum) && void 0 !== u ? u : 0,
                            max:
                              null !== (e = A.maximum) && void 0 !== e
                                ? e
                                : 1e6,
                            step: null !== (t = A.step) && void 0 !== t ? t : 1,
                            precision: A.precision,
                            value: null != m ? m : null,
                            onChange: this.handleValueChange,
                          }),
                          a.createElement(
                            'button',
                            {
                              type: 'button',
                              disabled: h,
                              className: 'number-btn plus',
                              title: '增加一个步长',
                              onClick: function () {
                                n.numberChange('plus', m);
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
            })(a.PureComponent));
        Be({ type: 'number', component: Mt });
        var Pt = ['children', 'titleAction', 'fieldClassName'];
        function _t(u, t, n) {
          var D = e()({}, u);
          return (void 0 === n ? delete D[t] : (D[t] = n), D);
        }
        function It(u) {
          var e,
            t = u.keyRoute,
            n = u.jsonStore,
            D = u.targetJsonSchema,
            r = n.readField || n.getJSONDataByKeyRoute,
            o = (0, F.getParentKeyRoute)(t),
            l = !!t && (0, F.editsParentStyle)(D) && !Array.isArray(r(o)),
            i = l ? o : t;
          function s(e) {
            D.readOnly ||
              (u.onChange ? u.onChange(e) : n.updateFormValueData(i, e));
          }
          function c(u) {
            var e, t;
            s(
              u(
                null !==
                  (e = null !== (t = r(i)) && void 0 !== t ? t : D.default) &&
                  void 0 !== e
                  ? e
                  : {},
              ),
            );
          }
          return (
            a.useEffect(
              function () {
                !l && t && Et.call({ props: u }, t);
              },
              [n, t, D.type, l],
            ),
            {
              value: null !== (e = r(i)) && void 0 !== e ? e : D.default,
              save: s,
              update: c,
              patch: function (u, e) {
                c(function (t) {
                  return _t(t, u, e);
                });
              },
            }
          );
        }
        var Tt = (0, s.observer)(function (u) {
          var e = u.children,
            t = u.titleAction,
            n = u.fieldClassName,
            D = ft()(u, Pt),
            r = D.targetJsonSchema,
            o = D.schemaStore,
            l = D.nodeKey,
            i = D.jsonKey,
            s =
              'wideScreen' === o.pageScreen
                ? 'wide-screen-element-warp'
                : 'mobile-screen-element-warp';
          return a.createElement(
            'div',
            { id: l, style: yu(r.style), className: n ? s + ' ' + n : s },
            a.createElement(
              'div',
              {
                className: t
                  ? 'element-title je-field-title-action'
                  : 'element-title',
                style: yu(r.titleStyle),
              },
              a.createElement(
                De.Tooltip,
                { title: r.description },
                a.createElement(
                  'span',
                  { className: 'title-text' },
                  r.title,
                  r.showKey && '（' + i + '）',
                ),
              ),
              t,
            ),
            a.createElement(
              'div',
              { className: 'content-item', style: yu(r.contentStyle) },
              e,
            ),
          );
        });
        Be({
          type: 'slider',
          component: function (u) {
            var t = It(u),
              n = t.value,
              D = t.save,
              r = u.targetJsonSchema,
              o = r.minimum,
              l = void 0 === o ? 0 : o,
              i = r.maximum,
              s = void 0 === i ? 100 : i,
              c = r.step,
              F = void 0 === c ? 1 : c,
              E = r.title,
              C = r.readOnly,
              d =
                Number.isFinite(l) &&
                Number.isFinite(s) &&
                s > l &&
                Number.isFinite(F) &&
                F > 0;
            return a.createElement(
              Tt,
              e()({}, u),
              d
                ? a.createElement(
                    'div',
                    {
                      style: { display: 'flex', alignItems: 'center', gap: 12 },
                    },
                    a.createElement(De.Slider, {
                      style: { flex: 1 },
                      min: l,
                      max: s,
                      step: F,
                      value: 'number' == typeof n ? n : l,
                      disabled: C,
                      ariaLabelForHandle: E,
                      onChange: D,
                    }),
                    a.createElement('output', null, null != n ? n : l),
                  )
                : a.createElement(
                    'span',
                    { role: 'alert' },
                    '最大值须大于最小值，步长须为正数。',
                  ),
            );
          },
        });
        var Jt = require('rc-switch'),
          Vt = t.n(Jt);
        (Be({
          type: 'boolean',
          component:
            (require('rc-switch/assets/index.css'),
            t(3431),
            (function (u) {
              function e(e) {
                var t;
                return (
                  ((t = u.call(this, e) || this).handleValueChange = function (
                    u,
                  ) {
                    var e = t.props,
                      n = e.keyRoute,
                      D = (e.jsonStore || {}).updateFormValueData;
                    D && null != n && D(n, u);
                  }),
                  (t.handleValueChange = t.handleValueChange.bind(t)),
                  t
                );
              }
              r()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  Et.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    Et.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u = this.props,
                    e = u.schemaStore,
                    t = u.jsonStore,
                    n = (e || {}).pageScreen,
                    D = (t || {}).readField,
                    r =
                      void 0 === D
                        ? null == t
                          ? void 0
                          : t.getJSONDataByKeyRoute
                        : D,
                    o = this.props,
                    l = o.keyRoute,
                    i = o.jsonKey,
                    s = o.nodeKey,
                    c = o.targetJsonSchema,
                    C = r && null != l && r(l),
                    d = gu(c.type),
                    A = c.style ? yu((0, E.toJS)(c.style)) : {},
                    p = c.titleStyle ? yu((0, E.toJS)(c.titleStyle)) : {},
                    m = c.contentStyle ? yu((0, E.toJS)(c.contentStyle)) : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === n
                          ? 'boolean-form-item wide-screen-element-warp'
                          : 'boolean-form-item mobile-screen-element-warp ' +
                            (d ? 'two-col-element-warp' : ''),
                      id: s,
                      style: A,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: p },
                      a.createElement(
                        De.Tooltip,
                        {
                          title: 'wideScreen' === n ? c.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: c.title },
                          c.title,
                          c.showKey &&
                            a.createElement(
                              'span',
                              null,
                              '（',
                              (0, F.truncate)(i || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === n &&
                        c.description &&
                        a.createElement(
                          De.Tooltip,
                          { title: c.description, placement: 'top' },
                          a.createElement(Fe.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    a.createElement(
                      'div',
                      { className: 'content-item', style: m },
                      a.createElement(
                        'div',
                        { className: 'form-item-box' },
                        a.createElement(Vt(), {
                          style: { display: 'inline-block' },
                          checked: void 0 !== C ? C : c.default,
                          checkedChildren: 'true',
                          unCheckedChildren: 'false',
                          onChange: this.handleValueChange,
                          disabled: c.readOnly,
                        }),
                      ),
                    ),
                  );
                }),
                e
              );
            })(a.PureComponent)),
        }),
          t(8849));
        var Kt = De.Select.Option;
        function Lt(u, e) {
          var t =
            ('undefined' != typeof Symbol && u[Symbol.iterator]) ||
            u['@@iterator'];
          if (t) return (t = t.call(u)).next.bind(t);
          if (
            Array.isArray(u) ||
            (t = (function (u, e) {
              if (u) {
                if ('string' == typeof u) return zt(u, e);
                var t = {}.toString.call(u).slice(8, -1);
                return (
                  'Object' === t && u.constructor && (t = u.constructor.name),
                  'Map' === t || 'Set' === t
                    ? Array.from(u)
                    : 'Arguments' === t ||
                        /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                      ? zt(u, e)
                      : void 0
                );
              }
            })(u)) ||
            (e && u && 'number' == typeof u.length)
          ) {
            t && (u = t);
            var n = 0;
            return function () {
              return n >= u.length ? { done: !0 } : { done: !1, value: u[n++] };
            };
          }
          throw new TypeError(
            'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
          );
        }
        function zt(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, n = Array(e); t < e; t++) n[t] = u[t];
          return n;
        }
        function Ut(u) {
          var e = u.headers,
            t = u.rows,
            n = u.selected,
            D = u.multiple,
            r = u.showSearch,
            o = u.title,
            l = u.onSelect,
            i = u.onCancel,
            s = a.useState(''),
            c = s[0],
            F = s[1],
            E = a.useRef(null),
            C = a.useRef(null),
            d = r ? c.trim().toLowerCase() : '',
            A = Array.from(t.values()).filter(function (u) {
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
              var n = u.closest('.je-input-table-scroll');
              if (n) {
                var D = u.getBoundingClientRect(),
                  r = n.getBoundingClientRect(),
                  a =
                    r.top +
                    (null !==
                      (e =
                        null === (t = n.querySelector('thead')) || void 0 === t
                          ? void 0
                          : t.offsetHeight) && void 0 !== e
                      ? e
                      : 0);
                D.top < a
                  ? (n.scrollTop += D.top - a)
                  : D.bottom > r.bottom && (n.scrollTop += D.bottom - r.bottom);
              }
            }
          }
          return (
            a.useEffect(function () {
              var u, e, t, n;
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
                      : null === (n = C.current) || void 0 === n
                        ? void 0
                        : n.rows[0]) && void 0 !== u
                  ? u
                  : E.current,
              );
            }, []),
            a.createElement(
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
                      n =
                        null !== (e = null == t ? void 0 : t.sectionRowIndex) &&
                        void 0 !== e
                          ? e
                          : -1;
                    if ('Tab' !== u.key) {
                      if ('Escape' === u.key) i();
                      else if ('Enter' === u.key && A.length)
                        l(A[Math.max(n, 0)]);
                      else {
                        if ('ArrowDown' !== u.key && 'ArrowUp' !== u.key)
                          return;
                        var D,
                          r =
                            'ArrowDown' === u.key
                              ? n + 1
                              : n < 0
                                ? A.length - 1
                                : n - 1;
                        p(
                          null === (D = C.current) || void 0 === D
                            ? void 0
                            : D.rows[Math.max(0, Math.min(r, A.length - 1))],
                        );
                      }
                      (u.preventDefault(), u.stopPropagation());
                    } else i();
                  }
                },
              },
              r &&
                a.createElement(De.Input, {
                  className: 'je-input-table-search',
                  variant: 'borderless',
                  prefix: a.createElement(Fe.SearchOutlined, null),
                  'aria-label': '搜索选项',
                  placeholder: '搜索选项',
                  value: c,
                  onChange: function (u) {
                    return F(u.target.value);
                  },
                }),
              a.createElement(
                'div',
                { className: 'je-input-table-scroll' },
                a.createElement(
                  'table',
                  { role: 'grid', 'aria-label': o, 'aria-multiselectable': D },
                  a.createElement(
                    'thead',
                    null,
                    a.createElement(
                      'tr',
                      null,
                      e.map(function (u, e) {
                        return a.createElement(
                          'th',
                          { key: e, scope: 'col' },
                          u,
                        );
                      }),
                    ),
                  ),
                  a.createElement(
                    'tbody',
                    { ref: C },
                    A.map(function (u) {
                      return a.createElement(
                        'tr',
                        {
                          key: JSON.stringify(u.key),
                          'aria-selected': n.has(u.key),
                          tabIndex: -1,
                          onClick: function () {
                            return l(u);
                          },
                        },
                        u.cells.map(function (e, t) {
                          return a.createElement(
                            'td',
                            { key: t },
                            e,
                            t === u.cells.length - 1 &&
                              n.has(u.key) &&
                              a.createElement(Fe.CheckOutlined, {
                                className: 'je-input-table-check',
                                'aria-hidden': 'true',
                              }),
                          );
                        }),
                      );
                    }),
                  ),
                ),
                !A.length &&
                  a.createElement(
                    'div',
                    { role: 'status' },
                    d ? '无匹配选项' : '暂无选项',
                  ),
              ),
            )
          );
        }
        (Be({
          type: 'select',
          component: (function (u) {
            function e(e) {
              var t;
              return (
                ((t = u.call(this, e) || this).choices = []),
                (t.handleValueChange = function (u) {
                  var e = t.props,
                    n = e.jsonStore,
                    D = e.keyRoute,
                    r = e.targetJsonSchema,
                    a = function (u) {
                      var e = t.choices[Number(u)],
                        n = (0, E.toJS)(null == e ? void 0 : e.value);
                      return r.withLabel && e
                        ? { label: e.label, value: n }
                        : n;
                    };
                  n.updateFormValueData(D, Array.isArray(u) ? u.map(a) : a(u));
                }),
                (t.handleValueChange = t.handleValueChange.bind(t)),
                t
              );
            }
            r()(e, u);
            var t = e.prototype;
            return (
              (t.componentWillMount = function () {
                Et.call(this);
              }),
              (t.componentWillReceiveProps = function (u) {
                u.keyRoute !== this.props.keyRoute && Et.call(this, u.keyRoute);
              }),
              (t.render = function () {
                var u,
                  e,
                  t,
                  n = this,
                  D = this.props,
                  r = D.schemaStore,
                  o = D.jsonStore,
                  l = (r || {}).pageScreen,
                  i = (o || {}).getJSONDataByKeyRoute,
                  s = this.props,
                  c = s.nodeKey,
                  C = s.jsonKey,
                  A = s.keyRoute,
                  p = s.targetJsonSchema,
                  m = p.readOnly || !1,
                  h = (o.readField || i)(A),
                  f = p.options,
                  B = gu(p.type);
                this.choices = Array.isArray(f)
                  ? f.map(function (u) {
                      return { label: u.label, value: u.value };
                    })
                  : [];
                var v = function (u) {
                    var e = p.withLabel && (0, F.isObject)(u) && 'value' in u,
                      t = e ? u.value : u,
                      D = n.choices.findIndex(function (u) {
                        return d()(u.value, t);
                      });
                    return (
                      D < 0 &&
                        (D =
                          n.choices.push({
                            value: t,
                            label: e ? u.label : String(t),
                          }) - 1),
                      String(D)
                    );
                  },
                  y = null != h ? h : p.default,
                  g =
                    null == y
                      ? void 0
                      : p.multiple && Array.isArray(y)
                        ? y.map(v)
                        : v(y),
                  b = Array.isArray(f) ? f.length : 0,
                  S = p.style ? yu((0, E.toJS)(p.style)) : {},
                  w = p.titleStyle ? yu((0, E.toJS)(p.titleStyle)) : {},
                  x = p.contentStyle ? yu((0, E.toJS)(p.contentStyle)) : {};
                return a.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === l
                        ? 'wide-screen-element-warp je-fluid-field'
                        : 'mobile-screen-element-warp je-fluid-field ' +
                          (B ? 'two-col-element-warp' : ''),
                    id: c,
                    style: S,
                  },
                  a.createElement(
                    'div',
                    { className: 'element-title', style: w },
                    a.createElement(
                      De.Tooltip,
                      {
                        title: 'wideScreen' === l ? p.description : '',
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
                            (0, F.truncate)(C || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === l &&
                      p.description &&
                      a.createElement(
                        De.Tooltip,
                        { title: p.description, placement: 'top' },
                        a.createElement(Fe.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  a.createElement(
                    'div',
                    { className: 'content-item', style: x },
                    a.createElement(
                      'div',
                      { className: 'form-item-box select-box' },
                      a.createElement(
                        De.Select,
                        {
                          optionFilterProp: 'children',
                          showSearch:
                            null === (u = p.showSearch) || void 0 === u || u,
                          mode: p.multiple ? 'multiple' : void 0,
                          defaultActiveFirstOption:
                            null !== (e = p.defaultActiveFirstOption) &&
                            void 0 !== e &&
                            e,
                          onChange: this.handleValueChange,
                          value: g,
                          disabled: m,
                          allowClear:
                            null === (t = p.allowClear) || void 0 === t || t,
                        },
                        this.choices.map(function (u, e) {
                          return a.createElement(
                            Kt,
                            { key: e, value: String(e), disabled: e >= b },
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
          })(a.PureComponent),
        }),
          t(6689),
          Be({
            type: 'input-table',
            component: function (u) {
              for (
                var t,
                  n = It(u),
                  D = n.value,
                  r = n.save,
                  o = u.targetJsonSchema,
                  l = (function (u) {
                    var t = u.columns,
                      n = u.options,
                      D = void 0 === n ? [] : n,
                      r = [],
                      a = new Map(),
                      o = { headers: r, rows: a, error: '' };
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
                    for (var l, i = Lt(t); !(l = i()).done;) {
                      var s,
                        c = l.value;
                      r.push(
                        String(
                          null !== (s = c.label) && void 0 !== s ? s : c.name,
                        ),
                      );
                    }
                    if (!Array.isArray(D))
                      return e()({}, o, { error: '候选行须为对象数组。' });
                    for (
                      var E,
                        C,
                        d = function () {
                          var u = C.value,
                            n = u[0],
                            D = u[1];
                          if (!D || 'object' != typeof D || Array.isArray(D))
                            return {
                              v: e()({}, o, {
                                error: '第 ' + (n + 1) + ' 个候选行须为对象。',
                              }),
                            };
                          var r = (0, F.getInputTableKey)(D);
                          return void 0 === r
                            ? {
                                v: e()({}, o, {
                                  error:
                                    '第 ' +
                                    (n + 1) +
                                    ' 行须提供 key、value 或 label 作为标识。',
                                }),
                              }
                            : a.has(r)
                              ? {
                                  v: e()({}, o, {
                                    error:
                                      '第 ' +
                                      (n + 1) +
                                      ' 行的标识重复：' +
                                      JSON.stringify(r) +
                                      '。',
                                  }),
                                }
                              : void a.set(r, {
                                  key: r,
                                  option: D,
                                  cells: t.map(function (u) {
                                    var e;
                                    return String(
                                      null !== (e = D[u.name]) && void 0 !== e
                                        ? e
                                        : '',
                                    );
                                  }),
                                });
                        },
                        A = Lt(D.entries());
                      !(C = A()).done;
                    )
                      if ((E = d())) return E.v;
                    return o;
                  })(o),
                  i = l.headers,
                  s = l.rows,
                  c = l.error,
                  E = a.useState(!1),
                  C = E[0],
                  A = E[1],
                  p = a.useRef(null),
                  m = a.useState(),
                  h = m[0],
                  f = m[1],
                  B = !0 === o.multiple,
                  v = B
                    ? Array.isArray(D)
                      ? D
                      : []
                    : void 0 === (0, F.getInputTableKey)(D)
                      ? []
                      : [D],
                  y = new Set(),
                  g = [],
                  b = Lt(v);
                !(t = b()).done;
              ) {
                var S,
                  w,
                  x = t.value,
                  N = (0, F.getInputTableKey)(x);
                if (void 0 !== N) {
                  y.add(N);
                  var O =
                      null !==
                        (S =
                          null === (w = s.get(N)) || void 0 === w
                            ? void 0
                            : w.option) && void 0 !== S
                        ? S
                        : x,
                    j = [O.label, O.value, O.key].find(function (u) {
                      return null != u && '' !== u;
                    });
                  g.push(String(j));
                }
              }
              var k = y.size > 0,
                R = k && !1 !== o.allowClear && !o.readOnly,
                M = o.title || u.jsonKey || '表格选择',
                P = k ? g.join('、') : o.placeholder || '请选择',
                _ = Boolean(o.readOnly || c);
              function I() {
                var u;
                (A(!1),
                  null === (u = p.current) ||
                    void 0 === u ||
                    u.focus({ preventScroll: !0 }));
              }
              return (
                a.useLayoutEffect(
                  function () {
                    var u = p.current;
                    if (C && u) {
                      var e = function () {
                        return f(u.getBoundingClientRect().width);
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
                  [C],
                ),
                a.useEffect(
                  function () {
                    _ && A(!1);
                  },
                  [_],
                ),
                a.createElement(
                  Tt,
                  e()({}, u, {
                    fieldClassName:
                      'wideScreen' === u.schemaStore.pageScreen
                        ? 'je-input-table-field je-fluid-field'
                        : 'je-input-table-field je-fluid-field two-col-element-warp',
                  }),
                  a.createElement(
                    'div',
                    {
                      className: R
                        ? 'je-input-table je-input-table-can-clear'
                        : 'je-input-table',
                    },
                    a.createElement(
                      De.Popover,
                      {
                        rootClassName: 'je-input-table-popup',
                        overlayStyle: { width: h },
                        trigger: 'click',
                        placement: 'bottomLeft',
                        arrow: !1,
                        fresh: !0,
                        open: C && !_,
                        onOpenChange: function (u) {
                          return A(u && !_);
                        },
                        content: a.createElement(
                          a.Fragment,
                          null,
                          C &&
                            !_ &&
                            a.createElement(Ut, {
                              headers: i,
                              rows: s,
                              selected: y,
                              multiple: B,
                              title: M,
                              showSearch: !1 !== o.showSearch,
                              onSelect: function (u) {
                                if (B) {
                                  var e = y.has(u.key)
                                    ? v.filter(function (e) {
                                        return (
                                          (0, F.getInputTableKey)(e) !== u.key
                                        );
                                      })
                                    : [].concat(v.slice(), [u.option]);
                                  r((0, F.objClone)(e));
                                } else
                                  (d()(D, u.option) ||
                                    r((0, F.objClone)(u.option)),
                                    I());
                              },
                              onCancel: I,
                            }),
                        ),
                      },
                      a.createElement(
                        'button',
                        {
                          type: 'button',
                          className: 'je-input-table-trigger',
                          ref: p,
                          disabled: _,
                          'aria-label': M + '：' + P,
                          title: k ? P : void 0,
                          'aria-haspopup': 'dialog',
                          'aria-expanded': C && !_,
                        },
                        a.createElement(
                          'span',
                          {
                            className: k
                              ? 'je-input-table-value'
                              : 'je-input-table-placeholder',
                          },
                          P,
                        ),
                        a.createElement(Fe.DownOutlined, {
                          className: 'je-input-table-arrow',
                          'aria-hidden': 'true',
                        }),
                      ),
                    ),
                    R &&
                      a.createElement(
                        'button',
                        {
                          type: 'button',
                          className: 'je-input-table-clear',
                          'aria-label': '清空' + M,
                          onClick: function () {
                            (r(B ? [] : ''), I());
                          },
                        },
                        a.createElement(Fe.CloseCircleFilled, {
                          'aria-hidden': 'true',
                        }),
                      ),
                  ),
                  c &&
                    a.createElement(
                      'div',
                      { role: 'alert', className: 'je-input-table-error' },
                      c,
                    ),
                )
              );
            },
          }),
          t(2153),
          Be({
            type: 'cascader',
            component: (function (u) {
              function e(e) {
                var t;
                return (
                  ((t = u.call(this, e) || this).handleValueChange = function (
                    u,
                  ) {
                    var e = t.props,
                      n = e.keyRoute,
                      D = (e.jsonStore || {}).updateFormValueData;
                    D && null != n && D(n, u);
                  }),
                  (t.handleValueChange = t.handleValueChange.bind(t)),
                  t
                );
              }
              r()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  Et.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    Et.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u,
                    e,
                    t,
                    n = this.props,
                    D = n.schemaStore,
                    r = n.jsonStore,
                    o = (D || {}).pageScreen,
                    l = (r || {}).getJSONDataByKeyRoute,
                    i = this.props,
                    s = i.nodeKey,
                    c = i.jsonKey,
                    C = i.keyRoute,
                    d = i.targetJsonSchema,
                    A = l && null != C && l(C),
                    p = d.options || [],
                    m = gu(d.type),
                    h = (d.readOnly, d.style ? yu((0, E.toJS)(d.style)) : {}),
                    f = d.titleStyle ? yu((0, E.toJS)(d.titleStyle)) : {},
                    B = d.contentStyle ? yu((0, E.toJS)(d.contentStyle)) : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === o
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp ' +
                            (m ? 'two-col-element-warp' : ''),
                      id: s,
                      style: h,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: f },
                      a.createElement(
                        De.Tooltip,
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
                              (0, F.truncate)(c || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === o &&
                        d.description &&
                        a.createElement(
                          De.Tooltip,
                          { title: d.description, placement: 'top' },
                          a.createElement(Fe.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    a.createElement(
                      'div',
                      { className: 'content-item', style: B },
                      a.createElement(
                        'div',
                        { className: 'form-item-box select-box' },
                        a.createElement(De.Cascader, {
                          showSearch:
                            null === (u = d.showSearch) || void 0 === u || u,
                          style: { display: 'inline-block', minWidth: '120px' },
                          options: p,
                          onChange: this.handleValueChange,
                          value: null != A ? A : d.default,
                          disabled: d.readOnly,
                          allowClear:
                            null === (e = d.allowClear) || void 0 === e || e,
                          multiple:
                            null !== (t = d.multiple) && void 0 !== t && t,
                        }),
                      ),
                    ),
                  );
                }),
                e
              );
            })(a.PureComponent),
          }),
          Be({
            type: 'input-image',
            component: (function (u) {
              function t(e) {
                var t;
                return (
                  ((t = u.call(this, e) || this).handleImageChange = function (
                    u,
                  ) {
                    var e = t.props,
                      n = e.keyRoute,
                      D = (e.jsonStore || {}).updateFormValueData;
                    if ('uploading' !== u.file.status) {
                      if ('done' === u.file.status) {
                        var r = u.file.response || {};
                        'string' == typeof r.url && r.url.trim()
                          ? D && null != n && D(n, r.url)
                          : De.message.error('上传响应缺少图片地址');
                      } else
                        'error' === u.file.status &&
                          De.message.error(u.file.name + ' 图片上传失败。');
                      t.setState({ loading: !1, uploading: void 0 });
                    } else t.setState({ loading: !0, uploading: u.file });
                  }),
                  (t.handleDeleteChange = function () {
                    var u = t.props,
                      e = u.keyRoute,
                      n = (u.jsonStore || {}).updateFormValueData;
                    n && null != e && n(e, '');
                  }),
                  (t.state = { loading: !1, uploading: void 0 }),
                  (t.handleImageChange = t.handleImageChange.bind(t)),
                  (t.handleDeleteChange = t.handleDeleteChange.bind(t)),
                  t
                );
              }
              r()(t, u);
              var n = t.prototype;
              return (
                (n.componentWillMount = function () {
                  Et.call(this);
                }),
                (n.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    Et.call(this, u.keyRoute);
                }),
                (n.render = function () {
                  var u,
                    t = this.props,
                    n = t.schemaStore,
                    D = t.jsonStore,
                    r = (n || {}).pageScreen,
                    o = D || {},
                    l = o.getJSONDataByKeyRoute,
                    i = o.options,
                    s = this.props,
                    c = s.nodeKey,
                    C = s.jsonKey,
                    d = s.keyRoute,
                    A = s.targetJsonSchema,
                    p = i || {},
                    m = this.state.loading,
                    h = null != d && l(d),
                    f = A.readOnly || !1,
                    B = Array.isArray(h) ? h : h ? [h] : [],
                    v = this.state.uploading
                      ? [this.state.uploading]
                      : B.map(function (u, e) {
                          return 'string' != typeof u
                            ? u
                            : {
                                uid: 'saved-' + e,
                                name: u.startsWith('data:')
                                  ? '图片'
                                  : u.split('?')[0].split('/').pop() || '图片',
                                status: 'done',
                                url: u,
                                thumbUrl: u,
                              };
                        }),
                    y = {
                      name: 'file',
                      action: A.uploadAction || p.uploadAction,
                      accept: A.accept || p.uploadAccept || '.jpeg,.jpg,.png',
                      maxCount: (A.multiple && A.maxCount) || 1,
                      fileList: v,
                      listType:
                        null !== (u = A.listType) && void 0 !== u
                          ? u
                          : 'picture-card',
                      withCredentials: !0,
                      method: A.uploadMethod || p.uploadMethod || 'POST',
                      headers: {},
                      onChange: this.handleImageChange,
                      onRemove: this.handleDeleteChange,
                    },
                    g = A.style ? yu((0, E.toJS)(A.style)) : {},
                    b = A.titleStyle ? yu((0, E.toJS)(A.titleStyle)) : {},
                    S = A.contentStyle ? yu((0, E.toJS)(A.contentStyle)) : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === r
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: c,
                      style: g,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: b },
                      a.createElement(
                        De.Tooltip,
                        {
                          title: 'wideScreen' === r ? A.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: A.title },
                          A.title,
                          A.showKey &&
                            a.createElement(
                              'span',
                              null,
                              '（',
                              (0, F.truncate)(C || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === r &&
                        A.description &&
                        a.createElement(
                          De.Tooltip,
                          { title: A.description, placement: 'top' },
                          a.createElement(Fe.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    a.createElement(
                      'div',
                      { className: 'content-item', style: S },
                      a.createElement(
                        'div',
                        { className: 'form-item-box' },
                        a.createElement(
                          De.Upload,
                          e()({}, y, { disabled: f }),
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
                            m
                              ? a.createElement(Fe.LoadingOutlined, null)
                              : a.createElement(Fe.PlusOutlined, null),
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
                t
              );
            })(a.PureComponent),
          }));
        var qt = (function (u) {
          function e(e) {
            var t;
            return (
              ((t = u.call(this, e) || this).handleValueChange = function (
                u,
                e,
              ) {
                var n = t.props,
                  D = n.keyRoute,
                  r = (n.jsonStore || {}).updateFormValueData;
                null == r || r(D, e);
              }),
              (t.handleValueChange = t.handleValueChange.bind(t)),
              t
            );
          }
          r()(e, u);
          var t = e.prototype;
          return (
            (t.componentWillMount = function () {
              Et.call(this);
            }),
            (t.componentWillReceiveProps = function (u) {
              u.keyRoute !== this.props.keyRoute && Et.call(this, u.keyRoute);
            }),
            (t.render = function () {
              var u = this.props,
                e = u.schemaStore,
                t = u.jsonStore,
                n = (e || {}).pageScreen,
                D = (t || {}).readField,
                r =
                  void 0 === D
                    ? null == t
                      ? void 0
                      : t.getJSONDataByKeyRoute
                    : D,
                o = this.props,
                l = o.keyRoute,
                i = o.jsonKey,
                s = o.nodeKey,
                c = o.targetJsonSchema,
                C = c.type,
                d = c.readOnly || !1,
                A = c.isRequired || !1,
                p = 'date-time' === C ? Q['date-time'] : Q.date,
                m = null == r ? void 0 : r(l),
                h = null != m ? m : c.default,
                f = gu(C),
                B = c.style ? yu((0, E.toJS)(c.style)) : {},
                v = c.titleStyle ? yu((0, E.toJS)(c.titleStyle)) : {},
                y = c.contentStyle ? yu((0, E.toJS)(c.contentStyle)) : {};
              return a.createElement(
                'div',
                {
                  className:
                    'wideScreen' === n
                      ? 'wide-screen-element-warp je-fluid-field'
                      : 'mobile-screen-element-warp je-fluid-field ' +
                        (f ? 'two-col-element-warp' : ''),
                  id: s,
                  style: B,
                },
                a.createElement(
                  'div',
                  { className: 'element-title', style: v },
                  a.createElement(
                    De.Tooltip,
                    {
                      title: 'wideScreen' === n ? c.description : '',
                      placement: 'top',
                    },
                    a.createElement(
                      'span',
                      { className: 'title-text', title: c.title },
                      c.title,
                      c.showKey &&
                        a.createElement(
                          'span',
                          null,
                          '（',
                          (0, F.truncate)(i || '', { length: 15 }),
                          '）',
                        ),
                    ),
                  ),
                  'mobileScreen' === n &&
                    c.description &&
                    a.createElement(
                      De.Tooltip,
                      { title: c.description, placement: 'top' },
                      a.createElement(Fe.InfoCircleOutlined, {
                        className: 'info-icon',
                      }),
                    ),
                ),
                a.createElement(
                  'div',
                  { className: 'content-item', style: y },
                  a.createElement(
                    'div',
                    { className: 'form-item-box' },
                    a.createElement(De.DatePicker, {
                      disabled: d,
                      required: A,
                      showTime: 'date-time' === C && { format: Q.time },
                      format: p,
                      placeholder: c.placeholder || '请输入' + c.title,
                      value: uu(h, 'date-time' === C ? [p, p + ':ss'] : p),
                      onChange: this.handleValueChange,
                    }),
                  ),
                ),
              );
            }),
            e
          );
        })(a.PureComponent);
        (Be({ type: 'date', component: qt }),
          Be({ type: 'date-time', component: qt }),
          Be({
            type: 'date-range',
            component: function (u) {
              var t = It(u),
                n = t.value,
                D = t.update,
                r = u.targetJsonSchema,
                o = r.timeType,
                l = r.startKey,
                i = void 0 === l ? 'rangeStart' : l,
                s = r.endKey,
                c = void 0 === s ? 'rangeEnd' : s,
                F = r.readOnly,
                E = 'time' === o || 'date-time' === o ? o : 'date',
                C = Q[E],
                d = {
                  value: [
                    uu(null == n ? void 0 : n[i], C),
                    uu(null == n ? void 0 : n[c], C),
                  ],
                  format: C,
                  disabled: Boolean(F || !i || !c || i === c),
                  onChange: function (u, t) {
                    var n = t[0],
                      r = t[1];
                    return D(function (u) {
                      var t;
                      return e()({}, u, (((t = {})[i] = n), (t[c] = r), t));
                    });
                  },
                };
              return a.createElement(
                Tt,
                e()({}, u, { fieldClassName: 'je-fluid-field' }),
                'time' === E
                  ? a.createElement(De.TimePicker.RangePicker, e()({}, d))
                  : a.createElement(
                      De.DatePicker.RangePicker,
                      e()({}, d, {
                        showTime: 'date-time' === E && { format: 'HH:mm' },
                      }),
                    ),
              );
            },
          }),
          Be({
            type: 'time',
            component: (function (u) {
              function e(e) {
                var t;
                return (
                  ((t = u.call(this, e) || this).handleValueChange = function (
                    u,
                    e,
                  ) {
                    var n = t.props,
                      D = n.keyRoute,
                      r = (n.jsonStore || {}).updateFormValueData;
                    null == r || r(D, e);
                  }),
                  (t.handleValueChange = t.handleValueChange.bind(t)),
                  t
                );
              }
              r()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  Et.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    Et.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u = this.props,
                    e = u.schemaStore,
                    t = u.jsonStore,
                    n = (e || {}).pageScreen,
                    D = (t || {}).readField,
                    r =
                      void 0 === D
                        ? null == t
                          ? void 0
                          : t.getJSONDataByKeyRoute
                        : D,
                    o = this.props,
                    l = o.nodeKey,
                    i = o.jsonKey,
                    s = o.keyRoute,
                    c = o.targetJsonSchema,
                    C = null == r ? void 0 : r(s),
                    d = null != C ? C : c.default,
                    A = c.readOnly || !1,
                    p = c.isRequired || !1,
                    m = gu(c.type),
                    h = c.style ? yu((0, E.toJS)(c.style)) : {},
                    f = c.titleStyle ? yu((0, E.toJS)(c.titleStyle)) : {},
                    B = c.contentStyle ? yu((0, E.toJS)(c.contentStyle)) : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === n
                          ? 'wide-screen-element-warp je-fluid-field'
                          : 'mobile-screen-element-warp je-fluid-field ' +
                            (m ? 'two-col-element-warp' : ''),
                      id: l,
                      style: h,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: f },
                      a.createElement(
                        De.Tooltip,
                        {
                          title: 'wideScreen' === n ? c.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: c.title },
                          c.title,
                          c.showKey &&
                            a.createElement(
                              'span',
                              null,
                              '（',
                              (0, F.truncate)(i || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === n &&
                        c.description &&
                        a.createElement(
                          De.Tooltip,
                          { title: c.description, placement: 'top' },
                          a.createElement(Fe.InfoCircleOutlined, {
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
                        a.createElement(De.TimePicker, {
                          disabled: A,
                          required: p,
                          placeholder: c.placeholder || '请输入' + c.title,
                          format: 'HH:mm:ss',
                          value: uu(d, ['HH:mm:ss', Q.time]),
                          onChange: this.handleValueChange,
                        }),
                      ),
                    ),
                  );
                }),
                e
              );
            })(a.PureComponent),
          }),
          Be({
            type: 'url',
            component: (function (u) {
              function e(e) {
                var t;
                return (
                  ((t = u.call(this, e) || this).handleValueChange = function (
                    u,
                  ) {
                    var e = t.props,
                      n = e.keyRoute,
                      D = (e.jsonStore || {}).updateFormValueData,
                      r = u.target.value;
                    D && null != n && D(n, r);
                  }),
                  (t.handleValueChange = t.handleValueChange.bind(t)),
                  t
                );
              }
              r()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  Et.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    Et.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u = this.props,
                    e = u.schemaStore,
                    t = u.jsonStore,
                    n = (e || {}).pageScreen,
                    D = (t || {}).readField,
                    r =
                      void 0 === D
                        ? null == t
                          ? void 0
                          : t.getJSONDataByKeyRoute
                        : D,
                    o = this.props,
                    l = o.keyRoute,
                    i = o.jsonKey,
                    s = o.nodeKey,
                    c = o.targetJsonSchema,
                    C = r && null != l && r(l),
                    d = c.readOnly || !1,
                    A = c.isRequired || !1,
                    p = c.style ? yu((0, E.toJS)(c.style)) : {},
                    m = c.titleStyle ? yu((0, E.toJS)(c.titleStyle)) : {},
                    h = c.contentStyle ? yu((0, E.toJS)(c.contentStyle)) : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === n
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: s,
                      style: p,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: m },
                      a.createElement(
                        De.Tooltip,
                        {
                          title: 'wideScreen' === n ? c.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: c.title },
                          c.title,
                          c.showKey &&
                            a.createElement(
                              'span',
                              null,
                              '（',
                              (0, F.truncate)(i || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === n &&
                        c.description &&
                        a.createElement(
                          De.Tooltip,
                          { title: c.description, placement: 'top' },
                          a.createElement(Fe.InfoCircleOutlined, {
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
                        a.createElement(jt, {
                          style: { display: 'inline-block' },
                          disabled: d,
                          required: A,
                          placeholder: c.placeholder || '请输入' + c.title,
                          value: null != C ? C : c.default,
                          commit: this.handleValueChange,
                        }),
                      ),
                    ),
                  );
                }),
                e
              );
            })(a.PureComponent),
          }));
        var Ht = require('@babel/runtime/helpers/asyncToGenerator'),
          Wt = t.n(Ht),
          $t = require('@babel/runtime/regenerator'),
          Yt = t.n($t);
        function Xt(u, t, n) {
          for (
            var D = e()({}, u), r = 0, a = ['url', 'method', 'dataType'];
            r < a.length;
            r++
          ) {
            var o = a[r];
            (!n.has(o) && u.url) || (D[o] = t[o]);
          }
          for (
            var l,
              i = function () {
                var e,
                  r = c[s];
                if (!n.has(r)) return 1;
                var a = (null !== (e = t[r]) && void 0 !== e ? e : [])
                  .filter(function (u) {
                    return null == u ? void 0 : u.key;
                  })
                  .map(function (e) {
                    var t,
                      n = e.key,
                      D = e.value,
                      a = null === (t = u[r]) || void 0 === t ? void 0 : t[n];
                    if (('string' == typeof a ? a : JSON.stringify(a)) === D)
                      return [n, a];
                    if ('data' === r)
                      try {
                        return [n, JSON.parse(D)];
                      } catch (u) {}
                    return [n, null != D ? D : ''];
                  });
                a.length ? (D[r] = Object.fromEntries(a)) : delete D[r];
              },
              s = 0,
              c = ['headers', 'data'];
            s < c.length;
            s++
          )
            i();
          return (
            (n.has('cache') || n.has('cacheTime')) &&
              (t.cache
                ? (D.cache =
                    null !== (l = t.cacheTime) && void 0 !== l ? l : 3e3)
                : delete D.cache),
            D
          );
        }
        function Gt(u, e) {
          (void 0 === u && (u = []), void 0 === e && (e = !1));
          var t = new Map(),
            n = new Set();
          return (
            u.forEach(function (u, D) {
              var r,
                a =
                  null == u || null === (r = u.key) || void 0 === r
                    ? void 0
                    : r.trim();
              if (a) {
                var o = e ? a.toLowerCase() : a;
                t.has(o) ? (n.add(t.get(o)), n.add(D)) : t.set(o, D);
              }
            }),
            n
          );
        }
        function Zt(u) {
          void 0 === u && (u = '');
          var e = u.split(/[?#]/, 1)[0].replace(/^(.*?\/\/)[^/]*@/, '$1');
          return e.includes('@') ? '地址已隐藏' : e;
        }
        function Qt(u) {
          return null === u
            ? 'null'
            : Array.isArray(u)
              ? u.map(Qt)
              : 'object' == typeof u
                ? Object.fromEntries(
                    Object.entries(u).map(function (u) {
                      return [u[0], Qt(u[1])];
                    }),
                  )
                : typeof u;
        }
        t(1417);
        var un = ['key', 'name'],
          en = ['key', 'name'],
          tn = De.Tabs.TabPane;
        (Be({
          type: 'api',
          component: (function (u) {
            function t(e) {
              var t;
              return (
                ((t = u.call(this, e) || this).form = void 0),
                (t.state = { visible: !1, tab: '1', draft: null }),
                (t.trigger = o().createRef()),
                (t.locate = function (u) {
                  t.setState(
                    {
                      tab: ['headers', 'data'].includes(String(u[0]))
                        ? '2'
                        : '1',
                    },
                    function () {
                      requestAnimationFrame(function () {
                        var e;
                        t.state.visible &&
                          t.form &&
                          (null === (e = t.form.getFieldInstance(u)) ||
                            void 0 === e ||
                            e.focus());
                      });
                    },
                  );
                }),
                (t.changed = new Set()),
                (t.showModal = function () {
                  (t.changed.clear(),
                    t.setState({ visible: !0, tab: '1', draft: null }));
                }),
                (t.handleOk = Wt()(
                  Yt().mark(function u() {
                    var e, n, D, r, a, o, l, i, s, c, F, E, C, d, A;
                    return Yt().wrap(
                      function (u) {
                        for (;;)
                          switch ((u.prev = u.next)) {
                            case 0:
                              if (
                                ((e = t.form),
                                !t.props.targetJsonSchema.readOnly && e)
                              ) {
                                u.next = 1;
                                break;
                              }
                              return u.abrupt('return');
                            case 1:
                              return (
                                (u.prev = 1),
                                (u.next = 2),
                                e.validateFields()
                              );
                            case 2:
                              ((n = u.sent), (u.next = 4));
                              break;
                            case 3:
                              return (
                                (u.prev = 3),
                                (A = u.catch(1)),
                                (r =
                                  null === (D = A.errorFields) ||
                                  void 0 === D ||
                                  null === (D = D[0]) ||
                                  void 0 === D
                                    ? void 0
                                    : D.name) &&
                                  e === t.form &&
                                  t.state.visible &&
                                  t.locate(r),
                                u.abrupt('return')
                              );
                            case 4:
                              if (t.state.visible && t.form === e) {
                                u.next = 5;
                                break;
                              }
                              return u.abrupt('return');
                            case 5:
                              ((a = Yt().mark(function u() {
                                var e, D;
                                return Yt().wrap(function (u) {
                                  for (;;)
                                    switch ((u.prev = u.next)) {
                                      case 0:
                                        if (
                                          ((e = i[l]),
                                          !(D = Gt(n[e], 'headers' === e)).size)
                                        ) {
                                          u.next = 1;
                                          break;
                                        }
                                        return u.abrupt('return', {
                                          v: t.locate([
                                            e,
                                            n[e].findIndex(function (u, e) {
                                              return D.has(e);
                                            }),
                                            'key',
                                          ]),
                                        });
                                      case 1:
                                      case 'end':
                                        return u.stop();
                                    }
                                }, u);
                              })),
                                (l = 0),
                                (i = ['headers', 'data']));
                            case 6:
                              if (!(l < i.length)) {
                                u.next = 9;
                                break;
                              }
                              return u.delegateYield(a(), 't0', 7);
                            case 7:
                              if (!(o = u.t0)) {
                                u.next = 8;
                                break;
                              }
                              return u.abrupt('return', o.v);
                            case 8:
                              (l++, (u.next = 6));
                              break;
                            case 9:
                              ((s = t.props),
                                (c = s.keyRoute),
                                (F = s.jsonStore),
                                (E = s.onChange),
                                (C = F.getJSONDataByKeyRoute(c) || {}),
                                (d = Xt(C, n, t.changed)),
                                E ? E(d) : F.updateFormValueData(c, d),
                                t.setState({ visible: !1 }));
                            case 10:
                            case 'end':
                              return u.stop();
                          }
                      },
                      u,
                      null,
                      [[1, 3]],
                    );
                  }),
                )),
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
              r()(t, u),
              (t.prototype.render = function () {
                var u,
                  t,
                  n,
                  D,
                  r,
                  a = this,
                  l = this.props,
                  i = l.schemaStore,
                  s = l.jsonStore,
                  c = (i || {}).pageScreen,
                  F = this.props,
                  C = F.keyRoute,
                  d = F.targetJsonSchema,
                  A = F.nodeKey,
                  p = (this.state || {}).visible;
                if (!d) return null;
                var m,
                  h,
                  f,
                  B,
                  v,
                  y =
                    (null != C && s
                      ? null === (u = s.getJSONDataByKeyRoute) || void 0 === u
                        ? void 0
                        : u.call(s, C)
                      : {}) || {},
                  g = d.properties || {},
                  b = g.url || {},
                  S = g.method || {},
                  w = g.headers || {},
                  x = g.data || {},
                  N = g.dataType || {},
                  O = g.cache || {},
                  j = g.cacheTime || {},
                  k = d.style ? yu((0, E.toJS)(d.style)) : {},
                  R = d.titleStyle ? yu((0, E.toJS)(d.titleStyle)) : {},
                  M = d.contentStyle ? yu((0, E.toJS)(d.contentStyle)) : {},
                  P =
                    (null === (t = y.method) || void 0 === t
                      ? void 0
                      : t.toUpperCase()) || 'GET',
                  _ = !!d.readOnly,
                  I = {
                    url: y.url || '',
                    method: y.method || 'get',
                    dataType: y.dataType || 'json',
                    cache: 'number' == typeof y.cache || !0 === y.cache,
                    cacheTime: 'number' == typeof y.cache ? y.cache : 3e3,
                    headers: (function (u) {
                      return u && 'object' == typeof u
                        ? Object.keys(u).map(function (e) {
                            return {
                              key: e,
                              value:
                                'string' == typeof u[e]
                                  ? u[e]
                                  : JSON.stringify(u[e]),
                            };
                          })
                        : [];
                    })(y.headers),
                    data: (function (u) {
                      return u && 'object' == typeof u
                        ? Object.keys(u).map(function (e) {
                            return {
                              key: e,
                              value:
                                'string' == typeof u[e]
                                  ? u[e]
                                  : JSON.stringify(u[e]),
                            };
                          })
                        : [];
                    })(y.data),
                  },
                  T = null !== (n = this.state.draft) && void 0 !== n ? n : I,
                  J = Gt(T.headers, !0),
                  V = Gt(T.data),
                  K = J.size + V.size;
                return o().createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === c
                        ? 'wide-screen-element-warp'
                        : 'mobile-screen-element-warp',
                    id: A,
                    style: k,
                  },
                  o().createElement(
                    'div',
                    { className: 'element-title', style: R },
                    o().createElement(
                      'span',
                      { className: 'title-text', title: d.title },
                      d.title,
                      d.showKey &&
                        o().createElement('span', null, '（', d.jsonKey, '）'),
                    ),
                  ),
                  o().createElement(
                    'div',
                    { className: 'content-item', style: M },
                    o().createElement(
                      'button',
                      {
                        ref: this.trigger,
                        type: 'button',
                        className: 'api-schema-input',
                        onClick: this.showModal,
                      },
                      o().createElement('b', null, P),
                      o().createElement('span', null, Zt(y.url) || '配置接口'),
                      o().createElement(
                        'small',
                        null,
                        '请求头 ',
                        Object.keys(y.headers || {}).length,
                        ' · 参数',
                        ' ',
                        Object.keys(y.data || {}).length,
                      ),
                      o().createElement(Fe.SettingOutlined, null),
                    ),
                  ),
                  o().createElement(
                    De.Modal,
                    {
                      className: 'je-api-dialog',
                      afterClose: function () {
                        var u;
                        return null === (u = a.trigger.current) || void 0 === u
                          ? void 0
                          : u.focus();
                      },
                      okButtonProps: { disabled: _ },
                      title: d.title || 'API 配置',
                      open: p,
                      destroyOnClose: !0,
                      onOk: this.handleOk,
                      onCancel: this.handleCancel,
                      width: 800,
                      okText: '确定',
                      cancelText: '取消',
                    },
                    o().createElement(
                      De.Form,
                      {
                        preserve: !1,
                        disabled: _,
                        onValuesChange: function (u, e) {
                          (Object.keys(u).forEach(function (u) {
                            return a.changed.add(u);
                          }),
                            a.setState({ draft: e }));
                        },
                        ref: function (u) {
                          return (a.form = u);
                        },
                        initialValues: I,
                        layout: 'vertical',
                      },
                      o().createElement(
                        'details',
                        { className: 'je-api-preview' },
                        o().createElement(
                          'summary',
                          null,
                          '请求预览（仅显示结构，已脱敏）',
                        ),
                        K
                          ? '请先处理重复键'
                          : o().createElement(
                              'pre',
                              null,
                              ((m = Xt(y, T, this.changed)),
                              JSON.stringify(
                                {
                                  方法:
                                    null === (h = m.method) || void 0 === h
                                      ? void 0
                                      : h.toUpperCase(),
                                  路径: Zt(m.url),
                                  格式: m.dataType,
                                  缓存毫秒:
                                    !0 === m.cache
                                      ? 3e3
                                      : null !== (f = m.cache) && void 0 !== f
                                        ? f
                                        : '关闭',
                                  请求头: Qt(
                                    null !== (B = m.headers) && void 0 !== B
                                      ? B
                                      : {},
                                  ),
                                  参数: Qt(
                                    null !== (v = m.data) && void 0 !== v
                                      ? v
                                      : {},
                                  ),
                                },
                                null,
                                2,
                              )),
                            ),
                      ),
                      o().createElement(
                        De.Tabs,
                        {
                          activeKey: this.state.tab,
                          onChange: function (u) {
                            return a.setState({ tab: u });
                          },
                        },
                        o().createElement(
                          tn,
                          {
                            tab:
                              (null === (D = d.tabTitles) || void 0 === D
                                ? void 0
                                : D.basic) || '接口设置',
                            key: '1',
                          },
                          o().createElement(
                            De.Form.Item,
                            {
                              name: 'method',
                              label: S.title || '发送方式',
                              rules: [{ required: !1 !== S.isRequired }],
                            },
                            o().createElement(
                              De.Select,
                              null,
                              o().createElement(
                                De.Select.Option,
                                { value: 'get' },
                                'GET',
                              ),
                              o().createElement(
                                De.Select.Option,
                                { value: 'post' },
                                'POST',
                              ),
                              o().createElement(
                                De.Select.Option,
                                { value: 'put' },
                                'PUT',
                              ),
                              o().createElement(
                                De.Select.Option,
                                { value: 'patch' },
                                'PATCH',
                              ),
                              o().createElement(
                                De.Select.Option,
                                { value: 'delete' },
                                'DELETE',
                              ),
                            ),
                          ),
                          o().createElement(
                            De.Form.Item,
                            {
                              name: 'url',
                              label: b.title || '接口地址',
                              rules: [{ required: !1 !== b.isRequired }],
                            },
                            o().createElement(De.Input, {
                              placeholder: b.placeholder || 'http://',
                            }),
                          ),
                          o().createElement(
                            De.Form.Item,
                            { name: 'dataType', label: N.title || '数据格式' },
                            o().createElement(
                              De.Select,
                              null,
                              o().createElement(
                                De.Select.Option,
                                { value: 'json' },
                                'JSON',
                              ),
                              o().createElement(
                                De.Select.Option,
                                { value: 'form-data' },
                                'FormData',
                              ),
                              o().createElement(
                                De.Select.Option,
                                { value: 'form' },
                                'Form',
                              ),
                            ),
                          ),
                          o().createElement(
                            De.Form.Item,
                            {
                              noStyle: !0,
                              shouldUpdate: function (u, e) {
                                return u.dataType !== e.dataType;
                              },
                            },
                            function (u) {
                              var e =
                                (0, u.getFieldValue)('dataType') || 'json';
                              return o().createElement(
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
                                    }[e] || 'application/json') +
                                    '，当发送内容中存在文件时会自动使用 form-data 格式。',
                              );
                            },
                          ),
                          o().createElement(
                            De.Form.Item,
                            {
                              name: 'cache',
                              label: O.title || '是否设置缓存',
                              valuePropName: 'checked',
                            },
                            o().createElement(De.Switch, null),
                          ),
                          o().createElement(
                            De.Form.Item,
                            {
                              noStyle: !0,
                              shouldUpdate: function (u, e) {
                                return u.cache !== e.cache;
                              },
                            },
                            function (u) {
                              return (0, u.getFieldValue)('cache')
                                ? o().createElement(
                                    De.Form.Item,
                                    {
                                      name: 'cacheTime',
                                      extra:
                                        j.description ||
                                        '缓存有效时间（毫秒），0 表示立即过期',
                                      label: j.title || '缓存时间（ms）',
                                    },
                                    o().createElement(De.InputNumber, {
                                      min: 0,
                                      step: 500,
                                      style: { width: '100%' },
                                    }),
                                  )
                                : null;
                            },
                          ),
                        ),
                        o().createElement(
                          tn,
                          {
                            tab: o().createElement(
                              o().Fragment,
                              null,
                              (null === (r = d.tabTitles) || void 0 === r
                                ? void 0
                                : r.http) || 'HTTP配置',
                              K > 0 &&
                                o().createElement(
                                  'strong',
                                  null,
                                  ' · ',
                                  K,
                                  ' 行重复键',
                                ),
                            ),
                            forceRender: !0,
                            key: '2',
                          },
                          o().createElement(
                            'div',
                            { style: { marginBottom: '16px' } },
                            o().createElement(
                              'h4',
                              { style: { marginBottom: '12px' } },
                              w.title || '请求头 (Headers)',
                            ),
                            o().createElement(
                              De.Form.List,
                              { name: 'headers' },
                              function (u, t) {
                                var n = t.add,
                                  D = t.remove;
                                return o().createElement(
                                  o().Fragment,
                                  null,
                                  u.map(function (u) {
                                    var t = u.key,
                                      n = u.name,
                                      r = ft()(u, un);
                                    return o().createElement(
                                      De.Space,
                                      {
                                        key: t,
                                        style: {
                                          display: 'flex',
                                          marginBottom: 8,
                                        },
                                        align: 'baseline',
                                      },
                                      o().createElement(
                                        De.Form.Item,
                                        e()(
                                          {},
                                          r,
                                          {
                                            name: [n, 'key'],
                                            rules: [
                                              {
                                                required: !0,
                                                whitespace: !0,
                                                message: '请输入Key',
                                              },
                                            ],
                                          },
                                          J.has(n)
                                            ? {
                                                validateStatus: 'error',
                                                help: '键名重复',
                                              }
                                            : {},
                                          { style: { flex: 1 } },
                                        ),
                                        o().createElement(De.Input, {
                                          placeholder: 'Key',
                                        }),
                                      ),
                                      o().createElement(
                                        De.Form.Item,
                                        e()({}, r, {
                                          name: [n, 'value'],
                                          style: { flex: 1 },
                                        }),
                                        o().createElement(De.Input, {
                                          placeholder: 'Value',
                                        }),
                                      ),
                                      o().createElement(De.Button, {
                                        type: 'text',
                                        'aria-label': '移除此行',
                                        icon: o().createElement(
                                          Fe.MinusCircleOutlined,
                                          null,
                                        ),
                                        onClick: function () {
                                          return D(n);
                                        },
                                      }),
                                    );
                                  }),
                                  o().createElement(
                                    De.Form.Item,
                                    null,
                                    o().createElement(
                                      De.Button,
                                      {
                                        type: 'dashed',
                                        onClick: function (u) {
                                          return n();
                                        },
                                        block: !0,
                                        icon: o().createElement(
                                          Fe.PlusOutlined,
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
                              x.title || '发送数据 (Data)',
                            ),
                            o().createElement(
                              De.Form.List,
                              { name: 'data' },
                              function (u, t) {
                                var n = t.add,
                                  D = t.remove;
                                return o().createElement(
                                  o().Fragment,
                                  null,
                                  u.map(function (u) {
                                    var t = u.key,
                                      n = u.name,
                                      r = ft()(u, en);
                                    return o().createElement(
                                      De.Space,
                                      {
                                        key: t,
                                        style: {
                                          display: 'flex',
                                          marginBottom: 8,
                                        },
                                        align: 'baseline',
                                      },
                                      o().createElement(
                                        De.Form.Item,
                                        e()(
                                          {},
                                          r,
                                          {
                                            name: [n, 'key'],
                                            rules: [
                                              {
                                                required: !0,
                                                whitespace: !0,
                                                message: '请输入Key',
                                              },
                                            ],
                                          },
                                          V.has(n)
                                            ? {
                                                validateStatus: 'error',
                                                help: '键名重复',
                                              }
                                            : {},
                                          { style: { flex: 1 } },
                                        ),
                                        o().createElement(De.Input, {
                                          placeholder: 'Key',
                                        }),
                                      ),
                                      o().createElement(
                                        De.Form.Item,
                                        e()({}, r, {
                                          name: [n, 'value'],
                                          style: { flex: 1 },
                                        }),
                                        o().createElement(De.Input, {
                                          placeholder: 'Value (支持JSON)',
                                        }),
                                      ),
                                      o().createElement(De.Button, {
                                        type: 'text',
                                        'aria-label': '移除此行',
                                        icon: o().createElement(
                                          Fe.MinusCircleOutlined,
                                          null,
                                        ),
                                        onClick: function () {
                                          return D(n);
                                        },
                                      }),
                                    );
                                  }),
                                  o().createElement(
                                    De.Form.Item,
                                    null,
                                    o().createElement(
                                      De.Button,
                                      {
                                        type: 'dashed',
                                        onClick: function (u) {
                                          return n();
                                        },
                                        block: !0,
                                        icon: o().createElement(
                                          Fe.PlusOutlined,
                                          null,
                                        ),
                                      },
                                      '添加发送数据',
                                    ),
                                  ),
                                  x.description &&
                                    o().createElement(
                                      'div',
                                      {
                                        style: {
                                          fontSize: '12px',
                                          color: '#999',
                                          marginTop: '8px',
                                        },
                                      },
                                      x.description,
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
          })(o().PureComponent),
        }),
          t(1621),
          Be({
            type: 'input-rate',
            component: (function (u) {
              function e(e) {
                var t;
                return (
                  ((t = u.call(this, e) || this).handleValueChange = function (
                    u,
                  ) {
                    var e = t.props,
                      n = e.keyRoute,
                      D = (e.jsonStore || {}).updateFormValueData;
                    D && null != n && D(n, u);
                  }),
                  (t.handleValueChange = t.handleValueChange.bind(t)),
                  t
                );
              }
              r()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  Et.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    Et.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u = this.props,
                    e = u.schemaStore,
                    t = u.jsonStore,
                    n = (e || {}).pageScreen,
                    D = (t || {}).readField,
                    r =
                      void 0 === D
                        ? null == t
                          ? void 0
                          : t.getJSONDataByKeyRoute
                        : D,
                    o = this.props,
                    l = o.keyRoute,
                    i = o.jsonKey,
                    s = o.nodeKey,
                    c = o.targetJsonSchema,
                    C = r && null != l && r(l),
                    d = gu(c.type),
                    A = c.style ? yu((0, E.toJS)(c.style)) : {},
                    p = c.titleStyle ? yu((0, E.toJS)(c.titleStyle)) : {},
                    m = c.contentStyle ? yu((0, E.toJS)(c.contentStyle)) : {},
                    h = c.readOnly || !1,
                    f = c.isRequired || !1,
                    B = c.count || 5,
                    v = c.allowHalf || !1,
                    y = void 0 === c.allowClear || c.allowClear,
                    g = c.size || 'default',
                    b = c.tooltips,
                    S =
                      b && 'string' == typeof b
                        ? b.split(',').map(function (u) {
                            return u.trim();
                          })
                        : void 0,
                    w = null != C ? C : c.default;
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === n
                          ? 'rate-form-item wide-screen-element-warp'
                          : 'rate-form-item mobile-screen-element-warp ' +
                            (d ? 'two-col-element-warp' : ''),
                      id: s,
                      style: A,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: p },
                      a.createElement(
                        De.Tooltip,
                        {
                          title: 'wideScreen' === n ? c.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: c.title },
                          c.title,
                          f &&
                            a.createElement(
                              'span',
                              { className: 'required-mark' },
                              '*',
                            ),
                          c.showKey &&
                            a.createElement(
                              'span',
                              null,
                              '（',
                              (0, F.truncate)(i || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === n &&
                        c.description &&
                        a.createElement(
                          De.Tooltip,
                          { title: c.description, placement: 'top' },
                          a.createElement(Fe.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                    ),
                    a.createElement(
                      'div',
                      { className: 'content-item', style: m },
                      a.createElement(
                        'div',
                        { className: 'form-item-box rate-form-box' },
                        a.createElement(De.Rate, {
                          count: B,
                          allowHalf: v,
                          allowClear: y,
                          disabled: h,
                          value: w,
                          tooltips: S,
                          className: 'rate-input rate-size-' + g,
                          onChange: this.handleValueChange,
                        }),
                        null != w &&
                          a.createElement(
                            'span',
                            { className: 'rate-value-text' },
                            w,
                            ' 分',
                          ),
                      ),
                    ),
                  );
                }),
                e
              );
            })(a.PureComponent),
          }));
        var nn = require('./rich-text.js'),
          Dn = t.n(nn),
          rn = new Set([
            'strong',
            'b',
            'em',
            'i',
            'u',
            's',
            'del',
            'code',
            'sub',
            'sup',
          ]),
          an = new Set(['p', 'div', 'li', 'blockquote', 'pre', 'tr']);
        function on(u) {
          return Array.from(u.childNodes, function (u, e) {
            if (u.nodeType === Node.TEXT_NODE) return u.textContent;
            if (u.nodeType !== Node.ELEMENT_NODE) return null;
            var t = u,
              n = t.localName;
            if ('br' === n) return a.createElement('br', { key: e });
            if ('img' === n) return t.getAttribute('alt') || '[图片]';
            var D = on(t);
            if (rn.has(n)) return a.createElement(n, { key: e }, D);
            if (an.has(n)) return a.createElement('div', { key: e }, D);
            if (/^h[1-6]$/.test(n))
              return a.createElement(
                'div',
                { key: e },
                a.createElement('strong', null, D),
              );
            if ('span' === n && t.style) {
              var r = t.style,
                o = r.color,
                l = r.fontWeight,
                i = r.fontStyle,
                s = r.textDecorationLine;
              return a.createElement(
                'span',
                {
                  key: e,
                  style: {
                    color: o,
                    fontWeight: l,
                    fontStyle: i,
                    textDecorationLine: s,
                  },
                },
                D,
              );
            }
            return a.createElement(a.Fragment, { key: e }, D);
          });
        }
        var ln = a.memo(function (u) {
            var e,
              t = u.html,
              n = u.placeholder,
              D = document.createElement('template');
            D.innerHTML = 'string' == typeof t ? t : '';
            var r = D.content;
            return (
              r
                .querySelectorAll(
                  'script, style, iframe, object, svg, math, template',
                )
                .forEach(function (u) {
                  return u.remove();
                }),
              a.createElement(
                'div',
                { className: 'je-rich-preview' },
                (null !== (e = r.textContent) && void 0 !== e && e.trim()) ||
                  r.querySelector('img')
                  ? on(r)
                  : a.createElement(
                      'span',
                      { className: 'je-rich-placeholder' },
                      n || '暂无内容',
                    ),
              )
            );
          }),
          sn =
            (t(1783),
            (function (u) {
              function e(e) {
                var t;
                return (
                  ((t = u.call(this, e) || this).editorState = void 0),
                  (t.html = void 0),
                  (t.handleEditorChange = function (u) {
                    var e,
                      n = t.props,
                      D = n.keyRoute,
                      r = (n.jsonStore || {}).updateFormValueData,
                      a =
                        (null === (e = t.editorState) || void 0 === e
                          ? void 0
                          : e.getCurrentContent()) !== u.getCurrentContent();
                    if (((t.editorState = u), a)) {
                      var o = u.toHTML();
                      o !== t.html &&
                        ((t.html = o), null != D && (null == r || r(D, o)));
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
              r()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  var u = (this.props.schemaStore || {}).pageScreen;
                  (Et.call(this),
                    u && 'wideScreen' === u && this.setState({ isClosed: !1 }));
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute
                    ? Et.call(this, u.keyRoute)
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
                    n = e.jsonStore,
                    D = (t || {}).pageScreen,
                    r = (n || {}).getJSONDataByKeyRoute,
                    o = this.props,
                    l = o.keyRoute,
                    i = o.jsonKey,
                    s = o.nodeKey,
                    c = o.targetJsonSchema,
                    C = this.state.isClosed,
                    d = r && null != l && r(l);
                  C ||
                    (this.editorState && d === this.html) ||
                    ((this.html = d),
                    (this.editorState = Dn().createEditorState(d)));
                  var A = c.readOnly || !1,
                    p = C
                      ? A
                        ? { Icon: Fe.EyeOutlined, action: '查看' }
                        : { Icon: Fe.EditOutlined, action: '编辑' }
                      : { Icon: Fe.DownOutlined, action: '收起' },
                    m = p.Icon,
                    h = p.action,
                    f = c.style ? yu((0, E.toJS)(c.style)) : {},
                    B = c.titleStyle ? yu((0, E.toJS)(c.titleStyle)) : {},
                    v = c.contentStyle ? yu((0, E.toJS)(c.contentStyle)) : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === D
                          ? 'text-editor-box wide-screen-element-warp'
                          : 'text-editor-box mobile-screen-element-warp',
                      id: s,
                      style: f,
                    },
                    a.createElement(
                      'button',
                      {
                        type: 'button',
                        className: 'element-title je-action',
                        'aria-label': '' + h + (c.title || i || '富文本'),
                        'aria-expanded': !C,
                        onClick: function (e) {
                          (u.setState({ isClosed: !C }),
                            e.preventDefault(),
                            e.stopPropagation());
                        },
                        style: B,
                      },
                      a.createElement(
                        De.Tooltip,
                        {
                          title: 'wideScreen' === D ? c.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: c.title },
                          c.title,
                          c.showKey &&
                            a.createElement(
                              'span',
                              null,
                              '（',
                              (0, F.truncate)(i || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === D &&
                        c.description &&
                        a.createElement(
                          De.Tooltip,
                          { title: c.description, placement: 'top' },
                          a.createElement(Fe.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                      a.createElement(
                        De.Tooltip,
                        { title: '点击' + h },
                        a.createElement(m, {
                          className: 'close-operate-btn',
                          'aria-hidden': 'true',
                        }),
                      ),
                    ),
                    a.createElement(
                      'div',
                      {
                        className: 'content-item ' + (C ? 'closed' : ''),
                        style: v,
                      },
                      a.createElement(
                        'div',
                        { className: 'form-item-box' },
                        C
                          ? a.createElement(ln, {
                              html: d,
                              placeholder: c.placeholder,
                            })
                          : a.createElement(Dn(), {
                              key: s + '-textEditor',
                              controls:
                                'wideScreen' === D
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
                              readOnly: A,
                              placeholder: c.placeholder || '请输入' + c.title,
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
            })(a.PureComponent)),
          cn = (function (u) {
            function e() {
              for (
                var e, t = arguments.length, n = new Array(t), D = 0;
                D < t;
                D++
              )
                n[D] = arguments[D];
              return (
                ((e = u.call.apply(u, [this].concat(n)) || this).state = {
                  failed: !1,
                }),
                e
              );
            }
            return (
              r()(e, u),
              (e.getDerivedStateFromError = function () {
                return { failed: !0 };
              }),
              (e.prototype.render = function () {
                return this.state.failed
                  ? a.createElement(
                      'span',
                      { role: 'alert' },
                      '控件加载失败，请刷新后重试。',
                    )
                  : this.props.children;
              }),
              e
            );
          })(a.Component);
        function Fn(u, e) {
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
        var En = [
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
              Fn('成功', 'success'),
              Fn('警告', 'warning'),
              Fn('错误', 'error'),
            ],
          },
        ];
        function Cn(u, e) {
          var t =
            ('undefined' != typeof Symbol && u[Symbol.iterator]) ||
            u['@@iterator'];
          if (t) return (t = t.call(u)).next.bind(t);
          if (
            Array.isArray(u) ||
            (t = (function (u, e) {
              if (u) {
                if ('string' == typeof u) return dn(u, e);
                var t = {}.toString.call(u).slice(8, -1);
                return (
                  'Object' === t && u.constructor && (t = u.constructor.name),
                  'Map' === t || 'Set' === t
                    ? Array.from(u)
                    : 'Arguments' === t ||
                        /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                      ? dn(u, e)
                      : void 0
                );
              }
            })(u)) ||
            (e && u && 'number' == typeof u.length)
          ) {
            t && (u = t);
            var n = 0;
            return function () {
              return n >= u.length ? { done: !0 } : { done: !1, value: u[n++] };
            };
          }
          throw new TypeError(
            'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
          );
        }
        function dn(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, n = Array(e); t < e; t++) n[t] = u[t];
          return n;
        }
        t(2577);
        var An = (function (u, t) {
          void 0 === t && (t = 'panel');
          var n = a.lazy(u),
            D = a.createElement(
              'div',
              {
                role: 'status',
                'aria-label': '正在加载控件',
                'aria-busy': 'true',
                style: { width: '100%', minWidth: 0, padding: '4px 0' },
              },
              'input' === t
                ? a.createElement(De.Skeleton.Input, {
                    active: !0,
                    block: !0,
                    style: { minWidth: 0 },
                  })
                : a.createElement(De.Skeleton, {
                    active: !0,
                    title: !1,
                    paragraph: { rows: 3 },
                  }),
            );
          return function (u) {
            return a.createElement(
              cn,
              null,
              a.createElement(
                a.Suspense,
                { fallback: D },
                a.createElement(n, e()({}, u)),
              ),
            );
          };
        })(function () {
          return Promise.resolve().then(t.bind(t, 8359));
        });
        function pn(u) {
          var t = u.value,
            n = u.select,
            D = u.resolved,
            r = a.useState(!1),
            o = r[0],
            l = r[1],
            i = a.useState(''),
            s = i[0],
            c = i[1],
            F = s.trim().toLowerCase(),
            E = En.map(function (u) {
              return e()({}, u, {
                rows: u.rows
                  .map(function (t) {
                    return e()({}, t, {
                      colors: t.colors.filter(function (e) {
                        var n = e[0],
                          r = e[1];
                        return [u.name, t.name, n, r, D[r]]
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
            }).filter(function (u) {
              return u.rows.length;
            });
          return a.createElement(
            a.Fragment,
            null,
            a.createElement(
              'div',
              { className: 'je-color-row' },
              a.createElement('span', null, '通用'),
              a.createElement('button', {
                type: 'button',
                className: 'je-color-swatch je-color-grid',
                'aria-label': '透明',
                title: '透明',
                'aria-pressed': 'transparent' === t,
                onClick: function () {
                  return n('transparent');
                },
              }),
              a.createElement('button', {
                type: 'button',
                className: 'je-color-swatch je-color-empty',
                'aria-label': '清除颜色',
                title: '清除颜色',
                onClick: function () {
                  return n(void 0);
                },
              }),
              a.createElement(
                'button',
                {
                  type: 'button',
                  className: 'je-color-search',
                  'aria-label': '搜索颜色',
                  'aria-expanded': o,
                  onClick: function () {
                    (l(!o), c(''));
                  },
                },
                a.createElement(Fe.SearchOutlined, null),
              ),
            ),
            o &&
              a.createElement(De.Input, {
                autoFocus: !0,
                allowClear: !0,
                size: 'small',
                'aria-label': '搜索色值或名称',
                placeholder: '搜索色值或名称',
                value: s,
                onChange: function (u) {
                  return c(u.target.value);
                },
              }),
            !E.length &&
              a.createElement('p', { role: 'status' }, '未匹配到颜色'),
            E.map(function (u) {
              return a.createElement(
                'section',
                { key: u.name },
                a.createElement('h4', null, u.name),
                u.rows.map(function (u) {
                  return a.createElement(
                    'div',
                    { className: 'je-color-row', key: u.name },
                    a.createElement('span', null, u.name),
                    a.createElement(
                      'div',
                      { className: 'je-color-options' },
                      u.colors.map(function (e) {
                        var r = e[0],
                          o = e[1],
                          l = 'var(' + o + ')',
                          i = u.name + ' · ' + r;
                        return a.createElement('button', {
                          key: o,
                          type: 'button',
                          className: 'je-color-swatch',
                          'aria-label': i,
                          'aria-pressed': t === l,
                          title: [i, D[o], l].filter(Boolean).join(' '),
                          style: { backgroundColor: l },
                          onClick: function () {
                            return n(l);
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
        function mn(u) {
          var e,
            t = u.value,
            n = u.label,
            D = u.inputLabel,
            r = u.onChange,
            o = a.useRef(null);
          a.useEffect(function () {
            var u;
            null === (u = o.current) ||
              void 0 === u ||
              u.focus({ preventScroll: !0 });
          }, []);
          var l = a.useState(!1),
            i = l[0],
            c = l[1],
            F = a.useState(!1),
            E = F[0],
            C = F[1],
            d = (function () {
              var u = a.useContext(s.MobXProviderContext).JSONEditorStore,
                e = a.useState(function () {
                  var e = Xu(u, 'recentColors', 'colors');
                  return Array.isArray(e)
                    ? e
                        .filter(function (u) {
                          return 'string' == typeof u;
                        })
                        .slice(0, 8)
                    : [];
                }),
                t = e[0],
                n = e[1];
              return {
                recent: t,
                update: function (e, D) {
                  void 0 === D && (D = !1);
                  var r = t.filter(function (u) {
                      return u !== e;
                    }),
                    a = D ? r : [e].concat(r).slice(0, 8);
                  (n(a), Gu(u, 'recentColors', 'colors', a));
                },
              };
            })(),
            A = d.recent,
            p = d.update,
            m = a.useState({}),
            h = m[0],
            f = m[1],
            B = De.theme.useToken().token;
          function v(u) {
            (C(!1), u && p(u), r(u));
          }
          a.useLayoutEffect(
            function () {
              for (var u, e = {}, t = Cn(En); !(u = t()).done;)
                for (var n, D = Cn(u.value.rows); !(n = D()).done;)
                  for (var r, a = Cn(n.value.colors); !(r = a()).done;) {
                    var l = r.value[1];
                    e[l] = Le(l, o.current) || '';
                  }
              f(e);
            },
            [B.colorPrimary],
          );
          var y =
              'string' == typeof t &&
              (null === (e = t.match(/^var\(\s*(--[\w-]+)\s*\)$/)) ||
              void 0 === e
                ? void 0
                : e[1]),
            g = y ? h[y] || Le(y, o.current) : t;
          return a.createElement(
            'div',
            {
              ref: o,
              role: 'dialog',
              tabIndex: -1,
              'aria-label': n + '配色',
              className: 'je-color-panel',
            },
            a.createElement(
              'div',
              { className: 'je-color-tabs' },
              a.createElement(
                'button',
                {
                  type: 'button',
                  'aria-pressed': !i,
                  onClick: function () {
                    return c(!1);
                  },
                },
                '主题颜色',
              ),
              a.createElement(
                'button',
                {
                  type: 'button',
                  'aria-pressed': i,
                  onClick: function () {
                    return c(!0);
                  },
                },
                '自定义颜色',
              ),
            ),
            a.createElement(
              'div',
              { className: 'je-color-scroll', key: String(i) },
              i
                ? a.createElement(An, {
                    color: g || void 0,
                    onChange: r,
                    onComplete: p,
                  })
                : a.createElement(pn, { value: t, select: v, resolved: h }),
            ),
            (D || i) &&
              a.createElement(De.Input, {
                key: t,
                'aria-label': D || 'CSS 颜色值',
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
            a.createElement(
              'div',
              { className: 'je-color-recent' },
              a.createElement(
                'div',
                null,
                '常用颜色',
                !!A.length &&
                  a.createElement(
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
              !A.length && a.createElement('small', null, '点击上方颜色添加'),
              A.map(function (u) {
                return a.createElement(
                  'button',
                  {
                    key: u,
                    type: 'button',
                    className: 'je-color-swatch je-color-grid',
                    'aria-label': (E ? '移除' : '使用') + u,
                    title: u,
                    onClick: function () {
                      E ? (p(u, !0), 1 === A.length && C(!1)) : v(u);
                    },
                  },
                  a.createElement('span', { style: { backgroundColor: u } }),
                  E && a.createElement(Fe.CloseOutlined, null),
                );
              }),
            ),
          );
        }
        function hn(u) {
          var t = u.value,
            n = u.label,
            D = u.disabled,
            r = u.className,
            o = u.showValue,
            l = a.useRef(null),
            i = a.useState(!1),
            s = i[0],
            c = i[1],
            F = s && !D,
            E = !t || 'initial' === t,
            C = a.createElement('span', {
              className: E ? 'je-color-empty' : '',
              style: { backgroundColor: t },
            });
          return a.createElement(
            De.Popover,
            {
              trigger: 'click',
              arrow: !1,
              placement: 'bottomLeft',
              rootClassName: 'je-color-popup',
              open: F,
              onOpenChange: function (u) {
                return c(u && !D);
              },
              fresh: !0,
              content: a.createElement(
                'div',
                {
                  onKeyDown: function (u) {
                    var e;
                    'Escape' === u.key &&
                      (u.stopPropagation(),
                      c(!1),
                      null === (e = l.current) || void 0 === e || e.focus());
                  },
                },
                F && a.createElement(mn, e()({}, u)),
              ),
            },
            a.createElement(
              'button',
              {
                ref: l,
                type: 'button',
                className:
                  'je-color-trigger ' +
                  (o ? 'je-color-select' : 'je-color-grid') +
                  ' ' +
                  (r || ''),
                'aria-label': n,
                title: t || n,
                'aria-haspopup': 'dialog',
                'aria-expanded': F,
                disabled: D,
              },
              o
                ? a.createElement(
                    a.Fragment,
                    null,
                    a.createElement(
                      'i',
                      { className: 'je-color-grid', 'aria-hidden': 'true' },
                      C,
                    ),
                    a.createElement(
                      'span',
                      { className: 'je-color-value' },
                      E ? '请选择颜色' : t,
                    ),
                    a.createElement(Fe.DownOutlined, { 'aria-hidden': 'true' }),
                  )
                : C,
            ),
          );
        }
        var fn = (function (u) {
            function e() {
              for (
                var e, t = arguments.length, n = new Array(t), D = 0;
                D < t;
                D++
              )
                n[D] = arguments[D];
              return (
                ((e =
                  u.call.apply(u, [this].concat(n)) || this).handleValueChange =
                  function (u) {
                    var t = e.props,
                      n = t.keyRoute,
                      D = (t.jsonStore || {}).updateFormValueData;
                    null != n && (null == D || D(n, u));
                  }),
                e
              );
            }
            r()(e, u);
            var t = e.prototype;
            return (
              (t.componentWillMount = function () {
                Et.call(this);
              }),
              (t.componentWillReceiveProps = function (u) {
                u.keyRoute !== this.props.keyRoute && Et.call(this, u.keyRoute);
              }),
              (t.render = function () {
                var u,
                  e = this.props,
                  t = e.schemaStore,
                  n = e.jsonStore,
                  D = (t || {}).pageScreen,
                  r = (n || {}).getJSONDataByKeyRoute,
                  o = this.props,
                  l = o.nodeKey,
                  i = o.jsonKey,
                  s = o.keyRoute,
                  c = o.targetJsonSchema,
                  C = c.readOnly || !1,
                  d = r(s);
                void 0 === d &&
                  (d = null !== (u = c.default) && void 0 !== u ? u : {});
                var A = c.style ? yu((0, E.toJS)(c.style)) : {},
                  p = c.titleStyle ? yu((0, E.toJS)(c.titleStyle)) : {},
                  m = c.contentStyle ? yu((0, E.toJS)(c.contentStyle)) : {},
                  h =
                    'wideScreen' === D
                      ? 'wide-screen-element-warp'
                      : 'mobile-screen-element-warp';
                return a.createElement(
                  'div',
                  {
                    className: h + ' je-json-field je-fluid-field',
                    id: l,
                    style: A,
                  },
                  a.createElement(
                    'div',
                    { className: 'element-title', style: p },
                    C &&
                      a.createElement(
                        'span',
                        { className: 'je-json-readonly' },
                        '只读',
                      ),
                    a.createElement(
                      De.Tooltip,
                      {
                        title: 'wideScreen' === D ? c.description : '',
                        placement: 'top',
                      },
                      a.createElement(
                        'span',
                        { className: 'title-text', title: c.title },
                        c.title,
                        c.showKey &&
                          a.createElement(
                            'span',
                            null,
                            '（',
                            (0, F.truncate)(i || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === D &&
                      c.description &&
                      a.createElement(
                        De.Tooltip,
                        { title: c.description, placement: 'top' },
                        a.createElement(Fe.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  a.createElement(
                    'div',
                    { className: 'content-item', style: m },
                    a.createElement(lt, {
                      tools: !0,
                      jsonData: d,
                      kind: c.jsonKind,
                      readOnly: C,
                      onChange: this.handleValueChange,
                      maxLines: 30,
                    }),
                  ),
                );
              }),
              e
            );
          })(a.PureComponent),
          Bn = fn,
          vn = require('acorn');
        require('ace-builds/src-noconflict/mode-javascript');
        var yn = (function (u) {
          function e() {
            for (
              var e, t = arguments.length, n = new Array(t), D = 0;
              D < t;
              D++
            )
              n[D] = arguments[D];
            return (
              ((e = u.call.apply(u, [this].concat(n)) || this).state = {
                draft: e.props.value,
                error: '',
              }),
              (e.pending = void 0),
              (e.edit = function (u) {
                e.props.readOnly ||
                  (void 0 === e.pending && Promise.resolve().then(e.flush),
                  (e.pending = u));
              }),
              (e.flush = function () {
                var u = e.pending;
                if (((e.pending = void 0), void 0 !== u && !e.props.readOnly)) {
                  var t = (function (u) {
                    try {
                      return (
                        (0, vn.parse)(u, {
                          ecmaVersion: 'latest',
                          sourceType: 'script',
                        }),
                        ''
                      );
                    } catch (u) {
                      return u instanceof SyntaxError
                        ? u.message.replace(
                            / \((\d+):(\d+)\)$/,
                            function (u, e, t) {
                              return (
                                '（第 ' +
                                e +
                                ' 行，第 ' +
                                (Number(t) + 1) +
                                ' 列）'
                              );
                            },
                          )
                        : '无法解析 JavaScript 源码';
                    }
                  })(u);
                  (e.setState({ draft: u, error: t }),
                    t || u === e.props.value || e.props.onChange(u));
                }
              }),
              e
            );
          }
          r()(e, u);
          var t = e.prototype;
          return (
            (t.componentDidUpdate = function (u) {
              var e = this.props,
                t = e.value,
                n = e.readOnly;
              (u.value === t && u.readOnly === n) ||
                ((this.pending = void 0),
                this.setState({ draft: t, error: '' }));
            }),
            (t.componentWillUnmount = function () {
              this.pending = void 0;
            }),
            (t.render = function () {
              var u = this.state,
                e = u.draft,
                t = u.error;
              return a.createElement(
                a.Fragment,
                null,
                !this.props.isIgnoreWarn &&
                  t &&
                  a.createElement(
                    'div',
                    { className: 'warning-box code-area-item', role: 'alert' },
                    a.createElement('div', { className: 'warning-img' }, 'X'),
                    a.createElement('div', { className: 'warning-text' }, t),
                  ),
                a.createElement(Re(), {
                  className: 'code-area-item',
                  value: e,
                  mode: 'javascript',
                  theme: 'monokai',
                  name: 'JS_CODE_EDIT',
                  fontSize: 14,
                  showPrintMargin: !0,
                  showGutter: !0,
                  highlightActiveLine: !0,
                  readOnly: this.props.readOnly,
                  minLines: 5,
                  maxLines: 30,
                  width: '100%',
                  onChange: this.edit,
                  onBlur: this.flush,
                  setOptions: {
                    useWorker: !1,
                    showLineNumbers: !0,
                    tabSize: 2,
                  },
                }),
              );
            }),
            e
          );
        })(a.PureComponent);
        require('ace-builds/src-noconflict/mode-html');
        var gn = (function (u) {
            function e(e) {
              var t;
              return (
                ((t = u.call(this, e) || this).handleValueChange = function (
                  u,
                ) {
                  var e = t.props,
                    n = e.keyRoute,
                    D = (e.jsonStore || {}).updateFormValueData;
                  D && null != n && D(n, u);
                }),
                (t.state = { isShowWarn: !1, warnText: '' }),
                (t.handleValueChange = t.handleValueChange.bind(t)),
                t
              );
            }
            r()(e, u);
            var t = e.prototype;
            return (
              (t.componentWillMount = function () {
                Et.call(this);
              }),
              (t.componentWillReceiveProps = function (u) {
                u.keyRoute !== this.props.keyRoute && Et.call(this, u.keyRoute);
              }),
              (t.render = function () {
                var u,
                  e = this,
                  t = this.props,
                  n = t.schemaStore,
                  D = t.jsonStore,
                  r = (n || {}).pageScreen,
                  o = (D || {}).getJSONDataByKeyRoute,
                  l = this.props,
                  i = l.nodeKey,
                  s = l.jsonKey,
                  c = l.keyRoute,
                  C = l.targetJsonSchema,
                  d = this.state,
                  A = d.isShowWarn,
                  p = d.warnText,
                  m = C.readOnly || !1,
                  h = null !== (u = o(c)) && void 0 !== u ? u : C.default,
                  f = 'string' == typeof h ? h : '<p>hello</p>',
                  B = C.style ? yu((0, E.toJS)(C.style)) : {},
                  v = C.titleStyle ? yu((0, E.toJS)(C.titleStyle)) : {},
                  y = C.contentStyle ? yu((0, E.toJS)(C.contentStyle)) : {};
                return a.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === r
                        ? 'wide-screen-element-warp container-warp'
                        : 'mobile-screen-element-warp',
                    id: i,
                    style: B,
                  },
                  a.createElement(
                    'div',
                    { className: 'element-title', style: v },
                    a.createElement(
                      De.Tooltip,
                      {
                        title: 'wideScreen' === r ? C.description : '',
                        placement: 'top',
                      },
                      a.createElement(
                        'span',
                        { className: 'title-text', title: C.title },
                        C.title,
                        C.showKey &&
                          a.createElement(
                            'span',
                            null,
                            '（',
                            (0, F.truncate)(s || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === r &&
                      C.description &&
                      a.createElement(
                        De.Tooltip,
                        { title: C.description, placement: 'top' },
                        a.createElement(Fe.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  a.createElement(
                    'div',
                    { className: 'content-item', style: y },
                    A &&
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
                          p,
                        ),
                      ),
                    a.createElement(Re(), {
                      key: i + '-ace',
                      className: 'code-area-item',
                      value: f,
                      mode: 'html',
                      theme: 'monokai',
                      name: 'JS_CODE_EDIT',
                      fontSize: 14,
                      showPrintMargin: !0,
                      showGutter: !0,
                      highlightActiveLine: !0,
                      readOnly: m,
                      minLines: 5,
                      maxLines: 30,
                      width: '100%',
                      onChange: function (u) {
                        try {
                          (e.handleValueChange(u),
                            e.setState({ isShowWarn: !1 }));
                        } catch (t) {
                          (e.handleValueChange(u),
                            e.setState({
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
          })(a.PureComponent),
          bn = (function (u) {
            function e() {
              return u.apply(this, arguments) || this;
            }
            return (
              r()(e, u),
              (e.prototype.render = function () {
                for (
                  var u,
                    e = this.props,
                    t = e.source,
                    n = e.rows,
                    D = new Map(
                      n.map(function (u) {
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
                          a.createElement(
                            'b',
                            { className: 'je-formula-function', key: l },
                            i,
                          ),
                        )
                      : D.has(i)
                        ? o.push(
                            a.createElement(
                              'span',
                              {
                                className: 'je-formula-token',
                                title: i,
                                key: l,
                              },
                              D.get(i),
                            ),
                          )
                        : o.push(i));
                }
                return a.createElement(a.Fragment, null, o, t.slice(l));
              }),
              e
            );
          })(a.PureComponent),
          Sn = (function (u) {
            function e() {
              for (
                var e, t = arguments.length, n = new Array(t), D = 0;
                D < t;
                D++
              )
                n[D] = arguments[D];
              return (
                ((e = u.call.apply(u, [this].concat(n)) || this).state = {
                  draft: e.props.initial,
                  functionFilter: '',
                  variableFilter: '',
                  error: '',
                }),
                (e.contextEditor = a.createRef()),
                (e.snapshot = void 0),
                (e.editor = a.createRef()),
                (e.save = function () {
                  var u = e.state.draft,
                    t = e.props,
                    n = t.required,
                    D = t.onSave;
                  try {
                    if (u.trim()) mu(u);
                    else if (n) throw Error('请输入公式');
                  } catch (u) {
                    return void e.setState({
                      error: u.message,
                      saveOffset: u.offset,
                      result: void 0,
                    });
                  }
                  D(u.trim() ? u : '');
                }),
                (e.toggleTrial = function () {
                  void 0 === e.state.context
                    ? e.refresh()
                    : e.setState({
                        context: void 0,
                        result: void 0,
                        inspected: void 0,
                      });
                }),
                (e.refresh = function () {
                  ((e.snapshot = e.props.getContext()),
                    e.setState({ context: e.snapshot.text, result: void 0 }));
                }),
                (e.runTrial = function () {
                  var u = e.state,
                    t = u.context,
                    n = void 0 === t ? '' : t,
                    D = u.draft,
                    r = '上下文 JSON 错误';
                  try {
                    var a = JSON.parse(n);
                    if (!a || 'object' != typeof a || Array.isArray(a))
                      return void e.setState({
                        result: { text: '上下文必须是 JSON 对象', failed: !0 },
                      });
                    r = '公式语法错误';
                    var o = mu(D);
                    r = '求值错误';
                    var l = o(a);
                    e.setState({
                      result: {
                        text:
                          'object' == typeof l
                            ? JSON.stringify(l, null, 2)
                            : String(l),
                        failed: !1,
                      },
                    });
                  } catch (u) {
                    var i = '上下文 JSON 错误' === r;
                    e.setState({
                      result: {
                        text: r + '：' + u.message,
                        failed: !0,
                        context: i,
                        offset: i ? Ze(u, n) : u.offset,
                      },
                    });
                  }
                }),
                e
              );
            }
            r()(e, u);
            var t = e.prototype;
            return (
              (t.edit = function (u) {
                this.setState({ draft: u, error: '', result: void 0 });
              }),
              (t.insert = function (u, e) {
                var t;
                void 0 === e && (e = !1);
                var n =
                  null === (t = this.editor.current) ||
                  void 0 === t ||
                  null === (t = t.resizableTextArea) ||
                  void 0 === t
                    ? void 0
                    : t.textArea;
                if (n) {
                  var D = n.selectionStart;
                  n.setRangeText(u, D, n.selectionEnd, 'end');
                  var r = D + u.length - (e ? 1 : 0);
                  (n.focus(), n.setSelectionRange(r, r), this.edit(n.value));
                }
              }),
              (t.feedback = function (u, e, t) {
                var n = this;
                if ((void 0 === t && (t = !1), void 0 === e)) return u;
                var D = Qe(t ? this.state.context : this.state.draft, e);
                return a.createElement(
                  'button',
                  {
                    type: 'button',
                    className: 'je-formula-jump',
                    onClick: function () {
                      var u,
                        r =
                          null ===
                            (u = (t ? n.contextEditor : n.editor).current) ||
                          void 0 === u ||
                          null === (u = u.resizableTextArea) ||
                          void 0 === u
                            ? void 0
                            : u.textArea;
                      r &&
                        (r.focus(),
                        r.setSelectionRange(e, e + 1),
                        (r.scrollTop = Math.max(
                          0,
                          D.row * parseFloat(getComputedStyle(r).lineHeight) -
                            r.clientHeight / 2,
                        )),
                        r.scrollIntoView({ block: 'nearest' }));
                    },
                  },
                  u,
                  ' · ',
                  D.label,
                );
              }),
              (t.inspect = function () {
                var u = this.state,
                  e = u.inspected,
                  t = u.context;
                if (!e || void 0 === t || !this.snapshot) return null;
                var n = e.replace(/\[(\d+)\]/g, '.$1').split('.'),
                  D = function (u) {
                    return n.reduce(function (u, e) {
                      return null != u &&
                        Object.prototype.hasOwnProperty.call(u, e)
                        ? u[e]
                        : void 0;
                    }, JSON.parse(u));
                  };
                try {
                  var r,
                    o,
                    l = D(t),
                    i =
                      JSON.stringify(l) !==
                      JSON.stringify(D(this.snapshot.text)),
                    s =
                      void 0 === l
                        ? '缺失'
                        : null === l
                          ? 'null'
                          : Array.isArray(l)
                            ? 'array'
                            : typeof l,
                    c = i
                      ? '手改试算数据'
                      : null !== (r = this.snapshot.sources[n[0]]) &&
                          void 0 !== r
                        ? r
                        : '未提供';
                  return a.createElement(
                    'div',
                    { className: 'je-formula-value-info' },
                    e,
                    ' · ',
                    s,
                    ' · ',
                    c,
                    a.createElement(
                      'pre',
                      null,
                      null !== (o = JSON.stringify(l, null, 2)) && void 0 !== o
                        ? o
                        : '缺失',
                    ),
                  );
                } catch (u) {
                  return a.createElement('p', null, '请先修正试算 JSON');
                }
              }),
              (t.renderTrial = function () {
                var u = this,
                  e = this.state.context,
                  t = void 0 !== e;
                return a.createElement(
                  'div',
                  { className: 'je-formula-trial' },
                  a.createElement(
                    'div',
                    { className: 'je-formula-trial-header' },
                    a.createElement(Fe.ExperimentOutlined, {
                      'aria-hidden': 'true',
                    }),
                    a.createElement(
                      De.Button,
                      {
                        type: 'text',
                        size: 'small',
                        'aria-expanded': t,
                        onClick: this.toggleTrial,
                      },
                      t ? '收起试算' : '展开试算',
                      t
                        ? a.createElement(Fe.UpOutlined, null)
                        : a.createElement(Fe.DownOutlined, null),
                    ),
                  ),
                  t &&
                    a.createElement(
                      'div',
                      { className: 'je-formula-trial-content' },
                      a.createElement(
                        'label',
                        { className: 'je-formula-trial-label' },
                        a.createElement('span', null, '试算上下文（JSON）'),
                        a.createElement(De.Input.TextArea, {
                          ref: this.contextEditor,
                          className: 'je-formula-context',
                          rows: 5,
                          wrap: 'off',
                          spellCheck: !1,
                          value: e,
                          onChange: function (e) {
                            return u.setState({
                              context: e.target.value,
                              result: void 0,
                            });
                          },
                        }),
                      ),
                      a.createElement(
                        'div',
                        { className: 'je-formula-trial-actions' },
                        a.createElement(
                          De.Button,
                          { size: 'small', onClick: this.refresh },
                          '重新读取表单',
                        ),
                        a.createElement(
                          De.Button,
                          {
                            type: 'primary',
                            size: 'small',
                            icon: a.createElement(Fe.CaretRightOutlined, null),
                            onClick: this.runTrial,
                          },
                          '运行',
                        ),
                      ),
                    ),
                );
              }),
              (t.renderFunctions = function () {
                var u = this,
                  e = this.state.functionFilter,
                  t = e.trim().toUpperCase(),
                  n = Object.entries(ru)
                    .map(function (u) {
                      var e = u[0],
                        n = u[1];
                      return {
                        group: e,
                        items: Object.entries(n).filter(function (u) {
                          var n = u[0];
                          return e.includes(t) || n.includes(t);
                        }),
                      };
                    })
                    .filter(function (u) {
                      return u.items.length;
                    });
                return a.createElement(
                  'section',
                  { className: 'je-formula-panel' },
                  a.createElement('h3', null, '函数'),
                  a.createElement(De.Input, {
                    'aria-label': '搜索函数',
                    placeholder: '搜索函数',
                    value: e,
                    onChange: function (e) {
                      return u.setState({ functionFilter: e.target.value });
                    },
                  }),
                  a.createElement(
                    'div',
                    { className: 'je-formula-list' },
                    n.map(function (e, n) {
                      var D = e.group,
                        r = e.items;
                      return a.createElement(
                        'details',
                        { key: D + (t ? '-search' : ''), open: !!t || 0 === n },
                        a.createElement('summary', null, D),
                        r.map(function (e) {
                          var t = e[0],
                            n = e[1].parameters;
                          return a.createElement(
                            'button',
                            {
                              type: 'button',
                              key: t,
                              title: t + '(' + n + ')',
                              onClick: function () {
                                return u.insert(t + '()', !0);
                              },
                            },
                            t,
                          );
                        }),
                      );
                    }),
                    !n.length && a.createElement('p', null, '没有匹配的函数'),
                  ),
                );
              }),
              (t.renderVariables = function () {
                var u = this,
                  e = this.props.rows,
                  t = this.state.variableFilter,
                  n = t.trim().toLowerCase(),
                  D = e.filter(function (u) {
                    return [u.searchPath, u.value, u.tag].some(function (u) {
                      return null == u ? void 0 : u.toLowerCase().includes(n);
                    });
                  });
                return a.createElement(
                  'section',
                  { className: 'je-formula-panel' },
                  a.createElement('h3', null, '变量'),
                  a.createElement(De.Input, {
                    'aria-label': '搜索变量',
                    placeholder: '搜索名称或路径',
                    value: t,
                    onChange: function (e) {
                      return u.setState({ variableFilter: e.target.value });
                    },
                  }),
                  a.createElement(
                    'div',
                    { className: 'je-formula-list' },
                    this.inspect(),
                    D.map(function (e, t) {
                      var n = e.label,
                        D = e.value,
                        r = e.tag,
                        o = e.depth;
                      return a.createElement(
                        'div',
                        { key: t, style: { paddingLeft: 12 * o } },
                        D
                          ? a.createElement(
                              'div',
                              { className: 'je-formula-variable' },
                              a.createElement(
                                'button',
                                {
                                  type: 'button',
                                  title: D,
                                  onClick: function () {
                                    return u.insert(D);
                                  },
                                },
                                n,
                                r && a.createElement('small', null, r),
                              ),
                              a.createElement(
                                'button',
                                {
                                  type: 'button',
                                  'aria-label': '查看值 ' + D,
                                  onClick: function () {
                                    (void 0 === u.state.context && u.refresh(),
                                      u.setState({ inspected: D }));
                                  },
                                },
                                '查看值',
                              ),
                            )
                          : a.createElement('strong', null, n),
                      );
                    }),
                    !D.length &&
                      a.createElement(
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
                  n = e.rows,
                  D = this.state,
                  r = D.draft,
                  o = D.error,
                  l = D.result;
                return a.createElement(
                  De.Modal,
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
                  a.createElement(
                    'div',
                    { className: 'je-formula-dialog' },
                    this.renderFunctions(),
                    a.createElement(
                      'section',
                      { className: 'je-formula-panel je-formula-body' },
                      a.createElement('h3', null, '公式'),
                      a.createElement(De.Input.TextArea, {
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
                        a.createElement(
                          'p',
                          { role: 'alert', className: 'je-formula-error' },
                          this.feedback(o, this.state.saveOffset),
                        ),
                      !o &&
                        a.createElement(
                          'output',
                          {
                            'aria-live': 'polite',
                            className:
                              'je-formula-trial-result' +
                              (null != l && l.failed ? ' is-error' : ''),
                          },
                          l
                            ? a.createElement(
                                a.Fragment,
                                null,
                                a.createElement(
                                  'strong',
                                  null,
                                  l.failed ? '试算失败：' : '结果：',
                                ),
                                l.failed
                                  ? this.feedback(l.text, l.offset, l.context)
                                  : l.text.length > 180
                                    ? a.createElement(
                                        'details',
                                        null,
                                        a.createElement(
                                          'summary',
                                          null,
                                          '展开完整结果',
                                        ),
                                        a.createElement('pre', null, l.text),
                                      )
                                    : a.createElement('span', null, l.text),
                              )
                            : '待试算，请运行公式',
                        ),
                      r &&
                        a.createElement(
                          'div',
                          {
                            'aria-label': '公式预览',
                            className: 'je-formula-preview',
                          },
                          a.createElement(bn, { source: r, rows: n }),
                        ),
                      this.renderTrial(),
                    ),
                    this.renderVariables(),
                  ),
                );
              }),
              e
            );
          })(a.PureComponent);
        function wn(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, n = Array(e); t < e; t++) n[t] = u[t];
          return n;
        }
        function xn(u) {
          var e = [];
          return (
            (function u(t, n, D, r) {
              if (Array.isArray(t))
                for (
                  var a,
                    o = (function (u, e) {
                      var t =
                        ('undefined' != typeof Symbol && u[Symbol.iterator]) ||
                        u['@@iterator'];
                      if (t) return (t = t.call(u)).next.bind(t);
                      if (
                        Array.isArray(u) ||
                        (t = (function (u, e) {
                          if (u) {
                            if ('string' == typeof u) return wn(u, e);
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
                                  ? wn(u, e)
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
                    })(t);
                  !(a = o()).done;
                ) {
                  var l = a.value;
                  if ('string' == typeof (null == l ? void 0 : l.label)) {
                    var i = 'string' == typeof l.value ? l.value : void 0,
                      s = 'string' == typeof l.tag ? l.tag : void 0,
                      c = D ? D + '.' + l.label : l.label,
                      F = r + ' ' + l.label;
                    (e.push({
                      label: l.label,
                      value: i,
                      tag: s,
                      depth: n,
                      displayPath: c,
                      searchPath: F,
                    }),
                      u(l.children, n + 1, i ? c : D, F));
                  }
                }
            })(u, 0, '', ''),
            e
          );
        }
        t(7251);
        var Nn = (function (u) {
          function e() {
            for (
              var e, t = arguments.length, n = new Array(t), D = 0;
              D < t;
              D++
            )
              n[D] = arguments[D];
            return (
              ((e = u.call.apply(u, [this].concat(n)) || this).state = {
                open: !1,
              }),
              (e.save = function (u) {
                var t = e.props,
                  n = t.onChange,
                  D = t.jsonStore,
                  r = t.keyRoute;
                t.targetJsonSchema.readOnly ||
                  (e.setState({ open: !1 }),
                  n ? n(u) : D.updateFormValueData(r, u));
              }),
              e
            );
          }
          r()(e, u);
          var t = e.prototype;
          return (
            (t.componentDidMount = function () {
              Et.call(this, this.props.keyRoute);
            }),
            (t.componentDidUpdate = function (u) {
              (this.state.open &&
                this.props.targetJsonSchema.readOnly &&
                this.setState({ open: !1 }),
                u.keyRoute !== this.props.keyRoute &&
                  Et.call(this, this.props.keyRoute));
            }),
            (t.render = function () {
              var u,
                e,
                t,
                n = this,
                D = this.props,
                r = D.jsonStore,
                o = D.schemaStore,
                l = D.targetJsonSchema,
                i = D.indexRoute,
                s = D.keyRoute,
                c = D.nodeKey,
                E = D.jsonKey,
                C =
                  null !== (u = (r.readField || r.getJSONDataByKeyRoute)(s)) &&
                  void 0 !== u
                    ? u
                    : l.default,
                d = 'string' == typeof C ? C : '',
                A = xn(
                  Array.isArray(l.variables) && l.variables.length
                    ? l.variables
                    : null !==
                          (e =
                            null === (t = r.options) || void 0 === t
                              ? void 0
                              : t.formulaVariables) && void 0 !== e
                      ? e
                      : (0, F.getSchemaVariables)(o.jsonSchema, i),
                ),
                p = l.placeholder || '请输入公式';
              return a.createElement(
                'div',
                {
                  id: c,
                  className:
                    'wideScreen' === o.pageScreen
                      ? 'wide-screen-element-warp'
                      : 'mobile-screen-element-warp',
                  style: yu(l.style),
                },
                a.createElement(
                  'div',
                  { className: 'element-title', style: yu(l.titleStyle) },
                  a.createElement(
                    De.Tooltip,
                    { title: l.description },
                    a.createElement(
                      'span',
                      { className: 'title-text' },
                      l.title,
                      l.isRequired &&
                        a.createElement(
                          'span',
                          { className: 'je-formula-error' },
                          ' *',
                        ),
                      l.showKey && '（' + E + '）',
                    ),
                  ),
                ),
                a.createElement(
                  'div',
                  {
                    className: 'content-item je-formula-field',
                    style: yu(l.contentStyle),
                  },
                  a.createElement(
                    De.Button,
                    {
                      className: 'je-formula-open',
                      'aria-label': '编辑公式：' + (l.title || E),
                      title: d || p,
                      disabled: l.readOnly,
                      onClick: function () {
                        return n.setState({ open: !0 });
                      },
                    },
                    a.createElement(
                      'span',
                      { className: 'je-formula-value' },
                      d
                        ? a.createElement(bn, { source: d, rows: A })
                        : a.createElement(
                            'span',
                            { className: 'je-formula-placeholder' },
                            p,
                          ),
                    ),
                    a.createElement(Fe.FunctionOutlined, null),
                  ),
                ),
                this.state.open &&
                  !l.readOnly &&
                  a.createElement(Sn, {
                    key: JSON.stringify([s, d]),
                    initial: d,
                    rows: A,
                    required: l.isRequired,
                    getContext: function () {
                      return (function (u, e) {
                        var t = ie(u, e),
                          n = t.root,
                          D = t.parent,
                          r = t.parentRoute,
                          a = e ? ce(n, D) : {},
                          o = Object.fromEntries(
                            Object.keys(a).map(function (u) {
                              return [
                                u,
                                se(D, u)
                                  ? /(?:^|-)\d+$/.test(r)
                                    ? '当前行'
                                    : '父级'
                                  : '根数据',
                              ];
                            }),
                          );
                        return { text: JSON.stringify(a, null, 2), sources: o };
                      })(r, s);
                    },
                    onSave: this.save,
                    onCancel: function () {
                      return n.setState({ open: !1 });
                    },
                  }),
              );
            }),
            e
          );
        })(a.PureComponent);
        (Be({ type: 'text-editor', component: sn }),
          Be({
            type: 'color',
            component: function (u) {
              var t = It(u),
                n = t.value,
                D = t.save,
                r = u.targetJsonSchema,
                o = r.title,
                l = r.type,
                i = r.readOnly,
                s = 'wideScreen' !== u.schemaStore.pageScreen && gu(l);
              return a.createElement(
                Tt,
                e()({}, u, {
                  fieldClassName: s
                    ? 'je-color-field two-col-element-warp'
                    : 'je-color-field',
                }),
                a.createElement(
                  'div',
                  { className: 'form-item-box' },
                  a.createElement(hn, {
                    className: 'color-btn',
                    showValue: !0,
                    label: o || '颜色',
                    value: n,
                    disabled: i,
                    onChange: function (u) {
                      return D(null != u ? u : 'initial');
                    },
                  }),
                ),
              );
            },
          }),
          Be({ type: 'json', component: Bn }),
          Be({
            type: 'codearea',
            component: function (u) {
              var e = u.schemaStore,
                t = u.jsonKey,
                n = u.nodeKey,
                D = u.keyRoute,
                r = u.targetJsonSchema,
                o = e.pageScreen,
                l = It(u),
                i = l.value,
                s = l.save,
                c = null != i ? i : '() => {}',
                C = 'string' == typeof c ? c : JSON.stringify(c, null, 2),
                d = 'wideScreen' === o;
              return a.createElement(
                'div',
                {
                  className: d
                    ? 'wide-screen-element-warp container-warp'
                    : 'mobile-screen-element-warp',
                  id: n,
                  style: yu((0, E.toJS)(r.style)),
                },
                a.createElement(
                  'div',
                  {
                    className: 'element-title',
                    style: yu((0, E.toJS)(r.titleStyle)),
                  },
                  a.createElement(
                    De.Tooltip,
                    { title: d ? r.description : '', placement: 'top' },
                    a.createElement(
                      'span',
                      { className: 'title-text', title: r.title },
                      r.title,
                      r.showKey &&
                        a.createElement(
                          'span',
                          null,
                          '（',
                          (0, F.truncate)(t || '', { length: 15 }),
                          '）',
                        ),
                    ),
                  ),
                  'mobileScreen' === o &&
                    r.description &&
                    a.createElement(
                      De.Tooltip,
                      { title: r.description, placement: 'top' },
                      a.createElement(Fe.InfoCircleOutlined, {
                        className: 'info-icon',
                      }),
                    ),
                ),
                a.createElement(
                  'div',
                  {
                    className: 'content-item',
                    style: yu((0, E.toJS)(r.contentStyle)),
                  },
                  a.createElement(yn, {
                    key: D,
                    value: C,
                    readOnly: u.isReadOnly || r.readOnly || !1,
                    isIgnoreWarn: u.isIgnoreWarn,
                    onChange: s,
                  }),
                ),
              );
            },
          }),
          Be({ type: 'htmlarea', component: gn }),
          Be({ type: 'input-formula', component: Nn }),
          t(5744));
        var On,
          jn = [
            ['left', '左对齐', Fe.AlignLeftOutlined],
            ['center', '居中', Fe.AlignCenterOutlined],
            ['right', '右对齐', Fe.AlignRightOutlined],
            ['justify', '两端对齐', Fe.MenuOutlined],
          ],
          kn = [
            ['top', '顶部对齐', Fe.VerticalAlignTopOutlined],
            ['middle', '垂直居中', Fe.VerticalAlignMiddleOutlined],
            ['bottom', '底部对齐', Fe.VerticalAlignBottomOutlined],
          ],
          Rn =
            null ===
              (On = F.reportTextFields.find(function (u) {
                return 'fontWeight' === u.key;
              })) || void 0 === On
              ? void 0
              : On.options;
        Be({
          type: 'text-style',
          component: function (u) {
            var t,
              n = It(u),
              D = n.value,
              r = n.patch,
              o = n.update,
              l = u.targetJsonSchema,
              i = l.fields,
              s = l.readOnly,
              c = Array.isArray(i) ? i : F.defaultReportTextFields,
              E = function (u) {
                return c.includes(u);
              },
              C = a.useState(!1),
              d = C[0],
              A = C[1],
              p =
                [
                  'fontStyle',
                  'textDecoration',
                  'textAlign',
                  'verticalAlign',
                ].some(E) &&
                a.createElement(
                  'button',
                  {
                    type: 'button',
                    className: 'je-text-toggle',
                    'aria-label': '更多字体样式',
                    title: d ? '收起更多字体样式' : '展开更多字体样式',
                    'aria-expanded': d,
                    onClick: function () {
                      return A(function (u) {
                        return !u;
                      });
                    },
                  },
                  a.createElement(Fe.UnorderedListOutlined, null),
                ),
              m =
                null == (null == D ? void 0 : D.fontFamily) &&
                null != (null == D ? void 0 : D['font-family'])
                  ? 'font-family'
                  : 'fontFamily';
            function h(u, e) {
              var t,
                n = String(
                  null !== (t = null == D ? void 0 : D[u]) && void 0 !== t
                    ? t
                    : '',
                );
              return a.createElement(De.Input, {
                key: n,
                'aria-label': e,
                placeholder: e,
                disabled: s,
                defaultValue: n,
                onPressEnter: function (u) {
                  return u.currentTarget.blur();
                },
                onBlur: function (e) {
                  var t = e.target.value.trim();
                  t !== n &&
                    r(u, /^\d+(?:\.\d+)?$/.test(t) ? Number(t) : t || void 0);
                },
              });
            }
            function f(u, e, t, n) {
              return a.createElement(
                'button',
                {
                  key: u,
                  type: 'button',
                  'aria-label': u,
                  title: u,
                  'aria-pressed': t,
                  disabled: s,
                  onClick: n,
                },
                a.createElement(e, null),
              );
            }
            function B(u, e, t) {
              var n;
              return f(
                e,
                t,
                String(
                  null !== (n = null == D ? void 0 : D.textDecoration) &&
                    void 0 !== n
                    ? n
                    : '',
                )
                  .split(/\s+/)
                  .includes(u),
                function () {
                  return o(function (e) {
                    var t,
                      n = String(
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
                    return _t(
                      e,
                      'textDecoration',
                      (n.includes(u)
                        ? n.filter(function (e) {
                            return e !== u;
                          })
                        : [].concat(n, [u])
                      ).join(' ') || void 0,
                    );
                  });
                },
              );
            }
            function v(u, e) {
              return a.createElement(
                'div',
                {
                  className: 'je-text-tools',
                  role: 'group',
                  'aria-label': 'textAlign' === u ? '水平对齐' : '垂直对齐',
                },
                e.map(function (e) {
                  var t = e[0];
                  return f(
                    e[1],
                    e[2],
                    (null == D ? void 0 : D[u]) === t,
                    function () {
                      return r(
                        u,
                        (null == D ? void 0 : D[u]) === t ? void 0 : t,
                      );
                    },
                  );
                }),
              );
            }
            return a.createElement(
              Tt,
              e()({}, u, { titleAction: p }),
              a.createElement(
                'div',
                { className: 'je-text-style' },
                (E('color') || E('fontSize')) &&
                  a.createElement(
                    'div',
                    { className: 'je-text-primary' },
                    E('color') &&
                      a.createElement(hn, {
                        label: '文字颜色',
                        inputLabel: '颜色值',
                        disabled: s,
                        value: null == D ? void 0 : D.color,
                        onChange: function (u) {
                          return r('color', u);
                        },
                      }),
                    E('fontSize') && h('fontSize', '字号'),
                  ),
                ['fontWeight', 'lineHeight', 'fontFamily'].some(E) &&
                  a.createElement(
                    'div',
                    { className: 'je-text-metrics' },
                    E('fontWeight') &&
                      a.createElement(
                        'div',
                        null,
                        a.createElement(De.Select, {
                          'aria-label': '字重',
                          placeholder: '字重',
                          allowClear: !0,
                          disabled: s,
                          value: null == D ? void 0 : D.fontWeight,
                          options: Rn,
                          onChange: function (u) {
                            return r('fontWeight', u);
                          },
                        }),
                        a.createElement('span', null, '字重'),
                      ),
                    E('lineHeight') &&
                      a.createElement(
                        'div',
                        null,
                        h('lineHeight', '行高'),
                        a.createElement('span', null, '行高'),
                      ),
                    E('fontFamily') &&
                      a.createElement(
                        'div',
                        null,
                        a.createElement(De.Input, {
                          'aria-label': '字体族',
                          placeholder: '字体',
                          disabled: s,
                          value:
                            null !== (t = null == D ? void 0 : D[m]) &&
                            void 0 !== t
                              ? t
                              : '',
                          onChange: function (u) {
                            return r(m, u.target.value || void 0);
                          },
                        }),
                        a.createElement('span', null, '字体'),
                      ),
                  ),
                d &&
                  (E('fontStyle') || E('textDecoration')) &&
                  a.createElement(
                    'div',
                    {
                      className: 'je-text-tools',
                      role: 'group',
                      'aria-label': '文字修饰',
                    },
                    E('fontStyle') &&
                      f(
                        '斜体',
                        Fe.ItalicOutlined,
                        'italic' === (null == D ? void 0 : D.fontStyle),
                        function () {
                          return r(
                            'fontStyle',
                            'italic' === (null == D ? void 0 : D.fontStyle)
                              ? void 0
                              : 'italic',
                          );
                        },
                      ),
                    E('textDecoration') &&
                      a.createElement(
                        a.Fragment,
                        null,
                        B('underline', '下划线', Fe.UnderlineOutlined),
                        B('line-through', '删除线', Fe.StrikethroughOutlined),
                      ),
                  ),
                d &&
                  (E('textAlign') || E('verticalAlign')) &&
                  a.createElement(
                    'div',
                    { className: 'je-text-alignment' },
                    E('textAlign') && v('textAlign', jn),
                    E('verticalAlign') && v('verticalAlign', kn),
                  ),
              ),
            );
          },
        });
        var Mn = {
            row: a.createElement(
              'svg',
              {
                viewBox: '0 0 19 9',
                'aria-hidden': 'true',
                focusable: 'false',
              },
              a.createElement('path', {
                d: 'M16 4h-4v1h4v2l3-2.5L16 2v2zM6 0h5v9H6z',
              }),
              a.createElement('path', { opacity: '.4', d: 'M1 1h3v7H1z' }),
              a.createElement('path', { d: 'M1 1v7h3V1H1zM0 0h5v9H0V0z' }),
            ),
            column: a.createElement(
              'svg',
              {
                viewBox: '0 0 9 18',
                'aria-hidden': 'true',
                focusable: 'false',
              },
              a.createElement('path', {
                d: 'M0 6h9v5H0zm5 9v-3H4v3H2l2.5 3L7 15H5z',
              }),
              a.createElement('path', { opacity: '.4', d: 'M1 1h7v3H1z' }),
              a.createElement('path', { d: 'M1 1v3h7V1H1zM0 0h9v5H0V0z' }),
            ),
            justifyStart: a.createElement(
              'svg',
              {
                viewBox: '0 0 24 17',
                'aria-hidden': 'true',
                focusable: 'false',
              },
              a.createElement('path', { opacity: '.5', d: 'M0 0h1v17H0z' }),
              a.createElement('path', { d: 'M8 4h5v9H8z' }),
              a.createElement('path', { opacity: '.4', d: 'M3 5h3v7H3z' }),
              a.createElement('path', { d: 'M3 5v7h3V5H3zM2 4h5v9H2V4z' }),
            ),
            justifyCenter: a.createElement(
              'svg',
              {
                viewBox: '0 0 13 17',
                'aria-hidden': 'true',
                focusable: 'false',
              },
              a.createElement('path', { opacity: '.5', d: 'M6 0h1v17H6z' }),
              a.createElement('path', { d: 'M8 4h5v9H8z' }),
              a.createElement('path', { opacity: '.4', d: 'M1 5h3v7H1z' }),
              a.createElement('path', { d: 'M1 5v7h3V5H1zM0 4h5v9H0V4z' }),
            ),
            justifyEnd: a.createElement(
              'svg',
              {
                viewBox: '0 0 24 17',
                'aria-hidden': 'true',
                focusable: 'false',
              },
              a.createElement('path', { opacity: '.5', d: 'M23 0h1v17h-1z' }),
              a.createElement('path', { d: 'M17 4h5v9h-5z' }),
              a.createElement('path', { opacity: '.4', d: 'M12 5h3v7h-3z' }),
              a.createElement('path', { d: 'M12 5v7h3V5h-3zm-1-1h5v9h-5V4z' }),
            ),
            between: a.createElement(
              'svg',
              {
                viewBox: '0 0 24 17',
                'aria-hidden': 'true',
                focusable: 'false',
              },
              a.createElement('path', {
                opacity: '.5',
                d: 'M0 0h1v17H0zm23 0h1v17h-1z',
              }),
              a.createElement('path', { d: 'M17 4h5v9h-5z' }),
              a.createElement('path', { opacity: '.4', d: 'M3 5h3v7H3z' }),
              a.createElement('path', { d: 'M3 5v7h3V5H3zM2 4h5v9H2V4z' }),
            ),
            around: a.createElement(
              'svg',
              {
                viewBox: '0 0 16 17',
                'aria-hidden': 'true',
                focusable: 'false',
              },
              a.createElement('path', {
                opacity: '.5',
                d: 'M2 0h1v17H2V0zm0 3.5h1v10H2v-10zM13 0h1v17h-1V0zm0 3.5h1v10h-1v-10z',
              }),
              a.createElement('path', { d: 'M11 4h5v9h-5z' }),
              a.createElement('path', { opacity: '.4', d: 'M1 5h3v7H1z' }),
              a.createElement('path', { d: 'M1 5v7h3V5H1zM0 4h5v9H0V4z' }),
            ),
            alignStart: a.createElement(
              'svg',
              {
                viewBox: '0 0 21 18',
                'aria-hidden': 'true',
                focusable: 'false',
              },
              a.createElement('path', { opacity: '.5', d: 'M0 0h21v1H0z' }),
              a.createElement('path', { d: 'M11 2h5v9h-5z' }),
              a.createElement('path', { opacity: '.4', d: 'M6 3h3v7H6z' }),
              a.createElement('path', { d: 'M6 3v7h3V3H6zM5 2h5v9H5V2z' }),
            ),
            alignCenter: a.createElement(
              'svg',
              {
                viewBox: '0 0 21 9',
                'aria-hidden': 'true',
                focusable: 'false',
              },
              a.createElement('path', {
                opacity: '.5',
                d: 'M0 4h21v1H0V4zm4.5 0h6v1h-6V4zm6 0h6v1h-6V4z',
              }),
              a.createElement('path', { d: 'M11 0h5v9h-5z' }),
              a.createElement('path', { opacity: '.4', d: 'M6 1h3v7H6z' }),
              a.createElement('path', { d: 'M6 1v7h3V1H6zM5 0h5v9H5V0z' }),
            ),
            alignEnd: a.createElement(
              'svg',
              {
                viewBox: '0 0 21 18',
                'aria-hidden': 'true',
                focusable: 'false',
              },
              a.createElement('path', { opacity: '.5', d: 'M0 17h21v1H0z' }),
              a.createElement('path', { d: 'M11 7h5v9h-5z' }),
              a.createElement('path', { opacity: '.4', d: 'M6 8h3v7H6z' }),
              a.createElement('path', { d: 'M6 8v7h3V8H6zM5 7h5v9H5V7z' }),
            ),
            baseline: a.createElement(
              'svg',
              {
                viewBox: '0 0 21 11',
                'aria-hidden': 'true',
                focusable: 'false',
              },
              a.createElement('path', {
                opacity: '.5',
                d: 'M0 5h21v1H0V5zm4.5 0h6v1h-6V5zm6 0h6v1h-6V5z',
              }),
              a.createElement('path', { d: 'M11 1h5v9h-5V1zm1 1h3v3h-3V2z' }),
              a.createElement('path', { opacity: '.4', d: 'M6 5h3v5H6z' }),
              a.createElement('path', { d: 'M6 3v7h3V3H6zM5 2h5v9H5V2z' }),
            ),
            stretch: a.createElement(
              'svg',
              {
                viewBox: '0 0 21 18',
                'aria-hidden': 'true',
                focusable: 'false',
              },
              a.createElement('path', {
                opacity: '.5',
                d: 'M0 17h21v1H0zM0 0h21v1H0z',
              }),
              a.createElement('path', { d: 'M11 2h5v14h-5z' }),
              a.createElement('path', { opacity: '.4', d: 'M6 3h3v12H6z' }),
              a.createElement('path', { d: 'M6 3v12h3V3H6zM5 2h5v14H5V2z' }),
            ),
          },
          Pn =
            (t(2448),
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
        (Be({
          type: 'flex-style',
          component: function (u) {
            var t = It(u),
              n = t.value,
              D = t.patch,
              r = u.targetJsonSchema,
              o = r.readOnly,
              l = r.default;
            function i(u) {
              var e, t;
              return null !==
                (e =
                  null !== (t = null == n ? void 0 : n[u]) && void 0 !== t
                    ? t
                    : null == l
                      ? void 0
                      : l[u]) && void 0 !== e
                ? e
                : F.TypeDataList['flex-style'].default[u];
            }
            var s = i('flexDirection'),
              c = 'column' === s || 'column-reverse' === s,
              E = 'row-reverse' === s || 'column-reverse' === s,
              C = c ? '顶部对齐' : '左对齐',
              d = c ? '底部对齐' : '右对齐',
              A = (c ? 90 : 0) + (E ? 180 : 0);
            function p(u, e, t, n) {
              void 0 === n && (n = 0);
              var r = i(u);
              return a.createElement(
                'div',
                {
                  className: 'je-flex-style-group',
                  role: 'group',
                  'aria-label': e,
                },
                t.map(function (e) {
                  var t;
                  return a.createElement(
                    De.Tooltip,
                    {
                      key: e.value,
                      title: a.createElement(
                        'span',
                        { style: { color: 'var(--je-text, #151b26)' } },
                        e.label,
                      ),
                      color: 'var(--je-raised, #fff)',
                      trigger: ['hover', 'focus'],
                    },
                    a.createElement(
                      'button',
                      {
                        type: 'button',
                        value: e.value,
                        'aria-label': e.label,
                        'aria-pressed': r === e.value,
                        disabled: o,
                        onClick: function () {
                          r !== e.value && D(u, e.value);
                        },
                      },
                      a.createElement(
                        'span',
                        {
                          style: {
                            transform:
                              'rotate(' +
                              (null !== (t = e.rotation) && void 0 !== t
                                ? t
                                : n) +
                              'deg)',
                          },
                        },
                        Mn[e.icon],
                      ),
                    ),
                  );
                }),
              );
            }
            return a.createElement(
              Tt,
              e()({}, u),
              a.createElement(
                'div',
                { className: 'je-flex-style' },
                p('flexDirection', '排列方向', Pn),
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
                      label: c ? '垂直居中' : '水平居中',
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
                  A,
                ),
                p(
                  'alignItems',
                  '交叉轴对齐',
                  [
                    {
                      value: 'flex-start',
                      label: c ? '左对齐' : '顶部对齐',
                      icon: 'alignStart',
                    },
                    {
                      value: 'center',
                      label: c ? '水平居中' : '垂直居中',
                      icon: 'alignCenter',
                    },
                    {
                      value: 'flex-end',
                      label: c ? '右对齐' : '底部对齐',
                      icon: 'alignEnd',
                    },
                    { value: 'baseline', label: '基线对齐', icon: 'baseline' },
                    {
                      value: 'stretch',
                      label: c ? '水平铺开' : '高度撑满',
                      icon: 'stretch',
                      rotation: c ? 90 : 0,
                    },
                  ],
                  c ? -90 : 0,
                ),
              ),
            );
          },
        }),
          t(3659));
        var _n = ['value', 'onCommit'];
        function In(u) {
          var t = u.value,
            n = u.onCommit,
            D = ft()(u, _n),
            r = String(null != t ? t : '');
          return a.createElement(
            De.Input,
            e()({}, D, {
              key: r,
              defaultValue: r,
              onPressEnter: function (u) {
                return u.currentTarget.blur();
              },
              onBlur: function (u) {
                var e = u.target.value.trim();
                e !== r && n(/^\d+(?:\.\d+)?$/.test(e) ? Number(e) : e);
              },
            }),
          );
        }
        var Tn = (0, s.observer)(function (u) {
            var t = u.fields,
              n = u.value,
              D = u.readOnly,
              r = u.onEdit;
            return a.createElement(
              'div',
              { className: 'je-report-style-fields' },
              t.map(function (u) {
                var t,
                  o = null == n ? void 0 : n[u.key],
                  l = function (e) {
                    return r(u.key, '' === e || null == e ? void 0 : e);
                  },
                  i = { disabled: D, 'aria-label': u.label };
                if ('number' === u.kind)
                  t = a.createElement(
                    De.InputNumber,
                    e()({}, i, {
                      value: null != o ? o : null,
                      min: u.min,
                      onChange: l,
                    }),
                  );
                else if ('length' === u.kind)
                  t = a.createElement(
                    In,
                    e()({}, i, {
                      value: o,
                      placeholder: u.placeholder,
                      onCommit: l,
                    }),
                  );
                else if ('select' === u.kind)
                  t = a.createElement(
                    De.Select,
                    e()({}, i, {
                      value: o,
                      allowClear: !0,
                      options: u.options,
                      onChange: l,
                    }),
                  );
                else {
                  var s = a.createElement(
                    De.Input,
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
                      ? a.createElement(
                          'div',
                          { className: 'je-report-color' },
                          a.createElement(hn, {
                            label: '选择' + u.label,
                            disabled: D,
                            value: o,
                            onChange: l,
                          }),
                          s,
                        )
                      : s;
                }
                return a.createElement(
                  'div',
                  { key: u.key, className: 'je-report-style-row' },
                  a.createElement('span', null, u.label),
                  t,
                );
              }),
            );
          }),
          Jn =
            (t(6020),
            {
              top: '上边',
              left: '左边',
              all: '全部',
              right: '右边',
              bottom: '下边',
            }),
          Vn = {
            width: 'borderWidth',
            style: 'borderType',
            color: 'borderColor',
          },
          Kn = [
            { label: '实线', value: 'solid' },
            { label: '虚线', value: 'dashed' },
            { label: '点线', value: 'dotted' },
          ],
          Ln = [].concat(Kn, [
            { label: '双线', value: 'double' },
            { label: '无', value: 'none' },
          ]);
        function zn(u) {
          var t,
            n = It(u),
            D = n.value,
            r = n.update,
            o = n.patch,
            l = 'theme' === u.targetJsonSchema.borderMode,
            i = !!u.targetJsonSchema.readOnly,
            s = a.useState('all'),
            c = s[0],
            E = s[1],
            C = l ? (0, F.readThemeBorder)(D, c) : null;
          function d(u) {
            return C ? C[u] : null == D ? void 0 : D[Vn[u]];
          }
          function A(u, e) {
            var t = '' === e || null == e ? void 0 : e;
            if (!l) return o(Vn[u], t);
            r(function (e) {
              return (0, F.themeBorderValue)(e, { side: c, key: u, value: t });
            });
          }
          var p = d('color');
          return a.createElement(
            Tt,
            e()({}, u),
            a.createElement(
              'div',
              { className: 'je-border-panel' },
              a.createElement(
                'div',
                {
                  className: 'je-border-directions',
                  role: 'group',
                  'aria-label': '边框方向',
                },
                Object.keys(Jn).map(function (u) {
                  return a.createElement(
                    'button',
                    {
                      type: 'button',
                      key: u,
                      'data-side': u,
                      title: l || 'all' === u ? Jn[u] : '报表描边统一设置四边',
                      'aria-label': Jn[u],
                      'aria-pressed': (l ? c : 'all') === u,
                      disabled: !l && 'all' !== u,
                      onClick: function () {
                        return E(u);
                      },
                    },
                    a.createElement('span', { 'aria-hidden': 'true' }),
                  );
                }),
              ),
              l
                ? a.createElement(In, {
                    key: c,
                    'aria-label': '边框粗细',
                    placeholder: '边框粗细',
                    disabled: i,
                    value: d('width'),
                    onCommit: function (u) {
                      return A('width', u);
                    },
                  })
                : a.createElement(De.InputNumber, {
                    'aria-label': '边框粗细',
                    placeholder: '边框粗细',
                    min: 0,
                    disabled: i,
                    value: null !== (t = d('width')) && void 0 !== t ? t : null,
                    onChange: function (u) {
                      return A('width', u);
                    },
                  }),
              a.createElement(
                'div',
                { className: 'je-border-line' },
                a.createElement(De.Select, {
                  'aria-label': '边框样式',
                  placeholder: '边框样式',
                  allowClear: !0,
                  disabled: i,
                  value: d('style'),
                  options: l ? Ln : Kn,
                  onChange: function (u) {
                    return A('style', u);
                  },
                }),
                a.createElement(hn, {
                  label: '边框颜色',
                  inputLabel: '边框颜色值',
                  key: c,
                  disabled: i,
                  value: p,
                  onChange: function (u) {
                    return A('color', u);
                  },
                }),
              ),
            ),
          );
        }
        function Un(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, n = Array(e); t < e; t++) n[t] = u[t];
          return n;
        }
        (Be({ type: 'border', component: zn }),
          Be({ type: 'border-style', component: zn }),
          t(646));
        var qn = [
          ['top-left', '左上'],
          ['top-right', '右上'],
          ['bottom-left', '左下'],
          ['bottom-right', '右下'],
        ];
        Be({
          type: 'border-radius',
          component: function (u) {
            var t = It(u),
              n = t.value,
              D = t.save,
              r = t.patch,
              o = null != n && 'object' == typeof n && !Array.isArray(n),
              l = u.targetJsonSchema.readOnly;
            return a.createElement(
              Tt,
              e()({}, u),
              a.createElement(
                'div',
                { className: 'je-radius-panel' },
                a.createElement(
                  'div',
                  { className: 'je-radius-header' },
                  a.createElement(
                    'div',
                    {
                      className: 'je-radius-modes',
                      role: 'group',
                      'aria-label': '圆角设置方式',
                    },
                    ['统一圆角', '独立四角'].map(function (u, e) {
                      return a.createElement(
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
                                      r = (function (u, e) {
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
                                                return Un(u, e);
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
                                                    ? Un(u, e)
                                                    : void 0
                                              );
                                            }
                                          })(u)) ||
                                          (e &&
                                            u &&
                                            'number' == typeof u.length)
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
                                      })(qn);
                                    !(e = r()).done;
                                  )
                                    t[e.value[0] + '-border-radius'] =
                                      null != n ? n : 0;
                                  D(t);
                                } else {
                                  var a;
                                  D(
                                    null !==
                                      (a = n['top-left-border-radius']) &&
                                      void 0 !== a
                                      ? a
                                      : 0,
                                  );
                                }
                            })(1 === e);
                          },
                        },
                        a.createElement('span', {
                          className: 1 === e ? 'je-radius-split' : void 0,
                          'aria-hidden': 'true',
                        }),
                      );
                    }),
                  ),
                  a.createElement(In, {
                    'aria-label': '圆角',
                    placeholder: '圆角',
                    disabled: l || o,
                    value: o ? void 0 : n,
                    onCommit: D,
                  }),
                ),
                o &&
                  a.createElement(
                    'div',
                    { className: 'je-radius-corners' },
                    qn.map(function (u) {
                      var e = u[0],
                        t = u[1],
                        D = e + '-border-radius';
                      return a.createElement(
                        'label',
                        { key: D, title: t },
                        a.createElement(In, {
                          'aria-label': t,
                          disabled: l,
                          value: n[D],
                          onCommit: function (u) {
                            return r(D, '' === u ? void 0 : u);
                          },
                        }),
                        a.createElement('span', {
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
        var Hn = require('postcss/lib/parse'),
          Wn = t.n(Hn);
        function $n(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, n = Array(e); t < e; t++) n[t] = u[t];
          return n;
        }
        function Yn(u, e) {
          return (
            void 0 === e && (e = ''),
            Object.entries(u || {})
              .map(function (u) {
                var t = u[0],
                  n = u[1];
                return null != n && 'object' == typeof n
                  ? e + t + ' {\n' + Yn(n, e + '  ') + '\n' + e + '}'
                  : e + t + ': ' + n + ';';
              })
              .join('\n')
          );
        }
        function Xn(u) {
          var e = u.source,
            t = u.readOnly,
            n = u.onSave,
            D = a.useState(e),
            r = D[0],
            o = D[1],
            l = a.useState(''),
            i = l[0],
            s = l[1];
          return a.createElement(
            a.Fragment,
            null,
            a.createElement(De.Input.TextArea, {
              'aria-label': '自定义 CSS',
              value: r,
              readOnly: t,
              autoSize: { minRows: 4, maxRows: 16 },
              onChange: function (u) {
                (o(u.target.value), s(''));
              },
            }),
            i && a.createElement('div', { role: 'alert' }, i),
            a.createElement(
              De.Button,
              {
                disabled: t || r === e,
                onClick: function () {
                  var u;
                  try {
                    u = (function (u) {
                      var e = Wn()(u, { from: void 0 });
                      if ('root' !== e.type)
                        throw new Error('请输入一组 CSS 规则');
                      return (function u(e) {
                        for (
                          var t,
                            n = Object.create(null),
                            D = (function (u, e) {
                              var t =
                                ('undefined' != typeof Symbol &&
                                  u[Symbol.iterator]) ||
                                u['@@iterator'];
                              if (t) return (t = t.call(u)).next.bind(t);
                              if (
                                Array.isArray(u) ||
                                (t = (function (u, e) {
                                  if (u) {
                                    if ('string' == typeof u) return $n(u, e);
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
                                          ? $n(u, e)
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
                            })(e);
                          !(t = D()).done;
                        ) {
                          var r = t.value;
                          if ('comment' !== r.type)
                            if ('decl' === r.type)
                              n[r.prop] =
                                r.value + (r.important ? ' !important' : '');
                            else if ('rule' === r.type)
                              n[r.selector] = u(r.nodes);
                            else {
                              if ('atrule' !== r.type || !r.nodes)
                                throw new Error('该规则无法保存为样式对象');
                              n[
                                '@' + r.name + (r.params ? ' ' + r.params : '')
                              ] = u(r.nodes);
                            }
                        }
                        return n;
                      })(e.nodes);
                    })(r);
                  } catch (u) {
                    return void s(
                      u instanceof Error ? u.message : 'CSS 格式错误',
                    );
                  }
                  (n(u), s(''));
                },
              },
              '应用 CSS',
            ),
          );
        }
        t(2565);
        var Gn = [
            { key: 'backgroundColor', label: '背景颜色', kind: 'color' },
            { key: 'shadowColor', label: '阴影颜色', kind: 'color' },
            { key: 'shadowBlur', label: '模糊半径', kind: 'number', min: 0 },
            { key: 'shadowOffsetX', label: '水平偏移', kind: 'number' },
            { key: 'shadowOffsetY', label: '垂直偏移', kind: 'number' },
          ],
          Zn = [
            { label: '无', value: 'none', initial: '' },
            { label: '纯色', value: 'color', initial: '#ffffff' },
            {
              label: '渐变',
              value: 'gradient',
              initial: 'linear-gradient(90deg, #ffffff, #000000)',
            },
            { label: '图片', value: 'image', initial: 'url("")' },
          ],
          Qn = [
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
        (Be({
          type: 'background-style',
          component: function (u) {
            var t,
              n = It(u),
              D = n.value,
              r = n.save,
              o = n.patch,
              l = u.targetJsonSchema,
              i = l.styleMode,
              s = l.readOnly;
            if ('chart' === i)
              return a.createElement(
                Tt,
                e()({}, u),
                a.createElement(Tn, {
                  fields: Gn,
                  value: D,
                  readOnly: s,
                  onEdit: o,
                }),
              );
            if ('custom-css' === i) {
              var c = Yn(D);
              return a.createElement(
                Tt,
                e()({}, u),
                a.createElement(Xn, {
                  key: c,
                  source: c,
                  readOnly: s,
                  onSave: r,
                }),
              );
            }
            var F =
                null !== (t = null == D ? void 0 : D.background) && void 0 !== t
                  ? t
                  : '',
              E = null == D ? void 0 : D.boxShadow,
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
            var A = /^url\("([^"\\]*)"\)$/.exec(F);
            return a.createElement(
              Tt,
              e()({}, u),
              a.createElement(
                'div',
                { className: 'je-background-panel' },
                a.createElement(
                  'div',
                  { className: 'je-background-row' },
                  a.createElement(De.Select, {
                    'aria-label': '背景类型',
                    disabled: s,
                    value: C,
                    options: Zn,
                    onChange: function (u) {
                      var e;
                      return d(
                        'background',
                        null ===
                          (e = Zn.find(function (e) {
                            return e.value === u;
                          })) || void 0 === e
                          ? void 0
                          : e.initial,
                      );
                    },
                  }),
                  ('none' === C || 'color' === C) &&
                    a.createElement(
                      'div',
                      { className: 'je-background-color' },
                      a.createElement(hn, {
                        label: '选择背景颜色',
                        disabled: s,
                        value: F,
                        onChange: function (u) {
                          return d('background', u);
                        },
                      }),
                      a.createElement(De.Input, {
                        'aria-label': '背景颜色',
                        placeholder: '输入颜色',
                        disabled: s,
                        value: F,
                        onChange: function (u) {
                          return d('background', u.target.value);
                        },
                      }),
                    ),
                  ('gradient' === C || 'image' === C) &&
                    a.createElement(De.Input, {
                      key: F,
                      disabled: s,
                      'aria-label': 'image' === C ? '背景图片' : '渐变',
                      placeholder:
                        'image' === C ? '输入图片 URL' : '输入 CSS 渐变',
                      defaultValue: 'image' === C && A ? A[1] : F,
                      onPressEnter: function (u) {
                        return u.currentTarget.blur();
                      },
                      onBlur: function (u) {
                        var e = u.target.value;
                        if ('gradient' === C) e !== F && d('background', e);
                        else {
                          var t,
                            n = e.trim();
                          n !==
                            (null !== (t = null == A ? void 0 : A[1]) &&
                            void 0 !== t
                              ? t
                              : F) &&
                            d(
                              'background',
                              !n || /^url\(/i.test(n)
                                ? n
                                : 'url(' + JSON.stringify(n) + ')',
                            );
                        }
                      },
                    }),
                ),
                a.createElement(
                  'div',
                  { className: 'je-shadow-row' },
                  a.createElement(
                    'span',
                    { className: 'je-shadow-preview', 'aria-hidden': 'true' },
                    E &&
                      'none' !== E &&
                      a.createElement('i', { style: { boxShadow: E } }),
                  ),
                  a.createElement(De.Select, {
                    'aria-label': '阴影',
                    disabled: s,
                    allowClear: !0,
                    placeholder: '无阴影',
                    value: E || void 0,
                    options: Qn,
                    onChange: function (u) {
                      return d('boxShadow', u);
                    },
                  }),
                ),
              ),
            );
          },
        }),
          require('@babel/runtime/helpers/readOnlyError'));
        var uD = require('lodash/cloneDeep'),
          eD = t.n(uD),
          tD = [
            {
              type: 'setValue',
              label: '更新组件数据',
              group: '组件',
              target: !0,
              fields: [
                {
                  name: 'value',
                  label: '组件数据',
                  type: 'value',
                  required: !0,
                },
              ],
              description: '把固定值或事件数据传给目标组件。',
            },
            {
              type: 'reload',
              label: '刷新组件',
              group: '组件',
              target: !0,
              params: !0,
              description: '使用指定参数重新加载目标组件的数据。',
            },
            {
              type: 'show',
              label: '显示组件',
              group: '组件',
              target: !0,
              description: '将目标组件切换为显示状态。',
            },
            {
              type: 'hidden',
              label: '隐藏组件',
              group: '组件',
              target: !0,
              description: '将目标组件切换为隐藏状态。',
            },
            {
              type: 'enabled',
              label: '启用组件',
              group: '组件',
              target: !0,
              description: '允许用户操作目标组件。',
            },
            {
              type: 'disabled',
              label: '禁用组件',
              group: '组件',
              target: !0,
              description: '禁止用户操作目标组件。',
            },
            {
              type: 'reset',
              label: '重置组件',
              group: '组件',
              target: !0,
              description: '恢复目标组件的初始数据。',
            },
            {
              type: 'submit',
              label: '提交表单',
              group: '组件',
              target: !0,
              description: '触发目标表单的提交操作。',
            },
          ],
          nD = new Set(
            tD.map(function (u) {
              return u.type;
            }),
          ),
          DD = [].concat(tD, [
            {
              type: 'url',
              label: '跳转链接',
              group: '页面',
              fields: [
                { name: 'url', label: '页面地址', required: !0, rows: 3 },
                {
                  name: 'blank',
                  label: '新窗口打开',
                  type: 'boolean',
                  default: !0,
                },
              ],
              paramsLabel: '页面参数',
              params: !0,
              description: '跳转至指定链接的页面。',
            },
            {
              type: 'refresh',
              label: '刷新页面',
              group: '页面',
              description: '请求宿主重新加载当前页面。',
            },
            {
              type: 'goBack',
              label: '后退页面',
              group: '页面',
              description: '请求宿主返回上一个页面。',
            },
            {
              type: 'dialog',
              label: '打开弹窗',
              group: '弹窗消息',
              target: !0,
              params: !0,
              description: '打开目标弹窗并传入参数。',
            },
            {
              type: 'closeDialog',
              label: '关闭弹窗',
              group: '弹窗消息',
              target: !0,
              description: '关闭指定的弹窗。',
            },
            {
              type: 'toast',
              label: '消息提醒',
              group: '弹窗消息',
              fields: [{ name: 'msg', label: '消息内容', required: !0 }],
              description: '展示一条提示消息。',
            },
            {
              type: 'ajax',
              label: '发送请求',
              group: '服务',
              fields: [{ name: 'api', label: '接口地址', required: !0 }],
              params: !0,
              description: '通过宿主提供的服务请求数据，可为结果设置输出变量。',
            },
            {
              type: 'broadcast',
              label: '广播事件',
              group: '其他',
              fields: [
                { name: 'eventName', label: '广播事件名', required: !0 },
              ],
              params: !0,
              description: '由宿主向订阅指定事件的组件发送参数。',
            },
          ]),
          rD = (function () {
            function u() {}
            return (
              (u.isValidName = function (u) {
                return (
                  'string' == typeof u &&
                  !!u.trim() &&
                  !['__proto__', 'constructor', 'prototype'].includes(u)
                );
              }),
              (u.validateArgument = function (u) {
                if (u && 'object' == typeof u)
                  for (var e = 0, t = Object.entries(u); e < t.length; e++) {
                    var n = t[e],
                      D = n[0],
                      r = n[1];
                    if (!this.isValidName(D)) throw Error('无效参数名：' + D);
                    this.validateArgument(r);
                  }
                else if ('string' == typeof u)
                  for (var a = 0; a < u.length;) {
                    var o = u.indexOf('${', a);
                    if (o < 0) return;
                    var l = u.indexOf('}', o + 2);
                    if (l < 0) throw Error('参数公式缺少右花括号');
                    (mu(u.slice(o + 2, l)), (a = l + 1));
                  }
              }),
              u
            );
          })();
        function aD(u, e) {
          var t =
            ('undefined' != typeof Symbol && u[Symbol.iterator]) ||
            u['@@iterator'];
          if (t) return (t = t.call(u)).next.bind(t);
          if (
            Array.isArray(u) ||
            (t = (function (u, e) {
              if (u) {
                if ('string' == typeof u) return oD(u, e);
                var t = {}.toString.call(u).slice(8, -1);
                return (
                  'Object' === t && u.constructor && (t = u.constructor.name),
                  'Map' === t || 'Set' === t
                    ? Array.from(u)
                    : 'Arguments' === t ||
                        /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                      ? oD(u, e)
                      : void 0
                );
              }
            })(u)) ||
            (e && u && 'number' == typeof u.length)
          ) {
            t && (u = t);
            var n = 0;
            return function () {
              return n >= u.length ? { done: !0 } : { done: !1, value: u[n++] };
            };
          }
          throw new TypeError(
            'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
          );
        }
        function oD(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, n = Array(e); t < e; t++) n[t] = u[t];
          return n;
        }
        var lD = (function () {
          function u(e) {
            var t;
            (void 0 === e && (e = {}),
              (this.events = void 0),
              (this.variables = void 0),
              (this.components = void 0),
              (this.actions = new Map()));
            var n = e,
              D = n.events,
              r = void 0 === D ? F.TypeDataList['event-action'].events : D,
              a = n.variables,
              o = void 0 === a ? [] : a;
            if (
              ((this.events = r),
              (this.variables = o),
              (this.components =
                null !== (t = e.components) && void 0 !== t ? t : []),
              !Array.isArray(r) || !Array.isArray(this.components))
            )
              throw Error('可用事件和目标组件须为数组');
            if (!Array.isArray(o)) throw Error('上下文变量须为数组');
            for (var l, i = new Set(), s = aD(r); !(l = s()).done;) {
              var c = l.value;
              if (
                !rD.isValidName(null == c ? void 0 : c.eventName) ||
                'string' != typeof c.eventLabel ||
                !c.eventLabel.trim()
              )
                throw Error('事件须包含 eventName 和 eventLabel');
              if (i.has(c.eventName)) throw Error('重复事件名：' + c.eventName);
              i.add(c.eventName);
            }
            var E = e.includeDefaultActions,
              C = void 0 === E || E;
            if ('boolean' != typeof C) throw Error('使用默认动作须为布尔值');
            (C && this.addActions(DD),
              this.addActions(Array.from(u.registered.values())),
              this.addActions(e.cmpActions),
              this.checkComponents());
          }
          u.register = function (e) {
            var t = eD()(e);
            u.checkAction(t);
            var n = t.type;
            if (u.templates.has(n) || u.registered.has(n))
              throw Error('动作已注册：' + n);
            return (
              (t.group = t.group || '自定义动作'),
              (0, E.runInAction)(function () {
                return u.registered.set(n, t);
              }),
              function () {
                return (0, E.runInAction)(function () {
                  u.registered.get(n) === t && u.registered.delete(n);
                });
              }
            );
          };
          var t = u.prototype;
          return (
            (t.addActions = function (t) {
              if ((void 0 === t && (t = []), !Array.isArray(t)))
                throw Error('可用动作须为数组');
              for (var n, D = new Set(), r = aD(t); !(n = r()).done;) {
                var a,
                  o = n.value,
                  l =
                    null !==
                      (a = this.actions.get(null == o ? void 0 : o.type)) &&
                    void 0 !== a
                      ? a
                      : u.templates.get(null == o ? void 0 : o.type),
                  i = e()({}, l, o);
                if ((u.checkAction(i), D.has(i.type)))
                  throw Error('重复动作名：' + i.type);
                (D.add(i.type), this.actions.set(i.type, i));
              }
            }),
            (u.checkAction = function (e) {
              if (
                !rD.isValidName(null == e ? void 0 : e.type) ||
                'string' != typeof e.label ||
                !e.label.trim()
              )
                throw Error('动作须包含 type 和 label');
              if (
                [e.group, e.description, e.paramsLabel].some(function (u) {
                  return void 0 !== u && 'string' != typeof u;
                }) ||
                [e.target, e.params].some(function (u) {
                  return void 0 !== u && 'boolean' != typeof u;
                })
              )
                throw Error('动作描述或开关格式错误：' + e.type);
              u.checkFields(e);
            }),
            (u.checkFields = function (u) {
              var e = u.fields,
                t = void 0 === e ? [] : e;
              if (!Array.isArray(t))
                throw Error('动作 fields 须为数组：' + u.type);
              for (var n, D = new Set(), r = aD(t); !(n = r()).done;) {
                var a = n.value;
                if (
                  !rD.isValidName(null == a ? void 0 : a.name) ||
                  'string' != typeof a.label ||
                  !a.label.trim()
                )
                  throw Error('动作参数须包含 name 和 label：' + u.type);
                if (D.has(a.name) || (u.params && 'params' === a.name))
                  throw Error('动作参数名冲突：' + a.name);
                D.add(a.name);
                var o = a.type,
                  l = void 0 === o ? 'text' : o,
                  i = a.required,
                  s = a.rows,
                  c = a.placeholder;
                if (
                  !['text', 'value', 'boolean'].includes(l) ||
                  (void 0 !== i && 'boolean' != typeof i) ||
                  (void 0 !== c && 'string' != typeof c) ||
                  (void 0 !== s && (!Number.isInteger(s) || s < 1 || s > 6)) ||
                  ('boolean' === l &&
                    void 0 !== a.default &&
                    'boolean' != typeof a.default)
                )
                  throw Error('动作参数配置无效：' + a.name);
              }
            }),
            (t.checkComponents = function () {
              for (
                var u, e = new Set(), t = aD(this.components);
                !(u = t()).done;
              ) {
                var n = u.value;
                if (
                  !rD.isValidName(null == n ? void 0 : n.id) ||
                  'string' != typeof n.label ||
                  !n.label.trim()
                )
                  throw Error('目标组件须包含 id 和 label');
                if (e.has(n.id)) throw Error('重复组件 ID：' + n.id);
                if ((e.add(n.id), void 0 !== n.actions)) {
                  if (!Array.isArray(n.actions))
                    throw Error('组件 actions 须为动作名数组');
                  for (var D, r = aD(n.actions); !(D = r()).done;) {
                    var a = D.value;
                    if (!rD.isValidName(a)) throw Error('组件的动作名无效');
                    var o = this.actions.get(a);
                    if (o && !o.target)
                      throw Error('组件动作与公共动作重名：' + a);
                  }
                }
              }
            }),
            (t.supports = function (e, t) {
              var n, D;
              return (
                !(!nD.has(t.type) && !u.registered.has(t.type)) ||
                null ===
                  (n =
                    null === (D = e.actions) || void 0 === D
                      ? void 0
                      : D.includes(t.type)) ||
                void 0 === n ||
                n
              );
            }),
            (t.groups = function (u) {
              for (
                var e,
                  t = new Map(),
                  n = u.trim().toLowerCase(),
                  D = aD(this.actions.values());
                !(e = D()).done;
              ) {
                var r = e.value,
                  a = r.group || '组件特性动作';
                [a, r.label, r.type].join(' ').toLowerCase().includes(n) &&
                  (t.has(a) || t.set(a, []), t.get(a).push(r));
              }
              return t;
            }),
            u
          );
        })();
        function iD(u, e) {
          var t =
            ('undefined' != typeof Symbol && u[Symbol.iterator]) ||
            u['@@iterator'];
          if (t) return (t = t.call(u)).next.bind(t);
          if (
            Array.isArray(u) ||
            (t = (function (u, e) {
              if (u) {
                if ('string' == typeof u) return sD(u, e);
                var t = {}.toString.call(u).slice(8, -1);
                return (
                  'Object' === t && u.constructor && (t = u.constructor.name),
                  'Map' === t || 'Set' === t
                    ? Array.from(u)
                    : 'Arguments' === t ||
                        /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                      ? sD(u, e)
                      : void 0
                );
              }
            })(u)) ||
            (e && u && 'number' == typeof u.length)
          ) {
            t && (u = t);
            var n = 0;
            return function () {
              return n >= u.length ? { done: !0 } : { done: !1, value: u[n++] };
            };
          }
          throw new TypeError(
            'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
          );
        }
        function sD(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, n = Array(e); t < e; t++) n[t] = u[t];
          return n;
        }
        ((lD.templates = new Map(
          DD.map(function (u) {
            return [u.type, u];
          }),
        )),
          (lD.registered = E.observable.map(void 0, { deep: !1 })));
        var cD = (function () {
          function u() {}
          return (
            (u.value = function (u) {
              return (
                void 0 === u && (u = ''),
                'string' == typeof u
                  ? { source: u, json: !1 }
                  : { source: JSON.stringify(u, null, 2), json: !0 }
              );
            }),
            (u.open = function (u, t) {
              for (
                var n,
                  D,
                  r,
                  a,
                  o,
                  l,
                  i,
                  s,
                  c,
                  F = this,
                  E =
                    null !== (n = null == t ? void 0 : t.args) && void 0 !== n
                      ? n
                      : {},
                  C = {},
                  d = iD(null !== (A = u.fields) && void 0 !== A ? A : []);
                !(c = d()).done;
              ) {
                var A,
                  p = c.value,
                  m = Object.prototype.hasOwnProperty.call(E, p.name)
                    ? E[p.name]
                    : p.default;
                C[p.name] = this.value('boolean' === p.type ? !0 === m : m);
              }
              var h =
                null !== (D = u.fields) && void 0 !== D && D.length
                  ? E.params
                  : E;
              return {
                componentId:
                  null !== (r = null == t ? void 0 : t.componentId) &&
                  void 0 !== r
                    ? r
                    : '',
                values: C,
                rows:
                  u.params && h && 'object' == typeof h
                    ? Object.entries(h).map(function (u) {
                        var t = u[0],
                          n = u[1];
                        return e()({ name: t }, F.value(n));
                      })
                    : [],
                expression: String(
                  null !== (a = null == t ? void 0 : t.expression) &&
                    void 0 !== a
                    ? a
                    : '',
                ),
                outputVar:
                  null !== (o = null == t ? void 0 : t.outputVar) &&
                  void 0 !== o
                    ? o
                    : '',
                stopPropagation: String(
                  null !== (l = null == t ? void 0 : t.stopPropagation) &&
                    void 0 !== l
                    ? l
                    : '',
                ),
                preventDefault: String(
                  null !== (i = null == t ? void 0 : t.preventDefault) &&
                    void 0 !== i
                    ? i
                    : '',
                ),
                ignoreError:
                  null !== (s = null == t ? void 0 : t.ignoreError) &&
                  void 0 !== s &&
                  s,
              };
            }),
            (u.parse = function (u, e) {
              var t = u.source;
              if (u.json)
                try {
                  t = JSON.parse(u.source);
                } catch (u) {
                  throw Error(e + ' 需要有效的 JSON');
                }
              return (rD.validateArgument(t), t);
            }),
            (u.argumentsFor = function (u, t, n) {
              for (
                var D,
                  r,
                  a = null !== (D = t.fields) && void 0 !== D ? D : [],
                  o =
                    t.params && !a.length
                      ? {}
                      : e()({}, null == n ? void 0 : n.args),
                  l = iD(a);
                !(r = l()).done;
              ) {
                var i = r.value,
                  s = u.values[i.name];
                if (s.source.trim()) o[i.name] = this.parse(s, i.label);
                else {
                  if (i.required) throw Error('请填写' + i.label);
                  delete o[i.name];
                }
              }
              if (t.params) {
                for (
                  var c, F = a.length ? {} : o, E = iD(u.rows);
                  !(c = E()).done;
                ) {
                  var C = c.value,
                    d = C.name.trim();
                  if (!rD.isValidName(d)) throw Error('请填写有效参数名');
                  if (Object.prototype.hasOwnProperty.call(F, d))
                    throw Error('参数名重复：' + d);
                  F[d] = this.parse(C, d);
                }
                a.length && (u.rows.length ? (o.params = F) : delete o.params);
              }
              return o;
            }),
            (u.submit = function (u, t, n, D) {
              var r =
                  (null == D ? void 0 : D.actionType) === t.type ? D : void 0,
                a = e()({}, r, { actionType: t.type });
              if (t.target) {
                var o = u.componentId.trim();
                if (!o) throw Error('请选择或填写目标组件');
                if (
                  n.components.length &&
                  !n.components.some(function (u) {
                    return u.id === o && n.supports(u, t);
                  })
                )
                  throw Error('目标组件不存在或不支持当前动作');
                a.componentId = o;
              } else delete a.componentId;
              var l = this.argumentsFor(u, t, r);
              Object.keys(l).length ? (a.args = l) : delete a.args;
              var i = u.outputVar.trim();
              if (
                i &&
                (!rD.isValidName(i) ||
                  !/^(?:[\$A-Z_a-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0558\u0559\u0560-\u0588\u058B\u058C\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u208F-\u209F\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309B-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DD\uA7E2\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB6C\uAB6D\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBF]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDED9-\uDEEE\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDF0A\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDB0-\uDDDB\uDDF1\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6F\uDC75-\uDD43\uDD50-\uDE86]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C\uD8B4-\uD8BE][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2-\uDFF6]|\uD823[\uDC00-\uDCDA\uDCFF-\uDD20\uDD80-\uDDF2\uDE00-\uDFFF]|\uD824[\uDC00-\uDD91\uDDA0-\uDDD2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD28\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD68\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA6\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF81\uDF90-\uDF96\uDFCD-\uDFFF]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1E\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]|\uD8BF[\uDC00-\uDC3F])(?:[\$0-9A-Z_a-z\xAA\xB5\xB7\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0300-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u0483-\u0487\u048A-\u052F\u0531-\u0556\u0558\u0559\u0560-\u0588\u058B\u058C\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7-\u05C9\u05D0-\u05EA\u05EF-\u05F2\u0610-\u061A\u0620-\u0669\u066E-\u06D3\u06D5-\u06DC\u06DF-\u06E8\u06EA-\u06FC\u06FF\u0710-\u074A\u074D-\u07B1\u07C0-\u07F5\u07FA\u07FD\u0800-\u082D\u0840-\u085B\u0860-\u086A\u0870-\u0887\u0889-\u088F\u0897-\u08E1\u08E3-\u0963\u0966-\u096F\u0971-\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BC-\u09C4\u09C7\u09C8\u09CB-\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E3\u09E6-\u09F1\u09FC\u09FE\u0A01-\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A59-\u0A5C\u0A5E\u0A66-\u0A75\u0A81-\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABC-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AD0\u0AE0-\u0AE3\u0AE6-\u0AEF\u0AF9-\u0AFF\u0B01-\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3C-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B53-\u0B57\u0B5C\u0B5D\u0B5F-\u0B63\u0B66-\u0B6F\u0B71\u0B82\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD0\u0BD7\u0BE6-\u0BEF\u0C00-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3C-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C58-\u0C5A\u0C5C\u0C5D\u0C60-\u0C63\u0C66-\u0C6F\u0C80-\u0C83\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBC-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CDC-\u0CDE\u0CE0-\u0CE3\u0CE6-\u0CEF\u0CF1-\u0CF3\u0D00-\u0D0C\u0D0E-\u0D10\u0D12-\u0D44\u0D46-\u0D48\u0D4A-\u0D4E\u0D54-\u0D57\u0D5F-\u0D63\u0D66-\u0D6F\u0D7A-\u0D7F\u0D81-\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E01-\u0E3A\u0E40-\u0E4E\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECE\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F18\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E-\u0F47\u0F49-\u0F6C\u0F71-\u0F84\u0F86-\u0F97\u0F99-\u0FBC\u0FC6\u1000-\u1049\u1050-\u109D\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u135D-\u135F\u1369-\u1371\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1715\u171F-\u1734\u1740-\u1753\u1760-\u176C\u176E-\u1770\u1772\u1773\u1780-\u17D3\u17D7\u17DC\u17DD\u17E0-\u17E9\u180B-\u180D\u180F-\u1819\u1820-\u1878\u1880-\u18AA\u18B0-\u18F5\u1900-\u191E\u1920-\u192B\u1930-\u193B\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A1B\u1A20-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AA7\u1AB0-\u1ABD\u1ABF-\u1AF0\u1B00-\u1B4C\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1BF3\u1C00-\u1C37\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CD0-\u1CD2\u1CD4-\u1CFA\u1D00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u200C\u200D\u203F\u2040\u2054\u2071\u207F\u208F-\u209F\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D7F-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2DE0-\u2DFF\u3005-\u3007\u3021-\u302F\u3031-\u3035\u3038-\u303C\u3041-\u3096\u3099-\u309F\u30A1-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66F\uA674-\uA67D\uA67F-\uA6F1\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DD\uA7E2\uA7F1-\uA827\uA82C\uA840-\uA873\uA880-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F7\uA8FB\uA8FD-\uA92D\uA930-\uA953\uA960-\uA97C\uA980-\uA9C0\uA9CF-\uA9D9\uA9E0-\uA9FE\uAA00-\uAA36\uAA40-\uAA4D\uAA50-\uAA59\uAA60-\uAA76\uAA7A-\uAAC2\uAADB-\uAADD\uAAE0-\uAAEF\uAAF2-\uAAF6\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB6C\uAB6D\uAB70-\uABEA\uABEC\uABED\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE00-\uFE0F\uFE20-\uFE2F\uFE33\uFE34\uFE4D-\uFE4F\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF3F\uFF41-\uFF5A\uFF65-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDDFD\uDE80-\uDE9C\uDEA0-\uDED0\uDEE0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF7A\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBF]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00-\uDE03\uDE05\uDE06\uDE0C-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE38-\uDE3A\uDE3F\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE6\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD27\uDD30-\uDD39\uDD40-\uDD65\uDD69-\uDD6D\uDD6F-\uDD85\uDE80-\uDEA9\uDEAB\uDEAC\uDEB0\uDEB1\uDEC2-\uDEC7\uDECB-\uDECF\uDED9-\uDEEE\uDEF0-\uDF1C\uDF27\uDF30-\uDF50\uDF70-\uDF85\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC00-\uDC46\uDC66-\uDC75\uDC7F-\uDCBA\uDCC2\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD00-\uDD34\uDD36-\uDD3F\uDD44-\uDD47\uDD50-\uDD73\uDD76\uDD80-\uDDC4\uDDC9-\uDDCC\uDDCE-\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE37\uDE3E-\uDE41\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEEA\uDEF0-\uDEF9\uDF00-\uDF03\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3B-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF50\uDF57\uDF5D-\uDF63\uDF66-\uDF6C\uDF70-\uDF74\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7-\uDFC0\uDFC2\uDFC5\uDFC7-\uDFCA\uDFCC-\uDFD3\uDFE1\uDFE2]|\uD805[\uDC00-\uDC4A\uDC50-\uDC59\uDC5E-\uDC61\uDC80-\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDB5\uDDB8-\uDDC0\uDDD8-\uDDDD\uDE00-\uDE40\uDE44\uDE50-\uDE59\uDE80-\uDEB8\uDEC0-\uDEC9\uDED0-\uDEE3\uDF00-\uDF1A\uDF1D-\uDF2B\uDF30-\uDF39\uDF40-\uDF46]|\uD806[\uDC00-\uDC3A\uDCA0-\uDCE9\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD35\uDD37\uDD38\uDD3B-\uDD43\uDD50-\uDD59\uDDA0-\uDDA7\uDDAA-\uDDD7\uDDDA-\uDDE1\uDDE3\uDDE4\uDE00-\uDE3E\uDE47\uDE50-\uDE99\uDE9D\uDEB0-\uDEF8\uDF0A\uDF60-\uDF67\uDFC0-\uDFE0\uDFF0-\uDFF9]|\uD807[\uDC00-\uDC08\uDC0A-\uDC36\uDC38-\uDC40\uDC50-\uDC59\uDC72-\uDC8F\uDC92-\uDCA7\uDCA9-\uDCB6\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD47\uDD50-\uDD59\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD8E\uDD90\uDD91\uDD93-\uDD98\uDDA0-\uDDA9\uDDB0-\uDDDB\uDDE0-\uDDE9\uDDF0\uDDF1\uDEE0-\uDEF6\uDF00-\uDF10\uDF12-\uDF3A\uDF3E-\uDF42\uDF50-\uDF5A\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6F\uDC75-\uDD43\uDD50-\uDE86]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C\uD8B4-\uD8BE][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC40-\uDC55\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD39]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDE70-\uDEBE\uDEC0-\uDEC9\uDED0-\uDEED\uDEF0-\uDEF4\uDF00-\uDF36\uDF40-\uDF43\uDF50-\uDF59\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDD70-\uDD79\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF4F-\uDF87\uDF8F-\uDF9F\uDFE0\uDFE1\uDFE3\uDFE4\uDFF0-\uDFF6]|\uD823[\uDC00-\uDCDA\uDCFF-\uDD20\uDD80-\uDDF2\uDE00-\uDFFF]|\uD824[\uDC00-\uDD91\uDDA0-\uDDD2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD28\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD68\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99\uDC9D\uDC9E]|\uD833[\uDCF0-\uDCF9\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD27\uDD28\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44\uDE50-\uDE52\uDE5B\uDE5C\uDE5F\uDE80\uDE81]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA6\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD837[\uDF00-\uDF81\uDF90-\uDF96\uDFCD-\uDFFF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC30-\uDC6D\uDC8F\uDD00-\uDD2C\uDD30-\uDD3D\uDD40-\uDD49\uDD4E\uDE90-\uDEAE\uDEC0-\uDEF9]|\uD839[\uDCD0-\uDCF9\uDDD0-\uDDFA\uDEC0-\uDEDE\uDEE0-\uDEF5\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDCD0-\uDCD6\uDD00-\uDD4B\uDD50-\uDD59]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD83E[\uDFF0-\uDFF9]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1E\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]|\uD8BF[\uDC00-\uDC3F]|\uDB40[\uDD00-\uDDEF])*$/.test(
                    i,
                  ))
              )
                throw Error('输出变量名须为可用标识符');
              i ? (a.outputVar = i) : delete a.outputVar;
              for (
                var s = 0,
                  c = ['expression', 'stopPropagation', 'preventDefault'];
                s < c.length;
                s++
              ) {
                var F = c[s],
                  E = u[F].trim();
                E
                  ? (mu(E),
                    (a[F] = 'true' === E || 'false' === E ? 'true' === E : E))
                  : delete a[F];
              }
              return ((a.ignoreError = u.ignoreError), a);
            }),
            u
          );
        })();
        function FD(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, n = Array(e); t < e; t++) n[t] = u[t];
          return n;
        }
        var ED = (function (u) {
            function e() {
              for (
                var e, t = arguments.length, n = new Array(t), D = 0;
                D < t;
                D++
              )
                n[D] = arguments[D];
              return (
                ((e = u.call.apply(u, [this].concat(n)) || this).state = {}),
                (e.input = a.createRef()),
                (e.openFormula = function () {
                  var u,
                    t,
                    n,
                    D = e.props,
                    r = D.formula,
                    a = D.value.source;
                  if (r)
                    e.setState({
                      editing: { initial: a, start: 0, end: a.length },
                    });
                  else {
                    for (
                      var o,
                        l =
                          null === (u = e.input.current) ||
                          void 0 === u ||
                          null === (u = u.resizableTextArea) ||
                          void 0 === u
                            ? void 0
                            : u.textArea,
                        i =
                          null !==
                            (t = null == l ? void 0 : l.selectionStart) &&
                          void 0 !== t
                            ? t
                            : a.length,
                        s =
                          null !== (n = null == l ? void 0 : l.selectionEnd) &&
                          void 0 !== n
                            ? n
                            : i,
                        c = (function (u, e) {
                          var t =
                            ('undefined' != typeof Symbol &&
                              u[Symbol.iterator]) ||
                            u['@@iterator'];
                          if (t) return (t = t.call(u)).next.bind(t);
                          if (
                            Array.isArray(u) ||
                            (t = (function (u, e) {
                              if (u) {
                                if ('string' == typeof u) return FD(u, e);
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
                                      ? FD(u, e)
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
                        })(a.matchAll(/\$\{([^{}]+)\}/g));
                      !(o = c()).done;
                    ) {
                      var F = o.value,
                        E = F.index,
                        C = E + F[0].length;
                      if (E <= i && s <= C)
                        return void e.setState({
                          editing: { initial: F[1], start: E, end: C },
                        });
                    }
                    e.setState({ editing: { initial: '', start: i, end: s } });
                  }
                }),
                (e.saveFormula = function (u) {
                  var t = e.state.editing,
                    n = e.props,
                    D = n.formula,
                    r = n.onChange,
                    a = n.value.source;
                  if (t) {
                    var o = t.initial,
                      l = t.start,
                      i = t.end;
                    if (u || o) {
                      var s = D || !u ? u : '${' + u + '}';
                      r(cD.value(a.slice(0, l) + s + a.slice(i)));
                    }
                    e.setState({ editing: void 0 });
                  }
                }),
                e
              );
            }
            return (
              r()(e, u),
              (e.prototype.render = function () {
                var u = this,
                  e = this.props,
                  t = e.label,
                  n = e.value,
                  D = n.source,
                  r = n.json,
                  o = e.onChange,
                  l = e.variables,
                  i = e.eventName,
                  s = e.typed,
                  c = e.placeholder,
                  F = e.rows,
                  E = this.state.editing;
                return a.createElement(
                  'div',
                  { className: 'je-action-input' },
                  s &&
                    a.createElement(De.Select, {
                      'aria-label': t + '格式',
                      value: r ? 'json' : 'text',
                      options: [
                        { value: 'text', label: '文本' },
                        { value: 'json', label: 'JSON' },
                      ],
                      onChange: function (u) {
                        return o({ source: D, json: 'json' === u });
                      },
                    }),
                  a.createElement(De.Input.TextArea, {
                    ref: this.input,
                    autoSize: { minRows: null != F ? F : 1, maxRows: 6 },
                    'aria-label': t,
                    value: D,
                    placeholder: r
                      ? '请输入 JSON'
                      : null != c
                        ? c
                        : '请输入或选择公式',
                    onChange: function (u) {
                      return o({ source: u.target.value, json: r });
                    },
                  }),
                  !r &&
                    a.createElement(De.Button, {
                      'aria-label': t + '公式',
                      title: '编辑公式',
                      icon: a.createElement(Fe.FunctionOutlined, null),
                      onClick: this.openFormula,
                    }),
                  E &&
                    a.createElement(Sn, {
                      initial: E.initial,
                      rows: l,
                      getContext: function () {
                        return {
                          text: JSON.stringify(
                            { event: { type: i, data: {} } },
                            null,
                            2,
                          ),
                          sources: { event: '事件上下文' },
                        };
                      },
                      onSave: this.saveFormula,
                      onCancel: function () {
                        return u.setState({ editing: void 0 });
                      },
                    }),
                );
              }),
              e
            );
          })(a.PureComponent),
          CD = (function (u) {
            function t(e) {
              var t, n, D;
              (D = u.call(this, e) || this).confirm = function () {
                var u,
                  e = D.state,
                  t = e.draft,
                  n = e.option,
                  r = D.props,
                  a = r.catalog,
                  o = r.initial,
                  l = r.onSave;
                try {
                  u = cD.submit(t, n, a, o);
                } catch (u) {
                  return void D.setState({ error: u.message });
                }
                l(u);
              };
              var r = e.catalog,
                a = e.initial,
                o =
                  null !==
                    (t = r.actions.get(
                      null !== (n = null == a ? void 0 : a.actionType) &&
                        void 0 !== n
                        ? n
                        : '',
                    )) && void 0 !== t
                    ? t
                    : Array.from(r.actions.values())[0];
              return (
                (D.state = {
                  search: '',
                  option: o,
                  draft: cD.open(o, a),
                  error: '',
                }),
                D
              );
            }
            r()(t, u);
            var n = t.prototype;
            return (
              (n.selectAction = function (u) {
                if (u.type !== this.state.option.type) {
                  var e = this.props.initial,
                    t = cD.open(
                      u,
                      (null == e ? void 0 : e.actionType) === u.type
                        ? e
                        : void 0,
                    );
                  this.setState({ option: u, draft: t, error: '' });
                }
              }),
              (n.variables = function () {
                var u = this.props,
                  e = u.catalog,
                  t = u.event,
                  n = u.previous;
                return xn(
                  [
                    { label: '事件名称', value: 'event.type' },
                    {
                      label: '事件数据',
                      value: 'event.data',
                      children: null == t ? void 0 : t.variables,
                    },
                  ].concat(
                    e.variables.slice(),
                    n
                      .filter(function (u) {
                        return u.outputVar;
                      })
                      .map(function (u) {
                        return {
                          label: u.outputVar,
                          value: 'event.data.' + u.outputVar,
                          tag: '动作结果',
                        };
                      }),
                  ),
                );
              }),
              (n.edit = function (u) {
                this.setState(function (t) {
                  var n = t.draft;
                  return { draft: e()({}, n, u), error: '' };
                });
              }),
              (n.editValue = function (u, t) {
                var n;
                this.edit({
                  values: e()(
                    {},
                    this.state.draft.values,
                    ((n = {}), (n[u] = t), n),
                  ),
                });
              }),
              (n.editRow = function (u, t) {
                this.edit({
                  rows: this.state.draft.rows.map(function (n, D) {
                    return D === u ? e()({}, n, t) : n;
                  }),
                });
              }),
              (n.renderTarget = function () {
                var u = this,
                  e = this.props.catalog,
                  t = this.state,
                  n = t.draft,
                  D = t.option;
                if (!D.target) return null;
                var r = e.components.filter(function (u) {
                  return e.supports(u, D);
                });
                return a.createElement(
                  'div',
                  { className: 'je-action-line' },
                  a.createElement(
                    'span',
                    { className: 'is-required' },
                    '目标组件',
                  ),
                  e.components.length
                    ? a.createElement(De.Select, {
                        showSearch: !0,
                        optionFilterProp: 'label',
                        'aria-label': '目标组件',
                        value: n.componentId || void 0,
                        placeholder: '请选择目标组件',
                        notFoundContent: '没有支持此动作的组件',
                        options: r.map(function (u) {
                          return { value: u.id, label: u.label + ' · ' + u.id };
                        }),
                        onChange: function (e) {
                          return u.edit({ componentId: e });
                        },
                      })
                    : a.createElement(De.Input, {
                        'aria-label': '目标组件',
                        placeholder: '请输入业务组件 ID',
                        value: n.componentId,
                        onChange: function (e) {
                          return u.edit({ componentId: e.target.value });
                        },
                      }),
                );
              }),
              (n.renderFields = function (u) {
                var e,
                  t = this,
                  n = this.state,
                  D = n.option,
                  r = n.draft;
                return null === (e = D.fields) || void 0 === e
                  ? void 0
                  : e.map(function (e) {
                      var n = e.name,
                        D = e.label,
                        o = e.type,
                        l = e.rows,
                        i = e.placeholder,
                        s = e.required,
                        c = r.values[n];
                      return a.createElement(
                        'div',
                        { key: n, className: 'je-action-line' },
                        a.createElement(
                          'span',
                          { className: s ? 'is-required' : void 0 },
                          D,
                        ),
                        'boolean' === o
                          ? a.createElement(De.Switch, {
                              'aria-label': D,
                              checked: 'true' === c.source,
                              onChange: function (u) {
                                return t.editValue(n, cD.value(u));
                              },
                            })
                          : a.createElement(ED, {
                              label: D,
                              typed: 'value' === o,
                              value: c,
                              rows: l,
                              placeholder: i,
                              variables: u,
                              eventName: t.props.eventName,
                              onChange: function (u) {
                                return t.editValue(n, u);
                              },
                            }),
                      );
                    });
              }),
              (n.renderParams = function (u) {
                var t,
                  n = this,
                  D = this.state,
                  r = D.draft,
                  o = D.option;
                return o.params
                  ? a.createElement(
                      'div',
                      { className: 'je-action-line' },
                      a.createElement(
                        'span',
                        null,
                        null !== (t = o.paramsLabel) && void 0 !== t
                          ? t
                          : '动作参数',
                      ),
                      a.createElement(
                        'div',
                        null,
                        r.rows.map(function (e, t) {
                          return a.createElement(
                            'div',
                            { className: 'je-action-row', key: t },
                            a.createElement(De.Input, {
                              'aria-label': '参数名',
                              placeholder: '参数名',
                              value: e.name,
                              onChange: function (u) {
                                return n.editRow(t, { name: u.target.value });
                              },
                            }),
                            a.createElement(ED, {
                              variables: u,
                              eventName: n.props.eventName,
                              typed: !0,
                              label: '参数值',
                              value: e,
                              onChange: function (u) {
                                return n.editRow(t, u);
                              },
                            }),
                            a.createElement(De.Button, {
                              type: 'text',
                              'aria-label': '删除参数',
                              icon: a.createElement(Fe.DeleteOutlined, null),
                              onClick: function () {
                                return n.edit({
                                  rows: r.rows.filter(function (u, e) {
                                    return e !== t;
                                  }),
                                });
                              },
                            }),
                          );
                        }),
                        a.createElement(
                          De.Button,
                          {
                            icon: a.createElement(Fe.PlusOutlined, null),
                            onClick: function () {
                              return n.edit({
                                rows: [].concat(r.rows.slice(), [
                                  e()({ name: '' }, cD.value()),
                                ]),
                              });
                            },
                          },
                          '新增参数',
                        ),
                      ),
                    )
                  : null;
              }),
              (n.render = function () {
                var u,
                  e = this,
                  t = this.props,
                  n = t.catalog,
                  D = t.eventName,
                  r = t.onCancel,
                  o = this.state,
                  l = o.search,
                  i = o.draft,
                  s = o.option,
                  c = o.error,
                  F = n.groups(l),
                  E = this.variables();
                return a.createElement(
                  De.Modal,
                  {
                    open: !0,
                    centered: !0,
                    title: '动作配置',
                    width: 850,
                    okText: '确认',
                    cancelText: '取消',
                    className: 'je-action-modal',
                    onCancel: r,
                    onOk: this.confirm,
                  },
                  a.createElement(
                    'div',
                    { className: 'je-action-dialog' },
                    a.createElement(
                      'aside',
                      null,
                      a.createElement('h3', null, '执行动作'),
                      a.createElement(De.Input, {
                        'aria-label': '搜索执行动作',
                        placeholder: '搜索动作',
                        suffix: a.createElement(Fe.SearchOutlined, null),
                        allowClear: !0,
                        value: l,
                        onChange: function (u) {
                          return e.setState({ search: u.target.value });
                        },
                      }),
                      a.createElement(
                        'div',
                        { className: 'je-action-groups' },
                        Array.from(F, function (u) {
                          var t = u[0],
                            n = u[1];
                          return a.createElement(
                            'details',
                            { key: t + Boolean(l), open: !0 },
                            a.createElement('summary', null, t),
                            n.map(function (u) {
                              return a.createElement(
                                'button',
                                {
                                  type: 'button',
                                  key: u.type,
                                  'aria-pressed': s.type === u.type,
                                  onClick: function () {
                                    return e.selectAction(u);
                                  },
                                },
                                u.label,
                                s.type === u.type &&
                                  a.createElement(Fe.CheckOutlined, null),
                              );
                            }),
                          );
                        }),
                        !F.size && a.createElement('p', null, '没有匹配的动作'),
                      ),
                    ),
                    a.createElement(
                      'section',
                      { key: s.type },
                      a.createElement('h3', null, '动作说明'),
                      a.createElement('p', null, s.description || s.label),
                      a.createElement('h3', null, '基础设置'),
                      this.renderTarget(),
                      this.renderFields(E),
                      this.renderParams(E),
                      !(null !== (u = s.fields) && void 0 !== u && u.length) &&
                        !s.target &&
                        !s.params &&
                        a.createElement('p', null, '此动作无需参数'),
                      a.createElement('h3', null, '高级设置'),
                      a.createElement(
                        'div',
                        { className: 'je-action-line' },
                        a.createElement('span', null, '输出变量'),
                        a.createElement(De.Input, {
                          'aria-label': '输出变量',
                          value: i.outputVar,
                          placeholder: '后续动作可用 event.data.变量名 读取',
                          onChange: function (u) {
                            return e.edit({ outputVar: u.target.value });
                          },
                        }),
                      ),
                      ['expression', 'stopPropagation', 'preventDefault'].map(
                        function (u) {
                          var t = {
                            expression: '执行条件',
                            stopPropagation: '阻断条件',
                            preventDefault: '阻止默认行为',
                          }[u];
                          return a.createElement(
                            'div',
                            { className: 'je-action-line', key: u },
                            a.createElement('span', null, t),
                            a.createElement(ED, {
                              variables: E,
                              eventName: D,
                              formula: !0,
                              label: t,
                              value: cD.value(i[u]),
                              placeholder:
                                'expression' === u
                                  ? '留空时总是执行'
                                  : '输入 true 或条件公式，留空时不阻止',
                              onChange: function (t) {
                                var n;
                                return e.edit((((n = {})[u] = t.source), n));
                              },
                            }),
                          );
                        },
                      ),
                      a.createElement(
                        'div',
                        { className: 'je-action-line' },
                        a.createElement('span', null, '忽略错误'),
                        a.createElement(De.Switch, {
                          'aria-label': '忽略错误',
                          checked: i.ignoreError,
                          onChange: function (u) {
                            return e.edit({ ignoreError: u });
                          },
                        }),
                      ),
                    ),
                  ),
                  c &&
                    a.createElement(
                      'div',
                      { className: 'je-event-error', role: 'alert' },
                      c,
                    ),
                );
              }),
              t
            );
          })(a.PureComponent),
          dD = (function (u) {
            function t() {
              for (
                var t,
                  n,
                  D,
                  r,
                  a,
                  o,
                  l,
                  i = arguments.length,
                  s = new Array(i),
                  c = 0;
                c < i;
                c++
              )
                s[c] = arguments[c];
              return (
                ((l = u.call.apply(u, [this].concat(s)) || this).state = {
                  debounce: !!l.props.rule.debounce,
                  wait:
                    null !==
                      (t =
                        null === (n = l.props.rule.debounce) || void 0 === n
                          ? void 0
                          : n.wait) && void 0 !== t
                      ? t
                      : 300,
                  tracking: !!l.props.rule.track,
                  id:
                    null !==
                      (D =
                        null === (r = l.props.rule.track) || void 0 === r
                          ? void 0
                          : r.id) && void 0 !== D
                      ? D
                      : '',
                  name:
                    null !==
                      (a =
                        null === (o = l.props.rule.track) || void 0 === o
                          ? void 0
                          : o.name) && void 0 !== a
                      ? a
                      : '',
                  error: '',
                }),
                (l.confirm = function () {
                  var u = l.state,
                    t = u.debounce,
                    n = u.wait,
                    D = u.tracking,
                    r = u.id,
                    a = u.name,
                    o = l.props,
                    i = o.rule,
                    s = o.onSave;
                  if (D && (!r.trim() || !a.trim()))
                    return l.setState({ error: '请填写埋点 ID 和名称' });
                  var c = e()({}, i);
                  if (t) {
                    if (null === n || !Number.isInteger(n) || n < 0 || n > 1e4)
                      return l.setState({
                        error: '防抖时间须为 0 到 10000 之间的整数',
                      });
                    c.debounce = { wait: n };
                  } else delete c.debounce;
                  (D
                    ? (c.track = { id: r.trim(), name: a.trim() })
                    : delete c.track,
                    s(c));
                }),
                l
              );
            }
            return (
              r()(t, u),
              (t.prototype.render = function () {
                var u = this,
                  e = this.props,
                  t = e.label,
                  n = e.onCancel,
                  D = this.state,
                  r = D.debounce,
                  o = D.wait,
                  l = D.tracking,
                  i = D.id,
                  s = D.name,
                  c = D.error;
                return a.createElement(
                  De.Modal,
                  {
                    open: !0,
                    centered: !0,
                    title: t + ' · 事件设置',
                    okText: '确认',
                    cancelText: '取消',
                    onOk: this.confirm,
                    onCancel: n,
                  },
                  a.createElement(
                    'div',
                    { className: 'je-action-line' },
                    a.createElement('span', null, '事件防抖'),
                    a.createElement(De.Switch, {
                      'aria-label': '事件防抖',
                      checked: r,
                      onChange: function (e) {
                        return u.setState({ debounce: e, error: '' });
                      },
                    }),
                  ),
                  r &&
                    a.createElement(
                      'div',
                      { className: 'je-action-line' },
                      a.createElement('span', null, '等待时间'),
                      a.createElement(
                        'div',
                        null,
                        a.createElement(De.InputNumber, {
                          'aria-label': '等待时间',
                          min: 0,
                          max: 1e4,
                          addonAfter: 'ms',
                          value: o,
                          onChange: function (e) {
                            return u.setState({ wait: e, error: '' });
                          },
                        }),
                        a.createElement(
                          'p',
                          null,
                          '等待时间为 0 到 10000 之间的整数，单位为毫秒。',
                        ),
                      ),
                    ),
                  a.createElement(
                    'div',
                    { className: 'je-action-line' },
                    a.createElement('span', null, '事件埋点'),
                    a.createElement(De.Switch, {
                      'aria-label': '事件埋点',
                      checked: l,
                      onChange: function (e) {
                        return u.setState({ tracking: e, error: '' });
                      },
                    }),
                  ),
                  l &&
                    a.createElement(
                      a.Fragment,
                      null,
                      a.createElement(
                        'div',
                        { className: 'je-action-line' },
                        a.createElement('span', null, '埋点 ID'),
                        a.createElement(De.Input, {
                          'aria-label': '埋点 ID',
                          value: i,
                          onChange: function (e) {
                            return u.setState({
                              id: e.target.value,
                              error: '',
                            });
                          },
                        }),
                      ),
                      a.createElement(
                        'div',
                        { className: 'je-action-line' },
                        a.createElement('span', null, '埋点名称'),
                        a.createElement(De.Input, {
                          'aria-label': '埋点名称',
                          value: s,
                          onChange: function (e) {
                            return u.setState({
                              name: e.target.value,
                              error: '',
                            });
                          },
                        }),
                      ),
                    ),
                  c &&
                    a.createElement(
                      'div',
                      { role: 'alert', className: 'je-event-error' },
                      c,
                    ),
                );
              }),
              t
            );
          })(a.PureComponent),
          AD = (function (u) {
            function t() {
              for (
                var t, n = arguments.length, D = new Array(n), r = 0;
                r < n;
                r++
              )
                D[r] = arguments[r];
              return (
                ((t = u.call.apply(u, [this].concat(D)) || this).state = {
                  collapsed: !1,
                }),
                (t.drag = void 0),
                (t.close = function () {
                  return t.setState({ dialog: void 0 });
                }),
                (t.renderAction = function (u, n) {
                  var D,
                    r,
                    o,
                    l = t.props,
                    i = l.catalog,
                    s = l.rule,
                    c = l.onChange,
                    F = s.actions,
                    E = i.actions.get(u.actionType),
                    C = i.components.find(function (e) {
                      return e.id === u.componentId;
                    }),
                    d =
                      null == E ||
                      null === (D = E.fields) ||
                      void 0 === D ||
                      null === (D = D[0]) ||
                      void 0 === D
                        ? void 0
                        : D.name,
                    A =
                      (null == C ? void 0 : C.label) ||
                      u.componentId ||
                      (d &&
                        (null === (r = u.args) || void 0 === r
                          ? void 0
                          : r[d])),
                    p =
                      null !== (o = null == E ? void 0 : E.label) &&
                      void 0 !== o
                        ? o
                        : u.actionType;
                  return a.createElement(
                    'div',
                    {
                      className: 'je-event-action',
                      key: n,
                      onDragOver: function (u) {
                        null != t.drag && u.preventDefault();
                      },
                      onDrop: function (u) {
                        (u.preventDefault(),
                          t.move(t.drag, n),
                          (t.drag = void 0));
                      },
                    },
                    a.createElement(
                      'span',
                      {
                        className: 'je-event-grip',
                        draggable: !0,
                        title: '拖动排序',
                        onDragStart: function (u) {
                          ((t.drag = n),
                            u.dataTransfer.setData('text/plain', String(n)),
                            (u.dataTransfer.effectAllowed = 'move'));
                        },
                        onDragEnd: function () {
                          t.drag = void 0;
                        },
                      },
                      a.createElement(Fe.HolderOutlined, null),
                    ),
                    a.createElement(
                      'button',
                      {
                        type: 'button',
                        disabled: !E,
                        className: 'je-event-summary',
                        title: E ? p : '动作未登记，保留原配置',
                        'aria-label': '编辑动作：' + p,
                        onClick: function () {
                          return t.setState({ dialog: n });
                        },
                      },
                      a.createElement('span', null, n + 1, '. ', p),
                      null != A && a.createElement('small', null, String(A)),
                    ),
                    a.createElement(De.Button, {
                      type: 'text',
                      size: 'small',
                      title: '上移',
                      'aria-label': '上移',
                      icon: a.createElement(Fe.ArrowUpOutlined, null),
                      disabled: !n,
                      onClick: function () {
                        return t.move(n, n - 1);
                      },
                    }),
                    a.createElement(De.Button, {
                      type: 'text',
                      size: 'small',
                      title: '下移',
                      'aria-label': '下移',
                      icon: a.createElement(Fe.ArrowDownOutlined, null),
                      disabled: n === F.length - 1,
                      onClick: function () {
                        return t.move(n, n + 1);
                      },
                    }),
                    a.createElement(
                      De.Popconfirm,
                      {
                        title: '删除此动作？',
                        okText: '删除',
                        cancelText: '取消',
                        onConfirm: function () {
                          return c(
                            e()({}, s, {
                              actions: F.filter(function (u, e) {
                                return e !== n;
                              }),
                            }),
                          );
                        },
                      },
                      a.createElement(De.Button, {
                        type: 'text',
                        size: 'small',
                        title: '删除动作',
                        'aria-label': '删除动作',
                        icon: a.createElement(Fe.DeleteOutlined, null),
                      }),
                    ),
                  );
                }),
                t
              );
            }
            r()(t, u);
            var n = t.prototype;
            return (
              (n.saveAction = function (u, t) {
                var n = this.props,
                  D = n.rule,
                  r = n.onChange,
                  a = D.actions.slice();
                ((a[u] = t),
                  this.setState({ collapsed: !1, dialog: void 0 }),
                  r(e()({}, D, { actions: a })));
              }),
              (n.move = function (u, t) {
                var n = this.props,
                  D = n.rule,
                  r = n.onChange;
                if (!(null == u || u === t || t < 0 || t >= D.actions.length)) {
                  var a = D.actions.slice();
                  (a.splice(t, 0, a.splice(u, 1)[0]),
                    r(e()({}, D, { actions: a })));
                }
              }),
              (n.render = function () {
                var u,
                  e = this,
                  t = this.props,
                  n = t.name,
                  D = t.catalog,
                  r = t.rule,
                  o = t.onChange,
                  l = this.state,
                  i = l.collapsed,
                  s = l.dialog,
                  c = D.events.find(function (u) {
                    return u.eventName === n;
                  }),
                  F =
                    null !== (u = null == c ? void 0 : c.eventLabel) &&
                    void 0 !== u
                      ? u
                      : n,
                  E = r.actions;
                return a.createElement(
                  'section',
                  { className: 'je-event-rule' },
                  a.createElement(
                    'div',
                    { className: 'je-event-header' },
                    a.createElement(
                      'button',
                      {
                        type: 'button',
                        'aria-expanded': !i,
                        title: (null == c ? void 0 : c.description) || n,
                        onClick: function () {
                          return e.setState({ collapsed: !i });
                        },
                      },
                      i
                        ? a.createElement(Fe.RightOutlined, null)
                        : a.createElement(Fe.DownOutlined, null),
                      a.createElement('strong', null, F),
                      a.createElement('small', null, E.length),
                    ),
                    a.createElement(De.Button, {
                      type: 'text',
                      size: 'small',
                      title: D.actions.size ? '添加动作' : '暂无可用动作',
                      disabled: !D.actions.size,
                      'aria-label': '添加动作：' + F,
                      icon: a.createElement(Fe.PlusOutlined, null),
                      onClick: function () {
                        return e.setState({ dialog: E.length });
                      },
                    }),
                    a.createElement(
                      De.Popconfirm,
                      {
                        title: '删除「' + F + '」及全部动作？',
                        okText: '删除',
                        cancelText: '取消',
                        onConfirm: function () {
                          return o();
                        },
                      },
                      a.createElement(De.Button, {
                        type: 'text',
                        size: 'small',
                        title: '删除事件',
                        'aria-label': '删除事件：' + F,
                        icon: a.createElement(Fe.DeleteOutlined, null),
                      }),
                    ),
                    a.createElement(De.Button, {
                      type: 'text',
                      size: 'small',
                      title: '事件设置',
                      'aria-label': '事件设置：' + F,
                      icon: a.createElement(Fe.SettingOutlined, null),
                      onClick: function () {
                        return e.setState({ dialog: 'settings' });
                      },
                    }),
                  ),
                  !i &&
                    a.createElement(
                      a.Fragment,
                      null,
                      r.debounce &&
                        a.createElement(
                          'div',
                          { className: 'je-event-note' },
                          '防抖 ',
                          r.debounce.wait,
                          ' ms',
                        ),
                      !E.length &&
                        a.createElement(
                          'div',
                          { className: 'je-event-note' },
                          D.actions.size
                            ? '点击上方 + 添加动作'
                            : '暂无可用动作，请先配置动作列表',
                        ),
                      E.map(this.renderAction),
                    ),
                  'settings' === s &&
                    a.createElement(dD, {
                      label: F,
                      rule: r,
                      onCancel: this.close,
                      onSave: function (u) {
                        (e.close(), o(u));
                      },
                    }),
                  'number' == typeof s &&
                    D.actions.size > 0 &&
                    (!E[s] || D.actions.has(E[s].actionType)) &&
                    a.createElement(CD, {
                      key: JSON.stringify(Array.from(D.actions.values())),
                      catalog: D,
                      event: c,
                      eventName: n,
                      previous: E.slice(0, s),
                      initial: E[s],
                      onCancel: this.close,
                      onSave: function (u) {
                        return e.saveAction(s, u);
                      },
                    }),
                );
              }),
              t
            );
          })(a.PureComponent),
          pD =
            (t(3350),
            (function (u) {
              function t() {
                return u.apply(this, arguments) || this;
              }
              r()(t, u);
              var n = t.prototype;
              return (
                (n.componentDidMount = function () {
                  this.props.keyRoute && Et.call(this, this.props.keyRoute);
                }),
                (n.componentDidUpdate = function (u) {
                  var e = this.props,
                    t = e.keyRoute,
                    n = e.jsonStore;
                  !t ||
                    (t === u.keyRoute && n === u.jsonStore) ||
                    Et.call(this, t);
                }),
                (n.readRules = function () {
                  var u,
                    e = this.props,
                    t = e.jsonStore,
                    n = e.keyRoute;
                  return null !==
                    (u = (t.readField || t.getJSONDataByKeyRoute)(n)) &&
                    void 0 !== u
                    ? u
                    : {};
                }),
                (n.patch = function (u, e) {
                  var t = this.props,
                    n = t.keyRoute,
                    D = t.jsonStore,
                    r = t.onChange,
                    a = _t(this.readRules(), u, e);
                  r ? r(a) : D.updateFormValueData(n, a);
                }),
                (n.render = function () {
                  var u,
                    t = this,
                    n = this.props,
                    D = n.targetJsonSchema,
                    r = n.jsonStore,
                    o = n.keyRoute,
                    l = r.options || {},
                    i = this.readRules();
                  try {
                    var s;
                    if (
                      ((u = new lD(
                        e()({}, l, {
                          includeDefaultActions:
                            null !== (s = l.includeDefaultActions) &&
                            void 0 !== s
                              ? s
                              : D.includeDefaultActions,
                        }),
                      )),
                      'object' != typeof i || Array.isArray(i))
                    )
                      throw Error('事件配置须为对象');
                    for (var c = 0, F = Object.entries(i); c < F.length; c++) {
                      var E = F[c],
                        C = E[0],
                        d = E[1];
                      if (
                        !Array.isArray(null == d ? void 0 : d.actions) ||
                        d.actions.some(function (u) {
                          return (
                            'string' !=
                            typeof (null == u ? void 0 : u.actionType)
                          );
                        })
                      )
                        throw Error('请检查事件的 actions 列表：' + C);
                    }
                  } catch (u) {
                    return a.createElement(
                      Tt,
                      e()({}, this.props),
                      a.createElement(
                        'div',
                        { className: 'je-event-error', role: 'alert' },
                        u.message,
                      ),
                    );
                  }
                  var A = u.events.map(function (u) {
                    var e;
                    return {
                      key: u.eventName,
                      label: u.eventLabel,
                      title:
                        null !== (e = u.description) && void 0 !== e
                          ? e
                          : u.eventName,
                      disabled: Object.prototype.hasOwnProperty.call(
                        i,
                        u.eventName,
                      ),
                    };
                  });
                  return a.createElement(
                    Tt,
                    e()({}, this.props, { fieldClassName: 'je-event-field' }),
                    a.createElement(
                      'div',
                      { className: 'je-event-panel' },
                      a.createElement(
                        De.Dropdown,
                        {
                          trigger: ['click'],
                          disabled: !A.length,
                          menu: {
                            items: A,
                            onClick: function (u) {
                              var e = u.key;
                              Object.prototype.hasOwnProperty.call(i, e) ||
                                t.patch(e, { actions: [] });
                            },
                          },
                        },
                        a.createElement(
                          De.Button,
                          {
                            block: !0,
                            disabled: !A.length,
                            icon: a.createElement(Fe.PlusOutlined, null),
                          },
                          '添加事件',
                        ),
                      ),
                      Object.entries(i).map(function (e) {
                        var n = e[0],
                          D = e[1];
                        return a.createElement(AD, {
                          key: JSON.stringify([o, n, D]),
                          name: n,
                          rule: D,
                          catalog: u,
                          onChange: function (u) {
                            return t.patch(n, u);
                          },
                        });
                      }),
                    ),
                  );
                }),
                t
              );
            })(a.PureComponent));
        Be({ type: 'event-action', component: pD });
        var mD = (0, s.observer)(function (u) {
          var t = u.schemaStore,
            n = u.jsonStore,
            D = u.nodeKey,
            r = u.keyRoute,
            a = u.targetJsonSchema,
            l = u.rendererType;
          if (!a) return null;
          var i,
            s = a.onShow,
            c = a.typeOn,
            E = function (u) {
              return (
                i ||
                  (i = (function (u, e) {
                    var t = ie(u, e);
                    return ce(t.root, t.parent);
                  })(n, r)),
                hu(u, i)
              );
            };
          if ((0, F.isString)(s) && s && !E(s)) return null;
          var C = l || (c ? E(c) : a.type),
            d = he(C);
          if (!d) return ye({ type: C }, r);
          var A = e()({}, u, {
            key: D,
            renderChild: function (u) {
              return hD(
                e()({}, u, {
                  targetJsonSchema: a.readOnly
                    ? e()({}, u.targetJsonSchema, { readOnly: !0 })
                    : u.targetJsonSchema,
                  schemaStore: t,
                  jsonStore: n,
                }),
              );
            },
          });
          return o().createElement(d, e()({}, A));
        });
        function hD(u) {
          return o().createElement(mD, e()({ key: u.nodeKey }, u));
        }
        t(8104);
        var fD = De.Collapse.Panel,
          BD = De.Tabs.TabPane,
          vD = (function (u) {
            function e(e) {
              var t, n;
              (((n = u.call(this, e) || this).revision = 0),
                (n.cacheKey = void 0),
                (n.catchViewStyle = function (u) {
                  switch (u) {
                    case 'fold':
                    default:
                      return 'fold';
                    case 'tabs':
                      return 'tabs';
                  }
                }),
                (n.renderHeader = function (u) {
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
              var D = n.props.schemaStore || {},
                r = D.initJSONSchemaData,
                a = D.setPageScreen,
                o = n.props.jsonStore || {},
                l = o.initJSONData,
                i = o.initOnChange,
                s = o.setOptions,
                c = o.initEditorKey;
              return (
                e.schemaData
                  ? (r(e.schemaData), l(e.jsonData))
                  : void 0 !== e.jsonData &&
                    (r((0, F.json2schema)(e.jsonData)), l(e.jsonData)),
                null !== (t = e.options) &&
                  void 0 !== t &&
                  t.wideScreen &&
                  a(e.options.wideScreen),
                e.onChange && i(e.onChange),
                e.options && s(e.options),
                c(e.editorKey),
                (n.cacheKey = e.jsonStore.editorKey),
                n
              );
            }
            r()(e, u);
            var t = e.prototype;
            return (
              (t.componentWillUnmount = function () {
                this.cacheKey &&
                  (function (u, e) {
                    if ((void 0 === e && (e = !1), Iu.has(u))) {
                      if (e) return Yu(u);
                      var t = Tu.get(u);
                      (t && Uu(u, t), $u(u));
                    }
                  })(this.cacheKey, !this.props.editorKey);
              }),
              (t.componentWillReceiveProps = function (u) {
                var e,
                  t,
                  n,
                  D = this.props.schemaStore || {},
                  r = D.JSONSchemaChange,
                  a = D.setPageScreen,
                  o = this.props.jsonStore,
                  l = o.initJSONData,
                  i = o.initOnChange,
                  s = o.setOptions;
                u.onChange !== this.props.onChange && i(u.onChange);
                var c,
                  E = u.jsonData !== this.props.jsonData,
                  C = !d()(u.schemaData, this.props.schemaData),
                  A = u.schemaData;
                (A ||
                  void 0 === u.jsonData ||
                  (!E && !C) ||
                  ((A = (0, F.json2schema)(u.jsonData)),
                  (C = C || !d()(A, this.props.schemaStore.jsonSchema))),
                  (E ||
                    C ||
                    !0 ===
                      (null === (e = u.options) || void 0 === e
                        ? void 0
                        : e.jsonViewReadOnly)) &&
                    this.revision++,
                  C ? (E ? r(A, u.jsonData) : r(A)) : E && l(u.jsonData),
                  (null === (t = u.options) || void 0 === t
                    ? void 0
                    : t.wideScreen) !==
                    (null === (n = this.props.options) || void 0 === n
                      ? void 0
                      : n.wideScreen) &&
                    a(
                      null === (c = u.options) || void 0 === c
                        ? void 0
                        : c.wideScreen,
                    ),
                  d()(u.options, this.props.options) || s(u.options));
              }),
              (t.render = function () {
                var u = this,
                  e = this.revision,
                  t = this.props,
                  n = t.schemaStore,
                  D = t.jsonStore,
                  r = t.options,
                  o = void 0 === r ? {} : r,
                  l = o.jsonView,
                  i = o.jsonViewReadOnly,
                  s = o.tabPosition,
                  c = o.tabType,
                  E = o.viewStyle,
                  C = (n || {}).jsonSchema,
                  d = (D || {}).jsonChange,
                  A = this.catchViewStyle(E),
                  p = 'floating' === c,
                  m =
                    'json' === (null == C ? void 0 : C.type)
                      ? C.jsonKind
                      : [
                            'select',
                            'radio',
                            'checkboxes',
                            'input-table',
                          ].includes(null == C ? void 0 : C.type)
                        ? void 0
                        : (0, F.getExpectType)(null == C ? void 0 : C.type),
                  h = (0, F.isEmptySchema)(C),
                  f = (0, F.isStructuredSchema)(C);
                return a.createElement(
                  Ge,
                  { theme: o.theme, darkMode: o.darkMode },
                  h &&
                    a.createElement(
                      'p',
                      { className: 'json-editor-empty' },
                      '当前jsonSchema没有数据内容',
                    ),
                  !h &&
                    !l &&
                    a.createElement(
                      a.Fragment,
                      null,
                      f &&
                        a.createElement(
                          a.Fragment,
                          null,
                          'fold' === A &&
                            a.createElement(
                              De.Collapse,
                              {
                                defaultActiveKey: C.propertyOrder,
                                expandIconPosition: 'right',
                                bordered: !1,
                              },
                              C.propertyOrder.map(function (e, t) {
                                var r = String(t),
                                  o = (0, F.fieldSegment)(e),
                                  l = e,
                                  i = C.properties[l],
                                  s = i.type,
                                  c = s + '-' + l;
                                return i.propertyOrder &&
                                  i.propertyOrder.length > 0
                                  ? a.createElement(
                                      fD,
                                      {
                                        header: i.title || u.renderHeader(s),
                                        key: e,
                                      },
                                      hD({
                                        parentType: s,
                                        jsonKey: l,
                                        indexRoute: r,
                                        keyRoute: o,
                                        nodeKey: c,
                                        targetJsonSchema: i,
                                        wrapWithPanel: !1,
                                        schemaStore: n,
                                        jsonStore: D,
                                      }),
                                    )
                                  : '';
                              }),
                            ),
                          'tabs' === A &&
                            a.createElement(
                              De.Tabs,
                              {
                                className: p
                                  ? 'tabs-schema-box je-floating-tabs'
                                  : 'tabs-schema-box',
                                defaultActiveKey: C.propertyOrder[0],
                                centered: !0,
                                hideAdd: !0,
                                tabPosition:
                                  !p || (s && 'center' !== s)
                                    ? null != s
                                      ? s
                                      : 'center'
                                    : 'top',
                                type: p ? 'line' : null != c ? c : 'line',
                              },
                              C.propertyOrder.map(function (e, t) {
                                var r = String(t),
                                  o = (0, F.fieldSegment)(e),
                                  l = e,
                                  i = C.properties[l],
                                  s = i.type,
                                  c = s + '-' + l;
                                return i.propertyOrder &&
                                  i.propertyOrder.length > 0
                                  ? a.createElement(
                                      BD,
                                      {
                                        tab: i.title || u.renderHeader(s),
                                        key: e,
                                        closable: !1,
                                        className: 'tabs-schema-item',
                                      },
                                      hD({
                                        parentType: s,
                                        jsonKey: l,
                                        indexRoute: r,
                                        keyRoute: o,
                                        nodeKey: c,
                                        targetJsonSchema: i,
                                        wrapWithPanel: !1,
                                        schemaStore: n,
                                        jsonStore: D,
                                      }),
                                    )
                                  : '';
                              }),
                            ),
                        ),
                      !f &&
                        a.createElement(
                          a.Fragment,
                          null,
                          hD({
                            parentType: '',
                            jsonKey: '',
                            indexRoute: '',
                            keyRoute: '',
                            nodeKey: '',
                            targetJsonSchema: C,
                            schemaStore: n,
                            jsonStore: D,
                          }),
                        ),
                    ),
                  !h &&
                    l &&
                    a.createElement(lt, {
                      root: !0,
                      kind: [
                        'object',
                        'array',
                        'boolean',
                        'number',
                        'string',
                      ].includes(m)
                        ? m
                        : void 0,
                      jsonData: null == D ? void 0 : D.JSONEditorObj,
                      readOnly: ju(C) || null == i || i,
                      onChange: function (t) {
                        e === u.revision && d(t);
                      },
                      maxLines: 30,
                    }),
                );
              }),
              e
            );
          })(a.PureComponent),
          yD = (0, s.inject)(function (u) {
            return {
              schemaStore: u.JSONSchemaStore,
              jsonStore: u.JSONEditorStore,
            };
          })((0, s.observer)(vD));
        function gD(u) {
          if (xu(u) && !he(u)) {
            var e = Ae(u);
            e && Be({ type: u, component: e });
          }
        }
        function bD() {
          'undefined' != typeof window &&
            Object.keys(window.JSONEditorCustomRenderers || {}).forEach(gD);
        }
        function SD(u) {
          var e, t;
          'json-editor-renderer-register-event' ===
            (null === (e = u.data) || void 0 === e ? void 0 : e.type) &&
            gD(
              null === (t = u.data.jsonRenderer) || void 0 === t
                ? void 0
                : t.type,
            );
        }
        (t(342), t(4410));
        var wD = 0;
        function xD() {
          0 === --wD && window.removeEventListener('message', SD);
        }
        function ND(u, e) {
          var t,
            n,
            D = xu(u);
          if (
            'undefined' != typeof window &&
            D &&
            (Ce(e) || Ce(null == e ? void 0 : e.component))
          ) {
            if (!he(D) && !de(D).length) {
              var r =
                null !== (n = (t = window).JSONEditorCustomRenderers) &&
                void 0 !== n
                  ? n
                  : (t.JSONEditorCustomRenderers = Object.create(null));
              return (
                Object.defineProperty(r, D, {
                  value: e,
                  configurable: !0,
                  enumerable: !0,
                  writable: !0,
                }),
                u
              );
            }
            console.warn(
              '[json-editor]：注册渲染器失败，存在重名渲染器(' + D + ')。',
            );
          }
        }
        bD();
        var OD = lD.register,
          jD = (function (u) {
            function t(e) {
              var t;
              return (
                ((t = u.call(this, e) || this).releaseRendererListener =
                  void 0),
                (t.state = { editorKey: e.editorKey, rootJSONStore: new le() }),
                t
              );
            }
            r()(t, u);
            var n = t.prototype;
            return (
              (n.componentDidMount = function () {
                this.releaseRendererListener = (function () {
                  if ('undefined' != typeof window)
                    return (
                      0 === wD &&
                        (bD(), window.addEventListener('message', SD)),
                      wD++,
                      xD
                    );
                })();
              }),
              (n.componentWillUnmount = function () {
                var u;
                (null === (u = this.releaseRendererListener) ||
                  void 0 === u ||
                  u.call(this),
                  (this.releaseRendererListener = void 0));
              }),
              (t.getDerivedStateFromProps = function (u, e) {
                return u.editorKey === e.editorKey
                  ? null
                  : { editorKey: u.editorKey, rootJSONStore: new le() };
              }),
              (n.render = function () {
                var u = this.props,
                  t = u.element,
                  n = u.options,
                  D = void 0 === n ? {} : n,
                  r = this.state.rootJSONStore,
                  o = a.createElement(
                    s.Provider,
                    {
                      key: JSON.stringify([
                        this.props.editorKey,
                        D.documentVersion,
                      ]),
                      JSONSchemaStore: r.JSONSchemaStore,
                      JSONEditorStore: r.JSONEditorStore,
                    },
                    a.createElement(yD, e()({}, this.props, { options: D })),
                  );
                return t ? i().createPortal(o, t) : o;
              }),
              t
            );
          })(a.PureComponent);
        jD.registerEventAction = OD;
      })(),
      n
    );
  })();
});
