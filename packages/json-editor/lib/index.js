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
          var D = t(2015),
            n = require('react-color');
          function r(u) {
            var e = u.rgb;
            return 'rgba(' + e.r + ',' + e.g + ',' + e.b + ',' + e.a + ')';
          }
          function a(u) {
            var e = u.color,
              t = u.onChange,
              a = u.onComplete;
            return D.createElement(n.SketchPicker, {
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
        7371: function () {},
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
        3350: function (u, e, t) {
          var D = t(9695);
          (D.__esModule && (D = D.default),
            'string' == typeof D && (D = [[u.id, D, '']]),
            D.locals && (u.exports = D.locals),
            (0, t(611).A)('a5e8227c', D, !1, { sourceMap: !1 }));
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
              var r = e[n],
                a = r[0],
                o = {
                  id: u + ':' + n,
                  css: r[1],
                  media: r[2],
                  sourceMap: r[3],
                };
              D[a]
                ? D[a].parts.push(o)
                : t.push((D[a] = { id: a, parts: [o] }));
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
          var r = {},
            a =
              n && (document.head || document.getElementsByTagName('head')[0]),
            o = null,
            l = 0,
            i = !1,
            F = function () {},
            c = null,
            s = 'data-vue-ssr-id',
            E =
              'undefined' != typeof navigator &&
              /msie [6-9]\b/.test(navigator.userAgent.toLowerCase());
          function C(u, e, t, n) {
            ((i = t), (c = n || {}));
            var a = D(u, e);
            return (
              A(a),
              function (e) {
                for (var t = [], n = 0; n < a.length; n++) {
                  var o = a[n];
                  ((l = r[o.id]).refs--, t.push(l));
                }
                for (
                  e ? A((a = D(u, e))) : (a = []), n = 0;
                  n < t.length;
                  n++
                ) {
                  var l;
                  if (0 === (l = t[n]).refs) {
                    for (var i = 0; i < l.parts.length; i++) l.parts[i]();
                    delete r[l.id];
                  }
                }
              }
            );
          }
          function A(u) {
            for (var e = 0; e < u.length; e++) {
              var t = u[e],
                D = r[t.id];
              if (D) {
                D.refs++;
                for (var n = 0; n < D.parts.length; n++) D.parts[n](t.parts[n]);
                for (; n < t.parts.length; n++) D.parts.push(p(t.parts[n]));
                D.parts.length > t.parts.length &&
                  (D.parts.length = t.parts.length);
              } else {
                var a = [];
                for (n = 0; n < t.parts.length; n++) a.push(p(t.parts[n]));
                r[t.id] = { id: t.id, refs: 1, parts: a };
              }
            }
          }
          function d() {
            var u = document.createElement('style');
            return ((u.type = 'text/css'), a.appendChild(u), u);
          }
          function p(u) {
            var e,
              t,
              D = document.querySelector('style[' + s + '~="' + u.id + '"]');
            if (D) {
              if (i) return F;
              D.parentNode.removeChild(D);
            }
            if (E) {
              var n = l++;
              ((D = o || (o = d())),
                (e = v.bind(null, D, n, !1)),
                (t = v.bind(null, D, n, !0)));
            } else
              ((D = d()),
                (e = f.bind(null, D)),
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
          var m,
            B =
              ((m = []),
              function (u, e) {
                return ((m[u] = e), m.filter(Boolean).join('\n'));
              });
          function v(u, e, t, D) {
            var n = t ? '' : D.css;
            if (u.styleSheet) u.styleSheet.cssText = B(e, n);
            else {
              var r = document.createTextNode(n),
                a = u.childNodes;
              (a[e] && u.removeChild(a[e]),
                a.length ? u.insertBefore(r, a[e]) : u.appendChild(r));
            }
          }
          function f(u, e) {
            var t = e.css,
              D = e.media,
              n = e.sourceMap;
            if (
              (D && u.setAttribute('media', D),
              c.ssrId && u.setAttribute(s, e.id),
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
        2015: function (u) {
          'use strict';
          u.exports = require('react');
        },
      },
      e = {};
    function t(D) {
      var n = e[D];
      if (void 0 !== n) return n.exports;
      var r = (e[D] = { id: D, exports: {} });
      return (u[D](r, r.exports, t), r.exports);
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
        for (var D in e)
          t.o(e, D) &&
            !t.o(u, D) &&
            Object.defineProperty(u, D, { enumerable: !0, get: e[D] });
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
    var D = {};
    return (
      (function () {
        'use strict';
        (t.r(D),
          t.d(D, {
            AddJSONCustomRenderer: function () {
              return ID;
            },
            Renderer: function () {
              return Wu;
            },
            clearEditorCache: function () {
              return au;
            },
            default: function () {
              return KD;
            },
            evalExpression: function () {
              return W;
            },
            getJSONCustomRenderer: function () {
              return _u;
            },
            loadRenderer: function () {
              return Zu;
            },
            registerEventAction: function () {
              return VD;
            },
            registerRenderer: function () {
              return Uu;
            },
            setBrandColor: function () {
              return At;
            },
            setPrimaryButtonColor: function () {
              return dt;
            },
            unRegisterRenderer: function () {
              return $u;
            },
            withStore: function () {
              return Lu;
            },
          }));
        var u = require('@babel/runtime/helpers/extends'),
          e = t.n(u),
          n = require('@babel/runtime/helpers/inheritsLoose'),
          r = t.n(n),
          a = t(2015),
          o = t.n(a),
          l = require('react-dom'),
          i = t.n(l),
          F = require('mobx-react'),
          c = require('tslib'),
          s = require('@wibetter/json-utils'),
          E = require('mobx'),
          C = require('lodash/isEqual'),
          A = t.n(C),
          d = require('expr-eval'),
          p = require('dayjs'),
          m = t.n(p),
          B = require('dayjs/plugin/customParseFormat.js'),
          v = t.n(B),
          f = require('dayjs/plugin/isoWeek.js'),
          h = t.n(f),
          y = require('dayjs/plugin/utc.js'),
          g = t.n(y);
        (m().extend(v()), m().extend(h()), m().extend(g()));
        var b = {
          date: 'YYYY-MM-DD',
          'date-time': 'YYYY-MM-DD HH:mm',
          time: 'HH:mm',
        };
        function S(u, e, t) {
          if ((void 0 === t && (t = !1), 'string' != typeof u || !u))
            return null;
          var D =
              t && e.endsWith('HH:mm') && u.length === e.length + 3
                ? e + ':ss'
                : e,
            n = m()(u, D, !0);
          return n.isValid() ? n : null;
        }
        function w(u) {
          if (null !== u && 'object' == typeof u) throw Error('需要标量');
          return u;
        }
        function j(u) {
          return function (e) {
            return function (t) {
              return (
                (D = u),
                (n = e.map(function (u) {
                  return w(u(t));
                })),
                D.apply(void 0, n)
              );
              var D, n;
            };
          };
        }
        function N(u, e) {
          return function (t) {
            return function (D) {
              var n = t.map(function (u) {
                return u(D);
              });
              return (1 === n.length && Array.isArray(n[0]) ? n[0] : n).reduce(
                function (e, t) {
                  return u(e, Number(w(t)));
                },
                e,
              );
            };
          };
        }
        function x(u) {
          return j(function (e) {
            var t = (function (u) {
              if ('string' != typeof u) return null;
              var e = /^([^T ]+)(?:[T ](.+))?$/.exec(u);
              if (!e) return null;
              var t = (function (u, e) {
                var t,
                  D = /^([+-]\d{6}|\d{4})(.*)$/.exec(u);
                if (!D) return null;
                var n = Number(D[1]),
                  r = D[2],
                  a = m().utc().startOf('year').year(n);
                if (!r && !e && 4 === D[1].length) return a;
                var o = /^(-?)(\d{2})(?:\1(\d{2}))?$/.exec(r);
                if (o) {
                  var l;
                  if (!o[3] && e) return null;
                  var i = Number(o[2]) - 1,
                    F = Number(null !== (l = o[3]) && void 0 !== l ? l : 1),
                    c = a.month(i).date(F);
                  return c.month() === i && c.date() === F ? c : null;
                }
                var s = /^-?(\d{3})$/.exec(r);
                if (s) {
                  var E = a.add(Number(s[1]) - 1, 'day');
                  return E.year() === n ? E : null;
                }
                var C = /^(-?)W(\d{2})(?:\1([1-7]))?$/.exec(r);
                if (!C || (!C[3] && e)) return null;
                var A = a
                  .date(4)
                  .isoWeek(Number(C[2]))
                  .isoWeekday(
                    Number(null !== (t = C[3]) && void 0 !== t ? t : 1),
                  );
                return A.isoWeekYear() === n ? A : null;
              })(e[1], !!e[2]);
              if (!t || !t.isValid() || !e[2]) return t;
              var D =
                /^(\d{2})(?:(:?)(\d{2})(?:\2(\d{2})(?:[.,](\d+))?)?)?(Z|([+-])(\d{2})(?::?(\d{2}))?)?$/.exec(
                  e[2],
                );
              if (!D) return null;
              var n = D[1],
                r = D[2],
                a = D[3],
                o = void 0 === a ? '0' : a,
                l = D[4],
                i = void 0 === l ? '0' : l,
                F = D[5],
                c = D[6],
                s = D[7],
                E = D[8],
                C = void 0 === E ? '0' : E,
                A = D[9],
                d = void 0 === A ? '0' : A;
              if (void 0 !== r && (':' === r) !== e[1].slice(1).includes('-'))
                return null;
              var p = Number(n),
                B = Number(o),
                v = Number(i);
              if (
                p > 24 ||
                B > 59 ||
                v > 59 ||
                (24 === p && (B || v || Number(F)))
              )
                return null;
              var f = t.hour(p).minute(B).second(v);
              if (!c) return f;
              var h = 60 * Number(C) + Number(d);
              return f.subtract('-' === s ? -h : h, 'minute').local();
            })(e);
            if (null == t || !t.isValid()) throw Error('需要有效的日期文本');
            return t.get(u) + ('month' === u ? 1 : 0);
          });
        }
        var O = {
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
                compile: N(function (u, e) {
                  return u + e;
                }, 0),
              },
              MAX: { parameters: '数值, …', compile: N(Math.max, -1 / 0) },
              MIN: { parameters: '数值, …', compile: N(Math.min, 1 / 0) },
              ABS: { parameters: '数值', compile: j(Math.abs) },
              ROUND: {
                parameters: '数值, 小数位数',
                compile: j(function (u, e) {
                  void 0 === e && (e = 2);
                  var t = Math.pow(10, Math.round(e));
                  return Math.round(u * t) / t;
                }),
              },
            },
            文本函数: {
              LEN: {
                parameters: '文本',
                compile: j(function (u) {
                  return String(null != u ? u : '').length;
                }),
              },
              TRIM: {
                parameters: '文本',
                compile: j(function (u) {
                  return String(null != u ? u : '').trim();
                }),
              },
              UPPER: {
                parameters: '文本',
                compile: j(function (u) {
                  return String(null != u ? u : '').toUpperCase();
                }),
              },
              LOWER: {
                parameters: '文本',
                compile: j(function (u) {
                  return String(null != u ? u : '').toLowerCase();
                }),
              },
              CONCATENATE: {
                parameters: '文本, …',
                compile: j(function () {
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
              YEAR: { parameters: '日期文本', compile: x('year') },
              MONTH: { parameters: '日期文本', compile: x('month') },
              DAY: { parameters: '日期文本', compile: x('date') },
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
          k = new Map(
            Object.values(O).flatMap(function (u) {
              return Object.entries(u).map(function (u) {
                return [u[0], u[1].compile];
              });
            }),
          );
        function R(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, D = Array(e); t < e; t++) D[t] = u[t];
          return D;
        }
        var J = new d.Parser({ operators: { assignment: !1, fndef: !1 } }),
          M = J.binaryOps,
          T = new Map(),
          P = 64,
          I = new Set(['__proto__', 'constructor', 'prototype']);
        function V(u, e) {
          if (
            ('string' != typeof e && 'number' != typeof e) ||
            I.has(String(e)) ||
            null == u ||
            !Object.prototype.hasOwnProperty.call(u, e)
          )
            throw Error('未知字段');
          var t = u[e];
          if ('function' == typeof t) throw Error('字段必须是数据');
          return t;
        }
        for (
          var K = new Map(Object.entries(J.unaryOps)),
            z = 0,
            _ = ['min', 'max', 'pow', 'hypot', 'atan2', 'roundTo', 'fac', 'if'];
          z < _.length;
          z++
        ) {
          var L = _[z];
          K.set(L, J.functions[L]);
        }
        var H = new Map([
          ['&&', 'and'],
          ['||', 'or'],
          ['??', 'or'],
          ['===', '=='],
          ['!==', '!='],
        ]);
        function q(u) {
          if ('string' != typeof u || u.length > 4096)
            throw Error('单条公式最多支持 4096 个字符');
          var e = T.get(u);
          if (!e) {
            try {
              e = (function (u) {
                for (
                  var e,
                    t = [],
                    D = [],
                    n = !1,
                    r = !1,
                    a = 0,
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
                            if ('string' == typeof u) return R(u, e);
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
                                  ? R(u, e)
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
                  !(e = l()).done;
                ) {
                  var i = e.value;
                  if (!i.startsWith('/*') && !i.startsWith('//')) {
                    if (';' === i) throw Error('只支持单个公式');
                    if ('(' === i || '[' === i) {
                      if (++a > P) throw Error('公式嵌套过深');
                    } else (')' !== i && ']' !== i) || a--;
                    var F = i;
                    (n || (!H.has(i) && !['and', 'or', '==', '!='].includes(i))
                      ? '!' !== i || r
                        ? !/^(?:[\$A-Z_a-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0558\u0559\u0560-\u0588\u058B\u058C\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u208F-\u209F\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309B-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DD\uA7E2\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB6C\uAB6D\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBF]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDED9-\uDEEE\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDF0A\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDB0-\uDDDB\uDDF1\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6F\uDC75-\uDD43\uDD50-\uDE86]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C\uD8B4-\uD8BE][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2-\uDFF6]|\uD823[\uDC00-\uDCDA\uDCFF-\uDD20\uDD80-\uDDF2\uDE00-\uDFFF]|\uD824[\uDC00-\uDD91\uDDA0-\uDDD2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD28\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD68\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA6\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF81\uDF90-\uDF96\uDFCD-\uDFFF]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1E\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]|\uD8BF[\uDC00-\uDC3F])/.test(
                            i,
                          ) ||
                          (!n &&
                            ['not', 'in', 'true', 'false', 'PI', 'E'].includes(
                              i,
                            )) ||
                          ((F = 'field' + t.length), t.push(i))
                        : (F = 'not')
                      : (D.push(i), (F = H.get(i) || i)),
                      o.push(F),
                      (n = '.' === i),
                      (r =
                        /^(?:field\d+|true|false|PI|E)$/.test(F) ||
                        /^['"\d.]/.test(F) ||
                        [')', ']', '!'].includes(F)));
                  }
                }
                var c = J.parse(o.join(' ')),
                  s = function (u) {
                    return t[Number(u.slice(5))];
                  };
                return (function u(e, t) {
                  var n = e.length,
                    r = (function t(r) {
                      if (r > P || !n) throw Error('无效公式');
                      var a = e[--n],
                        o = a.type,
                        l = a.value,
                        i = function () {
                          return t(r + 1);
                        };
                      switch (o) {
                        case 'INUMBER':
                          return function () {
                            return l;
                          };
                        case 'IVAR':
                          var F = s(l);
                          return 'null' === F
                            ? function () {
                                return null;
                              }
                            : 'undefined' === F
                              ? function () {}
                              : function (u) {
                                  return V(u, F);
                                };
                        case 'IMEMBER':
                          var c = s(l),
                            E = i();
                          return function (u) {
                            return V(E(u), c);
                          };
                        case 'IEXPR':
                          return u(l, r);
                        case 'IOP1':
                          var C = i(),
                            A = J.unaryOps[l];
                          return function (u) {
                            return 'not' === l ? !C(u) : A(w(C(u)));
                          };
                        case 'IOP2':
                          var d = i(),
                            p = ['and', 'or', '==', '!='].includes(l)
                              ? D.pop()
                              : l,
                            m = i();
                          switch (p) {
                            case 'and':
                              return function (u) {
                                return !!m(u) && !!d(u);
                              };
                            case 'or':
                              return function (u) {
                                return !!m(u) || !!d(u);
                              };
                            case '&&':
                              return function (u) {
                                return m(u) && d(u);
                              };
                            case '||':
                              return function (u) {
                                return m(u) || d(u);
                              };
                            case '??':
                              return function (u) {
                                var e;
                                return null !== (e = m(u)) && void 0 !== e
                                  ? e
                                  : d(u);
                              };
                            case '[':
                              return function (u) {
                                return V(m(u), d(u));
                              };
                            case '===':
                              return function (u) {
                                return m(u) === d(u);
                              };
                            case '!==':
                              return function (u) {
                                return m(u) !== d(u);
                              };
                            case '==':
                              return function (u) {
                                return w(m(u)) == w(d(u));
                              };
                            case '!=':
                              return function (u) {
                                return w(m(u)) != w(d(u));
                              };
                            case '+':
                              return function (u) {
                                return w(m(u)) + w(d(u));
                              };
                            case 'in':
                              return function (u) {
                                var e = m(u),
                                  t = d(u);
                                if (!Array.isArray(t) && 'string' != typeof t)
                                  throw Error('in 需要数组或字符串');
                                return M.in(e, t);
                              };
                            default:
                              return function (u) {
                                return M[l](w(m(u)), w(d(u)));
                              };
                          }
                        case 'IOP3':
                          var B = i(),
                            v = i(),
                            f = i();
                          return function (u) {
                            return f(u) ? v(u) : B(u);
                          };
                        case 'IARRAY':
                        case 'IFUNCALL':
                          var h = Array.from({ length: l }, i).reverse();
                          if ('IARRAY' === o)
                            return function (u) {
                              return h.map(function (e) {
                                return e(u);
                              });
                            };
                          var y = e[--n],
                            g =
                              'IVAR' === (null == y ? void 0 : y.type)
                                ? s(y.value)
                                : '',
                            b = k.get(g);
                          if (b) return b(h);
                          var S = K.get(g);
                          if (!S) throw Error('未知公式函数');
                          return S === J.unaryOps.length && 1 === h.length
                            ? function (u) {
                                var e = h[0](u);
                                return Array.isArray(e) ? e.length : S(w(e));
                              }
                            : function (u) {
                                return (
                                  (e = S),
                                  (t = h.map(function (e) {
                                    return w(e(u));
                                  })),
                                  e.apply(void 0, t)
                                );
                                var e, t;
                              };
                        default:
                          throw Error('不支持的公式语法');
                      }
                    })(t);
                  if (0 !== n) throw Error('无效公式');
                  return r;
                })(c.tokens, 0);
              })(u);
            } catch (u) {
              e = u instanceof Error ? u : Error('无效公式');
            }
            (T.size >= 256 && T.delete(T.keys().next().value), T.set(u, e));
          }
          if (e instanceof Error) throw e;
          return e;
        }
        function W(u, e) {
          if (!u) return !1;
          try {
            return q(u)(e);
          } catch (u) {
            return '';
          }
        }
        var U,
          $ = require('lodash/camelCase'),
          Z = t.n($);
        function G(u, e) {
          var t =
            ('undefined' != typeof Symbol && u[Symbol.iterator]) ||
            u['@@iterator'];
          if (t) return (t = t.call(u)).next.bind(t);
          if (
            Array.isArray(u) ||
            (t = (function (u, e) {
              if (u) {
                if ('string' == typeof u) return Y(u, e);
                var t = {}.toString.call(u).slice(8, -1);
                return (
                  'Object' === t && u.constructor && (t = u.constructor.name),
                  'Map' === t || 'Set' === t
                    ? Array.from(u)
                    : 'Arguments' === t ||
                        /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                      ? Y(u, e)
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
        function Y(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, D = Array(e); t < e; t++) D[t] = u[t];
          return D;
        }
        var X,
          Q = new Map(),
          uu = new Set(),
          eu = 'json-editor-formData',
          tu = 'json-editor-cache',
          Du = (((U = {})[eu] = 100), (U[tu] = 64), U),
          nu = new Map();
        function ru(u, e, t) {
          var D;
          if (u === eu || u === tu) {
            var n = nu.get(u);
            n || nu.set(u, (n = new Map()));
            var r = t.split('|')[0],
              a = null !== (D = n.get(r)) && void 0 !== D ? D : new Set();
            if (
              (a.delete(t), a.add(t), n.delete(r), n.set(r, a), n.size > Du[u])
            ) {
              for (
                var o, l = n.keys().next().value, i = G(n.get(l));
                !(o = i()).done;
              )
                delete e[o.value];
              n.delete(l);
            }
          }
        }
        function au(u) {
          if ('undefined' != typeof window)
            for (
              var e = encodeURIComponent('json-editor-' + u) + ':',
                t = 0,
                D = [eu, tu];
              t < D.length;
              t++
            )
              for (
                var n = D[t], r = ou(n), a = 0, o = Object.keys(r);
                a < o.length;
                a++
              ) {
                var l = o[a];
                l.startsWith(e) && su(l, n);
              }
        }
        function ou(u) {
          var e = Q.get(u);
          if (!e) {
            e = Object.create(null);
            try {
              var t = window.sessionStorage.getItem(u);
              t && Object.assign(e, JSON.parse(t));
            } catch (u) {}
            for (var D = 0, n = Object.keys(e); D < n.length; D++)
              ru(u, e, n[D]);
            Q.set(u, e);
          }
          return e;
        }
        function lu() {
          var u, e;
          if ((clearTimeout(X), (X = void 0), 'undefined' != typeof window)) {
            null === (u = (e = window).removeEventListener) ||
              void 0 === u ||
              u.call(e, 'pagehide', lu);
            for (var t, D = G(uu); !(t = D()).done;) {
              var n = t.value;
              try {
                window.sessionStorage.setItem(n, JSON.stringify(ou(n)));
              } catch (u) {}
            }
            uu.clear();
          }
        }
        function iu(u) {
          var e, t;
          (uu.add(u),
            void 0 === X &&
              (null === (e = (t = window).addEventListener) ||
                void 0 === e ||
                e.call(t, 'pagehide', lu),
              (X = setTimeout(lu, 150))));
        }
        function Fu(u, e, t) {
          if (
            (void 0 === t && (t = 'json-editor-cache'),
            u && 'undefined' != typeof window)
          ) {
            var D = ou(t);
            Object.is(D[u], e) || ((D[u] = e), ru(t, D, u), iu(t));
          }
        }
        function cu(u, e) {
          if (
            (void 0 === e && (e = 'json-editor-cache'),
            u && 'undefined' != typeof window)
          )
            return ou(e)[u];
        }
        function su(u, e) {
          if (
            (void 0 === e && (e = 'json-editor-cache'),
            u && 'undefined' != typeof window)
          ) {
            var t = ou(e);
            if (Object.prototype.hasOwnProperty.call(t, u)) {
              delete t[u];
              var D = nu.get(e),
                n = u.split('|')[0],
                r = null == D ? void 0 : D.get(n);
              (null == r || r.delete(u),
                (null != r && r.size) || null == D || D.delete(n),
                iu(e));
            }
          }
        }
        function Eu(u, e, t) {
          if ('undefined' != typeof window)
            for (
              var D = 'json-editor-formData',
                n = u + '-' + (e ? e + '-' : ''),
                r = 0,
                a = Object.keys(ou(D));
              r < a.length;
              r++
            ) {
              var o = a[r];
              if (o.startsWith(n)) {
                var l = o.slice(n.length).split('-')[0];
                /^\d+$/.test(l) && Number(l) >= t && su(o, D);
              }
            }
        }
        function Cu(u, e, t) {
          return 'input-table' !== t &&
            'event-action' !== t &&
            !(0, s.isBorderType)(t) &&
            (0, s.isObject)(e)
            ? Object.assign({}, u, e)
            : e;
        }
        function Au(u) {
          var e = {};
          return (
            u &&
              Object.keys(u).forEach(function (t) {
                t.indexOf('-') > 0 ? (e[Z()(t)] = u[t]) : (e[t] = u[t]);
              }),
            e
          );
        }
        function du(u) {
          return (0, s.objClone)(u);
        }
        function pu(u) {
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
        function mu(u, e, t, D) {
          var n = { configurable: !0, enumerable: !0 };
          return ((n[u] = D), Object.defineProperty(e, t, n));
        }
        var Bu = s.TypeDataList.jsonschema,
          vu = (function () {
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
                u && '{}' !== JSON.stringify(u)
                  ? A()(u, this.jsonSchema) ||
                    (this.jsonSchema = (0, s.normalizeSchema)(u))
                  : (this.jsonSchema = (0, s.objClone)(Bu));
              }),
              (t.JSONSchemaChange = function (u, t) {
                var D = this.jsonSchema;
                u && '{}' !== JSON.stringify(u)
                  ? (this.jsonSchema = (0, s.normalizeSchema)(u))
                  : (this.jsonSchema = (0, s.objClone)(Bu));
                var n,
                  r = this.state.rootJSONStore.JSONEditorStore,
                  a = arguments.length > 1,
                  o = a ? t : null == r ? void 0 : r.JSONEditorObj;
                if (
                  ((n =
                    this.jsonSchema.reset && !a
                      ? (0, s.schema2json)(this.jsonSchema, {})
                      : (0, s.schema2json)(this.jsonSchema, o)),
                  r)
                ) {
                  if (
                    'object' !== this.jsonSchema.type ||
                    this.jsonSchema.reset ||
                    a
                  )
                    r.jsonData = a ? Cu(t, n, this.jsonSchema.type) : n;
                  else {
                    for (
                      var l = e()({}, o),
                        i = 0,
                        F = Object.keys(
                          null !== (c = null == D ? void 0 : D.properties) &&
                            void 0 !== c
                            ? c
                            : {},
                        );
                      i < F.length;
                      i++
                    ) {
                      var c;
                      delete l[F[i]];
                    }
                    r.jsonData = Cu(l, n, 'object');
                  }
                  r.initJsonData = (0, s.objClone)(o);
                }
              }),
              mu('get', t, 'JSONSchemaObj', function () {
                return (0, E.toJS)(this.jsonSchema);
              }),
              mu('get', t, 'lastUpdateTime', function () {
                var u = this.jsonSchema.lastUpdateTime;
                return u ? new Date(u).getTime() : new Date().getTime();
              }),
              (t.indexRoute2keyRoute = function (u) {
                return (0, s.indexRoute2keyRoute)(u, this.jsonSchema);
              }),
              (t.keyRoute2indexRoute = function (u) {
                return (0, s.keyRoute2indexRoute)(u, this.jsonSchema);
              }),
              (t.getSchemaByIndexRoute = function (u) {
                return (0, s.getSchemaByIndexRoute)(u, this.jsonSchema, !0);
              }),
              (t.getSchemaByKeyRoute = function (u) {
                return (0, s.getSchemaByKeyRoute)(u, this.jsonSchema, !0);
              }),
              u
            );
          })();
        function fu(u) {
          return 'string' == typeof u ? u.trim().toLowerCase() : '';
        }
        function hu(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, D = Array(e); t < e; t++) D[t] = u[t];
          return D;
        }
        function yu(u) {
          return !(null == u || !u.readOnly) && 'event-action' !== fu(u.type);
        }
        function gu(u) {
          var e;
          return (
            !!yu(u) ||
            ('array' === (null == u ? void 0 : u.type)
              ? gu(u.items)
              : 'object' === (null == u ? void 0 : u.type) &&
                Object.values(
                  null !== (e = u.properties) && void 0 !== e ? e : {},
                ).some(gu))
          );
        }
        function bu(u, e, t) {
          void 0 === t && (t = !1);
          for (
            var D,
              n = u,
              r = (function (u, e) {
                var t =
                  ('undefined' != typeof Symbol && u[Symbol.iterator]) ||
                  u['@@iterator'];
                if (t) return (t = t.call(u)).next.bind(t);
                if (
                  Array.isArray(u) ||
                  (t = (function (u, e) {
                    if (u) {
                      if ('string' == typeof u) return hu(u, e);
                      var t = {}.toString.call(u).slice(8, -1);
                      return (
                        'Object' === t &&
                          u.constructor &&
                          (t = u.constructor.name),
                        'Map' === t || 'Set' === t
                          ? Array.from(u)
                          : 'Arguments' === t ||
                              /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                            ? hu(u, e)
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
            !(D = r()).done;
          ) {
            var a,
              o = D.value;
            if (yu(n)) return !0;
            n =
              'array' === (null == n ? void 0 : n.type)
                ? n.items
                : null == n || null === (a = n.properties) || void 0 === a
                  ? void 0
                  : a[o];
          }
          return t ? yu(n) : gu(n);
        }
        function Su(u, e, t, D) {
          (void 0 === t && (t = 5), void 0 === D && (D = !0));
          var n = Number.isSafeInteger(t) && t > 0 ? t : 5,
            r = D ? Math.ceil(u / n) : 1,
            a = Math.max(1, Math.min(e, r)),
            o = (a - 1) * n;
          return { page: a, start: o, end: D ? o + n : u, pageSize: n };
        }
        ((0, c.__decorate)([E.observable], vu.prototype, 'pageScreen', void 0),
          (0, c.__decorate)([E.observable], vu.prototype, 'jsonSchema', void 0),
          (0, c.__decorate)(
            [E.action.bound],
            vu.prototype,
            'setPageScreen',
            null,
          ),
          (0, c.__decorate)(
            [E.action.bound],
            vu.prototype,
            'initJSONSchemaData',
            null,
          ),
          (0, c.__decorate)(
            [E.action.bound],
            vu.prototype,
            'JSONSchemaChange',
            null,
          ),
          (0, c.__decorate)([E.computed], vu.prototype, 'JSONSchemaObj', null),
          (0, c.__decorate)([E.computed], vu.prototype, 'lastUpdateTime', null),
          (0, c.__decorate)(
            [E.action.bound],
            vu.prototype,
            'indexRoute2keyRoute',
            null,
          ),
          (0, c.__decorate)(
            [E.action.bound],
            vu.prototype,
            'keyRoute2indexRoute',
            null,
          ),
          (0, c.__decorate)(
            [E.action.bound],
            vu.prototype,
            'getSchemaByIndexRoute',
            null,
          ),
          (0, c.__decorate)(
            [E.action.bound],
            vu.prototype,
            'getSchemaByKeyRoute',
            null,
          ));
        var wu = new WeakMap(),
          ju = 1;
        function Nu(u) {
          var e = wu.get(u);
          for (e || ((e = []), wu.set(u, e)); e.length < u.length;)
            e.push(ju++);
          return e;
        }
        var xu = require('antd');
        function Ou(u) {
          var e = !1;
          return (
            'Array' === Object.prototype.toString.call(u).slice(8, -1) &&
              (e = !0),
            e
          );
        }
        function ku(u) {
          var e = !1;
          return (
            'Object' === Object.prototype.toString.call(u).slice(8, -1) &&
              (e = !0),
            e
          );
        }
        function Ru(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, D = Array(e); t < e; t++) D[t] = u[t];
          return D;
        }
        var Ju = 0,
          Mu = (function () {
            function u(u) {
              var e = this;
              ((this.state = void 0),
                (this.rootJSONStore = {}),
                (this.editorKey = 'json-editor'),
                (this.triggerChange = !1),
                (this.lastUpdateTime = 0),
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
                (0, E.makeObservable)(this));
            }
            var t,
              D,
              n = u.prototype;
            return (
              (n.initEditorKey = function (u) {
                this.editorKey = u
                  ? (function (u, e) {
                      return (
                        encodeURIComponent('json-editor-' + u) +
                        ':' +
                        (null != e ? e : '') +
                        '|'
                      );
                    })(u, this.options.documentVersion)
                  : 'anonymous:' + Date.now() + ':' + ++Ju + '|';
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
                if (!A()(u, this.jsonData) && t && !(0, s.isEmptySchema)(t)) {
                  this.initJsonData = du(this.jsonData);
                  var D = (0, s.schema2json)(
                    t,
                    'object' === t.type ? (null != u ? u : {}) : u,
                  );
                  this.jsonData = Cu(u, D, t.type);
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
              (t = n),
              ((D = { configurable: !0, enumerable: !0 }).get = function () {
                return (0, E.toJS)(this.jsonData);
              }),
              Object.defineProperty(t, 'JSONEditorObj', D),
              (n.jsonDataChange = function () {
                var u;
                this.updateLastTime();
                var t = this.JSONEditorObj;
                this.options.legacyTimestamp &&
                'object' ===
                  (null === (u = this.state.rootJSONStore.JSONSchemaStore) ||
                  void 0 === u ||
                  null === (u = u.jsonSchema) ||
                  void 0 === u
                    ? void 0
                    : u.type) &&
                ku(t) &&
                !Object.prototype.hasOwnProperty.call(t, 'lastUpdateTime')
                  ? this.onChange(
                      e()({}, t, { lastUpdateTime: this.lastUpdateTime }),
                    )
                  : this.onChange(t);
              }),
              (n.jsonChange = function (u) {
                var e;
                bu(
                  null === (e = this.state.rootJSONStore.JSONSchemaStore) ||
                    void 0 === e
                    ? void 0
                    : e.jsonSchema,
                  [],
                ) || ((this.jsonData = u), this.jsonDataChange());
              }),
              (n.getInitJsonDataByKeyRoute = function (u, e) {
                var t = e || this.initJsonData;
                return (0, s.getJsonDataByKeyRoute)(u, t, !0);
              }),
              (n.updateFormValueData = function (u, e, t) {
                var D,
                  n,
                  r,
                  a = (0, s.fieldPath)(u, this.jsonData);
                if (
                  !bu(
                    null === (D = this.state.rootJSONStore.JSONSchemaStore) ||
                      void 0 === D
                      ? void 0
                      : D.jsonSchema,
                    a,
                  ) &&
                  !a.some(function (u) {
                    return !u.trim() || '__proto__' === u;
                  })
                ) {
                  if (!1 !== this.options.cache && '' !== u) {
                    var o,
                      l,
                      i =
                        null ===
                          (o = (0, s.getSchemaByKeyRoute)(
                            u,
                            null ===
                              (l = this.state.rootJSONStore.JSONSchemaStore) ||
                              void 0 === l
                              ? void 0
                              : l.jsonSchema,
                          )) || void 0 === o
                          ? void 0
                          : o.type;
                    if (i) {
                      var F = this.editorKey + '-' + u + '-' + i;
                      null == e
                        ? su(F, 'json-editor-formData')
                        : ((n = F),
                          (r = { value: e, timestamp: Date.now() }),
                          Fu(n, r, 'json-editor-formData'));
                    }
                  }
                  if ('' !== u) {
                    var c = this.jsonData;
                    if (!c || 'object' != typeof c) return;
                    for (
                      var E,
                        C = a.pop(),
                        A = (function (u, e) {
                          var t =
                            ('undefined' != typeof Symbol &&
                              u[Symbol.iterator]) ||
                            u['@@iterator'];
                          if (t) return (t = t.call(u)).next.bind(t);
                          if (
                            Array.isArray(u) ||
                            (t = (function (u, e) {
                              if (u) {
                                if ('string' == typeof u) return Ru(u, e);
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
                                      ? Ru(u, e)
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
                        })(a);
                      !(E = A()).done;
                    ) {
                      var d = E.value;
                      if (
                        ((Object.prototype.hasOwnProperty.call(c, d) &&
                          null != c[d]) ||
                          (c[d] = {}),
                        'object' != typeof (c = c[d]))
                      )
                        return;
                    }
                    c[C] = e;
                  } else this.jsonData = e;
                  t || this.jsonDataChange();
                }
              }),
              (n.deleteArrayIndex = function (u, e) {
                var t;
                if (
                  !bu(
                    null === (t = this.state.rootJSONStore.JSONSchemaStore) ||
                      void 0 === t
                      ? void 0
                      : t.jsonSchema,
                    (0, s.fieldPath)(u, this.jsonData),
                    !0,
                  )
                ) {
                  var D = (0, s.getJsonDataByKeyRoute)(u, this.jsonData);
                  Ou(D) &&
                    (D.length > 0
                      ? (!1 !== this.options.cache && Eu(this.editorKey, u, e),
                        Nu(D).splice(e, 1),
                        D.splice(e, 1),
                        this.triggerChangeAction(),
                        this.jsonDataChange())
                      : xu.message.warning(
                          '删除失败，空数组对象暂无可删除子项。',
                        ));
                }
              }),
              (n.addArrayItem = function (u, e) {
                var t;
                if (
                  !bu(
                    null === (t = this.state.rootJSONStore.JSONSchemaStore) ||
                      void 0 === t
                      ? void 0
                      : t.jsonSchema,
                    (0, s.fieldPath)(u, this.jsonData),
                    !0,
                  )
                ) {
                  var D = (0, s.getJsonDataByKeyRoute)(u, this.jsonData);
                  if (Ou(D)) {
                    var n,
                      r,
                      a,
                      o =
                        null ===
                          (n = this.state.rootJSONStore.JSONSchemaStore) ||
                        void 0 === n ||
                        null === (r = n.getSchemaByKeyRoute) ||
                        void 0 === r
                          ? void 0
                          : r.call(n, u),
                      l = null == o ? void 0 : o['maximum-child'];
                    if (null != l && '' !== l && D.length >= l) return;
                    if (null == e) {
                      var i,
                        F =
                          null !== (i = null == o ? void 0 : o.items) &&
                          void 0 !== i
                            ? i
                            : { type: 'object' };
                      void 0 === (a = du((0, s.schema2json)(F, void 0))) &&
                        (a = 'number' === F.type ? 0 : '');
                    } else {
                      if (!Number.isInteger(e) || e < 0 || e >= D.length)
                        return;
                      a = (0, E.toJS)(D[e]);
                    }
                    var c = null == e ? D.length : Math.min(e + 1, D.length);
                    (!1 !== this.options.cache && Eu(this.editorKey, u, c),
                      (function (u, e) {
                        Nu(u).splice(e, 0, ju++);
                      })(D, c),
                      D.splice(c, 0, a),
                      this.triggerChangeAction(),
                      this.jsonDataChange());
                  } else
                    xu.message.warning('数据操作异常：当前元素不是数组类型。');
                }
              }),
              (n.sortArrayItem = function (u, e, t) {
                var D;
                if (
                  !bu(
                    null === (D = this.state.rootJSONStore.JSONSchemaStore) ||
                      void 0 === D
                      ? void 0
                      : D.jsonSchema,
                    (0, s.fieldPath)(u, this.jsonData),
                    !0,
                  )
                ) {
                  var n = (0, s.getJsonDataByKeyRoute)(u, this.jsonData);
                  if (Ou(n)) {
                    var r = du(n[e || 0]),
                      a = e;
                    if ('up' === t && a > 0) a -= 1;
                    else {
                      if ('up' === t && 0 === a)
                        return void xu.message.warning(
                          '数据操作异常：当前数组项已经是第一个元素了。',
                        );
                      if (
                        ('down' === t || !t) &&
                        ((a += 1), 'down' === t && a > n.length - 1)
                      )
                        return void xu.message.warning(
                          '数据操作异常：当前数组项已经是最后一个元素了。',
                        );
                    }
                    var o = du(n[a]);
                    if (void 0 !== r && void 0 !== o) {
                      !1 !== this.options.cache &&
                        Eu(this.editorKey, u, Math.min(e, a));
                      var l = Nu(n),
                        i = [l[a], l[e]];
                      ((l[e] = i[0]),
                        (l[a] = i[1]),
                        (n[e] = o),
                        (n[a] = r),
                        xu.message.success(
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
                    xu.message.warning('数据操作异常：当前元素不是数组类型。');
                }
              }),
              u
            );
          })();
        ((0, c.__decorate)(
          [E.observable],
          Mu.prototype,
          'rootJSONStore',
          void 0,
        ),
          (0, c.__decorate)(
            [E.observable],
            Mu.prototype,
            'triggerChange',
            void 0,
          ),
          (0, c.__decorate)(
            [E.observable],
            Mu.prototype,
            'lastUpdateTime',
            void 0,
          ),
          (0, c.__decorate)([E.observable], Mu.prototype, 'jsonData', void 0),
          (0, c.__decorate)(
            [E.observable],
            Mu.prototype,
            'initJsonData',
            void 0,
          ),
          (0, c.__decorate)([E.observable], Mu.prototype, 'options', void 0),
          (0, c.__decorate)([E.observable], Mu.prototype, 'onChange', void 0),
          (0, c.__decorate)(
            [E.action.bound],
            Mu.prototype,
            'initEditorKey',
            null,
          ),
          (0, c.__decorate)(
            [E.action.bound],
            Mu.prototype,
            'updateLastTime',
            null,
          ),
          (0, c.__decorate)(
            [E.action.bound],
            Mu.prototype,
            'triggerChangeAction',
            null,
          ),
          (0, c.__decorate)(
            [E.action.bound],
            Mu.prototype,
            'initJSONData',
            null,
          ),
          (0, c.__decorate)(
            [E.action.bound],
            Mu.prototype,
            'initOnChange',
            null,
          ),
          (0, c.__decorate)([E.action.bound], Mu.prototype, 'setOptions', null),
          (0, c.__decorate)([E.computed], Mu.prototype, 'JSONEditorObj', null),
          (0, c.__decorate)(
            [E.action.bound],
            Mu.prototype,
            'jsonDataChange',
            null,
          ),
          (0, c.__decorate)([E.action.bound], Mu.prototype, 'jsonChange', null),
          (0, c.__decorate)(
            [E.action.bound],
            Mu.prototype,
            'getInitJsonDataByKeyRoute',
            null,
          ),
          (0, c.__decorate)(
            [E.action.bound],
            Mu.prototype,
            'updateFormValueData',
            null,
          ),
          (0, c.__decorate)(
            [E.action.bound],
            Mu.prototype,
            'deleteArrayIndex',
            null,
          ),
          (0, c.__decorate)(
            [E.action.bound],
            Mu.prototype,
            'addArrayItem',
            null,
          ),
          (0, c.__decorate)(
            [E.action.bound],
            Mu.prototype,
            'sortArrayItem',
            null,
          ));
        var Tu = function () {
          ((this.JSONSchemaStore = void 0),
            (this.JSONEditorStore = void 0),
            (this.JSONSchemaStore = new vu(this)),
            (this.JSONEditorStore = new Mu(this)));
        };
        function Pu(u, e) {
          var t,
            D = null == u ? void 0 : u.readField,
            n = e && (0, s.getParentKeyRoute)(e);
          return (function (u, e) {
            if ('undefined' == typeof Proxy)
              return Object.assign({}, (0, s.objClone)(u), (0, s.objClone)(e));
            var t = {},
              D = function (t) {
                return Iu(e, t) ? e : u;
              },
              n = function (u) {
                return (
                  !Iu(t, u) &&
                    Iu(D(u), u) &&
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
                return Reflect.has(t, n) || Iu(e, n) || Iu(u, n);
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
        var Iu = function (u, e) {
          return null != u && Object.prototype.propertyIsEnumerable.call(u, e);
        };
        function Vu(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, D = Array(e); t < e; t++) D[t] = u[t];
          return D;
        }
        function Ku(u) {
          return (
            'function' == typeof u ||
            (null == u ? void 0 : u.$$typeof) ===
              Symbol.for('react.forward_ref') ||
            (null == u ? void 0 : u.$$typeof) === Symbol.for('react.memo') ||
            (null == u ? void 0 : u.$$typeof) === Symbol.for('react.lazy')
          );
        }
        function zu(u) {
          if ('undefined' == typeof window) return [];
          var e = fu(u);
          return Object.keys(window.JSONEditorCustomRenderers || {}).filter(
            function (u) {
              return fu(u) === e;
            },
          );
        }
        function _u(u) {
          var e,
            t = zu(u)[0];
          if (t) {
            var D =
                null === (e = window.JSONEditorCustomRenderers) || void 0 === e
                  ? void 0
                  : e[t],
              n = Ku(D) ? D : null == D ? void 0 : D.component;
            return Ku(n) ? n : void 0;
          }
        }
        function Lu(u) {
          var e = u.$$typeof,
            t =
              e === Symbol.for('react.memo') || e === Symbol.for('react.lazy')
                ? u
                : (0, F.observer)(u);
          return (0, F.inject)(function (u) {
            return {
              schemaStore: u.JSONSchemaStore,
              jsonStore: u.JSONEditorStore,
            };
          })(t);
        }
        var Hu = E.observable.map(void 0, { deep: !1 });
        function qu(u) {
          return Hu.get(fu(u));
        }
        function Wu(u) {
          return function (t) {
            var D = Uu(e()({}, u, { component: t }));
            return null == D ? void 0 : D.component;
          };
        }
        function Uu(u) {
          var t = fu(null == u ? void 0 : u.type);
          if (t)
            if (Ku(u.component)) {
              if (!Hu.has(t)) {
                var D = Lu(u.component);
                return (
                  (0, E.runInAction)(function () {
                    return Hu.set(t, D);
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
        function $u(u) {
          var e = fu('string' == typeof u ? u : null == u ? void 0 : u.type);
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
                          if ('string' == typeof u) return Vu(u, e);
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
                                ? Vu(u, e)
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
                  })(zu(u));
                !(e = t()).done;
              ) {
                var D = e.value;
                delete window.JSONEditorCustomRenderers[D];
              }
            })(e),
            (0, E.runInAction)(function () {
              return Hu.delete(e);
            }));
        }
        function Zu(u, e) {
          var t = null == u ? void 0 : u.type;
          return a.createElement(
            'div',
            { className: 'RuntimeError', role: 'alert' },
            '字段 ',
            a.createElement('code', null, e || '$'),
            ' 缺少渲染器',
            a.createElement('code', null, fu(t) ? t : '（未指定类型）'),
            '，请检查类型名或加载对应插件。',
          );
        }
        var Gu = require('@ant-design/icons'),
          Yu = require('react-ace'),
          Xu = t.n(Yu);
        function Qu(u) {
          return JSON.stringify(void 0 === u ? {} : u, null, 2);
        }
        (require('ace-builds/src-noconflict/mode-json'),
          require('ace-builds/src-noconflict/theme-solarized_light'),
          t(5040));
        var ue,
          ee = (function (u) {
            function e() {
              for (
                var e, t = arguments.length, D = new Array(t), n = 0;
                n < t;
                n++
              )
                D[n] = arguments[n];
              return (
                ((e = u.call.apply(u, [this].concat(D)) || this).state = {
                  draft: Qu(e.props.jsonData),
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
                    var r;
                    try {
                      r = JSON.parse(n);
                      var a = e.props.kind;
                      if (
                        ('number' === a || 'boolean' === a || 'string' === a) &&
                        typeof r !== a
                      )
                        throw new Error('根值类型应为 ' + a);
                      if ('array' === a && !Array.isArray(r))
                        throw new Error('请输入 JSON 数组');
                      if (
                        ('object' === a || 'schema' === a) &&
                        (!r || 'object' != typeof r || Array.isArray(r))
                      )
                        throw new Error('请输入 JSON 对象');
                      if ('schema' === a && 'string' != typeof r.type)
                        throw new Error('Schema 缺少 type 字段');
                    } catch (t) {
                      return void (u && e.setState({ error: t.message }));
                    }
                    ((e.emitted = r),
                      (e.hasEmitted = !0),
                      u && e.setState({ error: '' }),
                      null === (t = (D = e.props).onChange) ||
                        void 0 === t ||
                        t.call(D, r));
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
            r()(e, u);
            var t = e.prototype;
            return (
              (t.componentDidUpdate = function (u) {
                if (
                  !A()(u.jsonData, this.props.jsonData) ||
                  u.readOnly !== this.props.readOnly
                ) {
                  var e = this.props.jsonData,
                    t = this.emitted;
                  (!this.props.readOnly && this.hasEmitted && A()(e, t)) ||
                    (clearTimeout(this.timer),
                    (this.pending = void 0),
                    (this.hasEmitted = !1),
                    this.setState({ draft: Qu(e), error: '' }));
                }
              }),
              (t.componentWillUnmount = function () {
                this.flush(!1);
              }),
              (t.render = function () {
                var u = this,
                  e = this.props,
                  t = e.readOnly,
                  D = e.maxLines,
                  n = this.state,
                  r = n.error,
                  o = n.draft;
                return a.createElement(
                  'div',
                  { className: 'json-view-box' },
                  t &&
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
                  a.createElement(Xu(), {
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
              e
            );
          })(a.PureComponent),
          te = ee;
        function De(u) {
          var e, t;
          if (
            !1 !==
            (null === (e = this.props.jsonStore) ||
            void 0 === e ||
            null === (e = e.options) ||
            void 0 === e
              ? void 0
              : e.cache)
          ) {
            var D = this.props.targetJsonSchema,
              n = this.props.jsonStore || {},
              r = n.editorKey,
              a = void 0 === r ? 'json-editor' : r,
              o = n.options,
              l = n.getJSONDataByKeyRoute,
              i = n.updateFormValueData,
              F = D.type,
              c = u || this.props.keyRoute,
              E = cu(a + '-' + c + '-' + F, 'json-editor-formData');
            if (E && void 0 !== E.value && null !== E.value) {
              var C = E.value;
              if (
                ('input-table' === F && (C = (0, s.inputTableValue)(D, C)),
                (0, s.isBorderType)(F) &&
                  'theme' === D.borderMode &&
                  (C = (0, s.themeBorderValue)(C)),
                E.timestamp >
                  (null !== (t = null == o ? void 0 : o.documentVersion) &&
                  void 0 !== t
                    ? t
                    : 0))
              ) {
                var A = l(c);
                JSON.stringify(A) !== JSON.stringify(C) && i(c, C);
              }
            }
          }
        }
        function ne() {
          return (
            (ne = Object.assign
              ? Object.assign.bind()
              : function (u) {
                  for (var e = 1; e < arguments.length; e++) {
                    var t = arguments[e];
                    for (var D in t)
                      ({}).hasOwnProperty.call(t, D) && (u[D] = t[D]);
                  }
                  return u;
                }),
            ne.apply(null, arguments)
          );
        }
        t(800);
        var re,
          ae = function (u) {
            return a.createElement(
              'svg',
              ne(
                { width: 16, height: 16, xmlns: 'http://www.w3.org/2000/svg' },
                u,
              ),
              ue ||
                (ue = a.createElement('path', {
                  d: 'M15.5 2a.5.5 0 0 1 .09.992L15.5 3H14v10.6a2.4 2.4 0 0 1-2.4 2.4H4.4A2.4 2.4 0 0 1 2 13.6V3H.5a.5.5 0 0 1-.09-.992L.5 2h15ZM13 3H3v10.6a1.4 1.4 0 0 0 1.265 1.394L4.4 15h7.2a1.4 1.4 0 0 0 1.394-1.265L13 13.6V3ZM6 6a.5.5 0 0 1 .492.41l.008.09v5a.5.5 0 0 1-.992.09L5.5 11.5v-5A.5.5 0 0 1 6 6Zm4 0a.5.5 0 0 1 .492.41l.008.09v5a.5.5 0 0 1-.992.09L9.5 11.5v-5A.5.5 0 0 1 10 6Zm.5-6a.5.5 0 0 1 .09.992L10.5 1h-5a.5.5 0 0 1-.09-.992L5.5 0h5Z',
                  fill: 'currentColor',
                  fillRule: 'evenodd',
                })),
            );
          };
        function oe() {
          return (
            (oe = Object.assign
              ? Object.assign.bind()
              : function (u) {
                  for (var e = 1; e < arguments.length; e++) {
                    var t = arguments[e];
                    for (var D in t)
                      ({}).hasOwnProperty.call(t, D) && (u[D] = t[D]);
                  }
                  return u;
                }),
            oe.apply(null, arguments)
          );
        }
        var le,
          ie = function (u) {
            return a.createElement(
              'svg',
              oe(
                { width: 16, height: 16, xmlns: 'http://www.w3.org/2000/svg' },
                u,
              ),
              re ||
                (re = a.createElement('path', {
                  d: 'M10.286 4C11.232 4 12 4.768 12 5.714v8.572c0 .946-.768 1.714-1.714 1.714H1.714A1.714 1.714 0 0 1 0 14.286V5.714C0 4.768.768 4 1.714 4h8.572Zm-.12 1H1.834A.833.833 0 0 0 1 5.833v8.334c0 .46.373.833.833.833h8.334c.46 0 .833-.373.833-.833V5.833A.833.833 0 0 0 10.167 5ZM6 7.429c.237 0 .429.191.429.428l-.001 1.714h1.715a.429.429 0 0 1 0 .858H6.428v1.714a.429.429 0 1 1-.857 0v-1.714H3.857a.429.429 0 1 1 0-.858h1.714V7.857c0-.237.192-.428.429-.428ZM14.286 0C15.232 0 16 .768 16 1.714v8.572c0 .946-.768 1.714-1.714 1.714H13v-1h1.167c.46 0 .833-.373.833-.833V1.833A.833.833 0 0 0 14.167 1H5.833A.833.833 0 0 0 5 1.833V3H4V1.714C4 .768 4.768 0 5.714 0h8.572Z',
                  fill: 'currentColor',
                  fillRule: 'evenodd',
                })),
            );
          };
        function Fe() {
          return (
            (Fe = Object.assign
              ? Object.assign.bind()
              : function (u) {
                  for (var e = 1; e < arguments.length; e++) {
                    var t = arguments[e];
                    for (var D in t)
                      ({}).hasOwnProperty.call(t, D) && (u[D] = t[D]);
                  }
                  return u;
                }),
            Fe.apply(null, arguments)
          );
        }
        var ce = function (u) {
          return a.createElement(
            'svg',
            Fe(
              { viewBox: '0 0 1025 1024', xmlns: 'http://www.w3.org/2000/svg' },
              u,
            ),
            le ||
              (le = a.createElement('path', {
                d: 'M293.069 755.2c-12.083 0-24.269-4.25-33.997-12.902L0 512l273.46-243.098c21.094-18.688 53.452-16.896 72.242 4.25 18.79 21.146 16.896 53.504-4.25 72.294L154.113 512l172.954 153.702c21.145 18.79 23.04 51.15 4.25 72.295-10.087 11.417-24.167 17.203-38.247 17.203zm457.984-.102L1024.512 512 765.44 281.702c-21.146-18.79-53.504-16.896-72.243 4.25-18.79 21.146-16.896 53.504 4.25 72.294L870.4 512 683.06 678.502c-21.146 18.79-23.04 51.15-4.25 72.295C688.896 762.214 702.976 768 717.056 768c12.083 0 24.269-4.25 33.997-12.902zm-239.514 72.55 102.4-614.4c4.66-27.904-14.182-54.272-42.086-58.931-28.007-4.71-54.323 14.182-58.88 42.086l-102.4 614.4c-4.66 27.904 14.182 54.272 42.086 58.931a52.65 52.65 0 0 0 8.448.666c24.576 0 46.285-17.766 50.432-42.752z',
                fill: 'currentColor',
              })),
          );
        };
        function se(u) {
          var e = u.boxTitle,
            t = u.title,
            D = u.isClosed,
            n = u.onToggle,
            r = u.jsonView,
            o = u.onToggleSource,
            l = u.onAdd,
            i = t || e,
            F = D ? Gu.RightOutlined : Gu.DownOutlined;
          return a.createElement(
            'div',
            { className: 'element-title je-panel-header', onClick: n },
            a.createElement('span', { className: 'title-text', title: e }, e),
            l &&
              a.createElement(
                xu.Tooltip,
                { title: '添加数据项' },
                a.createElement(
                  'button',
                  {
                    type: 'button',
                    className: 'je-action array-add-child-btn',
                    'aria-label': '添加' + i + '项',
                    onClick: function (u) {
                      (u.stopPropagation(), l());
                    },
                  },
                  a.createElement(Gu.PlusOutlined, { 'aria-hidden': 'true' }),
                ),
              ),
            o &&
              a.createElement(
                'button',
                {
                  type: 'button',
                  className: 'je-action display-source-btn',
                  'aria-pressed': r,
                  'aria-label': (r ? '关闭' : '开启') + i + '源码',
                  onClick: function (u) {
                    (u.stopPropagation(), o());
                  },
                },
                a.createElement(
                  xu.Tooltip,
                  { title: r ? '关闭源码模式' : '开启源码模式' },
                  a.createElement(ce, {
                    className: r ? 'info-icon active' : 'info-icon',
                  }),
                ),
              ),
            a.createElement(
              'button',
              {
                type: 'button',
                className: 'je-action je-collapse',
                'aria-label': (D ? '展开' : '折叠') + i,
                'aria-expanded': !D,
              },
              a.createElement(F, {
                className: 'close-operate-btn',
                'aria-hidden': 'true',
              }),
            ),
          );
        }
        Uu({
          type: 'array',
          component: (function (u) {
            function t(t) {
              var D;
              return (
                ((D = u.call(this, t) || this).panel = a.createRef()),
                (D.focusRow = function (u) {
                  requestAnimationFrame(function () {
                    var e,
                      t,
                      n = D.panel.current;
                    if (n) {
                      var r = n.querySelectorAll(
                        ':scope > .array-content > .array-item > .array-item-header > button',
                      );
                      null ===
                        (e =
                          null !== (t = r[Math.min(u, r.length - 1)]) &&
                          void 0 !== t
                            ? t
                            : n.querySelector('.array-add-child-btn')) ||
                        void 0 === e ||
                        e.focus();
                    }
                  });
                }),
                (D.addArrayItem = function (u, t, n) {
                  var r = (D.props.jsonStore || {}).addArrayItem,
                    a = D.props.targetJsonSchema['maximum-child'];
                  if (t && null != a && '' !== a && t.length >= a)
                    xu.message.warning('添加失败，最多可添加' + a + '个子项');
                  else {
                    var o = void 0 === n ? t.length : n + 1,
                      l = D.props.targetJsonSchema,
                      i = l.pageSize,
                      F = l.enablePagination;
                    r(u, n);
                    var c = Su(t.length, 1, i).pageSize;
                    D.setState(
                      e()(
                        { page: !1 === F ? 1 : Math.floor(o / c) + 1 },
                        void 0 === n ? { activeRowId: Nu(t)[o] } : {},
                      ),
                    );
                  }
                }),
                (D.deleteArrItem = function (u, e, t) {
                  var n = (D.props.jsonStore || {}).deleteArrayIndex,
                    r = D.props.targetJsonSchema['minimum-child'];
                  t && r && t.length <= r
                    ? xu.message.warning(
                        '删除失败，至少需要保留' + r + '个子项',
                      )
                    : n(u, e);
                }),
                (D.elemHoverEnterEvent = function (u, e) {
                  (u.stopPropagation(),
                    e !== D.state.hoverIndex && D.setState({ hoverIndex: e }));
                }),
                (D.elemHoverLeaveEvent = function (u, e) {
                  (u.stopPropagation(),
                    e === D.state.hoverIndex && D.setState({ hoverIndex: -1 }));
                }),
                (D.state = {
                  currentActiveArrIndex: -1,
                  page: 1,
                  jsonView: !1,
                  isClosed: !1,
                  hoverIndex: -1,
                }),
                (D.addArrayItem = D.addArrayItem.bind(D)),
                (D.deleteArrItem = D.deleteArrItem.bind(D)),
                (D.elemHoverEnterEvent = D.elemHoverEnterEvent.bind(D)),
                (D.elemHoverLeaveEvent = D.elemHoverLeaveEvent.bind(D)),
                (D.collapseChange = D.collapseChange.bind(D)),
                (D.arrayCollapseChange = D.arrayCollapseChange.bind(D)),
                D
              );
            }
            r()(t, u);
            var D = t.prototype;
            return (
              (D.componentWillMount = function () {
                De.call(this);
              }),
              (D.componentWillReceiveProps = function (u) {
                u.keyRoute !== this.props.keyRoute && De.call(this, u.keyRoute);
              }),
              (D.collapseChange = function (u) {
                var e,
                  t,
                  D = this.props.keyRoute,
                  n =
                    !1 !==
                    (null === (e = this.props.jsonStore.options) || void 0 === e
                      ? void 0
                      : e.cache)
                      ? cu(this.props.jsonStore.editorKey + 'collapse:' + D)
                      : void 0,
                  r = null != n ? n : this.state.isClosed;
                (this.setState({ isClosed: !r }),
                  u.preventDefault(),
                  u.stopPropagation(),
                  !1 !==
                    (null === (t = this.props.jsonStore) ||
                    void 0 === t ||
                    null === (t = t.options) ||
                    void 0 === t
                      ? void 0
                      : t.cache) &&
                    Fu(this.props.jsonStore.editorKey + 'collapse:' + D, !r));
              }),
              (D.arrayCollapseChange = function (u, e, t, D) {
                var n,
                  r = this.props.keyRoute,
                  a = D ? -1 : e;
                (this.setState({
                  activeRowId: D ? null : t,
                  currentActiveArrIndex: a,
                }),
                  u.preventDefault(),
                  u.stopPropagation(),
                  !1 !==
                    (null === (n = this.props.jsonStore) ||
                    void 0 === n ||
                    null === (n = n.options) ||
                    void 0 === n
                      ? void 0
                      : n.cache) &&
                    Fu(this.props.jsonStore.editorKey + 'active:' + r, a));
              }),
              (D.render = function () {
                var u,
                  e,
                  t,
                  D,
                  n,
                  r = this,
                  o = this.props,
                  l = o.schemaStore,
                  i = o.jsonStore,
                  F = (l || {}).pageScreen,
                  c = i || {},
                  C = c.getJSONDataByKeyRoute,
                  A = c.sortArrayItem,
                  d = this.props,
                  p = d.keyRoute,
                  m = d.jsonKey,
                  B = d.nodeKey,
                  v = d.indexRoute,
                  f = d.targetJsonSchema,
                  h = d.renderChild,
                  y = this.state,
                  g = y.jsonView,
                  b = y.isClosed,
                  S = y.currentActiveArrIndex,
                  w = f.type,
                  j = null === (u = f.showCodeViewBtn) || void 0 === u || u,
                  N = (i.readField || C)(p);
                Ou(N) || (N = []);
                var x = Nu(N),
                  O = null === (e = f.enablePagination) || void 0 === e || e,
                  k = Su(N.length, this.state.page, f.pageSize, O),
                  R = k.page,
                  J = k.start,
                  M = k.end,
                  T = k.pageSize,
                  P = f.items,
                  I = b,
                  V =
                    !1 ===
                    (null === (t = this.props.jsonStore) ||
                    void 0 === t ||
                    null === (t = t.options) ||
                    void 0 === t
                      ? void 0
                      : t.cache)
                      ? void 0
                      : cu(this.props.jsonStore.editorKey + 'collapse:' + p);
                void 0 !== V && (I = V);
                var K = S,
                  z =
                    !1 ===
                    (null === (D = this.props.jsonStore) ||
                    void 0 === D ||
                    null === (D = D.options) ||
                    void 0 === D
                      ? void 0
                      : D.cache)
                      ? void 0
                      : cu(this.props.jsonStore.editorKey + 'active:' + p);
                void 0 !== z && (K = z);
                var _ = this.state.activeRowId,
                  L = void 0 === _ ? x[K] : _,
                  H =
                    null !== (n = f.boxTitle) && void 0 !== n ? n : '数据配置',
                  q = f.style ? Au((0, E.toJS)(f.style)) : {},
                  W = f.titleStyle ? Au((0, E.toJS)(f.titleStyle)) : {},
                  U = f.contentStyle ? Au((0, E.toJS)(f.contentStyle)) : {};
                return a.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === F
                        ? 'wide-screen-element-warp'
                        : 'mobile-screen-element-warp',
                    id: B,
                    style: q,
                  },
                  a.createElement(
                    'div',
                    { className: 'element-title', style: W },
                    a.createElement(
                      xu.Tooltip,
                      {
                        title: 'wideScreen' === F ? f.description : '',
                        placement: 'top',
                      },
                      a.createElement(
                        'span',
                        { className: 'title-text', title: f.title },
                        f.title,
                        f.showKey &&
                          a.createElement(
                            'span',
                            null,
                            '（',
                            (0, s.truncate)(m, { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === F &&
                      f.description &&
                      a.createElement(
                        xu.Tooltip,
                        { title: f.description, placement: 'top' },
                        a.createElement(Gu.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  a.createElement(
                    'div',
                    {
                      ref: this.panel,
                      className: 'array-schema-box content-item',
                      style: U,
                    },
                    a.createElement(se, {
                      boxTitle: H,
                      title: f.title,
                      isClosed: I,
                      onToggle: this.collapseChange,
                      jsonView: g,
                      onToggleSource: j
                        ? function () {
                            return r.setState({ jsonView: !g });
                          }
                        : void 0,
                      onAdd: f.readOnly
                        ? void 0
                        : function () {
                            return r.addArrayItem(p, N);
                          },
                    }),
                    a.createElement(
                      'div',
                      {
                        className:
                          'array-content ' +
                          (g ? 'json-view-array' : '') +
                          ' ' +
                          (I ? 'closed' : ''),
                      },
                      !g &&
                        !N.length &&
                        a.createElement(
                          'div',
                          { className: 'array-empty' },
                          '暂无数据',
                        ),
                      !g &&
                        Ou(N) &&
                        N.slice(J, M).map(function (u, e) {
                          var t = J + e,
                            D = B + '-array-items-' + x[t],
                            n = v ? v + '-0' : '0',
                            o = p ? p + '-' + t : '' + t;
                          return a.createElement(
                            'div',
                            { className: 'array-item', key: D },
                            a.createElement(
                              'div',
                              {
                                className: 'array-item-header',
                                onClick: function (u) {
                                  r.arrayCollapseChange(u, t, x[t], L === x[t]);
                                },
                                onMouseMove: function (u) {
                                  r.elemHoverEnterEvent(u, t);
                                },
                                onMouseLeave: function (u) {
                                  r.elemHoverLeaveEvent(u, t);
                                },
                              },
                              a.createElement(
                                'button',
                                {
                                  className: 'je-action array-title-text',
                                  type: 'button',
                                  'aria-expanded': L === x[t],
                                  'aria-label':
                                    (P.title || '数组项') +
                                    ' 第' +
                                    (t + 1) +
                                    '行',
                                },
                                P.title,
                                '/',
                                t + 1,
                              ),
                              a.createElement(
                                'div',
                                { className: 'array-operate-box' },
                                L !== x[t]
                                  ? a.createElement(Gu.RightOutlined, {
                                      className:
                                        'close-operate-btn array-operate-btn',
                                    })
                                  : a.createElement(Gu.DownOutlined, {
                                      className:
                                        'close-operate-btn array-operate-btn',
                                    }),
                                !f.readOnly &&
                                  a.createElement(
                                    a.Fragment,
                                    null,
                                    ' ',
                                    a.createElement(
                                      xu.Tooltip,
                                      {
                                        title: '删除' + P.title + '/' + (t + 1),
                                      },
                                      a.createElement(
                                        xu.Popconfirm,
                                        {
                                          placement: 'top',
                                          title:
                                            '确定要删除' +
                                            P.title +
                                            '/' +
                                            (t + 1) +
                                            '吗？',
                                          onCancel: function (u) {
                                            (null == u || u.preventDefault(),
                                              null == u || u.stopPropagation());
                                          },
                                          onConfirm: function (u) {
                                            (r.deleteArrItem(p, t, N),
                                              r.focusRow(e),
                                              null == u || u.preventDefault(),
                                              null == u || u.stopPropagation());
                                          },
                                          okButtonProps: { autoFocus: !0 },
                                          okText: '确定',
                                          cancelText: '取消',
                                        },
                                        a.createElement(
                                          'button',
                                          {
                                            type: 'button',
                                            className: 'je-action',
                                            'aria-label':
                                              '删除第' + (t + 1) + '行',
                                            onClick: function (u) {
                                              (null == u || u.preventDefault(),
                                                null == u ||
                                                  u.stopPropagation());
                                            },
                                          },
                                          a.createElement(ae, {
                                            className:
                                              'delete-operate-btn array-operate-btn',
                                            'aria-hidden': 'true',
                                          }),
                                        ),
                                      ),
                                    ),
                                    a.createElement(
                                      xu.Tooltip,
                                      {
                                        title: '复制' + P.title + '/' + (t + 1),
                                      },
                                      a.createElement(
                                        'button',
                                        {
                                          type: 'button',
                                          className: 'je-action',
                                          'aria-label':
                                            '复制第' + (t + 1) + '行',
                                          onClick: function (u) {
                                            (r.addArrayItem(p, N, t),
                                              u.preventDefault(),
                                              u.stopPropagation());
                                          },
                                        },
                                        a.createElement(ie, {
                                          className: 'array-operate-btn',
                                          'aria-hidden': 'true',
                                        }),
                                      ),
                                    ),
                                    0 !== t &&
                                      a.createElement(
                                        xu.Tooltip,
                                        { title: '向上移动' },
                                        a.createElement(
                                          'button',
                                          {
                                            type: 'button',
                                            className:
                                              'je-action array-operate-btn',
                                            'aria-label':
                                              '向上移动第' + (t + 1) + '行',
                                            onClick: function (u) {
                                              (A(p, t, 'up'),
                                                null == u || u.preventDefault(),
                                                null == u ||
                                                  u.stopPropagation());
                                            },
                                          },
                                          a.createElement(Gu.ArrowUpOutlined, {
                                            'aria-hidden': 'true',
                                          }),
                                        ),
                                      ),
                                    t !== N.length - 1 &&
                                      a.createElement(
                                        xu.Tooltip,
                                        { title: '向下移动' },
                                        a.createElement(
                                          'button',
                                          {
                                            type: 'button',
                                            className:
                                              'je-action array-operate-btn',
                                            'aria-label':
                                              '向下移动第' + (t + 1) + '行',
                                            onClick: function (u) {
                                              (null != p &&
                                                (null == A || A(p, t, 'down')),
                                                null == u || u.preventDefault(),
                                                null == u ||
                                                  u.stopPropagation());
                                            },
                                          },
                                          a.createElement(
                                            Gu.ArrowDownOutlined,
                                            { 'aria-hidden': 'true' },
                                          ),
                                        ),
                                      ),
                                  ),
                              ),
                            ),
                            a.createElement(
                              'div',
                              {
                                className:
                                  'array-item-content ' +
                                  (L === x[t] ? 'open' : 'closed'),
                              },
                              h({
                                parentType: w,
                                jsonKey: 'items',
                                indexRoute: n,
                                keyRoute: o,
                                nodeKey: D,
                                targetJsonSchema: P,
                                isArrayItem: !0,
                                arrIndex: t,
                              }),
                            ),
                          );
                        }),
                      !g &&
                        O &&
                        N.length > T &&
                        a.createElement(xu.Pagination, {
                          align: 'end',
                          current: R,
                          pageSize: T,
                          total: N.length,
                          showSizeChanger: !1,
                          onChange: function (u) {
                            return r.setState({ page: u });
                          },
                        }),
                      g &&
                        a.createElement(te, {
                          kind: 'array',
                          jsonData: i.getJSONDataByKeyRoute(p),
                          readOnly: gu(f),
                          onChange: function (u) {
                            return p
                              ? i.updateFormValueData(p, u)
                              : i.jsonChange(u);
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
        var Ee = require('lodash');
        Uu({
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
              var D = t.prototype;
              return (
                (D.componentWillMount = function () {
                  De.call(this);
                }),
                (D.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    De.call(this, u.keyRoute);
                }),
                (D.collapseChange = function (u) {
                  var e,
                    t,
                    D = this.props.keyRoute,
                    n =
                      !1 !==
                      (null === (e = this.props.jsonStore.options) ||
                      void 0 === e
                        ? void 0
                        : e.cache)
                        ? cu(this.props.jsonStore.editorKey + 'collapse:' + D)
                        : void 0,
                    r = null != n ? n : this.state.isClosed;
                  (this.setState({ isClosed: !r }),
                    u.preventDefault(),
                    u.stopPropagation(),
                    !1 !==
                      (null === (t = this.props.jsonStore) ||
                      void 0 === t ||
                      null === (t = t.options) ||
                      void 0 === t
                        ? void 0
                        : t.cache) &&
                      Fu(this.props.jsonStore.editorKey + 'collapse:' + D, !r));
                }),
                (D.render = function () {
                  var u,
                    t,
                    D,
                    n,
                    r,
                    o,
                    l,
                    i = this,
                    F = this.props,
                    c = F.schemaStore,
                    C = F.jsonStore,
                    A = (c || {}).pageScreen,
                    d = ((C || {}).getJSONDataByKeyRoute, this.props),
                    p = d.indexRoute,
                    m = d.jsonKey,
                    B = d.nodeKey,
                    v = d.keyRoute,
                    f = d.targetJsonSchema,
                    h = d.isArrayItem,
                    y = d.renderChild,
                    g = this.state,
                    b = g.jsonView,
                    S = g.isClosed,
                    w = null === (u = f.showCodeViewBtn) || void 0 === u || u,
                    j =
                      null ===
                        (t =
                          null !== (D = this.props.wrapWithPanel) &&
                          void 0 !== D
                            ? D
                            : f.wrapWithPanel) ||
                      void 0 === t ||
                      t,
                    N = S,
                    x =
                      !1 ===
                      (null === (n = this.props.jsonStore) ||
                      void 0 === n ||
                      null === (n = n.options) ||
                      void 0 === n
                        ? void 0
                        : n.cache)
                        ? void 0
                        : cu(this.props.jsonStore.editorKey + 'collapse:' + v);
                  void 0 !== x && (N = x);
                  var O =
                      null !== (r = f.boxTitle) && void 0 !== r
                        ? r
                        : '对象配置',
                    k =
                      (null === (o = f.propertyOrder) || void 0 === o
                        ? void 0
                        : o.length) || 0,
                    R = null !== (l = f.enablePagination) && void 0 !== l && l,
                    J = Su(k, this.state.page, f.pageSize, R),
                    M = J.page,
                    T = J.start,
                    P = J.end,
                    I = J.pageSize,
                    V = f.style ? Au((0, E.toJS)(f.style)) : {},
                    K = f.titleStyle ? Au((0, E.toJS)(f.titleStyle)) : {},
                    z = f.contentStyle ? Au((0, E.toJS)(f.contentStyle)) : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === A
                          ? 'object-schema-warp wide-screen-element-warp'
                          : 'object-schema-warp mobile-screen-element-warp',
                      id: B,
                      style: V,
                    },
                    !h &&
                      j &&
                      a.createElement(
                        'div',
                        { className: 'element-title', style: K },
                        a.createElement(
                          xu.Tooltip,
                          {
                            title: 'wideScreen' === A ? f.description : '',
                            placement: 'top',
                          },
                          a.createElement(
                            'span',
                            { className: 'title-text', title: f.title },
                            f.title,
                            f.showKey &&
                              a.createElement(
                                'span',
                                null,
                                '（',
                                (0, s.truncate)(m || '', { length: 15 }),
                                '）',
                              ),
                          ),
                        ),
                        'mobileScreen' === A &&
                          f.description &&
                          a.createElement(
                            xu.Tooltip,
                            { title: f.description, placement: 'top' },
                            a.createElement(Gu.InfoCircleOutlined, {
                              className: 'info-icon',
                            }),
                          ),
                      ),
                    a.createElement(
                      'div',
                      {
                        className: 'element-title-card-warp content-item',
                        style: z,
                      },
                      !h &&
                        j &&
                        a.createElement(se, {
                          boxTitle: O,
                          title: f.title,
                          isClosed: N,
                          onToggle: this.collapseChange,
                          jsonView: b,
                          onToggleSource: w
                            ? function () {
                                return i.setState({ jsonView: !b });
                              }
                            : void 0,
                        }),
                      a.createElement(
                        'div',
                        {
                          className:
                            'content-item ' +
                            (!h && j ? 'object-content' : '') +
                            ' ' +
                            (b ? 'json-view-array' : '') +
                            ' ' +
                            (N ? 'closed' : ''),
                        },
                        !b &&
                          f.propertyOrder &&
                          f.propertyOrder.slice(T, P).map(function (u, t) {
                            if (!u.trim())
                              return a.createElement(
                                'p',
                                { role: 'alert', key: u },
                                '空字段名已保留，请在设计器中重命名后编辑。',
                              );
                            var D = T + t,
                              n = p ? p + '-' + D : '' + D,
                              r = v
                                ? v + '-' + (0, s.fieldSegment)(u)
                                : (0, s.fieldSegment)(u),
                              o = u,
                              l = f.properties[o],
                              F = l.type,
                              c = B + '-' + F + '-' + o;
                            return y(
                              e()(
                                {},
                                (0, Ee.omit)(i.props, ['wrapWithPanel']),
                                {
                                  parentType: F,
                                  jsonKey: o,
                                  indexRoute: n,
                                  keyRoute: r,
                                  nodeKey: c,
                                  targetJsonSchema: l,
                                },
                              ),
                            );
                          }),
                        !b &&
                          R &&
                          k > I &&
                          a.createElement(xu.Pagination, {
                            align: 'end',
                            current: M,
                            pageSize: I,
                            total: k,
                            showSizeChanger: !1,
                            onChange: function (u) {
                              return i.setState({ page: u });
                            },
                          }),
                        b &&
                          a.createElement(te, {
                            kind: 'object',
                            jsonData: C.getJSONDataByKeyRoute(v),
                            readOnly: gu(f),
                            onChange: function (u) {
                              return v
                                ? C.updateFormValueData(v, u)
                                : C.jsonChange(u);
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
        var Ce,
          Ae = xu.Select.Option,
          de = function (u, e) {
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
          pe = (function (u) {
            function e() {
              for (
                var e, t = arguments.length, D = new Array(t), n = 0;
                n < t;
                n++
              )
                D[n] = arguments[n];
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
                  return (D && null != t && D(t)) || '';
                }),
                (e.handleInputChange = function (u) {
                  var t = u.target.value;
                  e.handleValueChange(t);
                }),
                (e.handleValueChange = function (u) {
                  var t = e.props,
                    D = t.keyRoute,
                    n = (t.jsonStore || {}).updateFormValueData,
                    r =
                      '' +
                      u +
                      de(e.getCurQuantityString(), e.getDefaultUnit()).unit;
                  e.props.onChange ? e.props.onChange(r) : n(D, r);
                }),
                (e.handleUnitChange = function (u) {
                  var t = e.props,
                    D = t.keyRoute,
                    n = (t.jsonStore || {}).updateFormValueData,
                    r =
                      '' +
                      de(e.getCurQuantityString(), e.getDefaultUnit()).num +
                      u;
                  e.props.onChange ? e.props.onChange(r) : n(D, r);
                }),
                (e.getUnitSelect = function (u) {
                  var t = e.props.targetJsonSchema.properties.quantity,
                    D = [{ label: 'px', value: 'px' }];
                  return (
                    t && t.options && (D = t.options),
                    a.createElement(
                      xu.Select,
                      {
                        className: 'autoComplete-unit-suffix',
                        style: { display: 'inline-block' },
                        value: u,
                        onChange: e.handleUnitChange,
                      },
                      D.map(function (u) {
                        return a.createElement(
                          Ae,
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
            r()(e, u);
            var t = e.prototype;
            return (
              (t.componentWillMount = function () {
                De.call(this);
              }),
              (t.componentWillReceiveProps = function (u) {
                u.keyRoute !== this.props.keyRoute && De.call(this, u.keyRoute);
              }),
              (t.render = function () {
                var u = this.props,
                  e = u.schemaStore,
                  t = u.jsonStore,
                  D = (e || {}).pageScreen,
                  n = (t || {}).options,
                  r = this.props,
                  o = (r.keyRoute, r.jsonKey),
                  l = r.nodeKey,
                  i = r.targetJsonSchema,
                  F = i.readOnly || !1,
                  c = i.properties.unit,
                  C = this.getDefaultUnit(),
                  A = this.getCurQuantityString(),
                  d = de(A, C),
                  p = d.num,
                  m = d.unit,
                  B = pu(i.type),
                  v = i.autoComplete || !1,
                  f = n || {},
                  h = [];
                f.GlobalOptions &&
                  (0, s.isArray)(f.GlobalOptions) &&
                  (h = f.GlobalOptions);
                var y = i.options || h,
                  g = i.style ? Au((0, E.toJS)(i.style)) : {},
                  b = i.titleStyle ? Au((0, E.toJS)(i.titleStyle)) : {},
                  S = i.contentStyle ? Au((0, E.toJS)(i.contentStyle)) : {};
                return a.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === D
                        ? 'wide-screen-element-warp'
                        : 'mobile-screen-element-warp ' +
                          (B ? 'two-col-element-warp' : ''),
                    id: l,
                    style: g,
                  },
                  a.createElement(
                    'div',
                    { className: 'element-title', style: b },
                    a.createElement(
                      xu.Tooltip,
                      {
                        title: 'wideScreen' === D ? i.description : '',
                        placement: 'top',
                      },
                      a.createElement(
                        'span',
                        { className: 'title-text', title: i.title },
                        i.title,
                        i.showKey &&
                          a.createElement(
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
                      a.createElement(
                        xu.Tooltip,
                        { title: i.description, placement: 'top' },
                        a.createElement(Gu.InfoCircleOutlined, {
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
                      v &&
                        a.createElement(
                          a.Fragment,
                          null,
                          a.createElement(xu.AutoComplete, {
                            className: 'ant-input autoComplete-unit',
                            style: { display: 'inline-block' },
                            options: y,
                            disabled: F,
                            allowClear: !0,
                            placeholder:
                              c.placeholder ||
                              i.placeholder ||
                              '请输入' + c.title ||
                              0,
                            value: p || c.default,
                            onChange: this.handleValueChange,
                          }),
                          this.getUnitSelect(m),
                        ),
                      !v &&
                        a.createElement(xu.InputNumber, {
                          style: { display: 'inline-block', width: '120px' },
                          addonAfter: this.getUnitSelect(m),
                          disabled: F,
                          placeholder:
                            c.placeholder ||
                            i.placeholder ||
                            '请输入' + c.title ||
                            0,
                          value: '' !== p ? Number(p) : void 0,
                          onPressEnter: this.handleInputChange,
                          onBlur: this.handleInputChange,
                        }),
                    ),
                  ),
                );
              }),
              e
            );
          })(a.PureComponent);
        function me() {
          return (
            (me = Object.assign
              ? Object.assign.bind()
              : function (u) {
                  for (var e = 1; e < arguments.length; e++) {
                    var t = arguments[e];
                    for (var D in t)
                      ({}).hasOwnProperty.call(t, D) && (u[D] = t[D]);
                  }
                  return u;
                }),
            me.apply(null, arguments)
          );
        }
        Uu({ type: 'quantity', component: pe });
        var Be = function (u) {
            return a.createElement(
              'svg',
              me(
                {
                  width: 256,
                  height: 132,
                  xmlns: 'http://www.w3.org/2000/svg',
                },
                u,
              ),
              Ce ||
                (Ce = a.createElement(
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
          ve = (t(1369), xu.Select.Option),
          fe = (function (u) {
            function t(t) {
              var D;
              return (
                ((D = u.call(this, t) || this).spacing = {
                  margin: { top: '', right: '', bottom: '', left: '' },
                  padding: { top: '', right: '', bottom: '', left: '' },
                  quantity: 'px',
                }),
                (D.initSpacing = function () {
                  var u,
                    e,
                    t = (D.props.jsonStore || {}).getJSONDataByKeyRoute,
                    n = D.props,
                    r = n.keyRoute,
                    a = n.targetJsonSchema,
                    o = t && null != r && t(r),
                    l = a.properties.margin,
                    i = a.properties.padding,
                    F = a.properties.quantity;
                  D.spacing.quantity =
                    null !==
                      (u =
                        null !== (e = null == o ? void 0 : o.quantity) &&
                        void 0 !== e
                          ? e
                          : null == F
                            ? void 0
                            : F.default) && void 0 !== u
                      ? u
                      : 'px';
                  for (
                    var c = 0, s = ['margin', 'padding'];
                    c < s.length;
                    c++
                  ) {
                    var E,
                      C,
                      A = s[c],
                      d = 'margin' === A ? l : i,
                      p = D.expand(
                        null !==
                          (E =
                            null !== (C = null == o ? void 0 : o[A]) &&
                            void 0 !== C
                              ? C
                              : null == d
                                ? void 0
                                : d.default) && void 0 !== E
                          ? E
                          : 0,
                      ).map(function (u) {
                        return u.endsWith(D.spacing.quantity)
                          ? u.slice(0, -D.spacing.quantity.length)
                          : u;
                      }),
                      m = p[0],
                      B = p[1],
                      v = p[2],
                      f = p[3];
                    D.spacing[A] = { top: m, right: B, bottom: v, left: f };
                  }
                }),
                (D.setSpacing = function (u, t, n) {
                  var r,
                    a,
                    o,
                    l,
                    i,
                    F = D.props,
                    c = F.keyRoute,
                    s = F.jsonStore,
                    E = F.targetJsonSchema;
                  if (!E.readOnly) {
                    var C =
                        null !== (r = s.getJSONDataByKeyRoute(c)) &&
                        void 0 !== r
                          ? r
                          : {},
                      A = D.getStyleVal(t),
                      d = D.expand(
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
                    (n
                      ? (d[['top', 'right', 'bottom', 'left'].indexOf(n)] = A)
                      : d.fill(A),
                      s.updateFormValueData(
                        c,
                        e()({}, C, (((i = {})[u] = d.join(' ')), i)),
                      ),
                      D.initSpacing(),
                      D.setState({ renderAction: !D.state.renderAction }));
                  }
                }),
                (D.getQuantity = function (u) {
                  var e = D.props.targetJsonSchema.properties.quantity;
                  return u.quantity || e.default;
                }),
                (D.getSelectAfter = function (u) {
                  return a.createElement('span', null, D.getQuantity(u));
                }),
                (D.setType = function (u) {
                  D.setState({ type: u });
                }),
                (D.state = { type: 'all', renderAction: !1 }),
                D
              );
            }
            r()(t, u);
            var D = t.prototype;
            return (
              (D.componentWillMount = function () {
                this.initSpacing();
              }),
              (D.componentWillReceiveProps = function (u) {
                this.initSpacing();
              }),
              (D.expand = function (u) {
                var e,
                  t =
                    null !==
                      (e = String(u)
                        .trim()
                        .match(/(?:[^\s()]+\([^)]*\)|\S+)/g)) && void 0 !== e
                      ? e
                      : ['0'],
                  D = t[0],
                  n = t[1],
                  r = void 0 === n ? D : n,
                  a = t[2],
                  o = void 0 === a ? D : a,
                  l = t[3],
                  i = void 0 === l ? r : l;
                return t.length > 4 ? Array(4).fill(String(u)) : [D, r, o, i];
              }),
              (D.getStyleVal = function (u) {
                var e = String(null != u ? u : '').trim();
                return /^[-+]?(?:\d+\.?\d*|\.\d+)$/.test(e) && 0 !== Number(e)
                  ? e + this.spacing.quantity
                  : e || 'auto';
              }),
              (D.render = function () {
                var u = this,
                  e = this.props,
                  t = e.nodeKey,
                  D = e.jsonKey,
                  n = e.targetJsonSchema,
                  r = e.keyRoute,
                  o = this.props,
                  l = o.schemaStore,
                  i = o.jsonStore,
                  F = (l || {}).pageScreen,
                  c = i || {},
                  C = c.options,
                  A = c.getJSONDataByKeyRoute,
                  d = this.state,
                  p = d.renderAction,
                  m = d.type,
                  B = A(r) || {},
                  v = n.autoComplete || !1;
                this.initSpacing();
                var f = this.getQuantity(B),
                  h = C || {},
                  y = [];
                h.GlobalOptions &&
                  (0, s.isArray)(h.GlobalOptions) &&
                  (y = h.GlobalOptions);
                var g = n.options || y,
                  b = n.style ? Au((0, E.toJS)(n.style)) : {},
                  S = n.titleStyle ? Au((0, E.toJS)(n.titleStyle)) : {},
                  w = n.contentStyle ? Au((0, E.toJS)(n.contentStyle)) : {};
                return a.createElement(
                  'div',
                  {
                    className:
                      ('wideScreen' === F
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
                      xu.Tooltip,
                      {
                        title: 'wideScreen' === F ? n.description : '',
                        placement: 'top',
                      },
                      a.createElement(
                        'span',
                        { className: 'title-text', title: n.title },
                        n.title,
                        n.showKey &&
                          a.createElement(
                            'span',
                            null,
                            '（',
                            (0, s.truncate)(D || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === F &&
                      n.description &&
                      a.createElement(
                        xu.Tooltip,
                        { title: n.description, placement: 'top' },
                        a.createElement(Gu.InfoCircleOutlined, {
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
                            v &&
                              a.createElement(
                                'div',
                                { style: { display: 'flex' } },
                                a.createElement(xu.AutoComplete, {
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
                                  xu.Select,
                                  {
                                    className: 'autoComplete-unit-suffix',
                                    style: { display: 'inline-block' },
                                    defaultValue: f || 'px',
                                  },
                                  a.createElement(ve, { value: f }, f),
                                ),
                              ),
                            !v &&
                              a.createElement(xu.Input, {
                                name: 'layoutMargin',
                                addonAfter: this.getSelectAfter(B),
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
                            v &&
                              a.createElement(
                                'div',
                                { style: { display: 'flex' } },
                                a.createElement(xu.AutoComplete, {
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
                                  xu.Select,
                                  {
                                    className: 'autoComplete-unit-suffix',
                                    style: { display: 'inline-block' },
                                    defaultValue: f || 'px',
                                  },
                                  a.createElement(ve, { value: f }, f),
                                ),
                              ),
                            !v &&
                              a.createElement(xu.Input, {
                                name: 'layoutPadding',
                                addonAfter: this.getSelectAfter(B),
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
                        a.createElement(Be, {
                          'aria-hidden': 'true',
                          className: 'Style-PaddingAndMargin-diagram',
                        }),
                        a.createElement(
                          xu.Popover,
                          {
                            content: function () {
                              return a.createElement(
                                a.Fragment,
                                null,
                                v &&
                                  a.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    a.createElement(xu.AutoComplete, {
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
                                      xu.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: f || 'px',
                                      },
                                      a.createElement(ve, { value: f }, f),
                                    ),
                                  ),
                                !v &&
                                  a.createElement(xu.Input, {
                                    name: 'layoutPaddingTop',
                                    addonAfter: u.getSelectAfter(B),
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
                          xu.Popover,
                          {
                            content: function () {
                              return a.createElement(
                                a.Fragment,
                                null,
                                v &&
                                  a.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    a.createElement(xu.AutoComplete, {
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
                                      xu.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: f || 'px',
                                      },
                                      a.createElement(ve, { value: f }, f),
                                    ),
                                  ),
                                !v &&
                                  a.createElement(xu.Input, {
                                    name: 'layoutPaddingTop',
                                    addonAfter: u.getSelectAfter(B),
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
                          xu.Popover,
                          {
                            content: function () {
                              return a.createElement(
                                a.Fragment,
                                null,
                                v &&
                                  a.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    a.createElement(xu.AutoComplete, {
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
                                      xu.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: f || 'px',
                                      },
                                      a.createElement(ve, { value: f }, f),
                                    ),
                                  ),
                                !v &&
                                  a.createElement(xu.Input, {
                                    name: 'layoutPaddingBottom',
                                    addonAfter: u.getSelectAfter(B),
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
                          xu.Popover,
                          {
                            content: function () {
                              return a.createElement(
                                a.Fragment,
                                null,
                                v &&
                                  a.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    a.createElement(xu.AutoComplete, {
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
                                      xu.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: f || 'px',
                                      },
                                      a.createElement(ve, { value: f }, f),
                                    ),
                                  ),
                                !v &&
                                  a.createElement(xu.Input, {
                                    name: 'layoutPaddingLeft',
                                    addonAfter: u.getSelectAfter(B),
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
                          xu.Popover,
                          {
                            content: function () {
                              return a.createElement(
                                a.Fragment,
                                null,
                                v &&
                                  a.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    a.createElement(xu.AutoComplete, {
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
                                      xu.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: f || 'px',
                                      },
                                      a.createElement(ve, { value: f }, f),
                                    ),
                                  ),
                                !v &&
                                  a.createElement(xu.Input, {
                                    name: 'layoutMarginTop',
                                    addonAfter: u.getSelectAfter(B),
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
                          xu.Popover,
                          {
                            content: function () {
                              return a.createElement(
                                a.Fragment,
                                null,
                                v &&
                                  a.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    a.createElement(xu.AutoComplete, {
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
                                      xu.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: f || 'px',
                                      },
                                      a.createElement(ve, { value: f }, f),
                                    ),
                                  ),
                                !v &&
                                  a.createElement(xu.Input, {
                                    name: 'layoutMarginRight',
                                    addonAfter: u.getSelectAfter(B),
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
                          xu.Popover,
                          {
                            content: function () {
                              return a.createElement(
                                a.Fragment,
                                null,
                                v &&
                                  a.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    a.createElement(xu.AutoComplete, {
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
                                      xu.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: f || 'px',
                                      },
                                      a.createElement(ve, { value: f }, f),
                                    ),
                                  ),
                                !v &&
                                  a.createElement(xu.Input, {
                                    name: 'layoutMarginBottom',
                                    addonAfter: u.getSelectAfter(B),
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
                          xu.Popover,
                          {
                            content: function () {
                              return a.createElement(
                                a.Fragment,
                                null,
                                v &&
                                  a.createElement(
                                    'div',
                                    {
                                      style: {
                                        display: 'flex',
                                        minWidth: '160px',
                                      },
                                    },
                                    a.createElement(xu.AutoComplete, {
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
                                      xu.Select,
                                      {
                                        className: 'autoComplete-unit-suffix',
                                        style: { display: 'inline-block' },
                                        defaultValue: f || 'px',
                                      },
                                      a.createElement(ve, { value: f }, f),
                                    ),
                                  ),
                                !v &&
                                  a.createElement(xu.Input, {
                                    name: 'layoutMarginLeft',
                                    addonAfter: u.getSelectAfter(B),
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
        (Uu({ type: 'padding-margin', component: fe }),
          Uu({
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
                      r = u.target.value;
                    n && null != D && n(D, r);
                  }),
                  (t.handleValueChange = t.handleValueChange.bind(t)),
                  t
                );
              }
              r()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  De.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    De.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u = this.props,
                    e = u.schemaStore,
                    t = u.jsonStore,
                    D = (e || {}).pageScreen,
                    n = (t || {}).getJSONDataByKeyRoute,
                    r = this.props,
                    o = r.nodeKey,
                    l = r.jsonKey,
                    i = r.keyRoute,
                    F = r.targetJsonSchema,
                    c = n && null != i && n(i),
                    C = F.options,
                    A = F.style ? Au((0, E.toJS)(F.style)) : {},
                    d = F.titleStyle ? Au((0, E.toJS)(F.titleStyle)) : {},
                    p = F.contentStyle ? Au((0, E.toJS)(F.contentStyle)) : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === D
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: o,
                      style: A,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: d },
                      a.createElement(
                        xu.Tooltip,
                        {
                          title: 'wideScreen' === D ? F.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: F.title },
                          F.title,
                          F.showKey &&
                            a.createElement(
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
                        a.createElement(
                          xu.Tooltip,
                          { title: F.description, placement: 'top' },
                          a.createElement(Gu.InfoCircleOutlined, {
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
                          xu.Radio.Group,
                          {
                            style: { display: 'inline-block' },
                            onChange: this.handleValueChange,
                            value: null != c ? c : F.default,
                            disabled: F.readOnly,
                          },
                          C &&
                            C.length > 0 &&
                            C.map(function (u, e) {
                              var t = 'radio-' + e + '-' + (u.label || u.name);
                              return a.createElement(
                                xu.Radio,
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
        var he = (function (u) {
          function e(e) {
            var t;
            return (
              ((t = u.call(this, e) || this).handleValueChange = function (u) {
                var e = t.props,
                  D = e.keyRoute,
                  n = (e.jsonStore || {}).updateFormValueData,
                  r = u.target.value;
                n && null != D && n(D, r);
              }),
              (t.handleValueChange = t.handleValueChange.bind(t)),
              t
            );
          }
          r()(e, u);
          var t = e.prototype;
          return (
            (t.componentWillMount = function () {
              De.call(this);
            }),
            (t.componentWillReceiveProps = function (u) {
              u.keyRoute !== this.props.keyRoute && De.call(this, u.keyRoute);
            }),
            (t.render = function () {
              var u = this.props,
                e = u.schemaStore,
                t = u.jsonStore,
                D = (e || {}).pageScreen,
                n = (t || {}).getJSONDataByKeyRoute,
                r = this.props,
                o = r.nodeKey,
                l = r.jsonKey,
                i = r.keyRoute,
                F = r.targetJsonSchema,
                c = n && null != i && n(i),
                C = F.options,
                A = F.vertical || !1,
                d = F.defaultActiveFirstOption || !1,
                p = null != c ? c : F.default;
              d &&
                (null == p || '' === p) &&
                C &&
                C.length > 0 &&
                (p = C[0].value);
              var m = F.style ? Au((0, E.toJS)(F.style)) : {},
                B = F.titleStyle ? Au((0, E.toJS)(F.titleStyle)) : {},
                v = F.contentStyle ? Au((0, E.toJS)(F.contentStyle)) : {};
              return a.createElement(
                'div',
                {
                  className:
                    'wideScreen' === D
                      ? 'wide-screen-element-warp'
                      : 'mobile-screen-element-warp',
                  id: o,
                  style: m,
                },
                a.createElement(
                  'div',
                  { className: 'element-title', style: B },
                  a.createElement(
                    xu.Tooltip,
                    {
                      title: 'wideScreen' === D ? F.description : '',
                      placement: 'top',
                    },
                    a.createElement(
                      'span',
                      { className: 'title-text', title: F.title },
                      F.title,
                      F.showKey &&
                        a.createElement(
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
                    a.createElement(
                      xu.Tooltip,
                      { title: F.description, placement: 'top' },
                      a.createElement(Gu.InfoCircleOutlined, {
                        className: 'info-icon',
                      }),
                    ),
                ),
                a.createElement(
                  'div',
                  { className: 'content-item', style: v },
                  a.createElement(
                    'div',
                    {
                      className:
                        'form-item-box button-group-select-box' +
                        (A ? ' vertical' : ''),
                    },
                    a.createElement(
                      xu.Radio.Group,
                      {
                        onChange: this.handleValueChange,
                        value: p,
                        disabled: F.readOnly,
                      },
                      C &&
                        C.length > 0 &&
                        C.map(function (u, e) {
                          var t = u.label || u.name,
                            D = 'btn-group-' + e + '-' + t;
                          return a.createElement(
                            xu.Radio.Button,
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
        })(a.PureComponent);
        (Uu({ type: 'button-group-select', component: he }),
          Uu({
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
                    n && null != D && n(D, u);
                  }),
                  (t.handleValueChange = t.handleValueChange.bind(t)),
                  t
                );
              }
              r()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  De.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    De.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u = this.props,
                    e = u.schemaStore,
                    t = u.jsonStore,
                    D = (e || {}).pageScreen,
                    n = (t || {}).getJSONDataByKeyRoute,
                    r = this.props,
                    o = r.nodeKey,
                    l = r.jsonKey,
                    i = r.keyRoute,
                    F = r.targetJsonSchema,
                    c = (F.readOnly, n && null != i && n(i)),
                    C = F.options,
                    A = F.style ? Au((0, E.toJS)(F.style)) : {},
                    d = F.titleStyle ? Au((0, E.toJS)(F.titleStyle)) : {},
                    p = F.contentStyle ? Au((0, E.toJS)(F.contentStyle)) : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === D
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: o,
                      style: A,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: d },
                      a.createElement(
                        xu.Tooltip,
                        {
                          title: 'wideScreen' === D ? F.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: F.title },
                          F.title,
                          F.showKey &&
                            a.createElement(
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
                        a.createElement(
                          xu.Tooltip,
                          { title: F.description, placement: 'top' },
                          a.createElement(Gu.InfoCircleOutlined, {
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
                          xu.Checkbox.Group,
                          {
                            style: { display: 'inline-block' },
                            onChange: this.handleValueChange,
                            value: null != c ? c : F.default,
                            disabled: F.readOnly,
                          },
                          C &&
                            C.length > 0 &&
                            C.map(function (u, e) {
                              var t = u.label || u.name,
                                D = 'select-' + e + '-' + t;
                              return a.createElement(
                                xu.Checkbox,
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
            })(a.PureComponent),
          }));
        var ye = require('@babel/runtime/helpers/objectWithoutPropertiesLoose'),
          ge = t.n(ye),
          be = ['value', 'multiline', 'commit'];
        function Se(u) {
          var t = u.value,
            D = u.multiline,
            n = u.commit,
            r = ge()(u, be),
            o = a.useState(String(null != t ? t : '')),
            l = o[0],
            i = o[1],
            F = a.useRef(l);
          a.useLayoutEffect(
            function () {
              ((F.current = String(null != t ? t : '')), i(F.current));
            },
            [t],
          );
          var c = function (u) {
              var e = u.target.value;
              u.nativeEvent.isComposing ||
                229 === u.keyCode ||
                e === F.current ||
                ((F.current = e), n(u));
            },
            s = D ? xu.Input.TextArea : xu.Input;
          return a.createElement(
            s,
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
        (Uu({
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
                    D = e.keyRoute,
                    n = (e.jsonStore || {}).updateFormValueData;
                  t.props.onChange ? t.props.onChange(u) : n(D, u);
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
                De.call(this);
              }),
              (t.componentWillReceiveProps = function (u) {
                u.keyRoute !== this.props.keyRoute && De.call(this, u.keyRoute);
              }),
              (t.render = function () {
                var u = this.props,
                  e = u.schemaStore,
                  t = u.jsonStore,
                  D = (e || {}).pageScreen,
                  n = t || {},
                  r = n.options,
                  o = n.readField,
                  l =
                    void 0 === o
                      ? null == t
                        ? void 0
                        : t.getJSONDataByKeyRoute
                      : o,
                  i = this.props,
                  F = i.nodeKey,
                  c = i.jsonKey,
                  C = i.keyRoute,
                  A = i.targetJsonSchema,
                  d = null != C && l(C),
                  p = A.readOnly || !1,
                  m = A.isRequired || !1,
                  B = A.autoComplete || !1,
                  v = r || {},
                  f = [];
                v.GlobalOptions &&
                  (0, s.isArray)(v.GlobalOptions) &&
                  (f = v.GlobalOptions);
                var h = A.options || f,
                  y = A.style ? Au((0, E.toJS)(A.style)) : {},
                  g = A.titleStyle ? Au((0, E.toJS)(A.titleStyle)) : {},
                  b = A.contentStyle ? Au((0, E.toJS)(A.contentStyle)) : {};
                return a.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === D
                        ? 'wide-screen-element-warp'
                        : 'mobile-screen-element-warp',
                    id: F,
                    style: y,
                  },
                  a.createElement(
                    'div',
                    { className: 'element-title', style: g },
                    a.createElement(
                      xu.Tooltip,
                      {
                        title: 'wideScreen' === D ? A.description : '',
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
                            (0, s.truncate)(c || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === D &&
                      A.description &&
                      a.createElement(
                        xu.Tooltip,
                        { title: A.description, placement: 'top' },
                        a.createElement(Gu.InfoCircleOutlined, {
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
                      B &&
                        a.createElement(xu.AutoComplete, {
                          className: 'ant-input',
                          style: { display: 'inline-block' },
                          options: h,
                          disabled: p,
                          allowClear: !0,
                          placeholder: A.placeholder || '请输入' + A.title,
                          value: null != d ? d : A.default,
                          onChange: this.handleValueChange,
                        }),
                      !B &&
                        a.createElement(Se, {
                          style: { display: 'inline-flex' },
                          disabled: p,
                          required: m,
                          allowClear: !0,
                          placeholder: A.placeholder || '请输入' + A.title,
                          value: null != d ? d : A.default,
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
          xu.Input.TextArea,
          Uu({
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
                      r = u.target.value;
                    n && null != D && n(D, r);
                  }),
                  (t.handleValueChange = t.handleValueChange.bind(t)),
                  t
                );
              }
              r()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  De.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    De.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u = this.props,
                    e = u.schemaStore,
                    t = u.jsonStore,
                    D = (e || {}).pageScreen,
                    n = (t || {}).readField,
                    r =
                      void 0 === n
                        ? null == t
                          ? void 0
                          : t.getJSONDataByKeyRoute
                        : n,
                    o = this.props,
                    l = o.keyRoute,
                    i = o.jsonKey,
                    F = o.nodeKey,
                    c = o.targetJsonSchema,
                    C = r && null != l && r(l),
                    A = c.readOnly || !1,
                    d = c.isRequired || !1,
                    p = c.style ? Au((0, E.toJS)(c.style)) : {},
                    m = c.titleStyle ? Au((0, E.toJS)(c.titleStyle)) : {},
                    B = c.contentStyle ? Au((0, E.toJS)(c.contentStyle)) : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === D
                          ? 'wide-screen-element-warp container-warp'
                          : 'mobile-screen-element-warp',
                      id: F,
                      style: p,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: m },
                      a.createElement(
                        xu.Tooltip,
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
                              (0, s.truncate)(i || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === D &&
                        c.description &&
                        a.createElement(
                          xu.Tooltip,
                          { title: c.description, placement: 'top' },
                          a.createElement(Gu.InfoCircleOutlined, {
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
                        a.createElement(Se, {
                          multiline: !0,
                          style: { display: 'inline-block' },
                          rows: 4,
                          disabled: A,
                          required: d,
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
        var we = require('lodash/round'),
          je = t.n(we),
          Ne =
            (t(978),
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
                      r = t.targetJsonSchema,
                      a = (n || {}).updateFormValueData;
                    r.readOnly ||
                      (null != u && u < r.minimum
                        ? xu.message.warning(
                            '小于设定的最小数值' + r.minimum + '，请重新输入。',
                          )
                        : null != u && u > r.maximum
                          ? xu.message.warning(
                              '超过设定的最大数值' +
                                r.maximum +
                                '，请重新输入。',
                            )
                          : null == a || a(D, u));
                  }),
                  (e.numberChange = function (u, t) {
                    var D = e.props.targetJsonSchema,
                      n = D.step,
                      r = void 0 === n ? 1 : n,
                      a = D.minimum,
                      o = void 0 === a ? 0 : a,
                      l = D.maximum,
                      i = void 0 === l ? 1e6 : l,
                      F = D.precision,
                      c = null != t ? t : 0,
                      s = function (u) {
                        var e,
                          t,
                          D = String(u).split('e'),
                          n = D[0],
                          r = D[1];
                        return Math.max(
                          0,
                          (null !==
                            (e =
                              null === (t = n.split('.')[1]) || void 0 === t
                                ? void 0
                                : t.length) && void 0 !== e
                            ? e
                            : 0) - Number(r || 0),
                        );
                      },
                      E = null != F ? F : Math.max(s(c), s(r)),
                      C = je()(c + ('plus' === u ? r : -r), E);
                    e.handleValueChange(Math.min(i, Math.max(o, C)));
                  }),
                  e
                );
              }
              r()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  De.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    De.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u,
                    e,
                    t,
                    D = this,
                    n = this.props,
                    r = n.schemaStore,
                    o = n.jsonStore,
                    l = (r || {}).pageScreen,
                    i = (o || {}).readField,
                    F =
                      void 0 === i
                        ? null == o
                          ? void 0
                          : o.getJSONDataByKeyRoute
                        : i,
                    c = this.props,
                    C = c.keyRoute,
                    A = c.jsonKey,
                    d = c.targetJsonSchema,
                    p = null == F ? void 0 : F(C),
                    m = void 0 === p ? d.default : p,
                    B = d.readOnly || !1,
                    v = d.isRequired || !1,
                    f = pu(d.type),
                    h = d.style ? Au((0, E.toJS)(d.style)) : {},
                    y = d.titleStyle ? Au((0, E.toJS)(d.titleStyle)) : {},
                    g = d.contentStyle ? Au((0, E.toJS)(d.contentStyle)) : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === l
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp ' +
                            (f ? 'two-col-element-warp' : ''),
                      style: h,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: y },
                      a.createElement(
                        xu.Tooltip,
                        {
                          title: 'wideScreen' === l ? d.description : '',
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
                              (0, s.truncate)(A || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === l &&
                        d.description &&
                        a.createElement(
                          xu.Tooltip,
                          { title: d.description, placement: 'top' },
                          a.createElement(Gu.InfoCircleOutlined, {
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
                              disabled: B,
                              className: 'number-btn minus',
                              title: '减少一个步长',
                              onClick: function () {
                                D.numberChange('minus', m);
                              },
                            },
                            '-',
                          ),
                          a.createElement(xu.InputNumber, {
                            id: 'inputNumber-' + C,
                            className: 'number-cont',
                            style: { display: 'inline-block' },
                            disabled: B,
                            required: v,
                            placeholder: d.placeholder || '请输入' + d.title,
                            min:
                              null !== (u = d.minimum) && void 0 !== u ? u : 0,
                            max:
                              null !== (e = d.maximum) && void 0 !== e
                                ? e
                                : 1e6,
                            step: null !== (t = d.step) && void 0 !== t ? t : 1,
                            precision: d.precision,
                            value: null != m ? m : null,
                            onChange: this.handleValueChange,
                          }),
                          a.createElement(
                            'button',
                            {
                              type: 'button',
                              disabled: B,
                              className: 'number-btn plus',
                              title: '增加一个步长',
                              onClick: function () {
                                D.numberChange('plus', m);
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
        Uu({ type: 'number', component: Ne });
        var xe = ['children', 'titleAction', 'fieldClassName'];
        function Oe(u, t, D) {
          var n = e()({}, u);
          return (void 0 === D ? delete n[t] : (n[t] = D), n);
        }
        function ke(u) {
          var e,
            t = u.keyRoute,
            D = u.jsonStore,
            n = u.targetJsonSchema,
            r = D.readField || D.getJSONDataByKeyRoute,
            o = (0, s.getParentKeyRoute)(t),
            l = !!t && (0, s.editsParentStyle)(n) && !Array.isArray(r(o)),
            i = l ? o : t;
          function F(e) {
            n.readOnly ||
              (u.onChange ? u.onChange(e) : D.updateFormValueData(i, e));
          }
          function c(u) {
            var e, t;
            F(
              u(
                null !==
                  (e = null !== (t = r(i)) && void 0 !== t ? t : n.default) &&
                  void 0 !== e
                  ? e
                  : {},
              ),
            );
          }
          return (
            a.useEffect(
              function () {
                !l && t && De.call({ props: u }, t);
              },
              [D, t, n.type, l],
            ),
            {
              value: null !== (e = r(i)) && void 0 !== e ? e : n.default,
              save: F,
              update: c,
              patch: function (u, e) {
                c(function (t) {
                  return Oe(t, u, e);
                });
              },
            }
          );
        }
        var Re = (0, F.observer)(function (u) {
          var e = u.children,
            t = u.titleAction,
            D = u.fieldClassName,
            n = ge()(u, xe),
            r = n.targetJsonSchema,
            o = n.schemaStore,
            l = n.nodeKey,
            i = n.jsonKey,
            F =
              'wideScreen' === o.pageScreen
                ? 'wide-screen-element-warp'
                : 'mobile-screen-element-warp';
          return a.createElement(
            'div',
            { id: l, style: Au(r.style), className: D ? F + ' ' + D : F },
            a.createElement(
              'div',
              {
                className: t
                  ? 'element-title je-field-title-action'
                  : 'element-title',
                style: Au(r.titleStyle),
              },
              a.createElement(
                xu.Tooltip,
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
              { className: 'content-item', style: Au(r.contentStyle) },
              e,
            ),
          );
        });
        Uu({
          type: 'slider',
          component: function (u) {
            var t = ke(u),
              D = t.value,
              n = t.save,
              r = u.targetJsonSchema,
              o = r.minimum,
              l = void 0 === o ? 0 : o,
              i = r.maximum,
              F = void 0 === i ? 100 : i,
              c = r.step,
              s = void 0 === c ? 1 : c,
              E = r.title,
              C = r.readOnly,
              A =
                Number.isFinite(l) &&
                Number.isFinite(F) &&
                F > l &&
                Number.isFinite(s) &&
                s > 0;
            return a.createElement(
              Re,
              e()({}, u),
              A
                ? a.createElement(
                    'div',
                    {
                      style: { display: 'flex', alignItems: 'center', gap: 12 },
                    },
                    a.createElement(xu.Slider, {
                      style: { flex: 1 },
                      min: l,
                      max: F,
                      step: s,
                      value: 'number' == typeof D ? D : l,
                      disabled: C,
                      ariaLabelForHandle: E,
                      onChange: n,
                    }),
                    a.createElement('output', null, null != D ? D : l),
                  )
                : a.createElement(
                    'span',
                    { role: 'alert' },
                    '最大值须大于最小值，步长须为正数。',
                  ),
            );
          },
        });
        var Je = require('rc-switch'),
          Me = t.n(Je);
        (Uu({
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
                      D = e.keyRoute,
                      n = (e.jsonStore || {}).updateFormValueData;
                    n && null != D && n(D, u);
                  }),
                  (t.handleValueChange = t.handleValueChange.bind(t)),
                  t
                );
              }
              r()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  De.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    De.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u = this.props,
                    e = u.schemaStore,
                    t = u.jsonStore,
                    D = (e || {}).pageScreen,
                    n = (t || {}).readField,
                    r =
                      void 0 === n
                        ? null == t
                          ? void 0
                          : t.getJSONDataByKeyRoute
                        : n,
                    o = this.props,
                    l = o.keyRoute,
                    i = o.jsonKey,
                    F = o.nodeKey,
                    c = o.targetJsonSchema,
                    C = r && null != l && r(l),
                    A = pu(c.type),
                    d = c.style ? Au((0, E.toJS)(c.style)) : {},
                    p = c.titleStyle ? Au((0, E.toJS)(c.titleStyle)) : {},
                    m = c.contentStyle ? Au((0, E.toJS)(c.contentStyle)) : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === D
                          ? 'boolean-form-item wide-screen-element-warp'
                          : 'boolean-form-item mobile-screen-element-warp ' +
                            (A ? 'two-col-element-warp' : ''),
                      id: F,
                      style: d,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: p },
                      a.createElement(
                        xu.Tooltip,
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
                              (0, s.truncate)(i || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === D &&
                        c.description &&
                        a.createElement(
                          xu.Tooltip,
                          { title: c.description, placement: 'top' },
                          a.createElement(Gu.InfoCircleOutlined, {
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
                        a.createElement(Me(), {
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
        var Te = xu.Select.Option;
        function Pe(u, e) {
          var t =
            ('undefined' != typeof Symbol && u[Symbol.iterator]) ||
            u['@@iterator'];
          if (t) return (t = t.call(u)).next.bind(t);
          if (
            Array.isArray(u) ||
            (t = (function (u, e) {
              if (u) {
                if ('string' == typeof u) return Ie(u, e);
                var t = {}.toString.call(u).slice(8, -1);
                return (
                  'Object' === t && u.constructor && (t = u.constructor.name),
                  'Map' === t || 'Set' === t
                    ? Array.from(u)
                    : 'Arguments' === t ||
                        /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                      ? Ie(u, e)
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
        function Ie(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, D = Array(e); t < e; t++) D[t] = u[t];
          return D;
        }
        function Ve(u) {
          var e = u.headers,
            t = u.rows,
            D = u.selected,
            n = u.multiple,
            r = u.showSearch,
            o = u.title,
            l = u.onSelect,
            i = u.onCancel,
            F = a.useState(''),
            c = F[0],
            s = F[1],
            E = a.useRef(null),
            C = a.useRef(null),
            A = r ? c.trim().toLowerCase() : '',
            d = Array.from(t.values()).filter(function (u) {
              return (
                !A ||
                u.cells.some(function (u) {
                  return u.toLowerCase().includes(A);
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
                  r = D.getBoundingClientRect(),
                  a =
                    r.top +
                    (null !==
                      (e =
                        null === (t = D.querySelector('thead')) || void 0 === t
                          ? void 0
                          : t.offsetHeight) && void 0 !== e
                      ? e
                      : 0);
                n.top < a
                  ? (D.scrollTop += n.top - a)
                  : n.bottom > r.bottom && (D.scrollTop += n.bottom - r.bottom);
              }
            }
          }
          return (
            a.useEffect(function () {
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
                      D =
                        null !== (e = null == t ? void 0 : t.sectionRowIndex) &&
                        void 0 !== e
                          ? e
                          : -1;
                    if ('Tab' !== u.key) {
                      if ('Escape' === u.key) i();
                      else if ('Enter' === u.key && d.length)
                        l(d[Math.max(D, 0)]);
                      else {
                        if ('ArrowDown' !== u.key && 'ArrowUp' !== u.key)
                          return;
                        var n,
                          r =
                            'ArrowDown' === u.key
                              ? D + 1
                              : D < 0
                                ? d.length - 1
                                : D - 1;
                        p(
                          null === (n = C.current) || void 0 === n
                            ? void 0
                            : n.rows[Math.max(0, Math.min(r, d.length - 1))],
                        );
                      }
                      (u.preventDefault(), u.stopPropagation());
                    } else i();
                  }
                },
              },
              r &&
                a.createElement(xu.Input, {
                  className: 'je-input-table-search',
                  variant: 'borderless',
                  prefix: a.createElement(Gu.SearchOutlined, null),
                  'aria-label': '搜索选项',
                  placeholder: '搜索选项',
                  value: c,
                  onChange: function (u) {
                    return s(u.target.value);
                  },
                }),
              a.createElement(
                'div',
                { className: 'je-input-table-scroll' },
                a.createElement(
                  'table',
                  { role: 'grid', 'aria-label': o, 'aria-multiselectable': n },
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
                    d.map(function (u) {
                      return a.createElement(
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
                          return a.createElement(
                            'td',
                            { key: t },
                            e,
                            t === u.cells.length - 1 &&
                              D.has(u.key) &&
                              a.createElement(Gu.CheckOutlined, {
                                className: 'je-input-table-check',
                                'aria-hidden': 'true',
                              }),
                          );
                        }),
                      );
                    }),
                  ),
                ),
                !d.length &&
                  a.createElement(
                    'div',
                    { role: 'status' },
                    A ? '无匹配选项' : '暂无选项',
                  ),
              ),
            )
          );
        }
        (Uu({
          type: 'select',
          component: (function (u) {
            function e(e) {
              var t;
              return (
                ((t = u.call(this, e) || this).choices = []),
                (t.handleValueChange = function (u) {
                  var e = t.props,
                    D = e.jsonStore,
                    n = e.keyRoute,
                    r = e.targetJsonSchema,
                    a = function (u) {
                      var e = t.choices[Number(u)];
                      return r.withLabel ? e : null == e ? void 0 : e.value;
                    };
                  D.updateFormValueData(n, Array.isArray(u) ? u.map(a) : a(u));
                }),
                (t.handleValueChange = t.handleValueChange.bind(t)),
                t
              );
            }
            r()(e, u);
            var t = e.prototype;
            return (
              (t.componentWillMount = function () {
                De.call(this);
              }),
              (t.componentWillReceiveProps = function (u) {
                u.keyRoute !== this.props.keyRoute && De.call(this, u.keyRoute);
              }),
              (t.render = function () {
                var u,
                  e,
                  t,
                  D = this,
                  n = this.props,
                  r = n.schemaStore,
                  o = n.jsonStore,
                  l = (r || {}).pageScreen,
                  i = (o || {}).getJSONDataByKeyRoute,
                  F = this.props,
                  c = F.nodeKey,
                  C = F.jsonKey,
                  d = F.keyRoute,
                  p = F.targetJsonSchema,
                  m = p.readOnly || !1,
                  B = i(d),
                  v = p.options,
                  f = pu(p.type);
                if ('string' == typeof v)
                  try {
                    v = JSON.parse(v);
                  } catch (u) {
                    v = [];
                  }
                this.choices = (Array.isArray(v) ? (0, E.toJS)(v) : []).map(
                  function (u) {
                    var e;
                    return {
                      label:
                        null !== (e = u.label) && void 0 !== e ? e : u.name,
                      value: u.value,
                    };
                  },
                );
                var h = function (u) {
                    var e = p.withLabel && (0, s.isObject)(u) && 'value' in u,
                      t = e ? u.value : u,
                      n = D.choices.findIndex(function (u) {
                        return A()(u.value, t);
                      });
                    return (
                      n < 0 &&
                        (n =
                          D.choices.push({
                            value: t,
                            label: e ? u.label : String(t),
                          }) - 1),
                      String(n)
                    );
                  },
                  y = null != B ? B : p.default,
                  g =
                    null == y
                      ? void 0
                      : p.multiple && Array.isArray(y)
                        ? y.map(h)
                        : h(y),
                  b = Array.isArray(v) ? v.length : 0,
                  S = p.style ? Au((0, E.toJS)(p.style)) : {},
                  w = p.titleStyle ? Au((0, E.toJS)(p.titleStyle)) : {},
                  j = p.contentStyle ? Au((0, E.toJS)(p.contentStyle)) : {};
                return a.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === l
                        ? 'wide-screen-element-warp je-fluid-field'
                        : 'mobile-screen-element-warp je-fluid-field ' +
                          (f ? 'two-col-element-warp' : ''),
                    id: c,
                    style: S,
                  },
                  a.createElement(
                    'div',
                    { className: 'element-title', style: w },
                    a.createElement(
                      xu.Tooltip,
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
                            (0, s.truncate)(C || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === l &&
                      p.description &&
                      a.createElement(
                        xu.Tooltip,
                        { title: p.description, placement: 'top' },
                        a.createElement(Gu.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  a.createElement(
                    'div',
                    { className: 'content-item', style: j },
                    a.createElement(
                      'div',
                      { className: 'form-item-box select-box' },
                      a.createElement(
                        xu.Select,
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
                            Te,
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
          Uu({
            type: 'input-table',
            component: function (u) {
              for (
                var t,
                  D = ke(u),
                  n = D.value,
                  r = D.save,
                  o = u.targetJsonSchema,
                  l = (function (u) {
                    var t = u.columns,
                      D = u.options,
                      n = void 0 === D ? [] : D,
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
                    for (var l, i = Pe(t); !(l = i()).done;) {
                      var F,
                        c = l.value;
                      r.push(
                        String(
                          null !== (F = c.label) && void 0 !== F ? F : c.name,
                        ),
                      );
                    }
                    if (!Array.isArray(n))
                      return e()({}, o, { error: '候选行须为对象数组。' });
                    for (
                      var E,
                        C,
                        A = function () {
                          var u = C.value,
                            D = u[0],
                            n = u[1];
                          if (!n || 'object' != typeof n || Array.isArray(n))
                            return {
                              v: e()({}, o, {
                                error: '第 ' + (D + 1) + ' 个候选行须为对象。',
                              }),
                            };
                          var r = (0, s.getInputTableKey)(n);
                          return void 0 === r
                            ? {
                                v: e()({}, o, {
                                  error:
                                    '第 ' +
                                    (D + 1) +
                                    ' 行须提供 key、value 或 label 作为标识。',
                                }),
                              }
                            : a.has(r)
                              ? {
                                  v: e()({}, o, {
                                    error:
                                      '第 ' +
                                      (D + 1) +
                                      ' 行的标识重复：' +
                                      JSON.stringify(r) +
                                      '。',
                                  }),
                                }
                              : void a.set(r, {
                                  key: r,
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
                        d = Pe(n.entries());
                      !(C = d()).done;
                    )
                      if ((E = A())) return E.v;
                    return o;
                  })(o),
                  i = l.headers,
                  F = l.rows,
                  c = l.error,
                  E = a.useState(!1),
                  C = E[0],
                  d = E[1],
                  p = a.useRef(null),
                  m = a.useState(),
                  B = m[0],
                  v = m[1],
                  f = !0 === o.multiple,
                  h = Array.isArray(n) ? n : n ? [n] : [],
                  y = new Set(),
                  g = [],
                  b = Pe(h);
                !(t = b()).done;
              ) {
                var S,
                  w,
                  j = t.value,
                  N = (0, s.getInputTableKey)(j);
                if (void 0 !== N) {
                  y.add(N);
                  var x =
                      null !==
                        (S =
                          null === (w = F.get(N)) || void 0 === w
                            ? void 0
                            : w.option) && void 0 !== S
                        ? S
                        : j,
                    O = [x.label, x.value, x.key].find(function (u) {
                      return null != u && '' !== u;
                    });
                  g.push(String(O));
                }
              }
              var k = y.size > 0,
                R = k && !1 !== o.allowClear && !o.readOnly,
                J = o.title || u.jsonKey || '表格选择',
                M = k ? g.join('、') : o.placeholder || '请选择',
                T = Boolean(o.readOnly || c);
              function P() {
                var u;
                (d(!1),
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
                        return v(u.getBoundingClientRect().width);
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
                    T && d(!1);
                  },
                  [T],
                ),
                a.createElement(
                  Re,
                  e()({}, u, {
                    fieldClassName:
                      'wideScreen' === u.schemaStore.pageScreen
                        ? 'je-input-table-field'
                        : 'je-input-table-field two-col-element-warp',
                  }),
                  a.createElement(
                    'div',
                    {
                      className: R
                        ? 'je-input-table je-input-table-can-clear'
                        : 'je-input-table',
                    },
                    a.createElement(
                      xu.Popover,
                      {
                        rootClassName: 'je-input-table-popup',
                        overlayStyle: { width: B },
                        trigger: 'click',
                        placement: 'bottomLeft',
                        arrow: !1,
                        fresh: !0,
                        open: C && !T,
                        onOpenChange: function (u) {
                          return d(u && !T);
                        },
                        content: a.createElement(
                          a.Fragment,
                          null,
                          C &&
                            !T &&
                            a.createElement(Ve, {
                              headers: i,
                              rows: F,
                              selected: y,
                              multiple: f,
                              title: J,
                              showSearch: !1 !== o.showSearch,
                              onSelect: function (u) {
                                if (f) {
                                  var e = y.has(u.key)
                                    ? h.filter(function (e) {
                                        return (
                                          (0, s.getInputTableKey)(e) !== u.key
                                        );
                                      })
                                    : [].concat(h.slice(), [u.option]);
                                  r((0, s.objClone)(e));
                                } else
                                  (A()(n, u.option) ||
                                    r((0, s.objClone)(u.option)),
                                    P());
                              },
                              onCancel: P,
                            }),
                        ),
                      },
                      a.createElement(
                        'button',
                        {
                          type: 'button',
                          className: 'je-input-table-trigger',
                          ref: p,
                          disabled: T,
                          'aria-label': J + '：' + M,
                          title: k ? M : void 0,
                          'aria-haspopup': 'dialog',
                          'aria-expanded': C && !T,
                        },
                        a.createElement(
                          'span',
                          {
                            className: k
                              ? 'je-input-table-value'
                              : 'je-input-table-placeholder',
                          },
                          M,
                        ),
                        a.createElement(Gu.DownOutlined, {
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
                          'aria-label': '清空' + J,
                          onClick: function () {
                            (r(f ? [] : ''), P());
                          },
                        },
                        a.createElement(Gu.CloseCircleFilled, {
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
          Uu({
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
                    n && null != D && n(D, u);
                  }),
                  (t.handleValueChange = t.handleValueChange.bind(t)),
                  t
                );
              }
              r()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  De.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    De.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u,
                    e,
                    t,
                    D = this.props,
                    n = D.schemaStore,
                    r = D.jsonStore,
                    o = (n || {}).pageScreen,
                    l = (r || {}).getJSONDataByKeyRoute,
                    i = this.props,
                    F = i.nodeKey,
                    c = i.jsonKey,
                    C = i.keyRoute,
                    A = i.targetJsonSchema,
                    d = l && null != C && l(C),
                    p = A.options || [],
                    m = pu(A.type),
                    B = (A.readOnly, A.style ? Au((0, E.toJS)(A.style)) : {}),
                    v = A.titleStyle ? Au((0, E.toJS)(A.titleStyle)) : {},
                    f = A.contentStyle ? Au((0, E.toJS)(A.contentStyle)) : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === o
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp ' +
                            (m ? 'two-col-element-warp' : ''),
                      id: F,
                      style: B,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: v },
                      a.createElement(
                        xu.Tooltip,
                        {
                          title: 'wideScreen' === o ? A.description : '',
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
                              (0, s.truncate)(c || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === o &&
                        A.description &&
                        a.createElement(
                          xu.Tooltip,
                          { title: A.description, placement: 'top' },
                          a.createElement(Gu.InfoCircleOutlined, {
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
                        a.createElement(xu.Cascader, {
                          showSearch:
                            null === (u = A.showSearch) || void 0 === u || u,
                          style: { display: 'inline-block', minWidth: '120px' },
                          options: p,
                          onChange: this.handleValueChange,
                          value: null != d ? d : A.default,
                          disabled: A.readOnly,
                          allowClear:
                            null === (e = A.allowClear) || void 0 === e || e,
                          multiple:
                            null !== (t = A.multiple) && void 0 !== t && t,
                        }),
                      ),
                    ),
                  );
                }),
                e
              );
            })(a.PureComponent),
          }),
          Uu({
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
                        var r = u.file.response || {};
                        'string' == typeof r.url && r.url.trim()
                          ? n && null != D && n(D, r.url)
                          : xu.message.error('上传响应缺少图片地址');
                      } else
                        'error' === u.file.status &&
                          xu.message.error(u.file.name + ' 图片上传失败。');
                      t.setState({ loading: !1, uploading: void 0 });
                    } else t.setState({ loading: !0, uploading: u.file });
                  }),
                  (t.handleDeleteChange = function () {
                    var u = t.props,
                      e = u.keyRoute,
                      D = (u.jsonStore || {}).updateFormValueData;
                    D && null != e && D(e, '');
                  }),
                  (t.state = { loading: !1, uploading: void 0 }),
                  (t.handleImageChange = t.handleImageChange.bind(t)),
                  (t.handleDeleteChange = t.handleDeleteChange.bind(t)),
                  t
                );
              }
              r()(t, u);
              var D = t.prototype;
              return (
                (D.componentWillMount = function () {
                  De.call(this);
                }),
                (D.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    De.call(this, u.keyRoute);
                }),
                (D.render = function () {
                  var u,
                    t = this.props,
                    D = t.schemaStore,
                    n = t.jsonStore,
                    r = (D || {}).pageScreen,
                    o = n || {},
                    l = o.getJSONDataByKeyRoute,
                    i = o.options,
                    F = this.props,
                    c = F.nodeKey,
                    C = F.jsonKey,
                    A = F.keyRoute,
                    d = F.targetJsonSchema,
                    p = i || {},
                    m = this.state.loading,
                    B = null != A && l(A),
                    v = d.readOnly || !1,
                    f = Array.isArray(B) ? B : B ? [B] : [],
                    h = this.state.uploading
                      ? [this.state.uploading]
                      : f.map(function (u, e) {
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
                      action: d.uploadAction || p.uploadAction,
                      accept: d.accept || p.uploadAccept || '.jpeg,.jpg,.png',
                      maxCount: (d.multiple && d.maxCount) || 1,
                      fileList: h,
                      listType:
                        null !== (u = d.listType) && void 0 !== u
                          ? u
                          : 'picture-card',
                      withCredentials: !0,
                      method: d.uploadMethod || p.uploadMethod || 'POST',
                      headers: {},
                      onChange: this.handleImageChange,
                      onRemove: this.handleDeleteChange,
                    },
                    g = d.style ? Au((0, E.toJS)(d.style)) : {},
                    b = d.titleStyle ? Au((0, E.toJS)(d.titleStyle)) : {},
                    S = d.contentStyle ? Au((0, E.toJS)(d.contentStyle)) : {};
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
                        xu.Tooltip,
                        {
                          title: 'wideScreen' === r ? d.description : '',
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
                              (0, s.truncate)(C || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === r &&
                        d.description &&
                        a.createElement(
                          xu.Tooltip,
                          { title: d.description, placement: 'top' },
                          a.createElement(Gu.InfoCircleOutlined, {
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
                          xu.Upload,
                          e()({}, y, { disabled: v }),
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
                              ? a.createElement(Gu.LoadingOutlined, null)
                              : a.createElement(Gu.PlusOutlined, null),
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
        var Ke = (function (u) {
          function e(e) {
            var t;
            return (
              ((t = u.call(this, e) || this).handleValueChange = function (
                u,
                e,
              ) {
                var D = t.props,
                  n = D.keyRoute,
                  r = (D.jsonStore || {}).updateFormValueData;
                null == r || r(n, e);
              }),
              (t.handleValueChange = t.handleValueChange.bind(t)),
              t
            );
          }
          r()(e, u);
          var t = e.prototype;
          return (
            (t.componentWillMount = function () {
              De.call(this);
            }),
            (t.componentWillReceiveProps = function (u) {
              u.keyRoute !== this.props.keyRoute && De.call(this, u.keyRoute);
            }),
            (t.render = function () {
              var u = this.props,
                e = u.schemaStore,
                t = u.jsonStore,
                D = (e || {}).pageScreen,
                n = (t || {}).readField,
                r =
                  void 0 === n
                    ? null == t
                      ? void 0
                      : t.getJSONDataByKeyRoute
                    : n,
                o = this.props,
                l = o.keyRoute,
                i = o.jsonKey,
                F = o.nodeKey,
                c = o.targetJsonSchema,
                C = c.type,
                A = c.readOnly || !1,
                d = c.isRequired || !1,
                p = 'date-time' === C ? b['date-time'] : b.date,
                m = null == r ? void 0 : r(l),
                B = null != m ? m : c.default,
                v = pu(C),
                f = c.style ? Au((0, E.toJS)(c.style)) : {},
                h = c.titleStyle ? Au((0, E.toJS)(c.titleStyle)) : {},
                y = c.contentStyle ? Au((0, E.toJS)(c.contentStyle)) : {};
              return a.createElement(
                'div',
                {
                  className:
                    'wideScreen' === D
                      ? 'wide-screen-element-warp je-fluid-field'
                      : 'mobile-screen-element-warp je-fluid-field ' +
                        (v ? 'two-col-element-warp' : ''),
                  id: F,
                  style: f,
                },
                a.createElement(
                  'div',
                  { className: 'element-title', style: h },
                  a.createElement(
                    xu.Tooltip,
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
                          (0, s.truncate)(i || '', { length: 15 }),
                          '）',
                        ),
                    ),
                  ),
                  'mobileScreen' === D &&
                    c.description &&
                    a.createElement(
                      xu.Tooltip,
                      { title: c.description, placement: 'top' },
                      a.createElement(Gu.InfoCircleOutlined, {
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
                    a.createElement(xu.DatePicker, {
                      disabled: A,
                      required: d,
                      showTime: 'date-time' === C && { format: b.time },
                      format: p,
                      placeholder: c.placeholder || '请输入' + c.title,
                      value: S(B, p, 'date-time' === C),
                      onChange: this.handleValueChange,
                    }),
                  ),
                ),
              );
            }),
            e
          );
        })(a.PureComponent);
        (Uu({ type: 'date', component: Ke }),
          Uu({ type: 'date-time', component: Ke }),
          Uu({
            type: 'date-range',
            component: function (u) {
              var t = ke(u),
                D = t.value,
                n = t.update,
                r = u.targetJsonSchema,
                o = r.timeType,
                l = r.startKey,
                i = void 0 === l ? 'rangeStart' : l,
                F = r.endKey,
                c = void 0 === F ? 'rangeEnd' : F,
                s = r.readOnly,
                E = 'time' === o || 'date-time' === o ? o : 'date',
                C = b[E],
                A = {
                  value: [
                    S(null == D ? void 0 : D[i], C),
                    S(null == D ? void 0 : D[c], C),
                  ],
                  format: C,
                  disabled: Boolean(s || !i || !c || i === c),
                  onChange: function (u, t) {
                    var D = t[0],
                      r = t[1];
                    return n(function (u) {
                      var t;
                      return e()({}, u, (((t = {})[i] = D), (t[c] = r), t));
                    });
                  },
                };
              return a.createElement(
                Re,
                e()({}, u, { fieldClassName: 'je-fluid-field' }),
                'time' === E
                  ? a.createElement(xu.TimePicker.RangePicker, e()({}, A))
                  : a.createElement(
                      xu.DatePicker.RangePicker,
                      e()({}, A, {
                        showTime: 'date-time' === E && { format: 'HH:mm' },
                      }),
                    ),
              );
            },
          }),
          Uu({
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
                      r = (D.jsonStore || {}).updateFormValueData;
                    null == r || r(n, e);
                  }),
                  (t.handleValueChange = t.handleValueChange.bind(t)),
                  t
                );
              }
              r()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  De.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    De.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u = this.props,
                    e = u.schemaStore,
                    t = u.jsonStore,
                    D = (e || {}).pageScreen,
                    n = (t || {}).readField,
                    r =
                      void 0 === n
                        ? null == t
                          ? void 0
                          : t.getJSONDataByKeyRoute
                        : n,
                    o = this.props,
                    l = o.nodeKey,
                    i = o.jsonKey,
                    F = o.keyRoute,
                    c = o.targetJsonSchema,
                    C = null == r ? void 0 : r(F),
                    A = null != C ? C : c.default,
                    d = c.readOnly || !1,
                    p = c.isRequired || !1,
                    m = pu(c.type),
                    B = c.style ? Au((0, E.toJS)(c.style)) : {},
                    v = c.titleStyle ? Au((0, E.toJS)(c.titleStyle)) : {},
                    f = c.contentStyle ? Au((0, E.toJS)(c.contentStyle)) : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === D
                          ? 'wide-screen-element-warp je-fluid-field'
                          : 'mobile-screen-element-warp je-fluid-field ' +
                            (m ? 'two-col-element-warp' : ''),
                      id: l,
                      style: B,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: v },
                      a.createElement(
                        xu.Tooltip,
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
                              (0, s.truncate)(i || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === D &&
                        c.description &&
                        a.createElement(
                          xu.Tooltip,
                          { title: c.description, placement: 'top' },
                          a.createElement(Gu.InfoCircleOutlined, {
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
                        a.createElement(xu.TimePicker, {
                          disabled: d,
                          required: p,
                          placeholder: c.placeholder || '请输入' + c.title,
                          format: 'HH:mm:ss',
                          value: S(A, b.time, !0),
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
          Uu({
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
                      r = u.target.value;
                    n && null != D && n(D, r);
                  }),
                  (t.handleValueChange = t.handleValueChange.bind(t)),
                  t
                );
              }
              r()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  De.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    De.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u = this.props,
                    e = u.schemaStore,
                    t = u.jsonStore,
                    D = (e || {}).pageScreen,
                    n = (t || {}).readField,
                    r =
                      void 0 === n
                        ? null == t
                          ? void 0
                          : t.getJSONDataByKeyRoute
                        : n,
                    o = this.props,
                    l = o.keyRoute,
                    i = o.jsonKey,
                    F = o.nodeKey,
                    c = o.targetJsonSchema,
                    C = r && null != l && r(l),
                    A = c.readOnly || !1,
                    d = c.isRequired || !1,
                    p = c.style ? Au((0, E.toJS)(c.style)) : {},
                    m = c.titleStyle ? Au((0, E.toJS)(c.titleStyle)) : {},
                    B = c.contentStyle ? Au((0, E.toJS)(c.contentStyle)) : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === D
                          ? 'wide-screen-element-warp'
                          : 'mobile-screen-element-warp',
                      id: F,
                      style: p,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: m },
                      a.createElement(
                        xu.Tooltip,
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
                              (0, s.truncate)(i || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === D &&
                        c.description &&
                        a.createElement(
                          xu.Tooltip,
                          { title: c.description, placement: 'top' },
                          a.createElement(Gu.InfoCircleOutlined, {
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
                        a.createElement(Se, {
                          style: { display: 'inline-block' },
                          disabled: A,
                          required: d,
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
        var ze = require('@babel/runtime/helpers/asyncToGenerator'),
          _e = t.n(ze),
          Le = require('@babel/runtime/regenerator'),
          He = t.n(Le),
          qe = (t(1417), ['key', 'name']),
          We = ['key', 'name'],
          Ue = xu.Tabs.TabPane,
          $e = (function (u) {
            function t(t) {
              var D;
              return (
                ((D = u.call(this, t) || this).form = void 0),
                (D.changed = new Set()),
                (D.showModal = function () {
                  (D.changed.clear(), D.setState({ visible: !0 }));
                }),
                (D.handleOk = _e()(
                  He().mark(function u() {
                    var t, n, r, a, o, l, i, F, c, s, E, C, A, d, p;
                    return He().wrap(
                      function (u) {
                        for (;;)
                          switch ((u.prev = u.next)) {
                            case 0:
                              return (
                                (t = D.form),
                                (u.prev = 1),
                                (u.next = 2),
                                t.validateFields()
                              );
                            case 2:
                              ((n = u.sent), (u.next = 4));
                              break;
                            case 3:
                              return (
                                (u.prev = 3),
                                u.catch(1),
                                u.abrupt('return')
                              );
                            case 4:
                              if (D.state.visible && D.form === t) {
                                u.next = 5;
                                break;
                              }
                              return u.abrupt('return');
                            case 5:
                              for (
                                r = D.props,
                                  a = r.keyRoute,
                                  o = r.jsonStore,
                                  l = r.onChange,
                                  i = o.getJSONDataByKeyRoute(a) || {},
                                  F = e()({}, i),
                                  c = 0,
                                  s = ['url', 'method', 'dataType'];
                                c < s.length;
                                c++
                              )
                                ((E = s[c]),
                                  (!D.changed.has(E) && i.url) ||
                                    (F[E] = n[E]));
                              ((C = He().mark(function u() {
                                var e, t, r;
                                return He().wrap(function (u) {
                                  for (;;)
                                    switch ((u.prev = u.next)) {
                                      case 0:
                                        if (((t = d[A]), D.changed.has(t))) {
                                          u.next = 1;
                                          break;
                                        }
                                        return u.abrupt('return', 1);
                                      case 1:
                                        (r = (
                                          null !== (e = n[t]) && void 0 !== e
                                            ? e
                                            : []
                                        )
                                          .filter(function (u) {
                                            return null == u ? void 0 : u.key;
                                          })
                                          .map(function (u) {
                                            var e,
                                              D = u.key,
                                              n = u.value,
                                              r =
                                                null === (e = i[t]) ||
                                                void 0 === e
                                                  ? void 0
                                                  : e[D];
                                            if (
                                              ('string' == typeof r
                                                ? r
                                                : JSON.stringify(r)) === n
                                            )
                                              return [D, r];
                                            if ('data' === t)
                                              try {
                                                return [D, JSON.parse(n)];
                                              } catch (u) {}
                                            return [D, null != n ? n : ''];
                                          })).length
                                          ? (F[t] = Object.fromEntries(r))
                                          : delete F[t];
                                      case 2:
                                      case 'end':
                                        return u.stop();
                                    }
                                }, u);
                              })),
                                (A = 0),
                                (d = ['headers', 'data']));
                            case 6:
                              if (!(A < d.length)) {
                                u.next = 9;
                                break;
                              }
                              return u.delegateYield(C(), 't0', 7);
                            case 7:
                              if (!u.t0) {
                                u.next = 8;
                                break;
                              }
                              return u.abrupt('continue', 8);
                            case 8:
                              (A++, (u.next = 6));
                              break;
                            case 9:
                              ((D.changed.has('cache') ||
                                D.changed.has('cacheTime')) &&
                                (n.cache
                                  ? (F.cache =
                                      null !== (p = n.cacheTime) && void 0 !== p
                                        ? p
                                        : 3e3)
                                  : delete F.cache),
                                l ? l(F) : o.updateFormValueData(a, F),
                                D.setState({ visible: !1 }));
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
                (D.handleCancel = function () {
                  D.setState({ visible: !1 });
                }),
                (D.showModal = D.showModal.bind(D)),
                (D.handleOk = D.handleOk.bind(D)),
                (D.handleCancel = D.handleCancel.bind(D)),
                D
              );
            }
            return (
              r()(t, u),
              (t.prototype.render = function () {
                var u,
                  t,
                  D,
                  n,
                  r = this,
                  a = this.props,
                  l = a.schemaStore,
                  i = a.jsonStore,
                  F = (l || {}).pageScreen,
                  c = this.props,
                  s = c.keyRoute,
                  C = c.targetJsonSchema,
                  A = c.nodeKey,
                  d = (this.state || {}).visible;
                if (!C) return null;
                var p,
                  m,
                  B =
                    (null != s && i
                      ? null === (u = i.getJSONDataByKeyRoute) || void 0 === u
                        ? void 0
                        : u.call(i, s)
                      : {}) || {},
                  v = C.properties || {},
                  f = v.url || {},
                  h = v.method || {},
                  y = v.headers || {},
                  g = v.data || {},
                  b = v.dataType || {},
                  S = v.cache || {},
                  w = v.cacheTime || {},
                  j = C.style ? Au((0, E.toJS)(C.style)) : {},
                  N = C.titleStyle ? Au((0, E.toJS)(C.titleStyle)) : {},
                  x = C.contentStyle ? Au((0, E.toJS)(C.contentStyle)) : {},
                  O =
                    (null === (t = B.method) || void 0 === t
                      ? void 0
                      : t.toUpperCase()) || 'GET',
                  k = ('GET' !== O ? O + ': ' : '') + (B.url || '');
                return o().createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === F
                        ? 'wide-screen-element-warp'
                        : 'mobile-screen-element-warp',
                    id: A,
                    style: j,
                  },
                  o().createElement(
                    'div',
                    { className: 'element-title', style: N },
                    o().createElement(
                      'span',
                      { className: 'title-text', title: C.title },
                      C.title,
                      C.showKey &&
                        o().createElement('span', null, '（', C.jsonKey, '）'),
                    ),
                  ),
                  o().createElement(
                    'div',
                    { className: 'content-item', style: x },
                    o().createElement(xu.Input, {
                      className: 'api-schema-input',
                      value: k,
                      placeholder: '点击右侧设置图标配置 API 接口',
                      readOnly: !0,
                      addonAfter: o().createElement(Gu.SettingOutlined, {
                        onClick: this.showModal,
                      }),
                    }),
                  ),
                  o().createElement(
                    xu.Modal,
                    {
                      title: C.title || 'API 配置',
                      open: d,
                      destroyOnClose: !0,
                      onOk: this.handleOk,
                      onCancel: this.handleCancel,
                      width: 800,
                      okText: '确定',
                      cancelText: '取消',
                    },
                    o().createElement(
                      xu.Form,
                      {
                        preserve: !1,
                        onValuesChange: function (u) {
                          return Object.keys(u).forEach(function (u) {
                            return r.changed.add(u);
                          });
                        },
                        ref: function (u) {
                          return (r.form = u);
                        },
                        initialValues: {
                          url: B.url || '',
                          method: B.method || 'get',
                          dataType: B.dataType || 'json',
                          cache: 'number' == typeof B.cache || !0 === B.cache,
                          cacheTime: 'number' == typeof B.cache ? B.cache : 3e3,
                          headers:
                            ((m = B.headers),
                            m && 'object' == typeof m
                              ? Object.keys(m).map(function (u) {
                                  return {
                                    key: u,
                                    value:
                                      'string' == typeof m[u]
                                        ? m[u]
                                        : JSON.stringify(m[u]),
                                  };
                                })
                              : []),
                          data:
                            ((p = B.data),
                            p && 'object' == typeof p
                              ? Object.keys(p).map(function (u) {
                                  return {
                                    key: u,
                                    value:
                                      'string' == typeof p[u]
                                        ? p[u]
                                        : JSON.stringify(p[u]),
                                  };
                                })
                              : []),
                        },
                        layout: 'vertical',
                      },
                      o().createElement(
                        xu.Tabs,
                        { defaultActiveKey: '1' },
                        o().createElement(
                          Ue,
                          {
                            tab:
                              (null === (D = C.tabTitles) || void 0 === D
                                ? void 0
                                : D.basic) || '接口设置',
                            key: '1',
                          },
                          o().createElement(
                            xu.Form.Item,
                            {
                              name: 'method',
                              label: h.title || '发送方式',
                              rules: [{ required: !1 !== h.isRequired }],
                            },
                            o().createElement(
                              xu.Select,
                              null,
                              o().createElement(
                                xu.Select.Option,
                                { value: 'get' },
                                'GET',
                              ),
                              o().createElement(
                                xu.Select.Option,
                                { value: 'post' },
                                'POST',
                              ),
                              o().createElement(
                                xu.Select.Option,
                                { value: 'put' },
                                'PUT',
                              ),
                              o().createElement(
                                xu.Select.Option,
                                { value: 'patch' },
                                'PATCH',
                              ),
                              o().createElement(
                                xu.Select.Option,
                                { value: 'delete' },
                                'DELETE',
                              ),
                            ),
                          ),
                          o().createElement(
                            xu.Form.Item,
                            {
                              name: 'url',
                              label: f.title || '接口地址',
                              rules: [{ required: !1 !== f.isRequired }],
                            },
                            o().createElement(xu.Input, {
                              placeholder: f.placeholder || 'http://',
                            }),
                          ),
                          o().createElement(
                            xu.Form.Item,
                            { name: 'dataType', label: b.title || '数据格式' },
                            o().createElement(
                              xu.Select,
                              null,
                              o().createElement(
                                xu.Select.Option,
                                { value: 'json' },
                                'JSON',
                              ),
                              o().createElement(
                                xu.Select.Option,
                                { value: 'form-data' },
                                'FormData',
                              ),
                              o().createElement(
                                xu.Select.Option,
                                { value: 'form' },
                                'Form',
                              ),
                            ),
                          ),
                          o().createElement(
                            xu.Form.Item,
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
                                b.description ||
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
                            xu.Form.Item,
                            {
                              name: 'cache',
                              label: S.title || '是否设置缓存',
                              valuePropName: 'checked',
                            },
                            o().createElement(xu.Switch, null),
                          ),
                          o().createElement(
                            xu.Form.Item,
                            {
                              noStyle: !0,
                              shouldUpdate: function (u, e) {
                                return u.cache !== e.cache;
                              },
                            },
                            function (u) {
                              return (0, u.getFieldValue)('cache')
                                ? o().createElement(
                                    xu.Form.Item,
                                    {
                                      name: 'cacheTime',
                                      extra:
                                        w.description ||
                                        '缓存有效时间（毫秒），0 表示立即过期',
                                      label: w.title || '缓存时间（ms）',
                                    },
                                    o().createElement(xu.InputNumber, {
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
                          Ue,
                          {
                            tab:
                              (null === (n = C.tabTitles) || void 0 === n
                                ? void 0
                                : n.http) || 'HTTP配置',
                            forceRender: !0,
                            key: '2',
                          },
                          o().createElement(
                            'div',
                            { style: { marginBottom: '16px' } },
                            o().createElement(
                              'h4',
                              { style: { marginBottom: '12px' } },
                              y.title || '请求头 (Headers)',
                            ),
                            o().createElement(
                              xu.Form.List,
                              { name: 'headers' },
                              function (u, t) {
                                var D = t.add,
                                  n = t.remove;
                                return o().createElement(
                                  o().Fragment,
                                  null,
                                  u.map(function (u) {
                                    var t = u.key,
                                      D = u.name,
                                      r = ge()(u, qe);
                                    return o().createElement(
                                      xu.Space,
                                      {
                                        key: t,
                                        style: {
                                          display: 'flex',
                                          marginBottom: 8,
                                        },
                                        align: 'baseline',
                                      },
                                      o().createElement(
                                        xu.Form.Item,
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
                                        o().createElement(xu.Input, {
                                          placeholder: 'Key',
                                        }),
                                      ),
                                      o().createElement(
                                        xu.Form.Item,
                                        e()({}, r, {
                                          name: [D, 'value'],
                                          style: { flex: 1 },
                                        }),
                                        o().createElement(xu.Input, {
                                          placeholder: 'Value',
                                        }),
                                      ),
                                      o().createElement(
                                        Gu.MinusCircleOutlined,
                                        {
                                          onClick: function (u) {
                                            return n(D);
                                          },
                                        },
                                      ),
                                    );
                                  }),
                                  o().createElement(
                                    xu.Form.Item,
                                    null,
                                    o().createElement(
                                      xu.Button,
                                      {
                                        type: 'dashed',
                                        onClick: function (u) {
                                          return D();
                                        },
                                        block: !0,
                                        icon: o().createElement(
                                          Gu.PlusOutlined,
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
                              g.title || '发送数据 (Data)',
                            ),
                            o().createElement(
                              xu.Form.List,
                              { name: 'data' },
                              function (u, t) {
                                var D = t.add,
                                  n = t.remove;
                                return o().createElement(
                                  o().Fragment,
                                  null,
                                  u.map(function (u) {
                                    var t = u.key,
                                      D = u.name,
                                      r = ge()(u, We);
                                    return o().createElement(
                                      xu.Space,
                                      {
                                        key: t,
                                        style: {
                                          display: 'flex',
                                          marginBottom: 8,
                                        },
                                        align: 'baseline',
                                      },
                                      o().createElement(
                                        xu.Form.Item,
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
                                        o().createElement(xu.Input, {
                                          placeholder: 'Key',
                                        }),
                                      ),
                                      o().createElement(
                                        xu.Form.Item,
                                        e()({}, r, {
                                          name: [D, 'value'],
                                          style: { flex: 1 },
                                        }),
                                        o().createElement(xu.Input, {
                                          placeholder: 'Value (支持JSON)',
                                        }),
                                      ),
                                      o().createElement(
                                        Gu.MinusCircleOutlined,
                                        {
                                          onClick: function (u) {
                                            return n(D);
                                          },
                                        },
                                      ),
                                    );
                                  }),
                                  o().createElement(
                                    xu.Form.Item,
                                    null,
                                    o().createElement(
                                      xu.Button,
                                      {
                                        type: 'dashed',
                                        onClick: function (u) {
                                          return D();
                                        },
                                        block: !0,
                                        icon: o().createElement(
                                          Gu.PlusOutlined,
                                          null,
                                        ),
                                      },
                                      '添加发送数据',
                                    ),
                                  ),
                                  g.description &&
                                    o().createElement(
                                      'div',
                                      {
                                        style: {
                                          fontSize: '12px',
                                          color: '#999',
                                          marginTop: '8px',
                                        },
                                      },
                                      g.description,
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
          })(o().PureComponent);
        (Uu({ type: 'api', component: $e }),
          t(1621),
          Uu({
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
                    n && null != D && n(D, u);
                  }),
                  (t.handleValueChange = t.handleValueChange.bind(t)),
                  t
                );
              }
              r()(e, u);
              var t = e.prototype;
              return (
                (t.componentWillMount = function () {
                  De.call(this);
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute &&
                    De.call(this, u.keyRoute);
                }),
                (t.render = function () {
                  var u = this.props,
                    e = u.schemaStore,
                    t = u.jsonStore,
                    D = (e || {}).pageScreen,
                    n = (t || {}).readField,
                    r =
                      void 0 === n
                        ? null == t
                          ? void 0
                          : t.getJSONDataByKeyRoute
                        : n,
                    o = this.props,
                    l = o.keyRoute,
                    i = o.jsonKey,
                    F = o.nodeKey,
                    c = o.targetJsonSchema,
                    C = r && null != l && r(l),
                    A = pu(c.type),
                    d = c.style ? Au((0, E.toJS)(c.style)) : {},
                    p = c.titleStyle ? Au((0, E.toJS)(c.titleStyle)) : {},
                    m = c.contentStyle ? Au((0, E.toJS)(c.contentStyle)) : {},
                    B = c.readOnly || !1,
                    v = c.isRequired || !1,
                    f = c.count || 5,
                    h = c.allowHalf || !1,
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
                        'wideScreen' === D
                          ? 'rate-form-item wide-screen-element-warp'
                          : 'rate-form-item mobile-screen-element-warp ' +
                            (A ? 'two-col-element-warp' : ''),
                      id: F,
                      style: d,
                    },
                    a.createElement(
                      'div',
                      { className: 'element-title', style: p },
                      a.createElement(
                        xu.Tooltip,
                        {
                          title: 'wideScreen' === D ? c.description : '',
                          placement: 'top',
                        },
                        a.createElement(
                          'span',
                          { className: 'title-text', title: c.title },
                          c.title,
                          v &&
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
                              (0, s.truncate)(i || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === D &&
                        c.description &&
                        a.createElement(
                          xu.Tooltip,
                          { title: c.description, placement: 'top' },
                          a.createElement(Gu.InfoCircleOutlined, {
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
                        a.createElement(xu.Rate, {
                          count: f,
                          allowHalf: h,
                          allowClear: y,
                          disabled: B,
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
        var Ze = require('./rich-text.js'),
          Ge = t.n(Ze),
          Ye = new Set([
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
          Xe = new Set(['p', 'div', 'li', 'blockquote', 'pre', 'tr']);
        function Qe(u) {
          return Array.from(u.childNodes, function (u, e) {
            if (u.nodeType === Node.TEXT_NODE) return u.textContent;
            if (u.nodeType !== Node.ELEMENT_NODE) return null;
            var t = u,
              D = t.localName;
            if ('br' === D) return a.createElement('br', { key: e });
            if ('img' === D) return t.getAttribute('alt') || '[图片]';
            var n = Qe(t);
            if (Ye.has(D)) return a.createElement(D, { key: e }, n);
            if (Xe.has(D)) return a.createElement('div', { key: e }, n);
            if (/^h[1-6]$/.test(D))
              return a.createElement(
                'div',
                { key: e },
                a.createElement('strong', null, n),
              );
            if ('span' === D && t.style) {
              var r = t.style,
                o = r.color,
                l = r.fontWeight,
                i = r.fontStyle,
                F = r.textDecorationLine;
              return a.createElement(
                'span',
                {
                  key: e,
                  style: {
                    color: o,
                    fontWeight: l,
                    fontStyle: i,
                    textDecorationLine: F,
                  },
                },
                n,
              );
            }
            return a.createElement(a.Fragment, { key: e }, n);
          });
        }
        var ut = a.memo(function (u) {
            var e,
              t = u.html,
              D = u.placeholder,
              n = document.createElement('template');
            n.innerHTML = 'string' == typeof t ? t : '';
            var r = n.content;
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
                  ? Qe(r)
                  : a.createElement(
                      'span',
                      { className: 'je-rich-placeholder' },
                      D || '暂无内容',
                    ),
              )
            );
          }),
          et =
            (t(1783),
            (function (u) {
              function e(e) {
                var t;
                return (
                  ((t = u.call(this, e) || this).editorState = void 0),
                  (t.html = void 0),
                  (t.handleEditorChange = function (u) {
                    var e,
                      D = t.props,
                      n = D.keyRoute,
                      r = (D.jsonStore || {}).updateFormValueData,
                      a =
                        (null === (e = t.editorState) || void 0 === e
                          ? void 0
                          : e.getCurrentContent()) !== u.getCurrentContent();
                    if (((t.editorState = u), a)) {
                      var o = u.toHTML();
                      o !== t.html &&
                        ((t.html = o), null != n && (null == r || r(n, o)));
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
                  (De.call(this),
                    u && 'wideScreen' === u && this.setState({ isClosed: !1 }));
                }),
                (t.componentWillReceiveProps = function (u) {
                  u.keyRoute !== this.props.keyRoute
                    ? De.call(this, u.keyRoute)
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
                    n = (t || {}).pageScreen,
                    r = (D || {}).getJSONDataByKeyRoute,
                    o = this.props,
                    l = o.keyRoute,
                    i = o.jsonKey,
                    F = o.nodeKey,
                    c = o.targetJsonSchema,
                    C = this.state.isClosed,
                    A = r && null != l && r(l);
                  C ||
                    (this.editorState && A === this.html) ||
                    ((this.html = A),
                    (this.editorState = Ge().createEditorState(A)));
                  var d = c.readOnly || !1,
                    p = C
                      ? d
                        ? { Icon: Gu.EyeOutlined, action: '查看' }
                        : { Icon: Gu.EditOutlined, action: '编辑' }
                      : { Icon: Gu.DownOutlined, action: '收起' },
                    m = p.Icon,
                    B = p.action,
                    v = c.style ? Au((0, E.toJS)(c.style)) : {},
                    f = c.titleStyle ? Au((0, E.toJS)(c.titleStyle)) : {},
                    h = c.contentStyle ? Au((0, E.toJS)(c.contentStyle)) : {};
                  return a.createElement(
                    'div',
                    {
                      className:
                        'wideScreen' === n
                          ? 'text-editor-box wide-screen-element-warp'
                          : 'text-editor-box mobile-screen-element-warp',
                      id: F,
                      style: v,
                    },
                    a.createElement(
                      'button',
                      {
                        type: 'button',
                        className: 'element-title je-action',
                        'aria-label': '' + B + (c.title || i || '富文本'),
                        'aria-expanded': !C,
                        onClick: function (e) {
                          (u.setState({ isClosed: !C }),
                            e.preventDefault(),
                            e.stopPropagation());
                        },
                        style: f,
                      },
                      a.createElement(
                        xu.Tooltip,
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
                              (0, s.truncate)(i || '', { length: 15 }),
                              '）',
                            ),
                        ),
                      ),
                      'mobileScreen' === n &&
                        c.description &&
                        a.createElement(
                          xu.Tooltip,
                          { title: c.description, placement: 'top' },
                          a.createElement(Gu.InfoCircleOutlined, {
                            className: 'info-icon',
                          }),
                        ),
                      a.createElement(
                        xu.Tooltip,
                        { title: '点击' + B },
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
                        style: h,
                      },
                      a.createElement(
                        'div',
                        { className: 'form-item-box' },
                        C
                          ? a.createElement(ut, {
                              html: A,
                              placeholder: c.placeholder,
                            })
                          : a.createElement(Ge(), {
                              key: F + '-textEditor',
                              controls:
                                'wideScreen' === n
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
                              readOnly: d,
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
          tt = require('@ant-design/colors');
        function Dt(u) {
          var e = (0, s.parseColor)(u);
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
        function nt(u, e) {
          void 0 === e && (e = 128);
          var t = (0, s.parseColor)(u);
          return t ? (299 * t.r + 587 * t.g + 114 * t.b) / 1e3 < e : null;
        }
        function rt(u, e) {
          void 0 === e && (e = 175);
          var t = nt(u, e);
          return null === t ? null : t ? '#ffffff' : '#333333';
        }
        function at(u) {
          var e = u / 255;
          return e <= 0.04045 ? e / 12.92 : Math.pow((e + 0.055) / 1.055, 2.4);
        }
        function ot(u) {
          var e = (0, s.parseColor)(u);
          if (!e) return null;
          var t = e.r,
            D = e.g,
            n = e.b;
          return 0.2126 * at(t) + 0.7152 * at(D) + 0.0722 * at(n);
        }
        function lt(u) {
          var e = Dt(u);
          return e ? (0, tt.generate)(e) : null;
        }
        function it(u, e) {
          return 'undefined' == typeof document ||
            'undefined' == typeof getComputedStyle
            ? null
            : Dt(
                getComputedStyle(
                  e || document.documentElement,
                ).getPropertyValue(u),
              );
        }
        var Ft = 'json-editor:theme-change';
        function ct(u, e, t) {
          var D, n;
          ((u[e] = t),
            (u[e + '-rgb'] =
              ((D = t),
              (n = (0, s.parseColor)(D)) && n.r + ', ' + n.g + ', ' + n.b)));
        }
        function st(u) {
          var e = lt(u);
          if (!e) return null;
          var t = nt(u) ? 5 : 7,
            D = {
              '--brand-color-hover': 'var(--brand-color-' + t + ')',
              '--brand-color-hover-rgb': 'var(--brand-color-' + t + '-rgb)',
              '--je-brand-contrast': rt(e[5]),
            };
          return (
            e.forEach(function (u, e) {
              return ct(D, '--brand-color-' + (e + 1), u);
            }),
            D
          );
        }
        function Et(u) {
          var e = lt(u);
          if (!e) return null;
          for (
            var t = rt(e[5]),
              D = {
                '--color-button-primary-color': t,
                '--color-button-primary-color-hover': t,
              },
              n = {
                '': 6,
                '-hover': nt(u) ? 5 : 7,
                '-active': 7,
                '-tint': 1,
                '-disabled': 3,
                '-secondary': 5,
                '-secondary-hover': 4,
                '-secondary-disabled': 2,
              },
              r = 0,
              a = Object.entries(n);
            r < a.length;
            r++
          ) {
            var o = a[r];
            ct(D, '--color-button-primary' + o[0], e[o[1] - 1]);
          }
          return D;
        }
        function Ct(u, e) {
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
            document.dispatchEvent(new Event(Ft)));
        }
        function At(u) {
          var e = st(u);
          if (e) {
            var t = (function (u, e) {
              void 0 === e && (e = '#ffffff');
              var t = ot(u),
                D = ot(e);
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
              Ct('json-editor-brand-vars', e));
          }
        }
        function dt(u) {
          var e = null === u ? {} : Et(u);
          e && Ct('json-editor-button-vars', e);
        }
        var pt = (function (u) {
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
        function mt(u, e) {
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
        var Bt = [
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
              mt('成功', 'success'),
              mt('警告', 'warning'),
              mt('错误', 'error'),
            ],
          },
        ];
        function vt(u, e) {
          var t =
            ('undefined' != typeof Symbol && u[Symbol.iterator]) ||
            u['@@iterator'];
          if (t) return (t = t.call(u)).next.bind(t);
          if (
            Array.isArray(u) ||
            (t = (function (u, e) {
              if (u) {
                if ('string' == typeof u) return ft(u, e);
                var t = {}.toString.call(u).slice(8, -1);
                return (
                  'Object' === t && u.constructor && (t = u.constructor.name),
                  'Map' === t || 'Set' === t
                    ? Array.from(u)
                    : 'Arguments' === t ||
                        /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                      ? ft(u, e)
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
        function ft(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, D = Array(e); t < e; t++) D[t] = u[t];
          return D;
        }
        t(2577);
        var ht,
          yt,
          gt =
            ((ht = function () {
              return Promise.resolve().then(t.bind(t, 8359));
            }),
            (yt = a.lazy(ht)),
            function (u) {
              return a.createElement(
                pt,
                null,
                a.createElement(
                  a.Suspense,
                  {
                    fallback: a.createElement(
                      'span',
                      { role: 'status' },
                      '正在加载控件…',
                    ),
                  },
                  a.createElement(yt, e()({}, u)),
                ),
              );
            });
        function bt(u) {
          var t = u.value,
            D = u.select,
            n = u.resolved,
            r = a.useState(!1),
            o = r[0],
            l = r[1],
            i = a.useState(''),
            F = i[0],
            c = i[1],
            s = F.trim().toLowerCase(),
            E = Bt.map(function (u) {
              return e()({}, u, {
                rows: u.rows
                  .map(function (t) {
                    return e()({}, t, {
                      colors: t.colors.filter(function (e) {
                        var D = e[0],
                          r = e[1];
                        return [u.name, t.name, D, r, n[r]]
                          .join(' ')
                          .toLowerCase()
                          .includes(s);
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
                  return D('transparent');
                },
              }),
              a.createElement('button', {
                type: 'button',
                className: 'je-color-swatch je-color-empty',
                'aria-label': '清除颜色',
                title: '清除颜色',
                onClick: function () {
                  return D(void 0);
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
                a.createElement(Gu.SearchOutlined, null),
              ),
            ),
            o &&
              a.createElement(xu.Input, {
                autoFocus: !0,
                allowClear: !0,
                size: 'small',
                'aria-label': '搜索色值或名称',
                placeholder: '搜索色值或名称',
                value: F,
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
                          title: [i, n[o], l].filter(Boolean).join(' '),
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
        function St(u) {
          var e,
            t = u.value,
            D = u.label,
            n = u.inputLabel,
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
            s = a.useState(!1),
            E = s[0],
            C = s[1],
            A = (function () {
              var u,
                e = a.useContext(F.MobXProviderContext).JSONEditorStore,
                t = (null == e ? void 0 : e.editorKey) || 'json-editor',
                D = 'json-editor-recent-colors',
                n =
                  !1 !==
                  (null == e || null === (u = e.options) || void 0 === u
                    ? void 0
                    : u.cache),
                r = a.useState(function () {
                  var u = n && cu(t, D);
                  return Array.isArray(u)
                    ? u
                        .filter(function (u) {
                          return 'string' == typeof u;
                        })
                        .slice(0, 8)
                    : [];
                }),
                o = r[0],
                l = r[1];
              return {
                recent: o,
                update: function (u, e) {
                  void 0 === e && (e = !1);
                  var r = o.filter(function (e) {
                      return e !== u;
                    }),
                    a = e ? r : [u].concat(r).slice(0, 8);
                  (l(a), n && Fu(t, a, D));
                },
              };
            })(),
            d = A.recent,
            p = A.update,
            m = a.useState({}),
            B = m[0],
            v = m[1],
            f = xu.theme.useToken().token;
          function h(u) {
            (C(!1), u && p(u), r(u));
          }
          a.useLayoutEffect(
            function () {
              for (var u, e = {}, t = vt(Bt); !(u = t()).done;)
                for (var D, n = vt(u.value.rows); !(D = n()).done;)
                  for (var r, a = vt(D.value.colors); !(r = a()).done;) {
                    var l = r.value[1];
                    e[l] = it(l, o.current) || '';
                  }
              v(e);
            },
            [f.colorPrimary],
          );
          var y =
              'string' == typeof t &&
              (null === (e = t.match(/^var\(\s*(--[\w-]+)\s*\)$/)) ||
              void 0 === e
                ? void 0
                : e[1]),
            g = y ? B[y] || it(y, o.current) : t;
          return a.createElement(
            'div',
            {
              ref: o,
              role: 'dialog',
              tabIndex: -1,
              'aria-label': D + '配色',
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
                ? a.createElement(gt, {
                    color: g || void 0,
                    onChange: r,
                    onComplete: p,
                  })
                : a.createElement(bt, { value: t, select: h, resolved: B }),
            ),
            (n || i) &&
              a.createElement(xu.Input, {
                key: t,
                'aria-label': n || 'CSS 颜色值',
                placeholder: 'CSS 颜色',
                defaultValue: t || '',
                onPressEnter: function (u) {
                  return u.currentTarget.blur();
                },
                onBlur: function (u) {
                  var e = u.target.value.trim();
                  e !== (t || '') &&
                    (!e || CSS.supports('color', e)
                      ? h(e || void 0)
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
                !!d.length &&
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
              !d.length && a.createElement('small', null, '点击上方颜色添加'),
              d.map(function (u) {
                return a.createElement(
                  'button',
                  {
                    key: u,
                    type: 'button',
                    className: 'je-color-swatch je-color-grid',
                    'aria-label': (E ? '移除' : '使用') + u,
                    title: u,
                    onClick: function () {
                      E ? (p(u, !0), 1 === d.length && C(!1)) : h(u);
                    },
                  },
                  a.createElement('span', { style: { backgroundColor: u } }),
                  E && a.createElement(Gu.CloseOutlined, null),
                );
              }),
            ),
          );
        }
        function wt(u) {
          var t = u.value,
            D = u.label,
            n = u.disabled,
            r = u.className,
            o = u.showValue,
            l = a.useRef(null),
            i = a.useState(!1),
            F = i[0],
            c = i[1],
            s = F && !n,
            E = !t || 'initial' === t,
            C = a.createElement('span', {
              className: E ? 'je-color-empty' : '',
              style: { backgroundColor: t },
            });
          return a.createElement(
            xu.Popover,
            {
              trigger: 'click',
              arrow: !1,
              placement: 'bottomLeft',
              rootClassName: 'je-color-popup',
              open: s,
              onOpenChange: function (u) {
                return c(u && !n);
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
                s && a.createElement(St, e()({}, u)),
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
                'aria-label': D,
                title: t || D,
                'aria-haspopup': 'dialog',
                'aria-expanded': s,
                disabled: n,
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
                    a.createElement(Gu.DownOutlined, { 'aria-hidden': 'true' }),
                  )
                : C,
            ),
          );
        }
        var jt = (function (u) {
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
                    null != D && (null == n || n(D, u));
                  }),
                e
              );
            }
            r()(e, u);
            var t = e.prototype;
            return (
              (t.componentWillMount = function () {
                De.call(this);
              }),
              (t.componentWillReceiveProps = function (u) {
                u.keyRoute !== this.props.keyRoute && De.call(this, u.keyRoute);
              }),
              (t.render = function () {
                var u,
                  e = this.props,
                  t = e.schemaStore,
                  D = e.jsonStore,
                  n = (t || {}).pageScreen,
                  r = (D || {}).getJSONDataByKeyRoute,
                  o = this.props,
                  l = o.nodeKey,
                  i = o.jsonKey,
                  F = o.keyRoute,
                  c = o.targetJsonSchema,
                  C = c.readOnly || !1,
                  A = r(F);
                void 0 === A &&
                  (A = null !== (u = c.default) && void 0 !== u ? u : {});
                var d = c.style ? Au((0, E.toJS)(c.style)) : {},
                  p = c.titleStyle ? Au((0, E.toJS)(c.titleStyle)) : {},
                  m = c.contentStyle ? Au((0, E.toJS)(c.contentStyle)) : {};
                return a.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === n
                        ? 'wide-screen-element-warp container-warp'
                        : 'mobile-screen-element-warp',
                    id: l,
                    style: d,
                  },
                  a.createElement(
                    'div',
                    { className: 'element-title', style: p },
                    a.createElement(
                      xu.Tooltip,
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
                            (0, s.truncate)(i || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === n &&
                      c.description &&
                      a.createElement(
                        xu.Tooltip,
                        { title: c.description, placement: 'top' },
                        a.createElement(Gu.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  a.createElement(
                    'div',
                    { className: 'content-item', style: m },
                    a.createElement(te, {
                      jsonData: A,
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
          Nt = jt,
          xt = require('acorn');
        (require('ace-builds/src-noconflict/mode-javascript'),
          require('ace-builds/src-noconflict/theme-monokai'));
        var Ot = (function (u) {
          function e() {
            for (
              var e, t = arguments.length, D = new Array(t), n = 0;
              n < t;
              n++
            )
              D[n] = arguments[n];
            return (
              ((e = u.call.apply(u, [this].concat(D)) || this).state = {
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
                        (0, xt.parse)(u, {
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
                D = e.readOnly;
              (u.value === t && u.readOnly === D) ||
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
                a.createElement(Xu(), {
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
        var kt = (function (u) {
            function e(e) {
              var t;
              return (
                ((t = u.call(this, e) || this).handleValueChange = function (
                  u,
                ) {
                  var e = t.props,
                    D = e.keyRoute,
                    n = (e.jsonStore || {}).updateFormValueData;
                  n && null != D && n(D, u);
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
                De.call(this);
              }),
              (t.componentWillReceiveProps = function (u) {
                u.keyRoute !== this.props.keyRoute && De.call(this, u.keyRoute);
              }),
              (t.render = function () {
                var u = this,
                  e = this.props,
                  t = e.schemaStore,
                  D = e.jsonStore,
                  n = (t || {}).pageScreen,
                  r = (D || {}).getJSONDataByKeyRoute,
                  o = this.props,
                  l = o.nodeKey,
                  i = o.jsonKey,
                  F = o.keyRoute,
                  c = o.targetJsonSchema,
                  C = this.state,
                  A = C.isShowWarn,
                  d = C.warnText,
                  p = c.readOnly || !1,
                  m = r && null != F && r(F);
                ku((m = void 0 !== m ? m : c.default || '<p>hello</p>')) &&
                  (m = JSON.stringify(m, null, 2));
                var B = c.style ? Au((0, E.toJS)(c.style)) : {},
                  v = c.titleStyle ? Au((0, E.toJS)(c.titleStyle)) : {},
                  f = c.contentStyle ? Au((0, E.toJS)(c.contentStyle)) : {};
                return a.createElement(
                  'div',
                  {
                    className:
                      'wideScreen' === n
                        ? 'wide-screen-element-warp container-warp'
                        : 'mobile-screen-element-warp',
                    id: l,
                    style: B,
                  },
                  a.createElement(
                    'div',
                    { className: 'element-title', style: v },
                    a.createElement(
                      xu.Tooltip,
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
                            (0, s.truncate)(i || '', { length: 15 }),
                            '）',
                          ),
                      ),
                    ),
                    'mobileScreen' === n &&
                      c.description &&
                      a.createElement(
                        xu.Tooltip,
                        { title: c.description, placement: 'top' },
                        a.createElement(Gu.InfoCircleOutlined, {
                          className: 'info-icon',
                        }),
                      ),
                  ),
                  a.createElement(
                    'div',
                    { className: 'content-item', style: f },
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
                          d,
                        ),
                      ),
                    a.createElement(Xu(), {
                      key: l + '-ace',
                      className: 'code-area-item',
                      value: m,
                      mode: 'html',
                      theme: 'monokai',
                      name: 'JS_CODE_EDIT',
                      fontSize: 14,
                      showPrintMargin: !0,
                      showGutter: !0,
                      highlightActiveLine: !0,
                      readOnly: p,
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
          })(a.PureComponent),
          Rt = (function (u) {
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
                    D = e.rows,
                    n = new Map(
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
                          a.createElement(
                            'b',
                            { className: 'je-formula-function', key: l },
                            i,
                          ),
                        )
                      : n.has(i)
                        ? o.push(
                            a.createElement(
                              'span',
                              {
                                className: 'je-formula-token',
                                title: i,
                                key: l,
                              },
                              n.get(i),
                            ),
                          )
                        : o.push(i));
                }
                return a.createElement(a.Fragment, null, o, t.slice(l));
              }),
              e
            );
          })(a.PureComponent),
          Jt = (function (u) {
            function e() {
              for (
                var e, t = arguments.length, D = new Array(t), n = 0;
                n < t;
                n++
              )
                D[n] = arguments[n];
              return (
                ((e = u.call.apply(u, [this].concat(D)) || this).state = {
                  draft: e.props.initial,
                  functionFilter: '',
                  variableFilter: '',
                  error: '',
                }),
                (e.editor = a.createRef()),
                (e.save = function () {
                  var u = e.state.draft,
                    t = e.props,
                    D = t.required,
                    n = t.onSave;
                  try {
                    if (u.trim()) q(u);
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
                    var r = q(D)(n),
                      a =
                        'object' == typeof r
                          ? JSON.stringify(r, null, 2)
                          : String(r);
                    e.setState({ result: { text: a, failed: !1 } });
                  } catch (u) {
                    e.setState({ result: { text: u.message, failed: !0 } });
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
                  var r = n + u.length - (e ? 1 : 0);
                  (D.focus(), D.setSelectionRange(r, r), this.edit(D.value));
                }
              }),
              (t.renderTrial = function () {
                var u = this,
                  e = this.state,
                  t = e.context,
                  D = e.result,
                  n = void 0 !== t;
                return a.createElement(
                  'div',
                  { className: 'je-formula-trial' },
                  a.createElement(
                    'div',
                    { className: 'je-formula-trial-header' },
                    a.createElement(Gu.ExperimentOutlined, {
                      'aria-hidden': 'true',
                    }),
                    a.createElement(
                      xu.Button,
                      {
                        type: 'text',
                        size: 'small',
                        'aria-expanded': n,
                        onClick: this.toggleTrial,
                      },
                      n ? '收起试算' : '展开试算',
                      n
                        ? a.createElement(Gu.UpOutlined, null)
                        : a.createElement(Gu.DownOutlined, null),
                    ),
                  ),
                  n &&
                    a.createElement(
                      'div',
                      { className: 'je-formula-trial-content' },
                      a.createElement(
                        'label',
                        { className: 'je-formula-trial-label' },
                        a.createElement('span', null, '试算上下文（JSON）'),
                        a.createElement(xu.Input.TextArea, {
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
                      a.createElement(
                        'div',
                        { className: 'je-formula-trial-actions' },
                        a.createElement(
                          xu.Button,
                          {
                            type: 'primary',
                            size: 'small',
                            icon: a.createElement(Gu.CaretRightOutlined, null),
                            onClick: this.runTrial,
                          },
                          '运行',
                        ),
                      ),
                      D &&
                        a.createElement(
                          'output',
                          {
                            className:
                              'je-formula-trial-result' +
                              (D.failed ? ' is-error' : ''),
                          },
                          a.createElement(
                            'strong',
                            null,
                            D.failed ? '试算失败：' : '结果：',
                          ),
                          a.createElement('span', null, D.text),
                        ),
                    ),
                );
              }),
              (t.renderFunctions = function () {
                var u = this,
                  e = this.state.functionFilter,
                  t = e.trim().toUpperCase(),
                  D = Object.entries(O)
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
                return a.createElement(
                  'section',
                  { className: 'je-formula-panel' },
                  a.createElement('h3', null, '函数'),
                  a.createElement(xu.Input, {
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
                    D.map(function (e, D) {
                      var n = e.group,
                        r = e.items;
                      return a.createElement(
                        'details',
                        { key: n + (t ? '-search' : ''), open: !!t || 0 === D },
                        a.createElement('summary', null, n),
                        r.map(function (e) {
                          var t = e[0],
                            D = e[1].parameters;
                          return a.createElement(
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
                    !D.length && a.createElement('p', null, '没有匹配的函数'),
                  ),
                );
              }),
              (t.renderVariables = function () {
                var u = this,
                  e = this.props.rows,
                  t = this.state.variableFilter,
                  D = t.trim().toLowerCase(),
                  n = e.filter(function (u) {
                    return [u.searchPath, u.value, u.tag].some(function (u) {
                      return null == u ? void 0 : u.toLowerCase().includes(D);
                    });
                  });
                return a.createElement(
                  'section',
                  { className: 'je-formula-panel' },
                  a.createElement('h3', null, '变量'),
                  a.createElement(xu.Input, {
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
                    n.map(function (e, t) {
                      var D = e.label,
                        n = e.value,
                        r = e.tag,
                        o = e.depth;
                      return a.createElement(
                        'div',
                        { key: t, style: { paddingLeft: 12 * o } },
                        n
                          ? a.createElement(
                              'button',
                              {
                                type: 'button',
                                title: n,
                                onClick: function () {
                                  return u.insert(n);
                                },
                              },
                              D,
                              r && a.createElement('small', null, r),
                            )
                          : a.createElement('strong', null, D),
                      );
                    }),
                    !n.length &&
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
                  D = e.rows,
                  n = this.state,
                  r = n.draft,
                  o = n.error;
                return a.createElement(
                  xu.Modal,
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
                      a.createElement(xu.Input.TextArea, {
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
                          o,
                        ),
                      r &&
                        a.createElement(
                          'div',
                          {
                            'aria-label': '公式预览',
                            className: 'je-formula-preview',
                          },
                          a.createElement(Rt, { source: r, rows: D }),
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
        function Mt(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, D = Array(e); t < e; t++) D[t] = u[t];
          return D;
        }
        function Tt(u) {
          var e = [];
          return (
            (function u(t, D, n, r) {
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
                            if ('string' == typeof u) return Mt(u, e);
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
                                  ? Mt(u, e)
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
                  !(a = o()).done;
                ) {
                  var l = a.value;
                  if ('string' == typeof (null == l ? void 0 : l.label)) {
                    var i = 'string' == typeof l.value ? l.value : void 0,
                      F = 'string' == typeof l.tag ? l.tag : void 0,
                      c = n ? n + '.' + l.label : l.label,
                      s = r + ' ' + l.label;
                    (e.push({
                      label: l.label,
                      value: i,
                      tag: F,
                      depth: D,
                      displayPath: c,
                      searchPath: s,
                    }),
                      u(l.children, D + 1, i ? c : n, s));
                  }
                }
            })(u, 0, '', ''),
            e
          );
        }
        t(7251);
        var Pt = (function (u) {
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
                  r = t.keyRoute;
                t.targetJsonSchema.readOnly ||
                  (e.setState({ open: !1 }),
                  D ? D(u) : n.updateFormValueData(r, u));
              }),
              e
            );
          }
          r()(e, u);
          var t = e.prototype;
          return (
            (t.componentDidMount = function () {
              De.call(this, this.props.keyRoute);
            }),
            (t.componentDidUpdate = function (u) {
              (this.state.open &&
                this.props.targetJsonSchema.readOnly &&
                this.setState({ open: !1 }),
                u.keyRoute !== this.props.keyRoute &&
                  De.call(this, this.props.keyRoute));
            }),
            (t.render = function () {
              var u,
                e,
                t,
                D = this,
                n = this.props,
                r = n.jsonStore,
                o = n.schemaStore,
                l = n.targetJsonSchema,
                i = n.indexRoute,
                F = n.keyRoute,
                c = n.nodeKey,
                E = n.jsonKey,
                C =
                  null !== (u = (r.readField || r.getJSONDataByKeyRoute)(F)) &&
                  void 0 !== u
                    ? u
                    : l.default,
                A = 'string' == typeof C ? C : '',
                d = Tt(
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
                p = l.placeholder || '请输入公式';
              return a.createElement(
                'div',
                {
                  id: c,
                  className:
                    'wideScreen' === o.pageScreen
                      ? 'wide-screen-element-warp'
                      : 'mobile-screen-element-warp',
                  style: Au(l.style),
                },
                a.createElement(
                  'div',
                  { className: 'element-title', style: Au(l.titleStyle) },
                  a.createElement(
                    xu.Tooltip,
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
                    style: Au(l.contentStyle),
                  },
                  a.createElement(
                    xu.Button,
                    {
                      className: 'je-formula-open',
                      'aria-label': '编辑公式：' + (l.title || E),
                      title: A || p,
                      disabled: l.readOnly,
                      onClick: function () {
                        return D.setState({ open: !0 });
                      },
                    },
                    a.createElement(
                      'span',
                      { className: 'je-formula-value' },
                      A
                        ? a.createElement(Rt, { source: A, rows: d })
                        : a.createElement(
                            'span',
                            { className: 'je-formula-placeholder' },
                            p,
                          ),
                    ),
                    a.createElement(Gu.FunctionOutlined, null),
                  ),
                ),
                this.state.open &&
                  !l.readOnly &&
                  a.createElement(Jt, {
                    key: JSON.stringify([F, A]),
                    initial: A,
                    rows: d,
                    required: l.isRequired,
                    getContext: function () {
                      return F ? Pu(r, F) : {};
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
        })(a.PureComponent);
        (Uu({ type: 'text-editor', component: et }),
          Uu({
            type: 'color',
            component: function (u) {
              var t = ke(u),
                D = t.value,
                n = t.save,
                r = u.targetJsonSchema,
                o = r.title,
                l = r.type,
                i = r.readOnly,
                F = 'wideScreen' !== u.schemaStore.pageScreen && pu(l);
              return a.createElement(
                Re,
                e()({}, u, {
                  fieldClassName: F
                    ? 'je-color-field two-col-element-warp'
                    : 'je-color-field',
                }),
                a.createElement(
                  'div',
                  { className: 'form-item-box' },
                  a.createElement(wt, {
                    className: 'color-btn',
                    showValue: !0,
                    label: o || '颜色',
                    value: D,
                    disabled: i,
                    onChange: function (u) {
                      return n(null != u ? u : 'initial');
                    },
                  }),
                ),
              );
            },
          }),
          Uu({ type: 'json', component: Nt }),
          Uu({
            type: 'codearea',
            component: function (u) {
              var e = u.schemaStore,
                t = u.jsonKey,
                D = u.nodeKey,
                n = u.keyRoute,
                r = u.targetJsonSchema,
                o = e.pageScreen,
                l = ke(u),
                i = l.value,
                F = l.save,
                c = null != i ? i : '() => {}',
                C = 'string' == typeof c ? c : JSON.stringify(c, null, 2),
                A = 'wideScreen' === o;
              return a.createElement(
                'div',
                {
                  className: A
                    ? 'wide-screen-element-warp container-warp'
                    : 'mobile-screen-element-warp',
                  id: D,
                  style: Au((0, E.toJS)(r.style)),
                },
                a.createElement(
                  'div',
                  {
                    className: 'element-title',
                    style: Au((0, E.toJS)(r.titleStyle)),
                  },
                  a.createElement(
                    xu.Tooltip,
                    { title: A ? r.description : '', placement: 'top' },
                    a.createElement(
                      'span',
                      { className: 'title-text', title: r.title },
                      r.title,
                      r.showKey &&
                        a.createElement(
                          'span',
                          null,
                          '（',
                          (0, s.truncate)(t || '', { length: 15 }),
                          '）',
                        ),
                    ),
                  ),
                  'mobileScreen' === o &&
                    r.description &&
                    a.createElement(
                      xu.Tooltip,
                      { title: r.description, placement: 'top' },
                      a.createElement(Gu.InfoCircleOutlined, {
                        className: 'info-icon',
                      }),
                    ),
                ),
                a.createElement(
                  'div',
                  {
                    className: 'content-item',
                    style: Au((0, E.toJS)(r.contentStyle)),
                  },
                  a.createElement(Ot, {
                    key: n,
                    value: C,
                    readOnly: u.isReadOnly || r.readOnly || !1,
                    isIgnoreWarn: u.isIgnoreWarn,
                    onChange: F,
                  }),
                ),
              );
            },
          }),
          Uu({ type: 'htmlarea', component: kt }),
          Uu({ type: 'input-formula', component: Pt }),
          t(5744));
        var It,
          Vt = [
            ['left', '左对齐', Gu.AlignLeftOutlined],
            ['center', '居中', Gu.AlignCenterOutlined],
            ['right', '右对齐', Gu.AlignRightOutlined],
            ['justify', '两端对齐', Gu.MenuOutlined],
          ],
          Kt = [
            ['top', '顶部对齐', Gu.VerticalAlignTopOutlined],
            ['middle', '垂直居中', Gu.VerticalAlignMiddleOutlined],
            ['bottom', '底部对齐', Gu.VerticalAlignBottomOutlined],
          ],
          zt =
            null ===
              (It = s.reportTextFields.find(function (u) {
                return 'fontWeight' === u.key;
              })) || void 0 === It
              ? void 0
              : It.options;
        Uu({
          type: 'text-style',
          component: function (u) {
            var t,
              D = ke(u),
              n = D.value,
              r = D.patch,
              o = D.update,
              l = u.targetJsonSchema,
              i = l.fields,
              F = l.readOnly,
              c = Array.isArray(i) ? i : s.defaultReportTextFields,
              E = function (u) {
                return c.includes(u);
              },
              C = a.useState(!1),
              A = C[0],
              d = C[1],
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
                    title: A ? '收起更多字体样式' : '展开更多字体样式',
                    'aria-expanded': A,
                    onClick: function () {
                      return d(function (u) {
                        return !u;
                      });
                    },
                  },
                  a.createElement(Gu.UnorderedListOutlined, null),
                ),
              m =
                null == (null == n ? void 0 : n.fontFamily) &&
                null != (null == n ? void 0 : n['font-family'])
                  ? 'font-family'
                  : 'fontFamily';
            function B(u, e) {
              var t,
                D = String(
                  null !== (t = null == n ? void 0 : n[u]) && void 0 !== t
                    ? t
                    : '',
                );
              return a.createElement(xu.Input, {
                key: D,
                'aria-label': e,
                placeholder: e,
                disabled: F,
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
            function v(u, e, t, D) {
              return a.createElement(
                'button',
                {
                  key: u,
                  type: 'button',
                  'aria-label': u,
                  title: u,
                  'aria-pressed': t,
                  disabled: F,
                  onClick: D,
                },
                a.createElement(e, null),
              );
            }
            function f(u, e, t) {
              var D;
              return v(
                e,
                t,
                String(
                  null !== (D = null == n ? void 0 : n.textDecoration) &&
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
                    return Oe(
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
            function h(u, e) {
              return a.createElement(
                'div',
                {
                  className: 'je-text-tools',
                  role: 'group',
                  'aria-label': 'textAlign' === u ? '水平对齐' : '垂直对齐',
                },
                e.map(function (e) {
                  var t = e[0];
                  return v(
                    e[1],
                    e[2],
                    (null == n ? void 0 : n[u]) === t,
                    function () {
                      return r(
                        u,
                        (null == n ? void 0 : n[u]) === t ? void 0 : t,
                      );
                    },
                  );
                }),
              );
            }
            return a.createElement(
              Re,
              e()({}, u, { titleAction: p }),
              a.createElement(
                'div',
                { className: 'je-text-style' },
                (E('color') || E('fontSize')) &&
                  a.createElement(
                    'div',
                    { className: 'je-text-primary' },
                    E('color') &&
                      a.createElement(wt, {
                        label: '文字颜色',
                        inputLabel: '颜色值',
                        disabled: F,
                        value: null == n ? void 0 : n.color,
                        onChange: function (u) {
                          return r('color', u);
                        },
                      }),
                    E('fontSize') && B('fontSize', '字号'),
                  ),
                ['fontWeight', 'lineHeight', 'fontFamily'].some(E) &&
                  a.createElement(
                    'div',
                    { className: 'je-text-metrics' },
                    E('fontWeight') &&
                      a.createElement(
                        'div',
                        null,
                        a.createElement(xu.Select, {
                          'aria-label': '字重',
                          placeholder: '字重',
                          allowClear: !0,
                          disabled: F,
                          value: null == n ? void 0 : n.fontWeight,
                          options: zt,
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
                        B('lineHeight', '行高'),
                        a.createElement('span', null, '行高'),
                      ),
                    E('fontFamily') &&
                      a.createElement(
                        'div',
                        null,
                        a.createElement(xu.Input, {
                          'aria-label': '字体族',
                          placeholder: '字体',
                          disabled: F,
                          value:
                            null !== (t = null == n ? void 0 : n[m]) &&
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
                A &&
                  (E('fontStyle') || E('textDecoration')) &&
                  a.createElement(
                    'div',
                    {
                      className: 'je-text-tools',
                      role: 'group',
                      'aria-label': '文字修饰',
                    },
                    E('fontStyle') &&
                      v(
                        '斜体',
                        Gu.ItalicOutlined,
                        'italic' === (null == n ? void 0 : n.fontStyle),
                        function () {
                          return r(
                            'fontStyle',
                            'italic' === (null == n ? void 0 : n.fontStyle)
                              ? void 0
                              : 'italic',
                          );
                        },
                      ),
                    E('textDecoration') &&
                      a.createElement(
                        a.Fragment,
                        null,
                        f('underline', '下划线', Gu.UnderlineOutlined),
                        f('line-through', '删除线', Gu.StrikethroughOutlined),
                      ),
                  ),
                A &&
                  (E('textAlign') || E('verticalAlign')) &&
                  a.createElement(
                    'div',
                    { className: 'je-text-alignment' },
                    E('textAlign') && h('textAlign', Vt),
                    E('verticalAlign') && h('verticalAlign', Kt),
                  ),
              ),
            );
          },
        });
        var _t = {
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
          Lt =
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
        (Uu({
          type: 'flex-style',
          component: function (u) {
            var t = ke(u),
              D = t.value,
              n = t.patch,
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
            var F = i('flexDirection'),
              c = 'column' === F || 'column-reverse' === F,
              E = 'row-reverse' === F || 'column-reverse' === F,
              C = c ? '顶部对齐' : '左对齐',
              A = c ? '底部对齐' : '右对齐',
              d = (c ? 90 : 0) + (E ? 180 : 0);
            function p(u, e, t, D) {
              void 0 === D && (D = 0);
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
                    xu.Tooltip,
                    {
                      key: e.value,
                      title: a.createElement(
                        'span',
                        { style: { color: '#151b26' } },
                        e.label,
                      ),
                      color: '#fff',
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
                          r !== e.value && n(u, e.value);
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
                                : D) +
                              'deg)',
                          },
                        },
                        _t[e.icon],
                      ),
                    ),
                  );
                }),
              );
            }
            return a.createElement(
              Re,
              e()({}, u),
              a.createElement(
                'div',
                { className: 'je-flex-style' },
                p('flexDirection', '排列方向', Lt),
                p(
                  'justifyContent',
                  '主轴对齐',
                  [
                    {
                      value: 'flex-start',
                      label: E ? A : C,
                      icon: 'justifyStart',
                    },
                    {
                      value: 'center',
                      label: c ? '垂直居中' : '水平居中',
                      icon: 'justifyCenter',
                    },
                    { value: 'flex-end', label: E ? C : A, icon: 'justifyEnd' },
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
                  d,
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
        var Ht = ['value', 'onCommit'];
        function qt(u) {
          var t = u.value,
            D = u.onCommit,
            n = ge()(u, Ht),
            r = String(null != t ? t : '');
          return a.createElement(
            xu.Input,
            e()({}, n, {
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
        var Wt = (0, F.observer)(function (u) {
            var t = u.fields,
              D = u.value,
              n = u.readOnly,
              r = u.onEdit;
            return a.createElement(
              'div',
              { className: 'je-report-style-fields' },
              t.map(function (u) {
                var t,
                  o = null == D ? void 0 : D[u.key],
                  l = function (e) {
                    return r(u.key, '' === e || null == e ? void 0 : e);
                  },
                  i = { disabled: n, 'aria-label': u.label };
                if ('number' === u.kind)
                  t = a.createElement(
                    xu.InputNumber,
                    e()({}, i, {
                      value: null != o ? o : null,
                      min: u.min,
                      onChange: l,
                    }),
                  );
                else if ('length' === u.kind)
                  t = a.createElement(
                    qt,
                    e()({}, i, {
                      value: o,
                      placeholder: u.placeholder,
                      onCommit: l,
                    }),
                  );
                else if ('select' === u.kind)
                  t = a.createElement(
                    xu.Select,
                    e()({}, i, {
                      value: o,
                      allowClear: !0,
                      options: u.options,
                      onChange: l,
                    }),
                  );
                else {
                  var F = a.createElement(
                    xu.Input,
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
                          a.createElement(wt, {
                            label: '选择' + u.label,
                            disabled: n,
                            value: o,
                            onChange: l,
                          }),
                          F,
                        )
                      : F;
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
          Ut =
            (t(6020),
            {
              top: '上边',
              left: '左边',
              all: '全部',
              right: '右边',
              bottom: '下边',
            }),
          $t = {
            width: 'borderWidth',
            style: 'borderType',
            color: 'borderColor',
          },
          Zt = [
            { label: '实线', value: 'solid' },
            { label: '虚线', value: 'dashed' },
            { label: '点线', value: 'dotted' },
          ],
          Gt = [].concat(Zt, [
            { label: '双线', value: 'double' },
            { label: '无', value: 'none' },
          ]);
        function Yt(u) {
          var t,
            D = ke(u),
            n = D.value,
            r = D.update,
            o = D.patch,
            l = 'theme' === u.targetJsonSchema.borderMode,
            i = !!u.targetJsonSchema.readOnly,
            F = a.useState('all'),
            c = F[0],
            E = F[1],
            C = l ? (0, s.readThemeBorder)(n, c) : null;
          function A(u) {
            return C ? C[u] : null == n ? void 0 : n[$t[u]];
          }
          function d(u, e) {
            var t = '' === e || null == e ? void 0 : e;
            if (!l) return o($t[u], t);
            r(function (e) {
              return (0, s.themeBorderValue)(e, { side: c, key: u, value: t });
            });
          }
          var p = A('color');
          return a.createElement(
            Re,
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
                Object.keys(Ut).map(function (u) {
                  return a.createElement(
                    'button',
                    {
                      type: 'button',
                      key: u,
                      'data-side': u,
                      title: l || 'all' === u ? Ut[u] : '报表描边统一设置四边',
                      'aria-label': Ut[u],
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
                ? a.createElement(qt, {
                    key: c,
                    'aria-label': '边框粗细',
                    placeholder: '边框粗细',
                    disabled: i,
                    value: A('width'),
                    onCommit: function (u) {
                      return d('width', u);
                    },
                  })
                : a.createElement(xu.InputNumber, {
                    'aria-label': '边框粗细',
                    placeholder: '边框粗细',
                    min: 0,
                    disabled: i,
                    value: null !== (t = A('width')) && void 0 !== t ? t : null,
                    onChange: function (u) {
                      return d('width', u);
                    },
                  }),
              a.createElement(
                'div',
                { className: 'je-border-line' },
                a.createElement(xu.Select, {
                  'aria-label': '边框样式',
                  placeholder: '边框样式',
                  allowClear: !0,
                  disabled: i,
                  value: A('style'),
                  options: l ? Gt : Zt,
                  onChange: function (u) {
                    return d('style', u);
                  },
                }),
                a.createElement(wt, {
                  label: '边框颜色',
                  inputLabel: '边框颜色值',
                  key: c,
                  disabled: i,
                  value: p,
                  onChange: function (u) {
                    return d('color', u);
                  },
                }),
              ),
            ),
          );
        }
        function Xt(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, D = Array(e); t < e; t++) D[t] = u[t];
          return D;
        }
        (Uu({ type: 'border', component: Yt }),
          Uu({ type: 'border-style', component: Yt }),
          t(646));
        var Qt = [
          ['top-left', '左上'],
          ['top-right', '右上'],
          ['bottom-left', '左下'],
          ['bottom-right', '右下'],
        ];
        Uu({
          type: 'border-radius',
          component: function (u) {
            var t = ke(u),
              D = t.value,
              n = t.save,
              r = t.patch,
              o = null != D && 'object' == typeof D && !Array.isArray(D),
              l = u.targetJsonSchema.readOnly;
            return a.createElement(
              Re,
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
                                                return Xt(u, e);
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
                                                    ? Xt(u, e)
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
                                      })(Qt);
                                    !(e = r()).done;
                                  )
                                    t[e.value[0] + '-border-radius'] =
                                      null != D ? D : 0;
                                  n(t);
                                } else {
                                  var a;
                                  n(
                                    null !==
                                      (a = D['top-left-border-radius']) &&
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
                  a.createElement(qt, {
                    'aria-label': '圆角',
                    placeholder: '圆角',
                    disabled: l || o,
                    value: o ? void 0 : D,
                    onCommit: n,
                  }),
                ),
                o &&
                  a.createElement(
                    'div',
                    { className: 'je-radius-corners' },
                    Qt.map(function (u) {
                      var e = u[0],
                        t = u[1],
                        n = e + '-border-radius';
                      return a.createElement(
                        'label',
                        { key: n, title: t },
                        a.createElement(qt, {
                          'aria-label': t,
                          disabled: l,
                          value: D[n],
                          onCommit: function (u) {
                            return r(n, '' === u ? void 0 : u);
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
        var uD = require('postcss/lib/parse'),
          eD = t.n(uD);
        function tD(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, D = Array(e); t < e; t++) D[t] = u[t];
          return D;
        }
        function DD(u, e) {
          return (
            void 0 === e && (e = ''),
            Object.entries(u || {})
              .map(function (u) {
                var t = u[0],
                  D = u[1];
                return null != D && 'object' == typeof D
                  ? e + t + ' {\n' + DD(D, e + '  ') + '\n' + e + '}'
                  : e + t + ': ' + D + ';';
              })
              .join('\n')
          );
        }
        function nD(u) {
          var e = u.source,
            t = u.readOnly,
            D = u.onSave,
            n = a.useState(e),
            r = n[0],
            o = n[1],
            l = a.useState(''),
            i = l[0],
            F = l[1];
          return a.createElement(
            a.Fragment,
            null,
            a.createElement(xu.Input.TextArea, {
              'aria-label': '自定义 CSS',
              value: r,
              readOnly: t,
              autoSize: { minRows: 4, maxRows: 16 },
              onChange: function (u) {
                (o(u.target.value), F(''));
              },
            }),
            i && a.createElement('div', { role: 'alert' }, i),
            a.createElement(
              xu.Button,
              {
                disabled: t || r === e,
                onClick: function () {
                  var u;
                  try {
                    u = (function (u) {
                      var e = eD()(u, { from: void 0 });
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
                                    if ('string' == typeof u) return tD(u, e);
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
                                          ? tD(u, e)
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
                          var r = t.value;
                          if ('comment' !== r.type)
                            if ('decl' === r.type)
                              D[r.prop] =
                                r.value + (r.important ? ' !important' : '');
                            else if ('rule' === r.type)
                              D[r.selector] = u(r.nodes);
                            else {
                              if ('atrule' !== r.type || !r.nodes)
                                throw new Error('该规则无法保存为样式对象');
                              D[
                                '@' + r.name + (r.params ? ' ' + r.params : '')
                              ] = u(r.nodes);
                            }
                        }
                        return D;
                      })(e.nodes);
                    })(r);
                  } catch (u) {
                    return void F(
                      u instanceof Error ? u.message : 'CSS 格式错误',
                    );
                  }
                  (D(u), F(''));
                },
              },
              '应用 CSS',
            ),
          );
        }
        t(2565);
        var rD = [
            { key: 'backgroundColor', label: '背景颜色', kind: 'color' },
            { key: 'shadowColor', label: '阴影颜色', kind: 'color' },
            { key: 'shadowBlur', label: '模糊半径', kind: 'number', min: 0 },
            { key: 'shadowOffsetX', label: '水平偏移', kind: 'number' },
            { key: 'shadowOffsetY', label: '垂直偏移', kind: 'number' },
          ],
          aD = [
            { label: '无', value: 'none', initial: '' },
            { label: '纯色', value: 'color', initial: '#ffffff' },
            {
              label: '渐变',
              value: 'gradient',
              initial: 'linear-gradient(90deg, #ffffff, #000000)',
            },
            { label: '图片', value: 'image', initial: 'url("")' },
          ],
          oD = [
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
        (Uu({
          type: 'background-style',
          component: function (u) {
            var t,
              D = ke(u),
              n = D.value,
              r = D.save,
              o = D.patch,
              l = u.targetJsonSchema,
              i = l.styleMode,
              F = l.readOnly;
            if ('chart' === i)
              return a.createElement(
                Re,
                e()({}, u),
                a.createElement(Wt, {
                  fields: rD,
                  value: n,
                  readOnly: F,
                  onEdit: o,
                }),
              );
            if ('custom-css' === i) {
              var c = DD(n);
              return a.createElement(
                Re,
                e()({}, u),
                a.createElement(nD, {
                  key: c,
                  source: c,
                  readOnly: F,
                  onSave: r,
                }),
              );
            }
            var s =
                null !== (t = null == n ? void 0 : n.background) && void 0 !== t
                  ? t
                  : '',
              E = null == n ? void 0 : n.boxShadow,
              C = s
                ? /^url\(/i.test(s)
                  ? 'image'
                  : /gradient\(/i.test(s)
                    ? 'gradient'
                    : 'color'
                : 'none';
            function A(u, e) {
              o(u, e || void 0);
            }
            var d = /^url\("([^"\\]*)"\)$/.exec(s);
            return a.createElement(
              Re,
              e()({}, u),
              a.createElement(
                'div',
                { className: 'je-background-panel' },
                a.createElement(
                  'div',
                  { className: 'je-background-row' },
                  a.createElement(xu.Select, {
                    'aria-label': '背景类型',
                    disabled: F,
                    value: C,
                    options: aD,
                    onChange: function (u) {
                      var e;
                      return A(
                        'background',
                        null ===
                          (e = aD.find(function (e) {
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
                      a.createElement(wt, {
                        label: '选择背景颜色',
                        disabled: F,
                        value: s,
                        onChange: function (u) {
                          return A('background', u);
                        },
                      }),
                      a.createElement(xu.Input, {
                        'aria-label': '背景颜色',
                        placeholder: '输入颜色',
                        disabled: F,
                        value: s,
                        onChange: function (u) {
                          return A('background', u.target.value);
                        },
                      }),
                    ),
                  ('gradient' === C || 'image' === C) &&
                    a.createElement(xu.Input, {
                      key: s,
                      disabled: F,
                      'aria-label': 'image' === C ? '背景图片' : '渐变',
                      placeholder:
                        'image' === C ? '输入图片 URL' : '输入 CSS 渐变',
                      defaultValue: 'image' === C && d ? d[1] : s,
                      onPressEnter: function (u) {
                        return u.currentTarget.blur();
                      },
                      onBlur: function (u) {
                        var e = u.target.value;
                        if ('gradient' === C) e !== s && A('background', e);
                        else {
                          var t,
                            D = e.trim();
                          D !==
                            (null !== (t = null == d ? void 0 : d[1]) &&
                            void 0 !== t
                              ? t
                              : s) &&
                            A(
                              'background',
                              !D || /^url\(/i.test(D)
                                ? D
                                : 'url(' + JSON.stringify(D) + ')',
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
                  a.createElement(xu.Select, {
                    'aria-label': '阴影',
                    disabled: F,
                    allowClear: !0,
                    placeholder: '无阴影',
                    value: E || void 0,
                    options: oD,
                    onChange: function (u) {
                      return A('boxShadow', u);
                    },
                  }),
                ),
              ),
            );
          },
        }),
          require('@babel/runtime/helpers/readOnlyError'));
        var lD = require('lodash/cloneDeep'),
          iD = t.n(lD),
          FD = [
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
          cD = new Set(
            FD.map(function (u) {
              return u.type;
            }),
          ),
          sD = [].concat(FD, [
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
          ED = (function () {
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
                    var D = t[e],
                      n = D[0],
                      r = D[1];
                    if (!this.isValidName(n)) throw Error('无效参数名：' + n);
                    this.validateArgument(r);
                  }
                else if ('string' == typeof u)
                  for (var a = 0; a < u.length;) {
                    var o = u.indexOf('${', a);
                    if (o < 0) return;
                    var l = u.indexOf('}', o + 2);
                    if (l < 0) throw Error('参数公式缺少右花括号');
                    (q(u.slice(o + 2, l)), (a = l + 1));
                  }
              }),
              u
            );
          })();
        function CD(u, e) {
          var t =
            ('undefined' != typeof Symbol && u[Symbol.iterator]) ||
            u['@@iterator'];
          if (t) return (t = t.call(u)).next.bind(t);
          if (
            Array.isArray(u) ||
            (t = (function (u, e) {
              if (u) {
                if ('string' == typeof u) return AD(u, e);
                var t = {}.toString.call(u).slice(8, -1);
                return (
                  'Object' === t && u.constructor && (t = u.constructor.name),
                  'Map' === t || 'Set' === t
                    ? Array.from(u)
                    : 'Arguments' === t ||
                        /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                      ? AD(u, e)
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
        function AD(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, D = Array(e); t < e; t++) D[t] = u[t];
          return D;
        }
        var dD = (function () {
          function u(e) {
            var t;
            (void 0 === e && (e = {}),
              (this.events = void 0),
              (this.variables = void 0),
              (this.components = void 0),
              (this.actions = new Map()),
              (this.inferred = new Set()));
            var D = e,
              n = D.events,
              r = void 0 === n ? s.TypeDataList['event-action'].events : n,
              a = D.variables,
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
            for (var l, i = new Set(), F = CD(r); !(l = F()).done;) {
              var c = l.value;
              if (
                !ED.isValidName(null == c ? void 0 : c.eventName) ||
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
            (C && this.addActions(sD),
              this.addActions(Array.from(u.registered.values())),
              this.addActions(e.cmpActions),
              this.checkComponents(C));
          }
          u.register = function (e) {
            var t = iD()(e);
            u.checkAction(t);
            var D = t.type;
            if (u.templates.has(D) || u.registered.has(D))
              throw Error('动作已注册：' + D);
            return (
              (t.group = t.group || '自定义动作'),
              (0, E.runInAction)(function () {
                return u.registered.set(D, t);
              }),
              function () {
                return (0, E.runInAction)(function () {
                  u.registered.get(D) === t && u.registered.delete(D);
                });
              }
            );
          };
          var t = u.prototype;
          return (
            (t.addActions = function (t) {
              if ((void 0 === t && (t = []), !Array.isArray(t)))
                throw Error('可用动作须为数组');
              for (var D, n = new Set(), r = CD(t); !(D = r()).done;) {
                var a,
                  o = D.value,
                  l =
                    null !==
                      (a = this.actions.get(null == o ? void 0 : o.type)) &&
                    void 0 !== a
                      ? a
                      : u.templates.get(null == o ? void 0 : o.type),
                  i = e()({}, l, o);
                if ((u.checkAction(i), n.has(i.type)))
                  throw Error('重复动作名：' + i.type);
                (n.add(i.type), this.actions.set(i.type, i));
              }
            }),
            (u.checkAction = function (e) {
              if (
                !ED.isValidName(null == e ? void 0 : e.type) ||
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
              for (var D, n = new Set(), r = CD(t); !(D = r()).done;) {
                var a = D.value;
                if (
                  !ED.isValidName(null == a ? void 0 : a.name) ||
                  'string' != typeof a.label ||
                  !a.label.trim()
                )
                  throw Error('动作参数须包含 name 和 label：' + u.type);
                if (n.has(a.name) || (u.params && 'params' === a.name))
                  throw Error('动作参数名冲突：' + a.name);
                n.add(a.name);
                var o = a.type,
                  l = void 0 === o ? 'text' : o,
                  i = a.required,
                  F = a.rows,
                  c = a.placeholder;
                if (
                  !['text', 'value', 'boolean'].includes(l) ||
                  (void 0 !== i && 'boolean' != typeof i) ||
                  (void 0 !== c && 'string' != typeof c) ||
                  (void 0 !== F && (!Number.isInteger(F) || F < 1 || F > 6)) ||
                  ('boolean' === l &&
                    void 0 !== a.default &&
                    'boolean' != typeof a.default)
                )
                  throw Error('动作参数配置无效：' + a.name);
              }
            }),
            (t.checkComponents = function (u) {
              for (
                var e, t = new Set(), D = CD(this.components);
                !(e = D()).done;
              ) {
                var n = e.value;
                if (
                  !ED.isValidName(null == n ? void 0 : n.id) ||
                  'string' != typeof n.label ||
                  !n.label.trim()
                )
                  throw Error('目标组件须包含 id 和 label');
                if (t.has(n.id)) throw Error('重复组件 ID：' + n.id);
                if ((t.add(n.id), void 0 !== n.actions)) {
                  if (!Array.isArray(n.actions))
                    throw Error('组件 actions 须为动作名数组');
                  for (var r, a = CD(n.actions); !(r = a()).done;) {
                    var o = r.value;
                    if (!ED.isValidName(o)) throw Error('组件的动作名无效');
                    var l = this.actions.get(o);
                    if (l && !l.target)
                      throw Error('组件动作与公共动作重名：' + o);
                    !l &&
                      u &&
                      (this.inferred.add(o),
                      this.actions.set(o, {
                        type: o,
                        label: o,
                        group: '组件特性动作',
                        target: !0,
                        params: !0,
                        description: '调用目标组件提供的特性动作。',
                      }));
                  }
                }
              }
            }),
            (t.supports = function (e, t) {
              return (
                !(!cD.has(t.type) && !u.registered.has(t.type)) ||
                (e.actions
                  ? e.actions.includes(t.type)
                  : !this.inferred.has(t.type))
              );
            }),
            (t.groups = function (u) {
              for (
                var e,
                  t = new Map(),
                  D = u.trim().toLowerCase(),
                  n = CD(this.actions.values());
                !(e = n()).done;
              ) {
                var r = e.value,
                  a =
                    r.group && '业务动作' !== r.group
                      ? r.group
                      : '组件特性动作';
                [a, r.label, r.type].join(' ').toLowerCase().includes(D) &&
                  (t.has(a) || t.set(a, []), t.get(a).push(r));
              }
              return t;
            }),
            u
          );
        })();
        function pD(u, e) {
          var t =
            ('undefined' != typeof Symbol && u[Symbol.iterator]) ||
            u['@@iterator'];
          if (t) return (t = t.call(u)).next.bind(t);
          if (
            Array.isArray(u) ||
            (t = (function (u, e) {
              if (u) {
                if ('string' == typeof u) return mD(u, e);
                var t = {}.toString.call(u).slice(8, -1);
                return (
                  'Object' === t && u.constructor && (t = u.constructor.name),
                  'Map' === t || 'Set' === t
                    ? Array.from(u)
                    : 'Arguments' === t ||
                        /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                      ? mD(u, e)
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
        function mD(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, D = Array(e); t < e; t++) D[t] = u[t];
          return D;
        }
        ((dD.templates = new Map(
          sD.map(function (u) {
            return [u.type, u];
          }),
        )),
          (dD.registered = E.observable.map(void 0, { deep: !1 })));
        var BD = (function () {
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
                var D,
                  n,
                  r,
                  a,
                  o,
                  l,
                  i,
                  F,
                  c,
                  s = this,
                  E =
                    null !== (D = null == t ? void 0 : t.args) && void 0 !== D
                      ? D
                      : {},
                  C = {},
                  A = pD(null !== (d = u.fields) && void 0 !== d ? d : []);
                !(c = A()).done;
              ) {
                var d,
                  p = c.value,
                  m = Object.prototype.hasOwnProperty.call(E, p.name)
                    ? E[p.name]
                    : p.default;
                C[p.name] = this.value('boolean' === p.type ? !0 === m : m);
              }
              var B =
                null !== (n = u.fields) && void 0 !== n && n.length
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
                  u.params && B && 'object' == typeof B
                    ? Object.entries(B).map(function (u) {
                        var t = u[0],
                          D = u[1];
                        return e()({ name: t }, s.value(D));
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
                  null !== (F = null == t ? void 0 : t.ignoreError) &&
                  void 0 !== F &&
                  F,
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
              return (ED.validateArgument(t), t);
            }),
            (u.argumentsFor = function (u, t, D) {
              for (
                var n,
                  r,
                  a = null !== (n = t.fields) && void 0 !== n ? n : [],
                  o =
                    t.params && !a.length
                      ? {}
                      : e()({}, null == D ? void 0 : D.args),
                  l = pD(a);
                !(r = l()).done;
              ) {
                var i = r.value,
                  F = u.values[i.name];
                if (F.source.trim()) o[i.name] = this.parse(F, i.label);
                else {
                  if (i.required) throw Error('请填写' + i.label);
                  delete o[i.name];
                }
              }
              if (t.params) {
                for (
                  var c, s = a.length ? {} : o, E = pD(u.rows);
                  !(c = E()).done;
                ) {
                  var C = c.value,
                    A = C.name.trim();
                  if (!ED.isValidName(A)) throw Error('请填写有效参数名');
                  if (Object.prototype.hasOwnProperty.call(s, A))
                    throw Error('参数名重复：' + A);
                  s[A] = this.parse(C, A);
                }
                a.length && (u.rows.length ? (o.params = s) : delete o.params);
              }
              return o;
            }),
            (u.submit = function (u, t, D, n) {
              var r =
                  (null == n ? void 0 : n.actionType) === t.type ? n : void 0,
                a = e()({}, r, { actionType: t.type });
              if (t.target) {
                var o = u.componentId.trim();
                if (!o) throw Error('请选择或填写目标组件');
                if (
                  D.components.length &&
                  !D.components.some(function (u) {
                    return u.id === o && D.supports(u, t);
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
                (!ED.isValidName(i) ||
                  !/^(?:[\$A-Z_a-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0558\u0559\u0560-\u0588\u058B\u058C\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u208F-\u209F\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309B-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DD\uA7E2\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB6C\uAB6D\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBF]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDED9-\uDEEE\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDF0A\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDB0-\uDDDB\uDDF1\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6F\uDC75-\uDD43\uDD50-\uDE86]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C\uD8B4-\uD8BE][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2-\uDFF6]|\uD823[\uDC00-\uDCDA\uDCFF-\uDD20\uDD80-\uDDF2\uDE00-\uDFFF]|\uD824[\uDC00-\uDD91\uDDA0-\uDDD2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD28\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD68\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA6\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF81\uDF90-\uDF96\uDFCD-\uDFFF]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1E\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]|\uD8BF[\uDC00-\uDC3F])(?:[\$0-9A-Z_a-z\xAA\xB5\xB7\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0300-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u0483-\u0487\u048A-\u052F\u0531-\u0556\u0558\u0559\u0560-\u0588\u058B\u058C\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7-\u05C9\u05D0-\u05EA\u05EF-\u05F2\u0610-\u061A\u0620-\u0669\u066E-\u06D3\u06D5-\u06DC\u06DF-\u06E8\u06EA-\u06FC\u06FF\u0710-\u074A\u074D-\u07B1\u07C0-\u07F5\u07FA\u07FD\u0800-\u082D\u0840-\u085B\u0860-\u086A\u0870-\u0887\u0889-\u088F\u0897-\u08E1\u08E3-\u0963\u0966-\u096F\u0971-\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BC-\u09C4\u09C7\u09C8\u09CB-\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E3\u09E6-\u09F1\u09FC\u09FE\u0A01-\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A59-\u0A5C\u0A5E\u0A66-\u0A75\u0A81-\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABC-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AD0\u0AE0-\u0AE3\u0AE6-\u0AEF\u0AF9-\u0AFF\u0B01-\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3C-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B53-\u0B57\u0B5C\u0B5D\u0B5F-\u0B63\u0B66-\u0B6F\u0B71\u0B82\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD0\u0BD7\u0BE6-\u0BEF\u0C00-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3C-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C58-\u0C5A\u0C5C\u0C5D\u0C60-\u0C63\u0C66-\u0C6F\u0C80-\u0C83\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBC-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CDC-\u0CDE\u0CE0-\u0CE3\u0CE6-\u0CEF\u0CF1-\u0CF3\u0D00-\u0D0C\u0D0E-\u0D10\u0D12-\u0D44\u0D46-\u0D48\u0D4A-\u0D4E\u0D54-\u0D57\u0D5F-\u0D63\u0D66-\u0D6F\u0D7A-\u0D7F\u0D81-\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E01-\u0E3A\u0E40-\u0E4E\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECE\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F18\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E-\u0F47\u0F49-\u0F6C\u0F71-\u0F84\u0F86-\u0F97\u0F99-\u0FBC\u0FC6\u1000-\u1049\u1050-\u109D\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u135D-\u135F\u1369-\u1371\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1715\u171F-\u1734\u1740-\u1753\u1760-\u176C\u176E-\u1770\u1772\u1773\u1780-\u17D3\u17D7\u17DC\u17DD\u17E0-\u17E9\u180B-\u180D\u180F-\u1819\u1820-\u1878\u1880-\u18AA\u18B0-\u18F5\u1900-\u191E\u1920-\u192B\u1930-\u193B\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A1B\u1A20-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AA7\u1AB0-\u1ABD\u1ABF-\u1AF0\u1B00-\u1B4C\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1BF3\u1C00-\u1C37\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CD0-\u1CD2\u1CD4-\u1CFA\u1D00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u200C\u200D\u203F\u2040\u2054\u2071\u207F\u208F-\u209F\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D7F-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2DE0-\u2DFF\u3005-\u3007\u3021-\u302F\u3031-\u3035\u3038-\u303C\u3041-\u3096\u3099-\u309F\u30A1-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66F\uA674-\uA67D\uA67F-\uA6F1\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DD\uA7E2\uA7F1-\uA827\uA82C\uA840-\uA873\uA880-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F7\uA8FB\uA8FD-\uA92D\uA930-\uA953\uA960-\uA97C\uA980-\uA9C0\uA9CF-\uA9D9\uA9E0-\uA9FE\uAA00-\uAA36\uAA40-\uAA4D\uAA50-\uAA59\uAA60-\uAA76\uAA7A-\uAAC2\uAADB-\uAADD\uAAE0-\uAAEF\uAAF2-\uAAF6\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB6C\uAB6D\uAB70-\uABEA\uABEC\uABED\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE00-\uFE0F\uFE20-\uFE2F\uFE33\uFE34\uFE4D-\uFE4F\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF3F\uFF41-\uFF5A\uFF65-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDDFD\uDE80-\uDE9C\uDEA0-\uDED0\uDEE0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF7A\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBF]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00-\uDE03\uDE05\uDE06\uDE0C-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE38-\uDE3A\uDE3F\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE6\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD27\uDD30-\uDD39\uDD40-\uDD65\uDD69-\uDD6D\uDD6F-\uDD85\uDE80-\uDEA9\uDEAB\uDEAC\uDEB0\uDEB1\uDEC2-\uDEC7\uDECB-\uDECF\uDED9-\uDEEE\uDEF0-\uDF1C\uDF27\uDF30-\uDF50\uDF70-\uDF85\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC00-\uDC46\uDC66-\uDC75\uDC7F-\uDCBA\uDCC2\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD00-\uDD34\uDD36-\uDD3F\uDD44-\uDD47\uDD50-\uDD73\uDD76\uDD80-\uDDC4\uDDC9-\uDDCC\uDDCE-\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE37\uDE3E-\uDE41\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEEA\uDEF0-\uDEF9\uDF00-\uDF03\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3B-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF50\uDF57\uDF5D-\uDF63\uDF66-\uDF6C\uDF70-\uDF74\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7-\uDFC0\uDFC2\uDFC5\uDFC7-\uDFCA\uDFCC-\uDFD3\uDFE1\uDFE2]|\uD805[\uDC00-\uDC4A\uDC50-\uDC59\uDC5E-\uDC61\uDC80-\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDB5\uDDB8-\uDDC0\uDDD8-\uDDDD\uDE00-\uDE40\uDE44\uDE50-\uDE59\uDE80-\uDEB8\uDEC0-\uDEC9\uDED0-\uDEE3\uDF00-\uDF1A\uDF1D-\uDF2B\uDF30-\uDF39\uDF40-\uDF46]|\uD806[\uDC00-\uDC3A\uDCA0-\uDCE9\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD35\uDD37\uDD38\uDD3B-\uDD43\uDD50-\uDD59\uDDA0-\uDDA7\uDDAA-\uDDD7\uDDDA-\uDDE1\uDDE3\uDDE4\uDE00-\uDE3E\uDE47\uDE50-\uDE99\uDE9D\uDEB0-\uDEF8\uDF0A\uDF60-\uDF67\uDFC0-\uDFE0\uDFF0-\uDFF9]|\uD807[\uDC00-\uDC08\uDC0A-\uDC36\uDC38-\uDC40\uDC50-\uDC59\uDC72-\uDC8F\uDC92-\uDCA7\uDCA9-\uDCB6\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD47\uDD50-\uDD59\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD8E\uDD90\uDD91\uDD93-\uDD98\uDDA0-\uDDA9\uDDB0-\uDDDB\uDDE0-\uDDE9\uDDF0\uDDF1\uDEE0-\uDEF6\uDF00-\uDF10\uDF12-\uDF3A\uDF3E-\uDF42\uDF50-\uDF5A\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6F\uDC75-\uDD43\uDD50-\uDE86]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C\uD8B4-\uD8BE][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC40-\uDC55\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD39]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDE70-\uDEBE\uDEC0-\uDEC9\uDED0-\uDEED\uDEF0-\uDEF4\uDF00-\uDF36\uDF40-\uDF43\uDF50-\uDF59\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDD70-\uDD79\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF4F-\uDF87\uDF8F-\uDF9F\uDFE0\uDFE1\uDFE3\uDFE4\uDFF0-\uDFF6]|\uD823[\uDC00-\uDCDA\uDCFF-\uDD20\uDD80-\uDDF2\uDE00-\uDFFF]|\uD824[\uDC00-\uDD91\uDDA0-\uDDD2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD28\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD68\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99\uDC9D\uDC9E]|\uD833[\uDCF0-\uDCF9\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD27\uDD28\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44\uDE50-\uDE52\uDE5B\uDE5C\uDE5F\uDE80\uDE81]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA6\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD837[\uDF00-\uDF81\uDF90-\uDF96\uDFCD-\uDFFF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC30-\uDC6D\uDC8F\uDD00-\uDD2C\uDD30-\uDD3D\uDD40-\uDD49\uDD4E\uDE90-\uDEAE\uDEC0-\uDEF9]|\uD839[\uDCD0-\uDCF9\uDDD0-\uDDFA\uDEC0-\uDEDE\uDEE0-\uDEF5\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDCD0-\uDCD6\uDD00-\uDD4B\uDD50-\uDD59]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD83E[\uDFF0-\uDFF9]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1E\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]|\uD8BF[\uDC00-\uDC3F]|\uDB40[\uDD00-\uDDEF])*$/.test(
                    i,
                  ))
              )
                throw Error('输出变量名须为可用标识符');
              i ? (a.outputVar = i) : delete a.outputVar;
              for (
                var F = 0,
                  c = ['expression', 'stopPropagation', 'preventDefault'];
                F < c.length;
                F++
              ) {
                var s = c[F],
                  E = u[s].trim();
                E
                  ? (q(E),
                    (a[s] = 'true' === E || 'false' === E ? 'true' === E : E))
                  : delete a[s];
              }
              return ((a.ignoreError = u.ignoreError), a);
            }),
            u
          );
        })();
        function vD(u, e) {
          (null == e || e > u.length) && (e = u.length);
          for (var t = 0, D = Array(e); t < e; t++) D[t] = u[t];
          return D;
        }
        var fD = (function (u) {
            function e() {
              for (
                var e, t = arguments.length, D = new Array(t), n = 0;
                n < t;
                n++
              )
                D[n] = arguments[n];
              return (
                ((e = u.call.apply(u, [this].concat(D)) || this).state = {}),
                (e.input = a.createRef()),
                (e.openFormula = function () {
                  var u,
                    t,
                    D,
                    n = e.props,
                    r = n.formula,
                    a = n.value.source;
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
                        F =
                          null !== (D = null == l ? void 0 : l.selectionEnd) &&
                          void 0 !== D
                            ? D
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
                                if ('string' == typeof u) return vD(u, e);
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
                                      ? vD(u, e)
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
                        })(a.matchAll(/\$\{([^{}]+)\}/g));
                      !(o = c()).done;
                    ) {
                      var s = o.value,
                        E = s.index,
                        C = E + s[0].length;
                      if (E <= i && F <= C)
                        return void e.setState({
                          editing: { initial: s[1], start: E, end: C },
                        });
                    }
                    e.setState({ editing: { initial: '', start: i, end: F } });
                  }
                }),
                (e.saveFormula = function (u) {
                  var t = e.state.editing,
                    D = e.props,
                    n = D.formula,
                    r = D.onChange,
                    a = D.value.source;
                  if (t) {
                    var o = t.initial,
                      l = t.start,
                      i = t.end;
                    if (u || o) {
                      var F = n || !u ? u : '${' + u + '}';
                      r(BD.value(a.slice(0, l) + F + a.slice(i)));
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
                  D = e.value,
                  n = D.source,
                  r = D.json,
                  o = e.onChange,
                  l = e.variables,
                  i = e.eventName,
                  F = e.typed,
                  c = e.placeholder,
                  s = e.rows,
                  E = this.state.editing;
                return a.createElement(
                  'div',
                  { className: 'je-action-input' },
                  F &&
                    a.createElement(xu.Select, {
                      'aria-label': t + '格式',
                      value: r ? 'json' : 'text',
                      options: [
                        { value: 'text', label: '文本' },
                        { value: 'json', label: 'JSON' },
                      ],
                      onChange: function (u) {
                        return o({ source: n, json: 'json' === u });
                      },
                    }),
                  a.createElement(xu.Input.TextArea, {
                    ref: this.input,
                    autoSize: { minRows: null != s ? s : 1, maxRows: 6 },
                    'aria-label': t,
                    value: n,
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
                    a.createElement(xu.Button, {
                      'aria-label': t + '公式',
                      title: '编辑公式',
                      icon: a.createElement(Gu.FunctionOutlined, null),
                      onClick: this.openFormula,
                    }),
                  E &&
                    a.createElement(Jt, {
                      initial: E.initial,
                      rows: l,
                      getContext: function () {
                        return { event: { type: i, data: {} } };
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
          hD = (function (u) {
            function t(e) {
              var t, D, n;
              (n = u.call(this, e) || this).confirm = function () {
                var u,
                  e = n.state,
                  t = e.draft,
                  D = e.option,
                  r = n.props,
                  a = r.catalog,
                  o = r.initial,
                  l = r.onSave;
                try {
                  u = BD.submit(t, D, a, o);
                } catch (u) {
                  return void n.setState({ error: u.message });
                }
                l(u);
              };
              var r = e.catalog,
                a = e.initial,
                o =
                  null !==
                    (t = r.actions.get(
                      null !== (D = null == a ? void 0 : a.actionType) &&
                        void 0 !== D
                        ? D
                        : '',
                    )) && void 0 !== t
                    ? t
                    : Array.from(r.actions.values())[0];
              return (
                (n.state = {
                  search: '',
                  option: o,
                  draft: BD.open(o, a),
                  error: '',
                }),
                n
              );
            }
            r()(t, u);
            var D = t.prototype;
            return (
              (D.selectAction = function (u) {
                if (u.type !== this.state.option.type) {
                  var e = this.props.initial,
                    t = BD.open(
                      u,
                      (null == e ? void 0 : e.actionType) === u.type
                        ? e
                        : void 0,
                    );
                  this.setState({ option: u, draft: t, error: '' });
                }
              }),
              (D.variables = function () {
                var u = this.props,
                  e = u.catalog,
                  t = u.event,
                  D = u.previous;
                return Tt(
                  [
                    { label: '事件名称', value: 'event.type' },
                    {
                      label: '事件数据',
                      value: 'event.data',
                      children: null == t ? void 0 : t.variables,
                    },
                  ].concat(
                    e.variables.slice(),
                    D.filter(function (u) {
                      return u.outputVar;
                    }).map(function (u) {
                      return {
                        label: u.outputVar,
                        value: 'event.data.' + u.outputVar,
                        tag: '动作结果',
                      };
                    }),
                  ),
                );
              }),
              (D.edit = function (u) {
                this.setState(function (t) {
                  var D = t.draft;
                  return { draft: e()({}, D, u), error: '' };
                });
              }),
              (D.editValue = function (u, t) {
                var D;
                this.edit({
                  values: e()(
                    {},
                    this.state.draft.values,
                    ((D = {}), (D[u] = t), D),
                  ),
                });
              }),
              (D.editRow = function (u, t) {
                this.edit({
                  rows: this.state.draft.rows.map(function (D, n) {
                    return n === u ? e()({}, D, t) : D;
                  }),
                });
              }),
              (D.renderTarget = function () {
                var u = this,
                  e = this.props.catalog,
                  t = this.state,
                  D = t.draft,
                  n = t.option;
                if (!n.target) return null;
                var r = e.components.filter(function (u) {
                  return e.supports(u, n);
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
                    ? a.createElement(xu.Select, {
                        showSearch: !0,
                        optionFilterProp: 'label',
                        'aria-label': '目标组件',
                        value: D.componentId || void 0,
                        placeholder: '请选择目标组件',
                        notFoundContent: '没有支持此动作的组件',
                        options: r.map(function (u) {
                          return { value: u.id, label: u.label + ' · ' + u.id };
                        }),
                        onChange: function (e) {
                          return u.edit({ componentId: e });
                        },
                      })
                    : a.createElement(xu.Input, {
                        'aria-label': '目标组件',
                        placeholder: '请输入业务组件 ID',
                        value: D.componentId,
                        onChange: function (e) {
                          return u.edit({ componentId: e.target.value });
                        },
                      }),
                );
              }),
              (D.renderFields = function (u) {
                var e,
                  t = this,
                  D = this.state,
                  n = D.option,
                  r = D.draft;
                return null === (e = n.fields) || void 0 === e
                  ? void 0
                  : e.map(function (e) {
                      var D = e.name,
                        n = e.label,
                        o = e.type,
                        l = e.rows,
                        i = e.placeholder,
                        F = e.required,
                        c = r.values[D];
                      return a.createElement(
                        'div',
                        { key: D, className: 'je-action-line' },
                        a.createElement(
                          'span',
                          { className: F ? 'is-required' : void 0 },
                          n,
                        ),
                        'boolean' === o
                          ? a.createElement(xu.Switch, {
                              'aria-label': n,
                              checked: 'true' === c.source,
                              onChange: function (u) {
                                return t.editValue(D, BD.value(u));
                              },
                            })
                          : a.createElement(fD, {
                              label: n,
                              typed: 'value' === o,
                              value: c,
                              rows: l,
                              placeholder: i,
                              variables: u,
                              eventName: t.props.eventName,
                              onChange: function (u) {
                                return t.editValue(D, u);
                              },
                            }),
                      );
                    });
              }),
              (D.renderParams = function (u) {
                var t,
                  D = this,
                  n = this.state,
                  r = n.draft,
                  o = n.option;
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
                            a.createElement(xu.Input, {
                              'aria-label': '参数名',
                              placeholder: '参数名',
                              value: e.name,
                              onChange: function (u) {
                                return D.editRow(t, { name: u.target.value });
                              },
                            }),
                            a.createElement(fD, {
                              variables: u,
                              eventName: D.props.eventName,
                              typed: !0,
                              label: '参数值',
                              value: e,
                              onChange: function (u) {
                                return D.editRow(t, u);
                              },
                            }),
                            a.createElement(xu.Button, {
                              type: 'text',
                              'aria-label': '删除参数',
                              icon: a.createElement(Gu.DeleteOutlined, null),
                              onClick: function () {
                                return D.edit({
                                  rows: r.rows.filter(function (u, e) {
                                    return e !== t;
                                  }),
                                });
                              },
                            }),
                          );
                        }),
                        a.createElement(
                          xu.Button,
                          {
                            icon: a.createElement(Gu.PlusOutlined, null),
                            onClick: function () {
                              return D.edit({
                                rows: [].concat(r.rows.slice(), [
                                  e()({ name: '' }, BD.value()),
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
              (D.render = function () {
                var u,
                  e = this,
                  t = this.props,
                  D = t.catalog,
                  n = t.eventName,
                  r = t.onCancel,
                  o = this.state,
                  l = o.search,
                  i = o.draft,
                  F = o.option,
                  c = o.error,
                  s = D.groups(l),
                  E = this.variables();
                return a.createElement(
                  xu.Modal,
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
                      a.createElement(xu.Input, {
                        'aria-label': '搜索执行动作',
                        placeholder: '搜索动作',
                        suffix: a.createElement(Gu.SearchOutlined, null),
                        allowClear: !0,
                        value: l,
                        onChange: function (u) {
                          return e.setState({ search: u.target.value });
                        },
                      }),
                      a.createElement(
                        'div',
                        { className: 'je-action-groups' },
                        Array.from(s, function (u) {
                          var t = u[0],
                            D = u[1];
                          return a.createElement(
                            'details',
                            { key: t + Boolean(l), open: !0 },
                            a.createElement('summary', null, t),
                            D.map(function (u) {
                              return a.createElement(
                                'button',
                                {
                                  type: 'button',
                                  key: u.type,
                                  'aria-pressed': F.type === u.type,
                                  onClick: function () {
                                    return e.selectAction(u);
                                  },
                                },
                                u.label,
                                F.type === u.type &&
                                  a.createElement(Gu.CheckOutlined, null),
                              );
                            }),
                          );
                        }),
                        !s.size && a.createElement('p', null, '没有匹配的动作'),
                      ),
                    ),
                    a.createElement(
                      'section',
                      { key: F.type },
                      a.createElement('h3', null, '动作说明'),
                      a.createElement('p', null, F.description || F.label),
                      a.createElement('h3', null, '基础设置'),
                      this.renderTarget(),
                      this.renderFields(E),
                      this.renderParams(E),
                      !(null !== (u = F.fields) && void 0 !== u && u.length) &&
                        !F.target &&
                        !F.params &&
                        a.createElement('p', null, '此动作无需参数'),
                      a.createElement('h3', null, '高级设置'),
                      a.createElement(
                        'div',
                        { className: 'je-action-line' },
                        a.createElement('span', null, '输出变量'),
                        a.createElement(xu.Input, {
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
                            a.createElement(fD, {
                              variables: E,
                              eventName: n,
                              formula: !0,
                              label: t,
                              value: BD.value(i[u]),
                              placeholder:
                                'expression' === u
                                  ? '留空时总是执行'
                                  : '输入 true 或条件公式，留空时不阻止',
                              onChange: function (t) {
                                var D;
                                return e.edit((((D = {})[u] = t.source), D));
                              },
                            }),
                          );
                        },
                      ),
                      a.createElement(
                        'div',
                        { className: 'je-action-line' },
                        a.createElement('span', null, '忽略错误'),
                        a.createElement(xu.Switch, {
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
          yD = (function (u) {
            function t() {
              for (
                var t,
                  D,
                  n,
                  r,
                  a,
                  o,
                  l,
                  i = arguments.length,
                  F = new Array(i),
                  c = 0;
                c < i;
                c++
              )
                F[c] = arguments[c];
              return (
                ((l = u.call.apply(u, [this].concat(F)) || this).state = {
                  debounce: !!l.props.rule.debounce,
                  wait:
                    null !==
                      (t =
                        null === (D = l.props.rule.debounce) || void 0 === D
                          ? void 0
                          : D.wait) && void 0 !== t
                      ? t
                      : 300,
                  tracking: !!l.props.rule.track,
                  id:
                    null !==
                      (n =
                        null === (r = l.props.rule.track) || void 0 === r
                          ? void 0
                          : r.id) && void 0 !== n
                      ? n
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
                    D = u.wait,
                    n = u.tracking,
                    r = u.id,
                    a = u.name,
                    o = l.props,
                    i = o.rule,
                    F = o.onSave;
                  if (n && (!r.trim() || !a.trim()))
                    return l.setState({ error: '请填写埋点 ID 和名称' });
                  var c = e()({}, i);
                  if (t) {
                    if (null === D || !Number.isInteger(D) || D < 0 || D > 1e4)
                      return l.setState({
                        error: '防抖时间须为 0 到 10000 之间的整数',
                      });
                    c.debounce = { wait: D };
                  } else delete c.debounce;
                  (n
                    ? (c.track = { id: r.trim(), name: a.trim() })
                    : delete c.track,
                    F(c));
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
                  D = e.onCancel,
                  n = this.state,
                  r = n.debounce,
                  o = n.wait,
                  l = n.tracking,
                  i = n.id,
                  F = n.name,
                  c = n.error;
                return a.createElement(
                  xu.Modal,
                  {
                    open: !0,
                    centered: !0,
                    title: t + ' · 事件设置',
                    okText: '确认',
                    cancelText: '取消',
                    onOk: this.confirm,
                    onCancel: D,
                  },
                  a.createElement(
                    'div',
                    { className: 'je-action-line' },
                    a.createElement('span', null, '事件防抖'),
                    a.createElement(xu.Switch, {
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
                        a.createElement(xu.InputNumber, {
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
                    a.createElement(xu.Switch, {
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
                        a.createElement(xu.Input, {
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
                        a.createElement(xu.Input, {
                          'aria-label': '埋点名称',
                          value: F,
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
          gD = (function (u) {
            function t() {
              for (
                var t, D = arguments.length, n = new Array(D), r = 0;
                r < D;
                r++
              )
                n[r] = arguments[r];
              return (
                ((t = u.call.apply(u, [this].concat(n)) || this).state = {
                  collapsed: !1,
                }),
                (t.drag = void 0),
                (t.close = function () {
                  return t.setState({ dialog: void 0 });
                }),
                (t.renderAction = function (u, D) {
                  var n,
                    r,
                    o,
                    l = t.props,
                    i = l.catalog,
                    F = l.rule,
                    c = l.onChange,
                    s = F.actions,
                    E = i.actions.get(u.actionType),
                    C = i.components.find(function (e) {
                      return e.id === u.componentId;
                    }),
                    A =
                      null == E ||
                      null === (n = E.fields) ||
                      void 0 === n ||
                      null === (n = n[0]) ||
                      void 0 === n
                        ? void 0
                        : n.name,
                    d =
                      (null == C ? void 0 : C.label) ||
                      u.componentId ||
                      (A &&
                        (null === (r = u.args) || void 0 === r
                          ? void 0
                          : r[A])),
                    p =
                      null !== (o = null == E ? void 0 : E.label) &&
                      void 0 !== o
                        ? o
                        : u.actionType;
                  return a.createElement(
                    'div',
                    {
                      className: 'je-event-action',
                      key: D,
                      onDragOver: function (u) {
                        null != t.drag && u.preventDefault();
                      },
                      onDrop: function (u) {
                        (u.preventDefault(),
                          t.move(t.drag, D),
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
                          ((t.drag = D),
                            u.dataTransfer.setData('text/plain', String(D)),
                            (u.dataTransfer.effectAllowed = 'move'));
                        },
                        onDragEnd: function () {
                          t.drag = void 0;
                        },
                      },
                      a.createElement(Gu.HolderOutlined, null),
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
                          return t.setState({ dialog: D });
                        },
                      },
                      a.createElement('span', null, D + 1, '. ', p),
                      null != d && a.createElement('small', null, String(d)),
                    ),
                    a.createElement(xu.Button, {
                      type: 'text',
                      size: 'small',
                      title: '上移',
                      'aria-label': '上移',
                      icon: a.createElement(Gu.ArrowUpOutlined, null),
                      disabled: !D,
                      onClick: function () {
                        return t.move(D, D - 1);
                      },
                    }),
                    a.createElement(xu.Button, {
                      type: 'text',
                      size: 'small',
                      title: '下移',
                      'aria-label': '下移',
                      icon: a.createElement(Gu.ArrowDownOutlined, null),
                      disabled: D === s.length - 1,
                      onClick: function () {
                        return t.move(D, D + 1);
                      },
                    }),
                    a.createElement(
                      xu.Popconfirm,
                      {
                        title: '删除此动作？',
                        okText: '删除',
                        cancelText: '取消',
                        onConfirm: function () {
                          return c(
                            e()({}, F, {
                              actions: s.filter(function (u, e) {
                                return e !== D;
                              }),
                            }),
                          );
                        },
                      },
                      a.createElement(xu.Button, {
                        type: 'text',
                        size: 'small',
                        title: '删除动作',
                        'aria-label': '删除动作',
                        icon: a.createElement(Gu.DeleteOutlined, null),
                      }),
                    ),
                  );
                }),
                t
              );
            }
            r()(t, u);
            var D = t.prototype;
            return (
              (D.saveAction = function (u, t) {
                var D = this.props,
                  n = D.rule,
                  r = D.onChange,
                  a = n.actions.slice();
                ((a[u] = t),
                  this.setState({ collapsed: !1, dialog: void 0 }),
                  r(e()({}, n, { actions: a })));
              }),
              (D.move = function (u, t) {
                var D = this.props,
                  n = D.rule,
                  r = D.onChange;
                if (!(null == u || u === t || t < 0 || t >= n.actions.length)) {
                  var a = n.actions.slice();
                  (a.splice(t, 0, a.splice(u, 1)[0]),
                    r(e()({}, n, { actions: a })));
                }
              }),
              (D.render = function () {
                var u,
                  e = this,
                  t = this.props,
                  D = t.name,
                  n = t.catalog,
                  r = t.rule,
                  o = t.onChange,
                  l = this.state,
                  i = l.collapsed,
                  F = l.dialog,
                  c = n.events.find(function (u) {
                    return u.eventName === D;
                  }),
                  s =
                    null !== (u = null == c ? void 0 : c.eventLabel) &&
                    void 0 !== u
                      ? u
                      : D,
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
                        title: (null == c ? void 0 : c.description) || D,
                        onClick: function () {
                          return e.setState({ collapsed: !i });
                        },
                      },
                      i
                        ? a.createElement(Gu.RightOutlined, null)
                        : a.createElement(Gu.DownOutlined, null),
                      a.createElement('strong', null, s),
                      a.createElement('small', null, E.length),
                    ),
                    a.createElement(xu.Button, {
                      type: 'text',
                      size: 'small',
                      title: n.actions.size ? '添加动作' : '暂无可用动作',
                      disabled: !n.actions.size,
                      'aria-label': '添加动作：' + s,
                      icon: a.createElement(Gu.PlusOutlined, null),
                      onClick: function () {
                        return e.setState({ dialog: E.length });
                      },
                    }),
                    a.createElement(
                      xu.Popconfirm,
                      {
                        title: '删除「' + s + '」及全部动作？',
                        okText: '删除',
                        cancelText: '取消',
                        onConfirm: function () {
                          return o();
                        },
                      },
                      a.createElement(xu.Button, {
                        type: 'text',
                        size: 'small',
                        title: '删除事件',
                        'aria-label': '删除事件：' + s,
                        icon: a.createElement(Gu.DeleteOutlined, null),
                      }),
                    ),
                    a.createElement(xu.Button, {
                      type: 'text',
                      size: 'small',
                      title: '事件设置',
                      'aria-label': '事件设置：' + s,
                      icon: a.createElement(Gu.SettingOutlined, null),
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
                          n.actions.size
                            ? '点击上方 + 添加动作'
                            : '暂无可用动作，请先配置动作列表',
                        ),
                      E.map(this.renderAction),
                    ),
                  'settings' === F &&
                    a.createElement(yD, {
                      label: s,
                      rule: r,
                      onCancel: this.close,
                      onSave: function (u) {
                        (e.close(), o(u));
                      },
                    }),
                  'number' == typeof F &&
                    n.actions.size > 0 &&
                    (!E[F] || n.actions.has(E[F].actionType)) &&
                    a.createElement(hD, {
                      key: JSON.stringify(Array.from(n.actions.values())),
                      catalog: n,
                      event: c,
                      eventName: D,
                      previous: E.slice(0, F),
                      initial: E[F],
                      onCancel: this.close,
                      onSave: function (u) {
                        return e.saveAction(F, u);
                      },
                    }),
                );
              }),
              t
            );
          })(a.PureComponent),
          bD =
            (t(3350),
            (function (u) {
              function t() {
                return u.apply(this, arguments) || this;
              }
              r()(t, u);
              var D = t.prototype;
              return (
                (D.componentDidMount = function () {
                  this.props.keyRoute && De.call(this, this.props.keyRoute);
                }),
                (D.componentDidUpdate = function (u) {
                  var e = this.props,
                    t = e.keyRoute,
                    D = e.jsonStore;
                  !t ||
                    (t === u.keyRoute && D === u.jsonStore) ||
                    De.call(this, t);
                }),
                (D.readRules = function () {
                  var u,
                    e = this.props,
                    t = e.jsonStore,
                    D = e.keyRoute;
                  return null !==
                    (u = (t.readField || t.getJSONDataByKeyRoute)(D)) &&
                    void 0 !== u
                    ? u
                    : {};
                }),
                (D.patch = function (u, e) {
                  var t = this.props,
                    D = t.keyRoute,
                    n = t.jsonStore,
                    r = t.onChange,
                    a = Oe(this.readRules(), u, e);
                  r ? r(a) : n.updateFormValueData(D, a);
                }),
                (D.render = function () {
                  var u,
                    t = this,
                    D = this.props,
                    n = D.targetJsonSchema,
                    r = D.jsonStore,
                    o = D.keyRoute,
                    l = r.options || {},
                    i = this.readRules();
                  try {
                    var F;
                    if (
                      ((u = new dD(
                        e()({}, l, {
                          includeDefaultActions:
                            null !== (F = l.includeDefaultActions) &&
                            void 0 !== F
                              ? F
                              : n.includeDefaultActions,
                        }),
                      )),
                      'object' != typeof i || Array.isArray(i))
                    )
                      throw Error('事件配置须为对象');
                    for (var c = 0, s = Object.entries(i); c < s.length; c++) {
                      var E = s[c],
                        C = E[0],
                        A = E[1];
                      if (
                        !Array.isArray(null == A ? void 0 : A.actions) ||
                        A.actions.some(function (u) {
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
                      Re,
                      e()({}, this.props),
                      a.createElement(
                        'div',
                        { className: 'je-event-error', role: 'alert' },
                        u.message,
                      ),
                    );
                  }
                  var d = u.events.map(function (u) {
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
                    Re,
                    e()({}, this.props, { fieldClassName: 'je-event-field' }),
                    a.createElement(
                      'div',
                      { className: 'je-event-panel' },
                      a.createElement(
                        xu.Dropdown,
                        {
                          trigger: ['click'],
                          disabled: !d.length,
                          menu: {
                            items: d,
                            onClick: function (u) {
                              var e = u.key;
                              Object.prototype.hasOwnProperty.call(i, e) ||
                                t.patch(e, { actions: [] });
                            },
                          },
                        },
                        a.createElement(
                          xu.Button,
                          {
                            block: !0,
                            disabled: !d.length,
                            icon: a.createElement(Gu.PlusOutlined, null),
                          },
                          '添加事件',
                        ),
                      ),
                      Object.entries(i).map(function (e) {
                        var D = e[0],
                          n = e[1];
                        return a.createElement(gD, {
                          key: JSON.stringify([o, D, n]),
                          name: D,
                          rule: n,
                          catalog: u,
                          onChange: function (u) {
                            return t.patch(D, u);
                          },
                        });
                      }),
                    ),
                  );
                }),
                t
              );
            })(a.PureComponent));
        Uu({ type: 'event-action', component: bD });
        var SD = (0, F.observer)(function (u) {
          var t = u.schemaStore,
            D = u.jsonStore,
            n = u.nodeKey,
            r = u.keyRoute,
            a = u.targetJsonSchema,
            l = u.rendererType;
          if (!a) return null;
          var i,
            F = a.onShow,
            c = a.typeOn;
          if (!1 === F || 'false' === F) return null;
          var E = function (u) {
            return (i || (i = Pu(D, r)), W(u, i));
          };
          if ((0, s.isString)(F) && F && !E(F)) return null;
          var C = l || (c ? E(c) : a.type),
            A = qu(C);
          if (!A) return Zu({ type: C }, r);
          var d = e()({}, u, {
            key: n,
            renderChild: function (u) {
              return wD(
                e()({}, u, {
                  targetJsonSchema: a.readOnly
                    ? e()({}, u.targetJsonSchema, { readOnly: !0 })
                    : u.targetJsonSchema,
                  schemaStore: t,
                  jsonStore: D,
                }),
              );
            },
          });
          return o().createElement(A, e()({}, d));
        });
        function wD(u) {
          return o().createElement(SD, e()({ key: u.nodeKey }, u));
        }
        function jD(u) {
          var t = u.theme,
            D = u.children,
            n = Dt(
              'string' == typeof t
                ? t
                : (null == t ? void 0 : t.brandColor) || '',
            ),
            r = Dt(
              ('object' == typeof t &&
                (null == t ? void 0 : t.primaryButtonColor)) ||
                '',
            ),
            o = a.useState(function () {
              return it('--brand-color');
            }),
            i = o[0],
            F = o[1];
          a.useEffect(function () {
            var u = function () {
              return F(it('--brand-color'));
            };
            return (
              u(),
              document.addEventListener(Ft, u),
              function () {
                return document.removeEventListener(Ft, u);
              }
            );
          }, []);
          var c = a.useMemo(
              function () {
                return e()({}, n && st(n), r && Et(r));
              },
              [n, r],
            ),
            s = [n && 'je-theme-brand', r && 'je-theme-button']
              .filter(Boolean)
              .join(' '),
            E = a.useRef(null),
            C = a.useCallback(function () {
              return E.current || document.body;
            }, []),
            A = n || i,
            d = a.useMemo(
              function () {
                return {
                  token: A ? { colorPrimary: A } : {},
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
              [A],
            );
          return a.createElement(
            xu.ConfigProvider,
            { theme: d, getPopupContainer: s ? C : void 0 },
            s &&
              'undefined' != typeof document &&
              (0, l.createPortal)(
                a.createElement('div', { className: s, style: c, ref: E }),
                document.body,
              ),
            a.createElement(
              'div',
              {
                className: s
                  ? 'json-editor-container ' + s
                  : 'json-editor-container',
                style: c,
              },
              D,
            ),
          );
        }
        t(8104);
        var ND = xu.Collapse.Panel,
          xD = xu.Tabs.TabPane,
          OD = (function (u) {
            function e(e) {
              var t, D;
              (((D = u.call(this, e) || this).revision = 0),
                (D.catchViewStyle = function (u) {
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
                r = n.initJSONSchemaData,
                a = n.setPageScreen,
                o = D.props.jsonStore || {},
                l = o.initJSONData,
                i = o.initOnChange,
                F = o.setOptions,
                c = o.initEditorKey;
              return (
                e.schemaData
                  ? (r(e.schemaData), l(e.jsonData))
                  : void 0 !== e.jsonData &&
                    (r((0, s.json2schema)(e.jsonData)), l(e.jsonData)),
                null !== (t = e.options) &&
                  void 0 !== t &&
                  t.wideScreen &&
                  a(e.options.wideScreen),
                e.onChange && i(e.onChange),
                e.options && F(e.options),
                c(e.editorKey),
                D
              );
            }
            r()(e, u);
            var t = e.prototype;
            return (
              (t.componentWillUnmount = function () {
                lu();
              }),
              (t.componentWillReceiveProps = function (u) {
                var e,
                  t,
                  D,
                  n = this.props.schemaStore || {},
                  r = n.JSONSchemaChange,
                  a = n.setPageScreen,
                  o = this.props.jsonStore,
                  l = o.initJSONData,
                  i = o.initOnChange,
                  F = o.setOptions;
                u.onChange !== this.props.onChange && i(u.onChange);
                var c,
                  E = u.jsonData !== this.props.jsonData,
                  C = !A()(u.schemaData, this.props.schemaData),
                  d = u.schemaData;
                (d ||
                  void 0 === u.jsonData ||
                  (!E && !C) ||
                  ((d = (0, s.json2schema)(u.jsonData)),
                  (C = C || !A()(d, (0, s.json2schema)(this.props.jsonData)))),
                  (E ||
                    C ||
                    !0 ===
                      (null === (e = u.options) || void 0 === e
                        ? void 0
                        : e.jsonViewReadOnly)) &&
                    this.revision++,
                  C ? (E ? r(d, u.jsonData) : r(d)) : E && l(u.jsonData),
                  (null === (t = u.options) || void 0 === t
                    ? void 0
                    : t.wideScreen) !==
                    (null === (D = this.props.options) || void 0 === D
                      ? void 0
                      : D.wideScreen) &&
                    a(
                      null === (c = u.options) || void 0 === c
                        ? void 0
                        : c.wideScreen,
                    ),
                  A()(u.options, this.props.options) || F(u.options));
              }),
              (t.render = function () {
                var u = this,
                  e = this.revision,
                  t = this.props,
                  D = t.schemaStore,
                  n = t.jsonStore,
                  r = t.options,
                  o = void 0 === r ? {} : r,
                  l = o.jsonView,
                  i = o.jsonViewReadOnly,
                  F = o.tabPosition,
                  c = o.tabType,
                  E = o.viewStyle,
                  C = (D || {}).jsonSchema,
                  A = (n || {}).jsonChange,
                  d = this.catchViewStyle(E),
                  p =
                    'json' === (null == C ? void 0 : C.type)
                      ? C.jsonKind
                      : [
                            'select',
                            'radio',
                            'checkboxes',
                            'input-table',
                          ].includes(null == C ? void 0 : C.type)
                        ? void 0
                        : (0, s.getExpectType)(null == C ? void 0 : C.type),
                  m = (0, s.isEmptySchema)(C),
                  B = (0, s.isStructuredSchema)(C);
                return a.createElement(
                  jD,
                  { theme: o.theme },
                  m &&
                    a.createElement(
                      'p',
                      { className: 'json-editor-empty' },
                      '当前jsonSchema没有数据内容',
                    ),
                  !m &&
                    !l &&
                    a.createElement(
                      a.Fragment,
                      null,
                      B &&
                        a.createElement(
                          a.Fragment,
                          null,
                          'fold' === d &&
                            a.createElement(
                              xu.Collapse,
                              {
                                defaultActiveKey: C.propertyOrder,
                                expandIconPosition: 'right',
                                bordered: !1,
                              },
                              C.propertyOrder.map(function (e, t) {
                                var r = String(t),
                                  o = (0, s.fieldSegment)(e),
                                  l = e,
                                  i = C.properties[l],
                                  F = i.type,
                                  c = F + '-' + l;
                                return i.propertyOrder &&
                                  i.propertyOrder.length > 0
                                  ? a.createElement(
                                      ND,
                                      {
                                        header: i.title || u.renderHeader(F),
                                        key: e,
                                      },
                                      wD({
                                        parentType: F,
                                        jsonKey: l,
                                        indexRoute: r,
                                        keyRoute: o,
                                        nodeKey: c,
                                        targetJsonSchema: i,
                                        wrapWithPanel: !1,
                                        schemaStore: D,
                                        jsonStore: n,
                                      }),
                                    )
                                  : '';
                              }),
                            ),
                          'tabs' === d &&
                            a.createElement(
                              xu.Tabs,
                              {
                                className: 'tabs-schema-box',
                                defaultActiveKey: C.propertyOrder[0],
                                centered: !0,
                                hideAdd: !0,
                                tabPosition: null != F ? F : 'center',
                                type: null != c ? c : 'line',
                              },
                              C.propertyOrder.map(function (e, t) {
                                var r = String(t),
                                  o = (0, s.fieldSegment)(e),
                                  l = e,
                                  i = C.properties[l],
                                  F = i.type,
                                  c = F + '-' + l;
                                return i.propertyOrder &&
                                  i.propertyOrder.length > 0
                                  ? a.createElement(
                                      xD,
                                      {
                                        tab: i.title || u.renderHeader(F),
                                        key: e,
                                        closable: !1,
                                        className: 'tabs-schema-item',
                                      },
                                      wD({
                                        parentType: F,
                                        jsonKey: l,
                                        indexRoute: r,
                                        keyRoute: o,
                                        nodeKey: c,
                                        targetJsonSchema: i,
                                        wrapWithPanel: !1,
                                        schemaStore: D,
                                        jsonStore: n,
                                      }),
                                    )
                                  : '';
                              }),
                            ),
                        ),
                      !B &&
                        a.createElement(
                          a.Fragment,
                          null,
                          wD({
                            parentType: '',
                            jsonKey: '',
                            indexRoute: '',
                            keyRoute: '',
                            nodeKey: '',
                            targetJsonSchema: C,
                            schemaStore: D,
                            jsonStore: n,
                          }),
                        ),
                    ),
                  !m &&
                    l &&
                    a.createElement(te, {
                      root: !0,
                      kind: [
                        'object',
                        'array',
                        'boolean',
                        'number',
                        'string',
                      ].includes(p)
                        ? p
                        : void 0,
                      jsonData: null == n ? void 0 : n.JSONEditorObj,
                      readOnly: gu(C) || null == i || i,
                      onChange: function (t) {
                        e === u.revision && A(t);
                      },
                      maxLines: 30,
                    }),
                );
              }),
              e
            );
          })(a.PureComponent),
          kD = (0, F.inject)(function (u) {
            return {
              schemaStore: u.JSONSchemaStore,
              jsonStore: u.JSONEditorStore,
            };
          })((0, F.observer)(OD));
        function RD(u) {
          if (fu(u) && !qu(u)) {
            var e = _u(u);
            e && Uu({ type: u, component: e });
          }
        }
        function JD() {
          'undefined' != typeof window &&
            Object.keys(window.JSONEditorCustomRenderers || {}).forEach(RD);
        }
        function MD(u) {
          var e, t;
          'json-editor-renderer-register-event' ===
            (null === (e = u.data) || void 0 === e ? void 0 : e.type) &&
            RD(
              null === (t = u.data.jsonRenderer) || void 0 === t
                ? void 0
                : t.type,
            );
        }
        (t(232), t(4410));
        var TD = 0;
        function PD() {
          0 === --TD && window.removeEventListener('message', MD);
        }
        function ID(u, e) {
          var t,
            D,
            n = fu(u);
          if (
            'undefined' != typeof window &&
            n &&
            (Ku(e) || Ku(null == e ? void 0 : e.component))
          ) {
            if (!qu(n) && !zu(n).length) {
              var r =
                null !== (D = (t = window).JSONEditorCustomRenderers) &&
                void 0 !== D
                  ? D
                  : (t.JSONEditorCustomRenderers = Object.create(null));
              return (
                Object.defineProperty(r, n, {
                  value: e,
                  configurable: !0,
                  enumerable: !0,
                  writable: !0,
                }),
                u
              );
            }
            console.warn(
              '[json-editor]：注册渲染器失败，存在重名渲染器(' + n + ')。',
            );
          }
        }
        JD();
        var VD = dD.register,
          KD = (function (u) {
            function t(e) {
              var t;
              return (
                ((t = u.call(this, e) || this).releaseRendererListener =
                  void 0),
                (t.state = { editorKey: e.editorKey, rootJSONStore: new Tu() }),
                t
              );
            }
            r()(t, u);
            var D = t.prototype;
            return (
              (D.componentDidMount = function () {
                this.releaseRendererListener = (function () {
                  if ('undefined' != typeof window)
                    return (
                      0 === TD &&
                        (JD(), window.addEventListener('message', MD)),
                      TD++,
                      PD
                    );
                })();
              }),
              (D.componentWillUnmount = function () {
                var u;
                (null === (u = this.releaseRendererListener) ||
                  void 0 === u ||
                  u.call(this),
                  (this.releaseRendererListener = void 0));
              }),
              (t.getDerivedStateFromProps = function (u, e) {
                return u.editorKey === e.editorKey
                  ? null
                  : { editorKey: u.editorKey, rootJSONStore: new Tu() };
              }),
              (D.render = function () {
                var u,
                  t,
                  D,
                  n,
                  r = this.props,
                  o = r.element,
                  l = r.options,
                  c = void 0 === l ? {} : l,
                  s = e()({}, c, {
                    viewStyle:
                      null !== (u = c.viewStyle) && void 0 !== u
                        ? u
                        : this.props.viewStyle,
                    wideScreen:
                      null !== (t = c.wideScreen) && void 0 !== t
                        ? t
                        : this.props.wideScreen,
                    jsonView:
                      null !== (D = c.jsonView) && void 0 !== D
                        ? D
                        : this.props.jsonView,
                    jsonViewReadOnly:
                      null !== (n = c.jsonViewReadOnly) && void 0 !== n
                        ? n
                        : this.props.jsonViewReadOnly,
                  }),
                  E = this.state.rootJSONStore,
                  C = a.createElement(
                    F.Provider,
                    {
                      key: JSON.stringify([
                        this.props.editorKey,
                        c.documentVersion,
                      ]),
                      JSONSchemaStore: E.JSONSchemaStore,
                      JSONEditorStore: E.JSONEditorStore,
                    },
                    a.createElement(kD, e()({}, this.props, { options: s })),
                  );
                return o ? i().createPortal(C, o) : C;
              }),
              t
            );
          })(a.PureComponent);
        KD.registerEventAction = VD;
      })(),
      D
    );
  })();
});
