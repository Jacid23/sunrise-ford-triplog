var Ts = { exports: {} }, an = {};
var l0;
function sy() {
  if (l0) return an;
  l0 = 1;
  var y = /* @__PURE__ */ Symbol.for("react.transitional.element"), M = /* @__PURE__ */ Symbol.for("react.fragment");
  function C(o, R, V) {
    var L = null;
    if (V !== void 0 && (L = "" + V), R.key !== void 0 && (L = "" + R.key), "key" in R) {
      V = {};
      for (var ll in R)
        ll !== "key" && (V[ll] = R[ll]);
    } else V = R;
    return R = V.ref, {
      $$typeof: y,
      type: o,
      key: L,
      ref: R !== void 0 ? R : null,
      props: V
    };
  }
  return an.Fragment = M, an.jsx = C, an.jsxs = C, an;
}
var t0;
function oy() {
  return t0 || (t0 = 1, Ts.exports = sy()), Ts.exports;
}
var h = oy(), Es = { exports: {} }, J = {};
var e0;
function ry() {
  if (e0) return J;
  e0 = 1;
  var y = /* @__PURE__ */ Symbol.for("react.transitional.element"), M = /* @__PURE__ */ Symbol.for("react.portal"), C = /* @__PURE__ */ Symbol.for("react.fragment"), o = /* @__PURE__ */ Symbol.for("react.strict_mode"), R = /* @__PURE__ */ Symbol.for("react.profiler"), V = /* @__PURE__ */ Symbol.for("react.consumer"), L = /* @__PURE__ */ Symbol.for("react.context"), ll = /* @__PURE__ */ Symbol.for("react.forward_ref"), A = /* @__PURE__ */ Symbol.for("react.suspense"), F = /* @__PURE__ */ Symbol.for("react.memo"), U = /* @__PURE__ */ Symbol.for("react.lazy"), T = /* @__PURE__ */ Symbol.for("react.activity"), _ = /* @__PURE__ */ Symbol.for("react.view_transition"), k = Symbol.iterator;
  function Ol(r) {
    return r === null || typeof r != "object" ? null : (r = k && r[k] || r["@@iterator"], typeof r == "function" ? r : null);
  }
  var X = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, q = Object.assign, pl = {};
  function gl(r, O, B) {
    this.props = r, this.context = O, this.refs = pl, this.updater = B || X;
  }
  gl.prototype.isReactComponent = {}, gl.prototype.setState = function(r, O) {
    if (typeof r != "object" && typeof r != "function" && r != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, r, O, "setState");
  }, gl.prototype.forceUpdate = function(r) {
    this.updater.enqueueForceUpdate(this, r, "forceUpdate");
  };
  function vt() {
  }
  vt.prototype = gl.prototype;
  function Cl(r, O, B) {
    this.props = r, this.context = O, this.refs = pl, this.updater = B || X;
  }
  var Rl = Cl.prototype = new vt();
  Rl.constructor = Cl, q(Rl, gl.prototype), Rl.isPureReactComponent = !0;
  var Ul = Array.isArray;
  function W() {
  }
  var tl = { H: null, A: null, T: null, S: null }, _l = Object.prototype.hasOwnProperty;
  function Ql(r, O, B) {
    var G = B.ref;
    return {
      $$typeof: y,
      type: r,
      key: O,
      ref: G !== void 0 ? G : null,
      props: B
    };
  }
  function Zl(r, O) {
    return Ql(r.type, O, r.props);
  }
  function et(r) {
    return typeof r == "object" && r !== null && r.$$typeof === y;
  }
  function pt(r) {
    var O = { "=": "=0", ":": "=2" };
    return "$" + r.replace(/[=:]/g, function(B) {
      return O[B];
    });
  }
  var ht = /\/+/g;
  function Hl(r, O) {
    return typeof r == "object" && r !== null && r.key != null ? pt("" + r.key) : O.toString(36);
  }
  function D(r) {
    switch (r.status) {
      case "fulfilled":
        return r.value;
      case "rejected":
        throw r.reason;
      default:
        switch (typeof r.status == "string" ? r.then(W, W) : (r.status = "pending", r.then(
          function(O) {
            r.status === "pending" && (r.status = "fulfilled", r.value = O);
          },
          function(O) {
            r.status === "pending" && (r.status = "rejected", r.reason = O);
          }
        )), r.status) {
          case "fulfilled":
            return r.value;
          case "rejected":
            throw r.reason;
        }
    }
    throw r;
  }
  function Q(r, O, B, G, fl) {
    var sl = typeof r;
    (sl === "undefined" || sl === "boolean") && (r = null);
    var rl = !1;
    if (r === null) rl = !0;
    else
      switch (sl) {
        case "bigint":
        case "string":
        case "number":
          rl = !0;
          break;
        case "object":
          switch (r.$$typeof) {
            case y:
            case M:
              rl = !0;
              break;
            case U:
              return rl = r._init, Q(
                rl(r._payload),
                O,
                B,
                G,
                fl
              );
          }
      }
    if (rl)
      return fl = fl(r), rl = G === "" ? "." + Hl(r, 0) : G, Ul(fl) ? (B = "", rl != null && (B = rl.replace(ht, "$&/") + "/"), Q(fl, O, B, "", function(ue) {
        return ue;
      })) : fl != null && (et(fl) && (fl = Zl(
        fl,
        B + (fl.key == null || r && r.key === fl.key ? "" : ("" + fl.key).replace(
          ht,
          "$&/"
        ) + "/") + rl
      )), O.push(fl)), 1;
    rl = 0;
    var H = G === "" ? "." : G + ":";
    if (Ul(r))
      for (var w = 0; w < r.length; w++)
        G = r[w], sl = H + Hl(G, w), rl += Q(
          G,
          O,
          B,
          sl,
          fl
        );
    else if (w = Ol(r), typeof w == "function")
      for (r = w.call(r), w = 0; !(G = r.next()).done; )
        G = G.value, sl = H + Hl(G, w++), rl += Q(
          G,
          O,
          B,
          sl,
          fl
        );
    else if (sl === "object") {
      if (typeof r.then == "function")
        return Q(
          D(r),
          O,
          B,
          G,
          fl
        );
      throw O = String(r), Error(
        "Objects are not valid as a React child (found: " + (O === "[object Object]" ? "object with keys {" + Object.keys(r).join(", ") + "}" : O) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return rl;
  }
  function N(r, O, B) {
    if (r == null) return r;
    var G = [], fl = 0;
    return Q(r, G, "", "", function(sl) {
      return O.call(B, sl, fl++);
    }), G;
  }
  function K(r) {
    if (r._status === -1) {
      var O = r._result, B = O();
      B.then(
        function(G) {
          (r._status === 0 || r._status === -1) && (r._status = 1, r._result = G, B.status === void 0 && (B.status = "fulfilled", B.value = G));
        },
        function(G) {
          (r._status === 0 || r._status === -1) && (r._status = 2, r._result = G, B.status === void 0 && (B.status = "rejected", B.reason = G));
        }
      ), r._status === -1 && (r._status = 0, r._result = B);
    }
    if (r._status === 1) return r._result.default;
    throw r._result;
  }
  var $ = typeof reportError == "function" ? reportError : function(r) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var O = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof r == "object" && r !== null && typeof r.message == "string" ? String(r.message) : String(r),
        error: r
      });
      if (!window.dispatchEvent(O)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", r);
      return;
    }
    console.error(r);
  };
  function at(r) {
    var O = tl.T, B = {};
    B.types = O !== null ? O.types : null, tl.T = B;
    try {
      var G = r(), fl = tl.S;
      fl !== null && fl(B, G), typeof G == "object" && G !== null && typeof G.then == "function" && G.then(W, $);
    } catch (sl) {
      $(sl);
    } finally {
      O !== null && B.types !== null && (O.types = B.types), tl.T = O;
    }
  }
  function Ct(r) {
    var O = tl.T;
    if (O !== null) {
      var B = O.types;
      B === null ? O.types = [r] : B.indexOf(r) === -1 && B.push(r);
    } else at(Ct.bind(null, r));
  }
  var ae = {
    map: N,
    forEach: function(r, O, B) {
      N(
        r,
        function() {
          O.apply(this, arguments);
        },
        B
      );
    },
    count: function(r) {
      var O = 0;
      return N(r, function() {
        O++;
      }), O;
    },
    toArray: function(r) {
      return N(r, function(O) {
        return O;
      }) || [];
    },
    only: function(r) {
      if (!et(r))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return r;
    }
  };
  return J.Activity = T, J.Children = ae, J.Component = gl, J.Fragment = C, J.Profiler = R, J.PureComponent = Cl, J.StrictMode = o, J.Suspense = A, J.ViewTransition = _, J.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = tl, J.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(r) {
      return tl.H.useMemoCache(r);
    }
  }, J.addTransitionType = Ct, J.cache = function(r) {
    return function() {
      return r.apply(null, arguments);
    };
  }, J.cacheSignal = function() {
    return null;
  }, J.cloneElement = function(r, O, B) {
    if (r == null)
      throw Error(
        "The argument must be a React element, but you passed " + r + "."
      );
    var G = q({}, r.props), fl = r.key;
    if (O != null)
      for (sl in O.key !== void 0 && (fl = "" + O.key), O)
        !_l.call(O, sl) || sl === "key" || sl === "__self" || sl === "__source" || sl === "ref" && O.ref === void 0 || (G[sl] = O[sl]);
    var sl = arguments.length - 2;
    if (sl === 1) G.children = B;
    else if (1 < sl) {
      for (var rl = Array(sl), H = 0; H < sl; H++)
        rl[H] = arguments[H + 2];
      G.children = rl;
    }
    return Ql(r.type, fl, G);
  }, J.createContext = function(r) {
    return r = {
      $$typeof: L,
      _currentValue: r,
      _currentValue2: r,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, r.Provider = r, r.Consumer = {
      $$typeof: V,
      _context: r
    }, r;
  }, J.createElement = function(r, O, B) {
    var G, fl = {}, sl = null;
    if (O != null)
      for (G in O.key !== void 0 && (sl = "" + O.key), O)
        _l.call(O, G) && G !== "key" && G !== "__self" && G !== "__source" && (fl[G] = O[G]);
    var rl = arguments.length - 2;
    if (rl === 1) fl.children = B;
    else if (1 < rl) {
      for (var H = Array(rl), w = 0; w < rl; w++)
        H[w] = arguments[w + 2];
      fl.children = H;
    }
    if (r && r.defaultProps)
      for (G in rl = r.defaultProps, rl)
        fl[G] === void 0 && (fl[G] = rl[G]);
    return Ql(r, sl, fl);
  }, J.createRef = function() {
    return { current: null };
  }, J.forwardRef = function(r) {
    return { $$typeof: ll, render: r };
  }, J.isValidElement = et, J.lazy = function(r) {
    return {
      $$typeof: U,
      _payload: { _status: -1, _result: r },
      _init: K
    };
  }, J.memo = function(r, O) {
    return {
      $$typeof: F,
      type: r,
      compare: O === void 0 ? null : O
    };
  }, J.startTransition = at, J.unstable_useCacheRefresh = function() {
    return tl.H.useCacheRefresh();
  }, J.use = function(r) {
    return tl.H.use(r);
  }, J.useActionState = function(r, O, B) {
    return tl.H.useActionState(r, O, B);
  }, J.useCallback = function(r, O) {
    return tl.H.useCallback(r, O);
  }, J.useContext = function(r) {
    return tl.H.useContext(r);
  }, J.useDebugValue = function() {
  }, J.useDeferredValue = function(r, O) {
    return tl.H.useDeferredValue(r, O);
  }, J.useEffect = function(r, O) {
    return tl.H.useEffect(r, O);
  }, J.useEffectEvent = function(r) {
    return tl.H.useEffectEvent(r);
  }, J.useId = function() {
    return tl.H.useId();
  }, J.useImperativeHandle = function(r, O, B) {
    return tl.H.useImperativeHandle(r, O, B);
  }, J.useInsertionEffect = function(r, O) {
    return tl.H.useInsertionEffect(r, O);
  }, J.useLayoutEffect = function(r, O) {
    return tl.H.useLayoutEffect(r, O);
  }, J.useMemo = function(r, O) {
    return tl.H.useMemo(r, O);
  }, J.useOptimistic = function(r, O) {
    return tl.H.useOptimistic(r, O);
  }, J.useReducer = function(r, O, B) {
    return tl.H.useReducer(r, O, B);
  }, J.useRef = function(r) {
    return tl.H.useRef(r);
  }, J.useState = function(r) {
    return tl.H.useState(r);
  }, J.useSyncExternalStore = function(r, O, B) {
    return tl.H.useSyncExternalStore(
      r,
      O,
      B
    );
  }, J.useTransition = function() {
    return tl.H.useTransition();
  }, J.version = "19.3.1", J;
}
var a0;
function As() {
  return a0 || (a0 = 1, Es.exports = ry()), Es.exports;
}
var xl = As(), zs = { exports: {} }, un = {}, _s = { exports: {} }, Ns = {};
var u0;
function dy() {
  return u0 || (u0 = 1, (function(y) {
    function M(D, Q) {
      var N = D.length;
      D.push(Q);
      l: for (; 0 < N; ) {
        var K = N - 1 >>> 1, $ = D[K];
        if (0 < R($, Q))
          D[K] = Q, D[N] = $, N = K;
        else break l;
      }
    }
    function C(D) {
      return D.length === 0 ? null : D[0];
    }
    function o(D) {
      if (D.length === 0) return null;
      var Q = D[0], N = D.pop();
      if (N !== Q) {
        D[0] = N;
        l: for (var K = 0, $ = D.length, at = $ >>> 1; K < at; ) {
          var Ct = 2 * (K + 1) - 1, ae = D[Ct], r = Ct + 1, O = D[r];
          if (0 > R(ae, N))
            r < $ && 0 > R(O, ae) ? (D[K] = O, D[r] = N, K = r) : (D[K] = ae, D[Ct] = N, K = Ct);
          else if (r < $ && 0 > R(O, N))
            D[K] = O, D[r] = N, K = r;
          else break l;
        }
      }
      return Q;
    }
    function R(D, Q) {
      var N = D.sortIndex - Q.sortIndex;
      return N !== 0 ? N : D.id - Q.id;
    }
    if (y.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var V = performance;
      y.unstable_now = function() {
        return V.now();
      };
    } else {
      var L = Date, ll = L.now();
      y.unstable_now = function() {
        return L.now() - ll;
      };
    }
    var A = [], F = [], U = 1, T = null, _ = 3, k = !1, Ol = !1, X = !1, q = !1, pl = typeof setTimeout == "function" ? setTimeout : null, gl = typeof clearTimeout == "function" ? clearTimeout : null, vt = typeof setImmediate < "u" ? setImmediate : null;
    function Cl(D) {
      for (var Q = C(F); Q !== null; ) {
        if (Q.callback === null) o(F);
        else if (Q.startTime <= D)
          o(F), Q.sortIndex = Q.expirationTime, M(A, Q);
        else break;
        Q = C(F);
      }
    }
    function Rl(D) {
      if (X = !1, Cl(D), !Ol)
        if (C(A) !== null)
          Ol = !0, Ul || (Ul = !0, et());
        else {
          var Q = C(F);
          Q !== null && Hl(Rl, Q.startTime - D);
        }
    }
    var Ul = !1, W = -1, tl = 5, _l = -1;
    function Ql() {
      return q ? !0 : !(y.unstable_now() - _l < tl);
    }
    function Zl() {
      if (q = !1, Ul) {
        var D = y.unstable_now();
        _l = D;
        var Q = !0;
        try {
          l: {
            Ol = !1, X && (X = !1, gl(W), W = -1), k = !0;
            var N = _;
            try {
              t: {
                for (Cl(D), T = C(A); T !== null && !(T.expirationTime > D && Ql()); ) {
                  var K = T.callback;
                  if (typeof K == "function") {
                    T.callback = null, _ = T.priorityLevel;
                    var $ = K(
                      T.expirationTime <= D
                    );
                    if (D = y.unstable_now(), typeof $ == "function") {
                      T.callback = $, Cl(D), Q = !0;
                      break t;
                    }
                    T === C(A) && o(A), Cl(D);
                  } else o(A);
                  T = C(A);
                }
                if (T !== null) Q = !0;
                else {
                  var at = C(F);
                  at !== null && Hl(
                    Rl,
                    at.startTime - D
                  ), Q = !1;
                }
              }
              break l;
            } finally {
              T = null, _ = N, k = !1;
            }
            Q = void 0;
          }
        } finally {
          Q ? et() : Ul = !1;
        }
      }
    }
    var et;
    if (typeof vt == "function")
      et = function() {
        vt(Zl);
      };
    else if (typeof MessageChannel < "u") {
      var pt = new MessageChannel(), ht = pt.port2;
      pt.port1.onmessage = Zl, et = function() {
        ht.postMessage(null);
      };
    } else
      et = function() {
        pl(Zl, 0);
      };
    function Hl(D, Q) {
      W = pl(function() {
        D(y.unstable_now());
      }, Q);
    }
    y.unstable_IdlePriority = 5, y.unstable_ImmediatePriority = 1, y.unstable_LowPriority = 4, y.unstable_NormalPriority = 3, y.unstable_Profiling = null, y.unstable_UserBlockingPriority = 2, y.unstable_cancelCallback = function(D) {
      D.callback = null;
    }, y.unstable_forceFrameRate = function(D) {
      0 > D || 125 < D ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : tl = 0 < D ? Math.floor(1e3 / D) : 5;
    }, y.unstable_getCurrentPriorityLevel = function() {
      return _;
    }, y.unstable_next = function(D) {
      switch (_) {
        case 1:
        case 2:
        case 3:
          var Q = 3;
          break;
        default:
          Q = _;
      }
      var N = _;
      _ = Q;
      try {
        return D();
      } finally {
        _ = N;
      }
    }, y.unstable_requestPaint = function() {
      q = !0;
    }, y.unstable_runWithPriority = function(D, Q) {
      switch (D) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          D = 3;
      }
      var N = _;
      _ = D;
      try {
        return Q();
      } finally {
        _ = N;
      }
    }, y.unstable_scheduleCallback = function(D, Q, N) {
      var K = y.unstable_now();
      switch (typeof N == "object" && N !== null ? (N = N.delay, N = typeof N == "number" && 0 < N ? K + N : K) : N = K, D) {
        case 1:
          var $ = -1;
          break;
        case 2:
          $ = 250;
          break;
        case 5:
          $ = 1073741823;
          break;
        case 4:
          $ = 1e4;
          break;
        default:
          $ = 5e3;
      }
      return $ = N + $, D = {
        id: U++,
        callback: Q,
        priorityLevel: D,
        startTime: N,
        expirationTime: $,
        sortIndex: -1
      }, N > K ? (D.sortIndex = N, M(F, D), C(A) === null && D === C(F) && (X ? (gl(W), W = -1) : X = !0, Hl(Rl, N - K))) : (D.sortIndex = $, M(A, D), Ol || k || (Ol = !0, Ul || (Ul = !0, et()))), D;
    }, y.unstable_shouldYield = Ql, y.unstable_wrapCallback = function(D) {
      var Q = _;
      return function() {
        var N = _;
        _ = Q;
        try {
          return D.apply(this, arguments);
        } finally {
          _ = N;
        }
      };
    };
  })(Ns)), Ns;
}
var n0;
function my() {
  return n0 || (n0 = 1, _s.exports = dy()), _s.exports;
}
var Os = { exports: {} }, lt = {};
var i0;
function vy() {
  if (i0) return lt;
  i0 = 1;
  var y = As();
  function M(U) {
    var T = "https://react.dev/errors/" + U;
    if (1 < arguments.length) {
      T += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var _ = 2; _ < arguments.length; _++)
        T += "&args[]=" + encodeURIComponent(arguments[_]);
    }
    return "Minified React error #" + U + "; visit " + T + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function C() {
  }
  var o = {
    d: {
      f: C,
      r: function() {
        throw Error(M(522));
      },
      D: C,
      C,
      L: C,
      m: C,
      X: C,
      S: C,
      M: C
    },
    p: 0,
    findDOMNode: null
  }, R = /* @__PURE__ */ Symbol.for("react.portal"), V = /* @__PURE__ */ Symbol.for("react.recoverable"), L = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function ll(U, T, _) {
    var k = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: R,
      key: k == null ? null : k === L ? L : "" + k,
      children: U,
      containerInfo: T,
      implementation: _
    };
  }
  var A = y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function F(U, T) {
    if (U === "font") return "";
    if (typeof T == "string")
      return T === "use-credentials" ? T : "";
  }
  return lt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, lt.browser = function(U) {
    return { $$typeof: V, _reason: U };
  }, lt.createPortal = function(U, T) {
    var _ = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!T || T.nodeType !== 1 && T.nodeType !== 9 && T.nodeType !== 11)
      throw Error(M(299));
    return ll(U, T, null, _);
  }, lt.flushSync = function(U) {
    var T = A.T, _ = o.p;
    try {
      if (A.T = null, o.p = 2, U) return U();
    } finally {
      A.T = T, o.p = _, o.d.f();
    }
  }, lt.preconnect = function(U, T) {
    typeof U == "string" && (T ? (T = T.crossOrigin, T = typeof T == "string" ? T === "use-credentials" ? T : "" : void 0) : T = null, o.d.C(U, T));
  }, lt.prefetchDNS = function(U) {
    typeof U == "string" && o.d.D(U);
  }, lt.preinit = function(U, T) {
    if (typeof U == "string" && T && typeof T.as == "string") {
      var _ = T.as, k = F(_, T.crossOrigin), Ol = typeof T.integrity == "string" ? T.integrity : void 0, X = typeof T.fetchPriority == "string" ? T.fetchPriority : void 0;
      _ === "style" ? o.d.S(
        U,
        typeof T.precedence == "string" ? T.precedence : void 0,
        {
          crossOrigin: k,
          integrity: Ol,
          fetchPriority: X
        }
      ) : _ === "script" && o.d.X(U, {
        crossOrigin: k,
        integrity: Ol,
        fetchPriority: X,
        nonce: typeof T.nonce == "string" ? T.nonce : void 0
      });
    }
  }, lt.preinitModule = function(U, T) {
    if (typeof U == "string")
      if (typeof T == "object" && T !== null) {
        if (T.as == null || T.as === "script") {
          var _ = F(
            T.as,
            T.crossOrigin
          );
          o.d.M(U, {
            crossOrigin: _,
            integrity: typeof T.integrity == "string" ? T.integrity : void 0,
            nonce: typeof T.nonce == "string" ? T.nonce : void 0,
            fetchPriority: typeof T.fetchPriority == "string" ? T.fetchPriority : void 0
          });
        }
      } else T == null && o.d.M(U);
  }, lt.preload = function(U, T) {
    if (typeof U == "string" && typeof T == "object" && T !== null && typeof T.as == "string") {
      var _ = T.as, k = F(_, T.crossOrigin);
      o.d.L(U, _, {
        crossOrigin: k,
        integrity: typeof T.integrity == "string" ? T.integrity : void 0,
        nonce: typeof T.nonce == "string" ? T.nonce : void 0,
        type: typeof T.type == "string" ? T.type : void 0,
        fetchPriority: typeof T.fetchPriority == "string" ? T.fetchPriority : void 0,
        referrerPolicy: typeof T.referrerPolicy == "string" ? T.referrerPolicy : void 0,
        imageSrcSet: typeof T.imageSrcSet == "string" ? T.imageSrcSet : void 0,
        imageSizes: typeof T.imageSizes == "string" ? T.imageSizes : void 0,
        media: typeof T.media == "string" ? T.media : void 0
      });
    }
  }, lt.preloadModule = function(U, T) {
    if (typeof U == "string")
      if (T) {
        var _ = F(T.as, T.crossOrigin);
        o.d.m(U, {
          as: typeof T.as == "string" && T.as !== "script" ? T.as : void 0,
          crossOrigin: _,
          integrity: typeof T.integrity == "string" ? T.integrity : void 0,
          nonce: typeof T.nonce == "string" ? T.nonce : void 0,
          fetchPriority: typeof T.fetchPriority == "string" ? T.fetchPriority : void 0
        });
      } else o.d.m(U);
  }, lt.requestFormReset = function(U) {
    o.d.r(U);
  }, lt.unstable_batchedUpdates = function(U, T) {
    return U(T);
  }, lt.useFormState = function(U, T, _) {
    return A.H.useFormState(U, T, _);
  }, lt.useFormStatus = function() {
    return A.H.useHostTransitionStatus();
  }, lt.version = "19.3.1", lt;
}
var c0;
function hy() {
  if (c0) return Os.exports;
  c0 = 1;
  function y() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(y);
      } catch (M) {
        console.error(M);
      }
  }
  return y(), Os.exports = vy(), Os.exports;
}
var f0;
function yy() {
  if (f0) return un;
  f0 = 1;
  var y = my(), M = As(), C = hy();
  function o(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        t += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function R(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function V(l) {
    for (var t = l, e = t; e && !e.alternate; )
      t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function L(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function ll(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function A(l) {
    if (V(l) !== l)
      throw Error(o(188));
  }
  function F(l) {
    var t = l.alternate;
    if (!t) {
      if (t = V(l), t === null) throw Error(o(188));
      return t !== l ? null : l;
    }
    for (var e = l, a = t; ; ) {
      var u = e.return;
      if (u === null) break;
      var n = u.alternate;
      if (n === null) {
        if (a = u.return, a !== null) {
          e = a;
          continue;
        }
        break;
      }
      if (u.child === n.child) {
        for (n = u.child; n; ) {
          if (n === e) return A(u), l;
          if (n === a) return A(u), t;
          n = n.sibling;
        }
        throw Error(o(188));
      }
      if (e.return !== a.return) e = u, a = n;
      else {
        for (var i = !1, c = u.child; c; ) {
          if (c === e) {
            i = !0, e = u, a = n;
            break;
          }
          if (c === a) {
            i = !0, a = u, e = n;
            break;
          }
          c = c.sibling;
        }
        if (!i) {
          for (c = n.child; c; ) {
            if (c === e) {
              i = !0, e = n, a = u;
              break;
            }
            if (c === a) {
              i = !0, a = n, e = u;
              break;
            }
            c = c.sibling;
          }
          if (!i) throw Error(o(189));
        }
      }
      if (e.alternate !== a) throw Error(o(190));
    }
    if (e.tag !== 3) throw Error(o(188));
    return e.stateNode.current === e ? l : t;
  }
  function U(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = U(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  function T(l, t, e, a, u, n) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && e(l, a, u, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && T(
        l.child,
        t,
        e,
        a,
        u,
        n
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function _(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function k(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function Ol(l) {
    var t = [null, null], e = _(l);
    return e === null || X(
      t,
      l,
      e.child,
      { foundSelf: !1 }
    ), t;
  }
  function X(l, t, e, a) {
    for (; e !== null; ) {
      if (e === t) a.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (a.foundSelf) return l[1] = e, !0;
        l[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && X(
        l,
        t,
        e.child,
        a
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function q(l) {
    switch (l.tag) {
      case 5:
      case 27:
      case 6:
        return l.stateNode;
      case 3:
        return l.stateNode.containerInfo;
      default:
        throw Error(o(559));
    }
  }
  var pl = null, gl = null;
  function vt(l, t, e) {
    return l === e ? !0 : l === t ? (pl = l, !0) : !1;
  }
  function Cl(l, t, e) {
    return l === e ? (gl = l, !1) : l === t ? (gl !== null && (pl = l), !0) : !1;
  }
  function Rl(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function Ul(l, t, e) {
    for (var a = 0, u = l; u; u = e(u)) a++;
    u = 0;
    for (var n = t; n; n = e(n)) u++;
    for (; 0 < a - u; ) l = e(l), a--;
    for (; 0 < u - a; ) t = e(t), u--;
    for (; a--; ) {
      if (l === t || t !== null && l === t.alternate)
        return l;
      l = e(l), t = e(t);
    }
    return null;
  }
  var W = Object.assign, tl = /* @__PURE__ */ Symbol.for("react.element"), _l = /* @__PURE__ */ Symbol.for("react.transitional.element"), Ql = /* @__PURE__ */ Symbol.for("react.portal"), Zl = /* @__PURE__ */ Symbol.for("react.fragment"), et = /* @__PURE__ */ Symbol.for("react.strict_mode"), pt = /* @__PURE__ */ Symbol.for("react.profiler"), ht = /* @__PURE__ */ Symbol.for("react.consumer"), Hl = /* @__PURE__ */ Symbol.for("react.context"), D = /* @__PURE__ */ Symbol.for("react.forward_ref"), Q = /* @__PURE__ */ Symbol.for("react.suspense"), N = /* @__PURE__ */ Symbol.for("react.suspense_list"), K = /* @__PURE__ */ Symbol.for("react.memo"), $ = /* @__PURE__ */ Symbol.for("react.lazy"), at = /* @__PURE__ */ Symbol.for("react.activity"), Ct = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), ae = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), r = /* @__PURE__ */ Symbol.for("react.view_transition"), O = /* @__PURE__ */ Symbol.for("react.recoverable"), B = Symbol.iterator;
  function G(l) {
    return l === null || typeof l != "object" ? null : (l = B && l[B] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var fl = /* @__PURE__ */ Symbol.for("react.client.reference");
  function sl(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === fl ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case Zl:
        return "Fragment";
      case pt:
        return "Profiler";
      case et:
        return "StrictMode";
      case Q:
        return "Suspense";
      case N:
        return "SuspenseList";
      case at:
        return "Activity";
      case r:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case Ql:
          return "Portal";
        case Hl:
          return l.displayName || "Context";
        case ht:
          return (l._context.displayName || "Context") + ".Consumer";
        case D:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case K:
          return t = l.displayName || null, t !== null ? t : sl(l.type) || "Memo";
        case $:
          t = l._payload, l = l._init;
          try {
            return sl(l(t));
          } catch {
          }
      }
    return null;
  }
  var rl = Array.isArray, H = M.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, w = C.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ue = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Bi = [], Sa = -1;
  function Lt(l) {
    return { current: l };
  }
  function Jl(l) {
    0 > Sa || (l.current = Bi[Sa], Bi[Sa] = null, Sa--);
  }
  function Tl(l, t) {
    Sa++, Bi[Sa] = l.current, l.current = t;
  }
  var Kt = Lt(null), su = Lt(null), Te = Lt(null), nn = Lt(null);
  function cn(l, t) {
    switch (Tl(Te, t), Tl(su, l), Tl(Kt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? sm(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = sm(t), l = om(t, l);
        else
          switch (l) {
            case "svg":
              l = 1;
              break;
            case "math":
              l = 2;
              break;
            default:
              l = 0;
          }
    }
    Jl(Kt), Tl(Kt, l);
  }
  function ba() {
    Jl(Kt), Jl(su), Jl(Te);
  }
  function Gi(l) {
    var t = l.memoizedState;
    t !== null && (iu._currentValue = t.memoizedState, Tl(nn, l)), t = Kt.current;
    var e = om(t, l.type);
    t !== e && (Tl(su, l), Tl(Kt, e));
  }
  function fn(l) {
    su.current === l && (Jl(Kt), Jl(su)), nn.current === l && (Jl(nn), iu._currentValue = ue);
  }
  var Xi, Ds;
  function Ee(l) {
    if (Xi === void 0)
      try {
        throw Error();
      } catch (e) {
        var t = e.stack.trim().match(/\n( *(at )?)/);
        Xi = t && t[1] || "", Ds = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Xi + l + Ds;
  }
  var Qi = !1;
  function Zi(l, t) {
    if (!l || Qi) return "";
    Qi = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var z = function() {
                throw Error();
              };
              if (Object.defineProperty(z.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(z, []);
                } catch (p) {
                  var d = p;
                }
                Reflect.construct(l, [], z);
              } else {
                try {
                  z.call();
                } catch (p) {
                  d = p;
                }
                z = !1;
                try {
                  var S = Object.getOwnPropertyDescriptor(
                    l.prototype,
                    "props"
                  );
                  Object.defineProperty(l.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), z = !0, new l();
                } finally {
                  z && (S !== void 0 ? Object.defineProperty(l.prototype, "props", S) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (p) {
                d = p;
              }
              (z = l()) && typeof z.catch == "function" && z.catch(function() {
              });
            }
          } catch (p) {
            if (p && d && typeof p.stack == "string")
              return [p.stack, d.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = a.DetermineComponentFrameRoot(), i = n[0], c = n[1];
      if (i && c) {
        var f = i.split(`
`), v = c.split(`
`);
        for (u = a = 0; a < f.length && !f[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < v.length && !v[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === f.length || u === v.length)
          for (a = f.length - 1, u = v.length - 1; 1 <= a && 0 <= u && f[a] !== v[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (f[a] !== v[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || f[a] !== v[u]) {
                  var b = `
` + f[a].replace(" at new ", " at ");
                  return l.displayName && b.includes("<anonymous>") && (b = b.replace("<anonymous>", l.displayName)), b;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      Qi = !1, Error.prepareStackTrace = e;
    }
    return (e = l ? l.displayName || l.name : "") ? Ee(e) : "";
  }
  function m0(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return Ee(l.type);
      case 16:
        return Ee("Lazy");
      case 13:
        return l.child !== t && t !== null ? Ee("Suspense Fallback") : Ee("Suspense");
      case 19:
        return Ee("SuspenseList");
      case 0:
      case 15:
        return Zi(l.type, !1);
      case 11:
        return Zi(l.type.render, !1);
      case 1:
        return Zi(l.type, !0);
      case 31:
        return Ee("Activity");
      case 30:
        return Ee("ViewTransition");
      default:
        return "";
    }
  }
  function Ms(l) {
    try {
      var t = "", e = null;
      do
        t += m0(l, e), e = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Vi = Object.prototype.hasOwnProperty, Li = y.unstable_scheduleCallback, Ki = y.unstable_cancelCallback, v0 = y.unstable_shouldYield, h0 = y.unstable_requestPaint, yt = y.unstable_now, y0 = y.unstable_getCurrentPriorityLevel, xs = y.unstable_ImmediatePriority, Us = y.unstable_UserBlockingPriority, sn = y.unstable_NormalPriority, g0 = y.unstable_LowPriority, js = y.unstable_IdlePriority, S0 = y.log, b0 = y.unstable_setDisableYieldValue, ou = null, gt = null;
  function ze(l) {
    if (typeof S0 == "function" && b0(l), gt && typeof gt.setStrictMode == "function")
      try {
        gt.setStrictMode(ou, l);
      } catch {
      }
  }
  var St = Math.clz32 ? Math.clz32 : z0, T0 = Math.log, E0 = Math.LN2;
  function z0(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (T0(l) / E0 | 0) | 0;
  }
  var on = 256, rn = 262144, dn = 4194304;
  function We(l) {
    var t = l & 42;
    if (t !== 0) return t;
    switch (l & -l) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return l & -l;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return l & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return l & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return l;
    }
  }
  function mn(l, t, e) {
    var a = l.pendingLanes;
    if (a === 0) return 0;
    var u = 0, n = l.suspendedLanes, i = l.pingedLanes;
    l = l.warmLanes;
    var c = a & 134217727;
    return c !== 0 ? (a = c & ~n, a !== 0 ? u = We(a) : (i &= c, i !== 0 ? u = We(i) : e || (e = c & ~l, e !== 0 && (u = We(e))))) : (c = a & ~n, c !== 0 ? u = We(c) : i !== 0 ? u = We(i) : e || (e = a & ~l, e !== 0 && (u = We(e)))), u === 0 ? 0 : t !== 0 && t !== u && (t & n) === 0 && (n = u & -u, e = t & -t, n >= e || n === 32 && (e & 4194048) !== 0) ? t : u;
  }
  function ru(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function Rs(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var e = l.entangledLanes;
    if (e !== 0)
      for (l = l.entanglements, e &= t; 0 < e; ) {
        var a = 31 - St(e), u = 1 << a;
        t |= l[a], e &= ~u;
      }
    return t;
  }
  function _0(l, t) {
    switch (l) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Hs() {
    var l = dn;
    return dn <<= 1, (dn & 62914560) === 0 && (dn = 4194304), l;
  }
  function wi(l) {
    for (var t = [], e = 0; 31 > e; e++) t.push(l);
    return t;
  }
  function du(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function N0(l, t, e, a, u, n) {
    var i = l.pendingLanes;
    l.pendingLanes = e, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= e, l.entangledLanes &= e, l.errorRecoveryDisabledLanes &= e, l.shellSuspendCounter = 0;
    var c = l.entanglements, f = l.expirationTimes, v = l.hiddenUpdates;
    for (e = i & ~e; 0 < e; ) {
      var b = 31 - St(e), z = 1 << b;
      c[b] = 0, f[b] = -1;
      var d = v[b];
      if (d !== null)
        for (v[b] = null, b = 0; b < d.length; b++) {
          var S = d[b];
          S !== null && (S.lane &= -536870913);
        }
      e &= ~z;
    }
    a !== 0 && qs(l, a, 0), n !== 0 && u === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(i & ~t));
  }
  function qs(l, t, e) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - St(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | e & 261930;
  }
  function Ys(l, t) {
    var e = l.entangledLanes |= t;
    for (l = l.entanglements; e; ) {
      var a = 31 - St(e), u = 1 << a;
      u & t | l[a] & t && (l[a] |= t), e &= ~u;
    }
  }
  function Bs(l, t) {
    var e = t & -t;
    return e = (e & 42) !== 0 ? 1 : Ji(e), (e & (l.suspendedLanes | t)) !== 0 ? 0 : e;
  }
  function Ji(l) {
    switch (l) {
      case 2:
        l = 1;
        break;
      case 8:
        l = 4;
        break;
      case 32:
        l = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        l = 128;
        break;
      case 268435456:
        l = 134217728;
        break;
      default:
        l = 0;
    }
    return l;
  }
  function Fi(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Gs() {
    var l = w.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : Jm(l.type));
  }
  function Xs(l, t) {
    var e = w.p;
    try {
      return w.p = l, t();
    } finally {
      w.p = e;
    }
  }
  var ne = Math.random().toString(36).slice(2), Fl = "__reactFiber$" + ne, ft = "__reactProps$" + ne, Ta = "__reactContainer$" + ne, Qs = "__reactEvents$" + ne, O0 = "__reactListeners$" + ne, A0 = "__reactHandles$" + ne, Zs = "__reactResources$" + ne, mu = "__reactMarker$" + ne, vn = "__reactLoad$" + ne;
  function hn(l) {
    delete l[Fl], delete l[ft], delete l[O0], delete l[A0];
  }
  function $e(l) {
    var t;
    if (t = l[Fl]) return t;
    for (var e = l.parentNode; e; ) {
      if (t = e[Ta] || e[Fl]) {
        if (e = t.alternate, t.child !== null || e !== null && e.child !== null)
          for (l = pm(l); l !== null; ) {
            if (e = l[Fl]) return e;
            l = pm(l);
          }
        return t;
      }
      l = e, e = l.parentNode;
    }
    return null;
  }
  function Ea(l) {
    if (l = l[Fl] || l[Ta]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function vu(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(o(33));
  }
  function za(l) {
    var t = l[Zs];
    return t || (t = l[Zs] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Vl(l) {
    l[mu] = !0;
  }
  function Vs(l) {
    l[vn] = void 0;
  }
  var Ls = /* @__PURE__ */ new Set(), Ks = {};
  function ke(l, t) {
    _a(l, t), _a(l + "Capture", t);
  }
  function _a(l, t) {
    for (Ks[l] = t, l = 0; l < t.length; l++)
      Ls.add(t[l]);
  }
  var p0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), ws = {}, Js = {};
  function C0(l) {
    return Vi.call(Js, l) ? !0 : Vi.call(ws, l) ? !1 : p0.test(l) ? Js[l] = !0 : (ws[l] = !0, !1);
  }
  var ol = !1;
  function Fs() {
    var l = ol;
    return ol = !1, l;
  }
  function yn(l, t, e) {
    if (C0(t))
      if (e === null) l.removeAttribute(t);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              l.removeAttribute(t);
              return;
            }
        }
        l.setAttribute(t, e);
      }
  }
  function gn(l, t, e) {
    if (e === null) l.removeAttribute(t);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(t);
          return;
      }
      l.setAttribute(t, e);
    }
  }
  function ie(l, t, e, a) {
    if (a === null) l.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(e);
          return;
      }
      l.setAttributeNS(t, e, a);
    }
  }
  function bt(l) {
    switch (typeof l) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return l;
      case "object":
        return l;
      default:
        return "";
    }
  }
  function Ws(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function D0(l, t, e) {
    var a = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      t
    );
    if (!l.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var u = a.get, n = a.set;
      return Object.defineProperty(l, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(i) {
          e = "" + i, n.call(this, i);
        }
      }), Object.defineProperty(l, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return e;
        },
        setValue: function(i) {
          e = "" + i;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[t];
        }
      };
    }
  }
  function Wi(l) {
    if (!l._valueTracker) {
      var t = Ws(l) ? "checked" : "value";
      l._valueTracker = D0(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function $s(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var e = t.getValue(), a = "";
    return l && (a = Ws(l) ? l.checked ? "true" : "false" : l.value), l = a, l !== e ? (t.setValue(l), !0) : !1;
  }
  var M0 = /[\n"\\]/g;
  function Dt(l) {
    return l.replace(
      M0,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function $i(l, t, e, a, u, n, i, c) {
    l.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.type = i : l.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + bt(t)) : l.value !== "" + bt(t) && (l.value = "" + bt(t)) : i !== "submit" && i !== "reset" || l.removeAttribute("value"), t != null ? i === "number" && l.value == t ? ki(l, bt(l.value)) : ki(l, bt(t)) : e != null ? ki(l, bt(e)) : a != null && l.removeAttribute("value"), u == null && n != null && (l.defaultChecked = !!n), u != null && (l.checked = u && typeof u != "function" && typeof u != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.name = "" + bt(c) : l.removeAttribute("name");
  }
  function ks(l, t, e, a, u, n, i, c) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        Wi(l);
        return;
      }
      e = e != null ? "" + bt(e) : "", t = t != null ? "" + bt(t) : e, c || t === l.value || (l.value = t), l.defaultValue = t;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = c ? l.checked : !!a, l.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (l.name = i), Wi(l);
  }
  function ki(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function Na(l, t, e, a) {
    if (l = l.options, t) {
      t = {};
      for (var u = 0; u < e.length; u++)
        t["$" + e[u]] = !0;
      for (e = 0; e < l.length; e++)
        u = t.hasOwnProperty("$" + l[e].value), l[e].selected !== u && (l[e].selected = u), u && a && (l[e].defaultSelected = !0);
    } else {
      for (e = "" + bt(e), t = null, u = 0; u < l.length; u++) {
        if (l[u].value === e) {
          l[u].selected = !0, a && (l[u].defaultSelected = !0);
          return;
        }
        t !== null || l[u].disabled || (t = l[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Is(l, t, e) {
    if (t != null && (t = "" + bt(t), t !== l.value && (l.value = t), e == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = e != null ? "" + bt(e) : "";
  }
  function Ps(l, t, e, a) {
    if (t == null) {
      if (a != null) {
        if (e != null) throw Error(o(92));
        if (rl(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        e = a;
      }
      e == null && (e = ""), t = e;
    }
    e = bt(t), l.defaultValue = e, a = l.textContent, a === e && a !== "" && a !== null && (l.value = a), Wi(l);
  }
  function Oa(l, t) {
    if (t) {
      var e = l.firstChild;
      if (e && e === l.lastChild && e.nodeType === 3) {
        e.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var x0 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function lo(l, t, e) {
    var a = t.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, e) : typeof e != "number" || e === 0 || x0.has(t) ? t === "float" ? l.cssFloat = e : l[t] = ("" + e).trim() : l[t] = e + "px";
  }
  function to(l, t, e) {
    if (t != null && typeof t != "object")
      throw Error(o(62));
    if (l = l.style, e != null) {
      for (var a in e)
        !e.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", ol = !0);
      for (var u in t)
        a = t[u], t.hasOwnProperty(u) && e[u] !== a && (lo(l, u, a), ol = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && lo(l, n, t[n]);
  }
  function Ii(l) {
    if (l.indexOf("-") === -1) return !1;
    switch (l) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var U0 = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), j0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Sn(l) {
    return j0.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function wt() {
  }
  var Pi = null;
  function lc(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Aa = null, pa = null;
  function eo(l) {
    var t = Ea(l);
    if (t && (l = t.stateNode)) {
      var e = l[ft] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if ($i(
            l,
            e.value,
            e.defaultValue,
            e.defaultValue,
            e.checked,
            e.defaultChecked,
            e.type,
            e.name
          ), t = e.name, e.type === "radio" && t != null) {
            for (e = l; e.parentNode; ) e = e.parentNode;
            for (e = e.querySelectorAll(
              'input[name="' + Dt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < e.length; t++) {
              var a = e[t];
              if (a !== l && a.form === l.form) {
                var u = a[ft] || null;
                if (!u) throw Error(o(90));
                $i(
                  a,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (t = 0; t < e.length; t++)
              a = e[t], a.form === l.form && $s(a);
          }
          break l;
        case "textarea":
          Is(l, e.value, e.defaultValue);
          break l;
        case "select":
          t = e.value, t != null && Na(l, !!e.multiple, t, !1);
      }
    }
  }
  var tc = !1;
  function ao(l, t, e) {
    if (tc) return l(t, e);
    tc = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (tc = !1, (Aa !== null || pa !== null) && (Si(), Aa && (t = Aa, l = pa, pa = Aa = null, eo(t), l)))
        for (t = 0; t < l.length; t++) eo(l[t]);
    }
  }
  function hu(l, t) {
    var e = l.stateNode;
    if (e === null) return null;
    var a = e[ft] || null;
    if (a === null) return null;
    e = a[t];
    l: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (a = !a.disabled) || (l = l.type, a = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !a;
        break l;
      default:
        l = !1;
    }
    if (l) return null;
    if (e && typeof e != "function")
      throw Error(
        o(231, t, typeof e)
      );
    return e;
  }
  var ce = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ec = !1;
  if (ce)
    try {
      var yu = {};
      Object.defineProperty(yu, "passive", {
        get: function() {
          ec = !0;
        }
      }), window.addEventListener("test", yu, yu), window.removeEventListener("test", yu, yu);
    } catch {
      ec = !1;
    }
  var _e = null, ac = null, bn = null;
  function uo() {
    if (bn) return bn;
    var l, t = ac, e = t.length, a, u = "value" in _e ? _e.value : _e.textContent, n = u.length;
    for (l = 0; l < e && t[l] === u[l]; l++) ;
    var i = e - l;
    for (a = 1; a <= i && t[e - a] === u[n - a]; a++) ;
    return bn = u.slice(l, 1 < a ? 1 - a : void 0);
  }
  function Tn(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function En() {
    return !0;
  }
  function no() {
    return !1;
  }
  function ut(l) {
    function t(e, a, u, n, i) {
      this._reactName = e, this._targetInst = u, this.type = a, this.nativeEvent = n, this.target = i, this.currentTarget = null;
      for (var c in l)
        l.hasOwnProperty(c) && (e = l[c], this[c] = e ? e(n) : n[c]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? En : no, this.isPropagationStopped = no, this;
    }
    return W(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = En);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = En);
      },
      persist: function() {
      },
      isPersistent: En
    }), t;
  }
  var Ne = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, zn = ut(Ne), gu = W({}, Ne, { view: 0, detail: 0 }), R0 = ut(gu), uc, nc, Su, _n = W({}, gu, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: cc,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== Su && (Su && l.type === "mousemove" ? (uc = l.screenX - Su.screenX, nc = l.screenY - Su.screenY) : nc = uc = 0, Su = l), uc);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : nc;
    }
  }), io = ut(_n), H0 = W({}, _n, { dataTransfer: 0 }), q0 = ut(H0), Y0 = W({}, gu, { relatedTarget: 0 }), ic = ut(Y0), B0 = W({}, Ne, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), G0 = ut(B0), X0 = W({}, Ne, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), Q0 = ut(X0), Z0 = W({}, Ne, { data: 0 }), co = ut(Z0), V0 = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, L0 = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, K0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function w0(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = K0[l]) ? !!t[l] : !1;
  }
  function cc() {
    return w0;
  }
  var J0 = W({}, gu, {
    key: function(l) {
      if (l.key) {
        var t = V0[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = Tn(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? L0[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: cc,
    charCode: function(l) {
      return l.type === "keypress" ? Tn(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? Tn(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), F0 = ut(J0), W0 = W({}, _n, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), fo = ut(W0), $0 = W({}, Ne, { submitter: 0 }), k0 = ut($0), I0 = W({}, gu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: cc
  }), P0 = ut(I0), lv = W({}, Ne, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), tv = ut(lv), ev = W({}, _n, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), av = ut(ev), uv = W({}, Ne, {
    newState: 0,
    oldState: 0,
    source: 0
  }), nv = ut(uv), iv = [9, 13, 27, 32], fc = ce && "CompositionEvent" in window, bu = null;
  ce && "documentMode" in document && (bu = document.documentMode);
  var cv = ce && "TextEvent" in window && !bu, so = ce && (!fc || bu && 8 < bu && 11 >= bu), oo = " ", ro = !1;
  function mo(l, t) {
    switch (l) {
      case "keyup":
        return iv.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function vo(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var Ca = !1;
  function fv(l, t) {
    switch (l) {
      case "compositionend":
        return vo(t);
      case "keypress":
        return t.which !== 32 ? null : (ro = !0, oo);
      case "textInput":
        return l = t.data, l === oo && ro ? null : l;
      default:
        return null;
    }
  }
  function sv(l, t) {
    if (Ca)
      return l === "compositionend" || !fc && mo(l, t) ? (l = uo(), bn = ac = _e = null, Ca = !1, l) : null;
    switch (l) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return so && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var ov = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function ho(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!ov[l.type] : t === "textarea";
  }
  function yo(l, t, e, a) {
    Aa ? pa ? pa.push(a) : pa = [a] : Aa = a, t = Ni(t, "onChange"), 0 < t.length && (e = new zn(
      "onChange",
      "change",
      null,
      e,
      a
    ), l.push({ event: e, listeners: t }));
  }
  var Tu = null, Eu = null;
  function rv(l) {
    am(l, 0);
  }
  function Nn(l) {
    var t = vu(l);
    if ($s(t)) return l;
  }
  function go(l, t) {
    if (l === "change") return t;
  }
  var So = !1;
  if (ce) {
    var sc;
    if (ce) {
      var oc = "oninput" in document;
      if (!oc) {
        var bo = document.createElement("div");
        bo.setAttribute("oninput", "return;"), oc = typeof bo.oninput == "function";
      }
      sc = oc;
    } else sc = !1;
    So = sc && (!document.documentMode || 9 < document.documentMode);
  }
  function To() {
    Tu && (Tu.detachEvent("onpropertychange", Eo), Eu = Tu = null);
  }
  function Eo(l) {
    if (l.propertyName === "value" && Nn(Eu)) {
      var t = [];
      yo(
        t,
        Eu,
        l,
        lc(l)
      ), ao(rv, t);
    }
  }
  function dv(l, t, e) {
    l === "focusin" ? (To(), Tu = t, Eu = e, Tu.attachEvent("onpropertychange", Eo)) : l === "focusout" && To();
  }
  function mv(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return Nn(Eu);
  }
  function vv(l, t) {
    if (l === "click") return Nn(t);
  }
  function hv(l, t) {
    if (l === "input" || l === "change")
      return Nn(t);
  }
  function yv(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var Tt = typeof Object.is == "function" ? Object.is : yv;
  function zu(l, t) {
    if (Tt(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var e = Object.keys(l), a = Object.keys(t);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var u = e[a];
      if (!Vi.call(t, u) || !Tt(l[u], t[u]))
        return !1;
    }
    return !0;
  }
  function rc(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function zo(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function _o(l, t) {
    var e = zo(l);
    l = 0;
    for (var a; e; ) {
      if (e.nodeType === 3) {
        if (a = l + e.textContent.length, l <= t && a >= t)
          return { node: e, offset: t - l };
        l = a;
      }
      l: {
        for (; e; ) {
          if (e.nextSibling) {
            e = e.nextSibling;
            break l;
          }
          e = e.parentNode;
        }
        e = void 0;
      }
      e = zo(e);
    }
  }
  function No(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? No(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Oo(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = rc(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var e = typeof t.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) l = t.contentWindow;
      else break;
      t = rc(l.document);
    }
    return t;
  }
  function dc(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var gv = ce && "documentMode" in document && 11 >= document.documentMode, Da = null, mc = null, _u = null, vc = !1;
  function Ao(l, t, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    vc || Da == null || Da !== rc(a) || (a = Da, "selectionStart" in a && dc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), _u && zu(_u, a) || (_u = a, a = Ni(mc, "onSelect"), 0 < a.length && (t = new zn(
      "onSelect",
      "select",
      null,
      t,
      e
    ), l.push({ event: t, listeners: a }), t.target = Da)));
  }
  function Ie(l, t) {
    var e = {};
    return e[l.toLowerCase()] = t.toLowerCase(), e["Webkit" + l] = "webkit" + t, e["Moz" + l] = "moz" + t, e;
  }
  var Ma = {
    animationend: Ie("Animation", "AnimationEnd"),
    animationiteration: Ie("Animation", "AnimationIteration"),
    animationstart: Ie("Animation", "AnimationStart"),
    transitionrun: Ie("Transition", "TransitionRun"),
    transitionstart: Ie("Transition", "TransitionStart"),
    transitioncancel: Ie("Transition", "TransitionCancel"),
    transitionend: Ie("Transition", "TransitionEnd")
  }, hc = {}, po = {};
  ce && (po = document.createElement("div").style, "AnimationEvent" in window || (delete Ma.animationend.animation, delete Ma.animationiteration.animation, delete Ma.animationstart.animation), "TransitionEvent" in window || delete Ma.transitionend.transition);
  function Pe(l) {
    if (hc[l]) return hc[l];
    if (!Ma[l]) return l;
    var t = Ma[l], e;
    for (e in t)
      if (t.hasOwnProperty(e) && e in po)
        return hc[l] = t[e];
    return l;
  }
  var Co = Pe("animationend"), Do = Pe("animationiteration"), Mo = Pe("animationstart"), Sv = Pe("transitionrun"), bv = Pe("transitionstart"), Tv = Pe("transitioncancel"), xo = Pe("transitionend"), Uo = /* @__PURE__ */ new Map(), yc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  yc.push("scrollEnd");
  function Bt(l, t) {
    Uo.set(l, t), ke(t, [l]);
  }
  var Ev = 0;
  function fe(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Zt.identifierPrefix;
    var e = Ev++;
    return l = "_" + l + "t_" + e.toString(32) + "_", t.autoName = l;
  }
  function jo(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, e = $a;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = l[e[a]];
        if (u != null) {
          if (u === "none") return "none";
          t = t == null ? u : t + (" " + u);
        }
      }
    return t ?? l.default;
  }
  function se(l, t) {
    return l = jo(l), t = jo(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var On = typeof reportError == "function" ? reportError : function(l) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof l == "object" && l !== null && typeof l.message == "string" ? String(l.message) : String(l),
        error: l
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", l);
      return;
    }
    console.error(l);
  }, Mt = [], xa = 0, gc = 0;
  function An() {
    for (var l = xa, t = gc = xa = 0; t < l; ) {
      var e = Mt[t];
      Mt[t++] = null;
      var a = Mt[t];
      Mt[t++] = null;
      var u = Mt[t];
      Mt[t++] = null;
      var n = Mt[t];
      if (Mt[t++] = null, a !== null && u !== null) {
        var i = a.pending;
        i === null ? u.next = u : (u.next = i.next, i.next = u), a.pending = u;
      }
      n !== 0 && Ro(e, u, n);
    }
  }
  function pn(l, t, e, a) {
    Mt[xa++] = l, Mt[xa++] = t, Mt[xa++] = e, Mt[xa++] = a, gc |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function Sc(l, t, e, a) {
    return pn(l, t, e, a), Cn(l);
  }
  function la(l, t) {
    return pn(l, null, null, t), Cn(l);
  }
  function Ro(l, t, e) {
    l.lanes |= e;
    var a = l.alternate;
    a !== null && (a.lanes |= e);
    for (var u = !1, n = l.return; n !== null; )
      n.childLanes |= e, a = n.alternate, a !== null && (a.childLanes |= e), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (u = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, u && t !== null && (u = 31 - St(e), l = n.hiddenUpdates, a = l[u], a === null ? l[u] = [t] : a.push(t), t.lane = e | 536870912), n) : null;
  }
  function Cn(l) {
    if (50 < Ku)
      throw Ku = 0, gi = null, Error(o(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Ua = {};
  function zv(l, t, e, a) {
    this.tag = l, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function st(l, t, e, a) {
    return new zv(l, t, e, a);
  }
  function bc(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function oe(l, t) {
    var e = l.alternate;
    return e === null ? (e = st(
      l.tag,
      t,
      l.key,
      l.mode
    ), e.elementType = l.elementType, e.type = l.type, e.stateNode = l.stateNode, e.alternate = l, l.alternate = e) : (e.pendingProps = t, e.type = l.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = l.flags & 1206910976, e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, t = l.dependencies, e.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, e.sibling = l.sibling, e.index = l.index, e.ref = l.ref, e.refCleanup = l.refCleanup, e;
  }
  function Ho(l, t) {
    l.flags &= 1206910978;
    var e = l.alternate;
    return e === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, l.type = e.type, t = e.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Dn(l, t, e, a, u, n) {
    var i = 0;
    if (a = l, typeof a == "function") bc(a) && (i = 1);
    else if (typeof a == "string")
      i = $h(
        l,
        e,
        Kt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (a) {
        case at:
          return l = st(31, e, t, u), l.elementType = at, l.lanes = n, l;
        case Zl:
          return ta(e.children, u, n, t);
        case et:
          i = 8, u |= 24;
          break;
        case pt:
          return l = st(12, e, t, u | 2), l.elementType = pt, l.lanes = n, l;
        case Q:
          return l = st(13, e, t, u), l.elementType = Q, l.lanes = n, l;
        case N:
          return l = st(19, e, t, u), l.elementType = N, l.lanes = n, l;
        case Ct:
        case r:
          return l = u | 32, l = st(30, e, t, l), l.elementType = r, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Hl:
                i = 10;
                break l;
              case ht:
                i = 9;
                break l;
              case D:
                i = 11;
                break l;
              case K:
                i = 14;
                break l;
              case $:
                i = 16, a = null;
                break l;
            }
          i = 29, e = Error(
            o(130, l === null ? "null" : typeof l, "")
          ), a = null;
      }
    return t = st(i, e, t, u), t.elementType = l, t.type = a, t.lanes = n, t;
  }
  function ta(l, t, e, a) {
    return l = st(7, l, a, t), l.lanes = e, l;
  }
  function Tc(l, t, e) {
    return l = st(6, l, null, t), l.lanes = e, l;
  }
  function qo(l) {
    var t = st(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function Ec(l, t, e) {
    return t = st(
      4,
      l.children !== null ? l.children : [],
      l.key,
      t
    ), t.lanes = e, t.stateNode = {
      containerInfo: l.containerInfo,
      pendingChildren: null,
      implementation: l.implementation
    }, t;
  }
  var Yo = /* @__PURE__ */ new WeakMap();
  function xt(l, t) {
    if (typeof l == "object" && l !== null) {
      var e = Yo.get(l);
      return e !== void 0 ? e : (t = {
        value: l,
        source: t,
        stack: Ms(t)
      }, Yo.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: Ms(t)
    };
  }
  var ja = [], Ra = 0, Mn = null, Nu = 0, Ut = [], jt = 0, Oe = null, Jt = 1, Ft = "";
  function re(l, t) {
    ja[Ra++] = Nu, ja[Ra++] = Mn, Mn = l, Nu = t;
  }
  function Bo(l, t, e) {
    Ut[jt++] = Jt, Ut[jt++] = Ft, Ut[jt++] = Oe, Oe = l;
    var a = Jt;
    l = Ft;
    var u = 32 - St(a) - 1;
    a &= ~(1 << u), e += 1;
    var n = 32 - St(t) + u;
    if (30 < n) {
      var i = u - u % 5;
      n = (a & (1 << i) - 1).toString(32), a >>= i, u -= i, Jt = 1 << 32 - St(t) + u | e << u | a, Ft = n + l;
    } else
      Jt = 1 << n | e << u | a, Ft = l;
  }
  function xn(l) {
    l.return !== null && (re(l, 1), Bo(l, 1, 0));
  }
  function zc(l) {
    for (; l === Mn; )
      Mn = ja[--Ra], ja[Ra] = null, Nu = ja[--Ra], ja[Ra] = null;
    for (; l === Oe; )
      Oe = Ut[--jt], Ut[jt] = null, Ft = Ut[--jt], Ut[jt] = null, Jt = Ut[--jt], Ut[jt] = null;
  }
  function Go(l, t) {
    Ut[jt++] = Jt, Ut[jt++] = Ft, Ut[jt++] = Oe, Jt = t.id, Ft = t.overflow, Oe = l;
  }
  var Ll = null, El = null, el = !1, Ae = null, Rt = !1, _c = Error(o(519));
  function pe(l) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Ou(xt(t, l)), _c;
  }
  function Xo(l) {
    var t = l.stateNode, e = l.type, a = l.memoizedProps;
    switch (t[Fl] = l, t[ft] = a, e) {
      case "dialog":
        ul("cancel", t), ul("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        ul("load", t);
        break;
      case "video":
      case "audio":
        for (e = 0; e < Ju.length; e++)
          ul(Ju[e], t);
        break;
      case "source":
        ul("error", t);
        break;
      case "img":
      case "image":
      case "link":
        ul("error", t), ul("load", t);
        break;
      case "details":
        ul("toggle", t);
        break;
      case "input":
        ul("invalid", t), ks(
          t,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        ul("invalid", t);
        break;
      case "textarea":
        ul("invalid", t), Ps(t, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || t.textContent === "" + e || a.suppressHydrationWarning === !0 || cm(t.textContent, e) ? (a.popover != null && (ul("beforetoggle", t), ul("toggle", t)), a.onScroll != null && ul("scroll", t), a.onScrollEnd != null && ul("scrollend", t), a.onClick != null && (t.onclick = wt), t = !0) : t = !1, t || pe(l, !0);
  }
  function Un(l) {
    for (Ll = l.return; Ll; )
      switch (Ll.tag) {
        case 5:
        case 31:
        case 13:
          Rt = !1;
          return;
        case 27:
        case 3:
          Rt = !0;
          return;
        default:
          Ll = Ll.return;
      }
  }
  function Ha(l) {
    if (l !== Ll) return !1;
    if (!el) return Un(l), el = !0, !1;
    var t = l.tag, e;
    if ((e = t !== 3 && t !== 27) && ((e = t === 5) && (e = l.type, e = !(e !== "form" && e !== "button") || ls(l.type, l.memoizedProps)), e = !e), e && El && pe(l), Un(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(o(317));
      El = Am(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(o(317));
      El = Am(l);
    } else
      t === 27 ? (t = El, Ve(l.type) ? (l = ss, ss = null, El = l) : El = t) : El = Ll ? qt(l.stateNode.nextSibling) : null;
    return !0;
  }
  function ea() {
    El = Ll = null, el = !1;
  }
  function Nc() {
    var l = Ae;
    return l !== null && (dt === null ? dt = l : dt.push.apply(
      dt,
      l
    ), Ae = null), l;
  }
  function Ou(l) {
    Ae === null ? Ae = [l] : Ae.push(l);
  }
  var Oc = Lt(null), aa = null, de = null;
  function Ce(l, t, e) {
    Tl(Oc, t._currentValue), t._currentValue = e;
  }
  function me(l) {
    l._currentValue = Oc.current, Jl(Oc);
  }
  function jn(l, t, e) {
    for (; l !== null; ) {
      var a = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === e) break;
      l = l.return;
    }
  }
  function Ac(l, t, e, a) {
    var u = l.child;
    for (u !== null && (u.return = l); u !== null; ) {
      var n = u.dependencies;
      if (n !== null) {
        var i = u.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var c = n;
          n = u;
          for (var f = 0; f < t.length; f++)
            if (c.context === t[f]) {
              n.lanes |= e, c = n.alternate, c !== null && (c.lanes |= e), jn(
                n.return,
                e,
                l
              ), a || (i = null);
              break l;
            }
          n = c.next;
        }
      } else if (u.tag === 18) {
        if (i = u.return, i === null) throw Error(o(341));
        i.lanes |= e, n = i.alternate, n !== null && (n.lanes |= e), jn(i, e, l), i = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= e, i = u.alternate, i !== null && (i.lanes |= e), jn(
          u.return,
          e,
          l
        ), i = u.child, i = i !== null ? i.sibling : null) : i = u.child;
      if (i !== null) i.return = u;
      else
        for (i = u; i !== null; ) {
          if (i === l) {
            i = null;
            break;
          }
          if (u = i.sibling, u !== null) {
            u.return = i.return, i = u;
            break;
          }
          i = i.return;
        }
      u = i;
    }
  }
  function ua(l, t, e, a) {
    l = null;
    for (var u = t, n = !1; u !== null; ) {
      if (!n) {
        if ((u.flags & 524288) !== 0) n = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var i = u.alternate;
        if (i === null) throw Error(o(387));
        if (i = i.memoizedProps, i !== null) {
          var c = u.type;
          Tt(u.pendingProps.value, i.value) || (l !== null ? l.push(c) : l = [c]);
        }
      } else if (u === nn.current) {
        if (i = u.alternate, i === null) throw Error(o(387));
        i.memoizedState.memoizedState !== u.memoizedState.memoizedState && (l !== null ? l.push(iu) : l = [iu]);
      }
      u = u.return;
    }
    return l !== null && Ac(
      t,
      l,
      e,
      a
    ), t.flags |= 262144, l !== null;
  }
  function Rn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!Tt(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function na(l) {
    aa = l, de = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function Wl(l) {
    return Qo(aa, l);
  }
  function Hn(l, t) {
    return aa === null && na(l), Qo(l, t);
  }
  function Qo(l, t) {
    var e = t._currentValue;
    if (t = { context: t, memoizedValue: e, next: null }, de === null) {
      if (l === null) throw Error(o(308));
      de = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else de = de.next = t;
    return e;
  }
  var _v = typeof AbortController < "u" ? AbortController : function() {
    var l = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(e, a) {
        l.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, l.forEach(function(e) {
        return e();
      });
    };
  }, Nv = y.unstable_scheduleCallback, Ov = y.unstable_NormalPriority, ql = {
    $$typeof: Hl,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function pc() {
    return {
      controller: new _v(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Au(l) {
    l.refCount--, l.refCount === 0 && Nv(Ov, function() {
      l.controller.abort();
    });
  }
  function Zo(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var e = l.transitionTypes;
      for (e === null && (e = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var a = t[l];
        e.indexOf(a) === -1 && e.push(a);
      }
    }
  }
  var pu = null;
  function Av(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var Cu = null, Cc = 0, ia = 0, qa = null;
  function pv(l, t) {
    if (Cu === null) {
      var e = Cu = [];
      Cc = 0, ia = Kf(), qa = {
        status: "pending",
        value: void 0,
        then: function(a) {
          e.push(a);
        }
      };
    }
    return Cc++, t.then(Vo, Vo), t;
  }
  function Vo() {
    if (--Cc === 0 && (pu = null, Cu !== null)) {
      qa !== null && (qa.status = "fulfilled");
      var l = Cu;
      Cu = null, ia = 0, qa = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function Cv(l, t) {
    var e = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        e.push(u);
      }
    };
    return l.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var u = 0; u < e.length; u++) (0, e[u])(t);
      },
      function(u) {
        for (a.status = "rejected", a.reason = u, u = 0; u < e.length; u++)
          (0, e[u])(void 0);
      }
    ), a;
  }
  var Lo = H.S;
  H.S = function(l, t) {
    if (qd = yt(), typeof t == "object" && t !== null && typeof t.then == "function" && pv(l, t), pu !== null)
      for (var e = lu; e !== null; )
        Zo(e, pu), e = e.next;
    if (e = l.types, e !== null) {
      for (var a = lu; a !== null; )
        Zo(a, e), a = a.next;
      if (ia !== 0) {
        a = pu, a === null && (a = pu = []);
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    Lo !== null && Lo(l, t);
  };
  var ca = Lt(null);
  function Dc() {
    var l = ca.current;
    return l !== null ? l : bl.pooledCache;
  }
  function qn(l, t) {
    t === null ? Tl(ca, ca.current) : Tl(ca, t.pool);
  }
  function Ko() {
    var l = Dc();
    return l === null ? null : { parent: ql._currentValue, pool: l };
  }
  var Ya = Error(o(460)), Mc = Error(o(474)), Yn = Error(o(542)), Bn = { then: function() {
  } };
  function wo(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function Jo(l, t, e) {
    switch (e = l[e], e === void 0 ? l.push(t) : e !== t && (t.then(wt, wt), t = e), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, Wo(l), l === void 0 && !("reason" in t) ? Error(o(600)) : l;
      default:
        if (typeof t.status == "string") t.then(wt, wt);
        else {
          if (l = bl, l !== null && 100 < l.shellSuspendCounter)
            throw Error(o(482));
          l = t, l.status = "pending", l.then(
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "fulfilled", u.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "rejected", u.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw l = t.reason, Wo(l), l;
        }
        throw sa = t, Ya;
    }
  }
  function fa(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (sa = e, Ya) : e;
    }
  }
  var sa = null;
  function Fo() {
    if (sa === null) throw Error(o(459));
    var l = sa;
    return sa = null, l;
  }
  function Wo(l) {
    if (l === Ya || l === Yn)
      throw Error(o(483));
  }
  var Ba = null, Du = 0;
  function Gn(l) {
    var t = Du;
    return Du += 1, Ba === null && (Ba = []), Jo(Ba, l, t);
  }
  function De(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Xn(l, t) {
    throw t.$$typeof === tl ? Error(o(525)) : (l = Object.prototype.toString.call(t), Error(
      o(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function $o(l) {
    function t(m, s) {
      if (l) {
        var g = m.deletions;
        g === null ? (m.deletions = [s], m.flags |= 16) : g.push(s);
      }
    }
    function e(m, s) {
      if (!l) return null;
      for (; s !== null; )
        t(m, s), s = s.sibling;
      return null;
    }
    function a(m) {
      for (var s = /* @__PURE__ */ new Map(); m !== null; )
        m.key === null ? s.set(m.index, m) : s.set(m.key, m), m = m.sibling;
      return s;
    }
    function u(m, s) {
      return m = oe(m, s), m.index = 0, m.sibling = null, m;
    }
    function n(m, s, g) {
      return m.index = g, l ? (g = m.alternate, g !== null ? (g = g.index, g < s ? (m.flags |= 2, s) : g) : (m.flags |= 134217730, s)) : (m.flags |= 1048576, s);
    }
    function i(m) {
      return l && m.alternate === null && (m.flags |= 134217730), m;
    }
    function c(m, s, g, E) {
      return s === null || s.tag !== 6 ? (s = Tc(g, m.mode, E), s.return = m, s) : (s = u(s, g), s.return = m, s);
    }
    function f(m, s, g, E) {
      var x = g.type;
      return x === Zl ? (m = b(
        m,
        s,
        g.props.children,
        E,
        g.key
      ), De(m, g), m) : s !== null && (s.elementType === x || typeof x == "object" && x !== null && x.$$typeof === $ && fa(x) === s.type) ? (s = u(s, g.props), De(s, g), s.return = m, s) : (s = Dn(
        g.type,
        g.key,
        g.props,
        null,
        m.mode,
        E
      ), De(s, g), s.return = m, s);
    }
    function v(m, s, g, E) {
      return s === null || s.tag !== 4 || s.stateNode.containerInfo !== g.containerInfo || s.stateNode.implementation !== g.implementation ? (s = Ec(g, m.mode, E), s.return = m, s) : (s = u(s, g.children || []), s.return = m, s);
    }
    function b(m, s, g, E, x) {
      return s === null || s.tag !== 7 ? (s = ta(
        g,
        m.mode,
        E,
        x
      ), s.return = m, s) : (s = u(s, g), s.return = m, s);
    }
    function z(m, s, g) {
      if (typeof s == "string" && s !== "" || typeof s == "number" || typeof s == "bigint")
        return s = Tc(
          "" + s,
          m.mode,
          g
        ), s.return = m, s;
      if (typeof s == "object" && s !== null) {
        switch (s.$$typeof) {
          case _l:
            return g = Dn(
              s.type,
              s.key,
              s.props,
              null,
              m.mode,
              g
            ), De(g, s), g.return = m, g;
          case Ql:
            return s = Ec(
              s,
              m.mode,
              g
            ), s.return = m, s;
          case $:
            return s = fa(s), z(m, s, g);
        }
        if (rl(s) || G(s))
          return s = ta(
            s,
            m.mode,
            g,
            null
          ), s.return = m, s;
        if (typeof s.then == "function")
          return z(m, Gn(s), g);
        if (s.$$typeof === Hl)
          return z(
            m,
            Hn(m, s),
            g
          );
        Xn(m, s);
      }
      return null;
    }
    function d(m, s, g, E) {
      var x = s !== null ? s.key : null;
      if (typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint")
        return x !== null ? null : c(m, s, "" + g, E);
      if (typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case _l:
            return g.key === x ? f(m, s, g, E) : null;
          case Ql:
            return g.key === x ? v(m, s, g, E) : null;
          case $:
            return g = fa(g), d(m, s, g, E);
        }
        if (rl(g) || G(g))
          return x !== null ? null : b(m, s, g, E, null);
        if (typeof g.then == "function")
          return d(
            m,
            s,
            Gn(g),
            E
          );
        if (g.$$typeof === Hl)
          return d(
            m,
            s,
            Hn(m, g),
            E
          );
        Xn(m, g);
      }
      return null;
    }
    function S(m, s, g, E, x) {
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return m = m.get(g) || null, c(s, m, "" + E, x);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case _l:
            return m = m.get(
              E.key === null ? g : E.key
            ) || null, f(s, m, E, x);
          case Ql:
            return m = m.get(
              E.key === null ? g : E.key
            ) || null, v(s, m, E, x);
          case $:
            return E = fa(E), S(
              m,
              s,
              g,
              E,
              x
            );
        }
        if (rl(E) || G(E))
          return m = m.get(g) || null, b(s, m, E, x, null);
        if (typeof E.then == "function")
          return S(
            m,
            s,
            g,
            Gn(E),
            x
          );
        if (E.$$typeof === Hl)
          return S(
            m,
            s,
            g,
            Hn(s, E),
            x
          );
        Xn(s, E);
      }
      return null;
    }
    function p(m, s, g, E) {
      for (var x = null, il = null, Y = s, Z = s = 0, Gl = null; Y !== null && Z < g.length; Z++) {
        Y.index > Z ? (Gl = Y, Y = null) : Gl = Y.sibling;
        var cl = d(
          m,
          Y,
          g[Z],
          E
        );
        if (cl === null) {
          Y === null && (Y = Gl);
          break;
        }
        l && Y && cl.alternate === null && t(m, Y), s = n(cl, s, Z), il === null ? x = cl : il.sibling = cl, il = cl, Y = Gl;
      }
      if (Z === g.length)
        return e(m, Y), el && re(m, Z), x;
      if (Y === null) {
        for (; Z < g.length; Z++)
          Y = z(m, g[Z], E), Y !== null && (s = n(
            Y,
            s,
            Z
          ), il === null ? x = Y : il.sibling = Y, il = Y);
        return el && re(m, Z), x;
      }
      for (Y = a(Y); Z < g.length; Z++)
        Gl = S(
          Y,
          m,
          Z,
          g[Z],
          E
        ), Gl !== null && (l && (cl = Gl.alternate, cl !== null && Y.delete(cl.key === null ? Z : cl.key)), s = n(
          Gl,
          s,
          Z
        ), il === null ? x = Gl : il.sibling = Gl, il = Gl);
      return l && Y.forEach(function(Fe) {
        return t(m, Fe);
      }), el && re(m, Z), x;
    }
    function j(m, s, g, E) {
      if (g == null) throw Error(o(151));
      for (var x = null, il = null, Y = s, Z = s = 0, Gl = null, cl = g.next(); Y !== null && !cl.done; Z++, cl = g.next()) {
        Y.index > Z ? (Gl = Y, Y = null) : Gl = Y.sibling;
        var Fe = d(m, Y, cl.value, E);
        if (Fe === null) {
          Y === null && (Y = Gl);
          break;
        }
        l && Y && Fe.alternate === null && t(m, Y), s = n(Fe, s, Z), il === null ? x = Fe : il.sibling = Fe, il = Fe, Y = Gl;
      }
      if (cl.done)
        return e(m, Y), el && re(m, Z), x;
      if (Y === null) {
        for (; !cl.done; Z++, cl = g.next())
          cl = z(m, cl.value, E), cl !== null && (s = n(cl, s, Z), il === null ? x = cl : il.sibling = cl, il = cl);
        return el && re(m, Z), x;
      }
      for (Y = a(Y); !cl.done; Z++, cl = g.next())
        cl = S(Y, m, Z, cl.value, E), cl !== null && (l && (Gl = cl.alternate, Gl !== null && Y.delete(
          Gl.key === null ? Z : Gl.key
        )), s = n(cl, s, Z), il === null ? x = cl : il.sibling = cl, il = cl);
      return l && Y.forEach(function(fy) {
        return t(m, fy);
      }), el && re(m, Z), x;
    }
    function P(m, s, g, E) {
      if (typeof g == "object" && g !== null && g.type === Zl && g.key === null && g.props.ref === void 0 && (g = g.props.children), typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case _l:
            l: {
              for (var x = g.key; s !== null; ) {
                if (s.key === x) {
                  if (x = g.type, x === Zl) {
                    if (s.tag === 7) {
                      e(
                        m,
                        s.sibling
                      ), E = u(
                        s,
                        g.props.children
                      ), De(E, g), E.return = m, m = E;
                      break l;
                    }
                  } else if (s.elementType === x || typeof x == "object" && x !== null && x.$$typeof === $ && fa(x) === s.type) {
                    e(
                      m,
                      s.sibling
                    ), E = u(s, g.props), De(E, g), E.return = m, m = E;
                    break l;
                  }
                  e(m, s);
                  break;
                } else t(m, s);
                s = s.sibling;
              }
              g.type === Zl ? (E = ta(
                g.props.children,
                m.mode,
                E,
                g.key
              ), De(E, g), E.return = m, m = E) : (E = Dn(
                g.type,
                g.key,
                g.props,
                null,
                m.mode,
                E
              ), De(E, g), E.return = m, m = E);
            }
            return i(m);
          case Ql:
            l: {
              for (x = g.key; s !== null; ) {
                if (s.key === x)
                  if (s.tag === 4 && s.stateNode.containerInfo === g.containerInfo && s.stateNode.implementation === g.implementation) {
                    e(
                      m,
                      s.sibling
                    ), E = u(s, g.children || []), E.return = m, m = E;
                    break l;
                  } else {
                    e(m, s);
                    break;
                  }
                else t(m, s);
                s = s.sibling;
              }
              E = Ec(g, m.mode, E), E.return = m, m = E;
            }
            return i(m);
          case $:
            return g = fa(g), P(
              m,
              s,
              g,
              E
            );
        }
        if (rl(g))
          return p(
            m,
            s,
            g,
            E
          );
        if (G(g)) {
          if (x = G(g), typeof x != "function") throw Error(o(150));
          return g = x.call(g), j(
            m,
            s,
            g,
            E
          );
        }
        if (typeof g.then == "function")
          return P(
            m,
            s,
            Gn(g),
            E
          );
        if (g.$$typeof === Hl)
          return P(
            m,
            s,
            Hn(m, g),
            E
          );
        Xn(m, g);
      }
      return typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint" ? (g = "" + g, s !== null && s.tag === 6 ? (e(m, s.sibling), E = u(s, g), E.return = m, m = E) : (e(m, s), E = Tc(g, m.mode, E), E.return = m, m = E), i(m)) : e(m, s);
    }
    return function(m, s, g, E) {
      try {
        Du = 0;
        var x = P(
          m,
          s,
          g,
          E
        );
        return Ba = null, x;
      } catch (Y) {
        if (Y === Ya || Y === Yn) throw Y;
        var il = st(29, Y, null, m.mode);
        return il.lanes = E, il.return = m, il;
      }
    };
  }
  var oa = $o(!0), ko = $o(!1), Me = !1;
  function xc(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Uc(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function xe(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function Ue(l, t, e) {
    var a = l.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (dl & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, t = Cn(l), Ro(l, null, e), t;
    }
    return pn(l, a, t, e), Cn(l);
  }
  function Mu(l, t, e) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (e & 4194048) !== 0)) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Ys(l, e);
    }
  }
  function jc(l, t) {
    var e = l.updateQueue, a = l.alternate;
    if (a !== null && (a = a.updateQueue, e === a)) {
      var u = null, n = null;
      if (e = e.firstBaseUpdate, e !== null) {
        do {
          var i = {
            lane: e.lane,
            tag: e.tag,
            payload: e.payload,
            callback: null,
            next: null
          };
          n === null ? u = n = i : n = n.next = i, e = e.next;
        } while (e !== null);
        n === null ? u = n = t : n = n.next = t;
      } else u = n = t;
      e = {
        baseState: a.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: n,
        shared: a.shared,
        callbacks: a.callbacks
      }, l.updateQueue = e;
      return;
    }
    l = e.lastBaseUpdate, l === null ? e.firstBaseUpdate = t : l.next = t, e.lastBaseUpdate = t;
  }
  var Rc = !1;
  function xu() {
    if (Rc) {
      var l = qa;
      if (l !== null) throw l;
    }
  }
  function Uu(l, t, e, a) {
    Rc = !1;
    var u = l.updateQueue;
    Me = !1;
    var n = u.firstBaseUpdate, i = u.lastBaseUpdate, c = u.shared.pending;
    if (c !== null) {
      u.shared.pending = null;
      var f = c, v = f.next;
      f.next = null, i === null ? n = v : i.next = v, i = f;
      var b = l.alternate;
      b !== null && (b = b.updateQueue, c = b.lastBaseUpdate, c !== i && (c === null ? b.firstBaseUpdate = v : c.next = v, b.lastBaseUpdate = f));
    }
    if (n !== null) {
      var z = u.baseState;
      i = 0, b = v = f = null, c = n;
      do {
        var d = c.lane & -536870913, S = d !== c.lane;
        if (S ? (nl & d) === d : (a & d) === d) {
          d !== 0 && d === ia && (Rc = !0), b !== null && (b = b.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          l: {
            var p = l, j = c;
            d = t;
            var P = e;
            switch (j.tag) {
              case 1:
                if (p = j.payload, typeof p == "function") {
                  z = p.call(P, z, d);
                  break l;
                }
                z = p;
                break l;
              case 3:
                p.flags = p.flags & -65537 | 128;
              case 0:
                if (p = j.payload, d = typeof p == "function" ? p.call(P, z, d) : p, d == null) break l;
                z = W({}, z, d);
                break l;
              case 2:
                Me = !0;
            }
          }
          d = c.callback, d !== null && (l.flags |= 64, S && (l.flags |= 8192), S = u.callbacks, S === null ? u.callbacks = [d] : S.push(d));
        } else
          S = {
            lane: d,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, b === null ? (v = b = S, f = z) : b = b.next = S, i |= d;
        if (c = c.next, c === null) {
          if (c = u.shared.pending, c === null)
            break;
          S = c, c = S.next, S.next = null, u.lastBaseUpdate = S, u.shared.pending = null;
        }
      } while (!0);
      b === null && (f = z), u.baseState = f, u.firstBaseUpdate = v, u.lastBaseUpdate = b, n === null && (u.shared.lanes = 0), Ge |= i, l.lanes = i, l.memoizedState = z;
    }
  }
  function Io(l, t) {
    if (typeof l != "function")
      throw Error(o(191, l));
    l.call(t);
  }
  function Po(l, t) {
    var e = l.callbacks;
    if (e !== null)
      for (l.callbacks = null, l = 0; l < e.length; l++)
        Io(e[l], t);
  }
  var je = Lt(null), Qn = Lt(0);
  function lr(l, t) {
    l = Se, Tl(Qn, l), Tl(je, t), Se = l | t.baseLanes;
  }
  function Hc() {
    Tl(Qn, Se), Tl(je, je.current);
  }
  function qc() {
    Se = Qn.current, Jl(je), Jl(Qn);
  }
  var $l = Lt(null), tt = null;
  function Re(l) {
    var t = l.alternate;
    Tl(kl, kl.current & 1), Tl($l, l), tt === null && (t === null || je.current !== null || t.memoizedState !== null) && (tt = l);
  }
  function Yc(l) {
    Tl(kl, kl.current), Tl($l, l), tt === null && (tt = l);
  }
  function tr(l) {
    l.tag === 22 ? (Tl(kl, kl.current), Tl($l, l), tt === null && (tt = l)) : He();
  }
  function He() {
    Tl(kl, kl.current), Tl($l, $l.current);
  }
  function Et(l) {
    Jl($l), tt === l && (tt = null), Jl(kl);
  }
  var kl = Lt(0);
  function ju(l, t) {
    Tl($l, $l.current), Tl(kl, t);
  }
  function Bc(l) {
    Jl(kl), Jl($l), tt === l && (tt = null);
  }
  function Zn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || cs(e) || fs(e)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === l) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === l) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var ve = 0, I = null, Sl = null, Yl = null, Vn = !1, Ga = !1, ra = !1, Ln = 0, Ru = 0, Xa = null, Dv = 0;
  function Dl() {
    throw Error(o(321));
  }
  function Gc(l, t) {
    if (t === null) return !1;
    for (var e = 0; e < t.length && e < l.length; e++)
      if (!Tt(l[e], t[e])) return !1;
    return !0;
  }
  function Xc(l, t, e, a, u, n) {
    return ve = n, I = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, H.H = l === null || l.memoizedState === null ? Br : Gr, ra = !1, n = e(a, u), ra = !1, Ga && (n = ar(
      t,
      e,
      a,
      u
    )), er(l), n;
  }
  function er(l) {
    H.H = kn;
    var t = Sl !== null && Sl.next !== null;
    if (ve = 0, Yl = Sl = I = null, Vn = !1, Ru = 0, Xa = null, t) throw Error(o(300));
    l === null || Bl || (l = l.dependencies, l !== null && Rn(l) && (Bl = !0));
  }
  function ar(l, t, e, a) {
    I = l;
    var u = 0;
    do {
      if (Ga && (Xa = null), Ru = 0, Ga = !1, 25 <= u) throw Error(o(301));
      if (u += 1, Yl = Sl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      H.H = Yv, n = t(e, a);
    } while (Ga);
    return n;
  }
  function Mv() {
    var l = H.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? Hu(t) : t, l = l.useState()[0], (Sl !== null ? Sl.memoizedState : null) !== l && (I.flags |= 1024), t;
  }
  function Qc() {
    var l = Ln !== 0;
    return Ln = 0, l;
  }
  function Zc(l, t, e) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~e;
  }
  function Vc(l) {
    if (Vn) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      Vn = !1;
    }
    ve = 0, Yl = Sl = I = null, Ga = !1, Ru = Ln = 0, Xa = null;
  }
  function nt() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Yl === null ? I.memoizedState = Yl = l : Yl = Yl.next = l, Yl;
  }
  function jl() {
    if (Sl === null) {
      var l = I.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = Sl.next;
    var t = Yl === null ? I.memoizedState : Yl.next;
    if (t !== null)
      Yl = t, Sl = l;
    else {
      if (l === null)
        throw I.alternate === null ? Error(o(467)) : Error(o(310));
      Sl = l, l = {
        memoizedState: Sl.memoizedState,
        baseState: Sl.baseState,
        baseQueue: Sl.baseQueue,
        queue: Sl.queue,
        next: null
      }, Yl === null ? I.memoizedState = Yl = l : Yl = Yl.next = l;
    }
    return Yl;
  }
  function Kn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Hu(l) {
    var t = Ru;
    return Ru += 1, Xa === null && (Xa = []), l = Jo(Xa, l, t), t = I, (Yl === null ? t.memoizedState : Yl.next) === null && (t = t.alternate, H.H = t === null || t.memoizedState === null ? Br : Gr), l;
  }
  function wn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Hu(l);
      if (l.$$typeof === O) return;
      if (l.$$typeof === Hl) return Wl(l);
    }
    throw Error(o(438, String(l)));
  }
  function Lc(l) {
    var t = null, e = I.updateQueue;
    if (e !== null && (t = e.memoCache), t == null) {
      var a = I.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), e === null && (e = Kn(), I.updateQueue = e), e.memoCache = t, e = t.data[t.index], e === void 0)
      for (e = t.data[t.index] = Array(l), a = 0; a < l; a++)
        e[a] = ae;
    return t.index++, e;
  }
  function he(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function Jn(l) {
    var t = jl();
    return Kc(t, Sl, l);
  }
  function Kc(l, t, e) {
    var a = l.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = e;
    var u = l.baseQueue, n = a.pending;
    if (n !== null) {
      if (u !== null) {
        var i = u.next;
        u.next = n.next, n.next = i;
      }
      t.baseQueue = u = n, a.pending = null;
    }
    if (n = l.baseState, u === null) l.memoizedState = n;
    else {
      t = u.next;
      var c = i = null, f = null, v = t, b = !1;
      do {
        var z = v.lane & -536870913;
        if (z !== v.lane ? (nl & z) === z : (ve & z) === z) {
          var d = v.revertLane;
          if (d === 0)
            f !== null && (f = f.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: v.action,
              hasEagerState: v.hasEagerState,
              eagerState: v.eagerState,
              next: null
            }), z === ia && (b = !0);
          else if ((ve & d) === d) {
            v = v.next, d === ia && (b = !0);
            continue;
          } else
            z = {
              lane: 0,
              revertLane: v.revertLane,
              gesture: null,
              action: v.action,
              hasEagerState: v.hasEagerState,
              eagerState: v.eagerState,
              next: null
            }, f === null ? (c = f = z, i = n) : f = f.next = z, I.lanes |= d, Ge |= d;
          z = v.action, ra && e(n, z), n = v.hasEagerState ? v.eagerState : e(n, z);
        } else
          d = {
            lane: z,
            revertLane: v.revertLane,
            gesture: v.gesture,
            action: v.action,
            hasEagerState: v.hasEagerState,
            eagerState: v.eagerState,
            next: null
          }, f === null ? (c = f = d, i = n) : f = f.next = d, I.lanes |= z, Ge |= z;
        v = v.next;
      } while (v !== null && v !== t);
      if (f === null ? i = n : f.next = c, !Tt(n, l.memoizedState) && (Bl = !0, b && (e = qa, e !== null)))
        throw e;
      l.memoizedState = n, l.baseState = i, l.baseQueue = f, a.lastRenderedState = n;
    }
    return u === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function wc(l) {
    var t = jl(), e = t.queue;
    if (e === null) throw Error(o(311));
    e.lastRenderedReducer = l;
    var a = e.dispatch, u = e.pending, n = t.memoizedState;
    if (u !== null) {
      e.pending = null;
      var i = u = u.next;
      do
        n = l(n, i.action), i = i.next;
      while (i !== u);
      Tt(n, t.memoizedState) || (Bl = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), e.lastRenderedState = n;
    }
    return [n, a];
  }
  function ur(l, t, e) {
    var a = I, u = jl(), n = el;
    if (n) {
      if (e === void 0) throw Error(o(407));
      e = e();
    } else e = t();
    var i = !Tt(
      (Sl || u).memoizedState,
      e
    );
    if (i && (u.memoizedState = e, Bl = !0), u = u.queue, Wc(cr.bind(null, a, u, l), [
      l
    ]), l = u.getSnapshot !== t || i || Yl !== null && (Yl.memoizedState.tag & 1) !== 0, Qa(
      l ? 9 : 8,
      { destroy: void 0 },
      ir.bind(null, a, u, e, t),
      null
    ), l) {
      if (a.flags |= 2048, bl === null) throw Error(o(349));
      n || (ve & 127) !== 0 || nr(a, t, e);
    }
    return e;
  }
  function nr(l, t, e) {
    l.flags |= 16384, l = { getSnapshot: t, value: e }, t = I.updateQueue, t === null ? (t = Kn(), I.updateQueue = t, t.stores = [l]) : (e = t.stores, e === null ? t.stores = [l] : e.push(l));
  }
  function ir(l, t, e, a) {
    t.value = e, t.getSnapshot = a, fr(t) && sr(l);
  }
  function cr(l, t, e) {
    return e(function() {
      fr(t) && sr(l);
    });
  }
  function fr(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var e = t();
      return !Tt(l, e);
    } catch {
      return !0;
    }
  }
  function sr(l) {
    var t = la(l, 2);
    t !== null && mt(t, l, 2);
  }
  function Jc(l) {
    var t = nt();
    if (typeof l == "function") {
      var e = l;
      if (l = e(), ra) {
        ze(!0);
        try {
          e();
        } finally {
          ze(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = l, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: he,
      lastRenderedState: l
    }, t;
  }
  function or(l, t, e, a) {
    return l.baseState = e, Kc(
      l,
      Sl,
      typeof a == "function" ? a : he
    );
  }
  function xv(l, t, e, a, u) {
    if ($n(l)) throw Error(o(485));
    if (l = t.action, l !== null) {
      var n = {
        payload: u,
        action: l,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(i) {
          n.listeners.push(i);
        }
      };
      H.T !== null ? e(!0) : n.isTransition = !1, a(n), e = t.pending, e === null ? (n.next = t.pending = n, rr(t, n)) : (n.next = e.next, t.pending = e.next = n);
    }
  }
  function rr(l, t) {
    var e = t.action, a = t.payload, u = l.state;
    if (t.isTransition) {
      var n = H.T, i = {};
      i.types = n !== null ? n.types : null, H.T = i;
      try {
        var c = e(u, a), f = H.S;
        f !== null && f(i, c), dr(l, t, c);
      } catch (v) {
        Fc(l, t, v);
      } finally {
        n !== null && i.types !== null && (n.types = i.types), H.T = n;
      }
    } else
      try {
        n = e(u, a), dr(l, t, n);
      } catch (v) {
        Fc(l, t, v);
      }
  }
  function dr(l, t, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(a) {
        mr(l, t, a);
      },
      function(a) {
        return Fc(l, t, a);
      }
    ) : mr(l, t, e);
  }
  function mr(l, t, e) {
    t.status = "fulfilled", t.value = e, vr(t), l.state = e, t = l.pending, t !== null && (e = t.next, e === t ? l.pending = null : (e = e.next, t.next = e, rr(l, e)));
  }
  function Fc(l, t, e) {
    var a = l.pending;
    if (l.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = e, vr(t), t = t.next;
      while (t !== a);
    }
    l.action = null;
  }
  function vr(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function hr(l, t) {
    return t;
  }
  function yr(l, t) {
    if (el) {
      var e = bl.formState;
      if (e !== null) {
        l: {
          var a = I;
          if (el) {
            if (El) {
              t: {
                for (var u = El, n = Rt; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break t;
                  }
                  if (u = qt(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                n = u.data, u = n === "F!" || n === "F" ? u : null;
              }
              if (u) {
                El = qt(
                  u.nextSibling
                ), a = u.data === "F!";
                break l;
              }
            }
            pe(a);
          }
          a = !1;
        }
        a && (t = e[0]);
      }
    }
    return e = nt(), e.memoizedState = e.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: hr,
      lastRenderedState: t
    }, e.queue = a, e = Hr.bind(
      null,
      I,
      a
    ), a.dispatch = e, a = Jc(!1), n = lf.bind(
      null,
      I,
      !1,
      a.queue
    ), a = nt(), u = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = u, e = xv.bind(
      null,
      I,
      u,
      n,
      e
    ), u.dispatch = e, a.memoizedState = l, [t, e, !1];
  }
  function gr(l) {
    var t = jl();
    return Sr(t, Sl, l);
  }
  function Sr(l, t, e) {
    if (t = Kc(
      l,
      t,
      hr
    )[0], l = Jn(he)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Hu(t);
      } catch (i) {
        throw i === Ya ? Yn : i;
      }
    else a = t;
    t = jl();
    var u = t.queue, n = u.dispatch;
    return e !== t.memoizedState && (I.flags |= 2048, Qa(
      9,
      { destroy: void 0 },
      Uv.bind(null, u, e),
      null
    )), [a, n, l];
  }
  function Uv(l, t) {
    l.action = t;
  }
  function br(l) {
    var t = jl(), e = Sl;
    if (e !== null)
      return Sr(t, e, l);
    jl(), t = t.memoizedState, e = jl();
    var a = e.queue.dispatch;
    return e.memoizedState = l, [t, a, !1];
  }
  function Qa(l, t, e, a) {
    return l = { tag: l, create: e, deps: a, inst: t, next: null }, t = I.updateQueue, t === null && (t = Kn(), I.updateQueue = t), e = t.lastEffect, e === null ? t.lastEffect = l.next = l : (a = e.next, e.next = l, l.next = a, t.lastEffect = l), l;
  }
  function Tr() {
    return jl().memoizedState;
  }
  function Fn(l, t, e, a) {
    var u = nt();
    I.flags |= l, u.memoizedState = Qa(
      1 | t,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function Wn(l, t, e, a) {
    var u = jl();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    Sl !== null && a !== null && Gc(a, Sl.memoizedState.deps) ? u.memoizedState = Qa(t, n, e, a) : (I.flags |= l, u.memoizedState = Qa(
      1 | t,
      n,
      e,
      a
    ));
  }
  function Er(l, t) {
    Fn(8390656, 8, l, t);
  }
  function Wc(l, t) {
    Wn(2048, 8, l, t);
  }
  function jv(l) {
    I.flags |= 4;
    var t = I.updateQueue;
    if (t === null)
      t = Kn(), I.updateQueue = t, t.events = [l];
    else {
      var e = t.events;
      e === null ? t.events = [l] : e.push(l);
    }
  }
  function zr(l) {
    var t = jl().memoizedState;
    return jv({ ref: t, nextImpl: l }), function() {
      if ((dl & 2) !== 0) throw Error(o(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function _r(l, t) {
    return Wn(4, 2, l, t);
  }
  function Nr(l, t) {
    return Wn(4, 4, l, t);
  }
  function Or(l, t) {
    if (typeof t == "function") {
      l = l();
      var e = t(l);
      return function() {
        typeof e == "function" ? e() : t(null);
      };
    }
    if (t != null)
      return l = l(), t.current = l, function() {
        t.current = null;
      };
  }
  function Ar(l, t, e) {
    e = e != null ? e.concat([l]) : null, Wn(4, 4, Or.bind(null, t, l), e);
  }
  function $c() {
  }
  function pr(l, t) {
    var e = jl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    return t !== null && Gc(t, a[1]) ? a[0] : (e.memoizedState = [l, t], l);
  }
  function Cr(l, t) {
    var e = jl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    if (t !== null && Gc(t, a[1]))
      return a[0];
    if (a = l(), ra) {
      ze(!0);
      try {
        l();
      } finally {
        ze(!1);
      }
    }
    return e.memoizedState = [a, t], a;
  }
  function kc(l, t, e) {
    return e === void 0 || (ve & 1073741824) !== 0 && (nl & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = e, l = Bd(), I.lanes |= l, Ge |= l, e);
  }
  function Dr(l, t, e, a) {
    return Tt(e, t) ? e : je.current !== null ? (l = kc(l, e, a), Tt(l, t) || (Bl = !0), l) : (ve & 106) === 0 || (ve & 1073741824) !== 0 && (nl & 261930) === 0 ? (Bl = !0, l.memoizedState = e) : (l = Bd(), I.lanes |= l, Ge |= l, t);
  }
  function Mr(l, t, e, a, u) {
    var n = w.p;
    w.p = n !== 0 && 8 > n ? n : 8;
    var i = H.T, c = {};
    c.types = i !== null ? i.types : null, H.T = c, lf(l, !1, t, e);
    try {
      var f = u(), v = H.S;
      if (v !== null && v(c, f), f !== null && typeof f == "object" && typeof f.then == "function") {
        var b = Cv(
          f,
          a
        );
        qu(
          l,
          t,
          b,
          Ot(l)
        );
      } else
        qu(
          l,
          t,
          a,
          Ot(l)
        );
    } catch (z) {
      qu(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: z },
        Ot()
      );
    } finally {
      w.p = n, i !== null && c.types !== null && (i.types = c.types), H.T = i;
    }
  }
  function Rv() {
  }
  function Ic(l, t, e, a) {
    if (l.tag !== 5) throw Error(o(476));
    var u = xr(l).queue;
    Mr(
      l,
      u,
      t,
      ue,
      e === null ? Rv : function() {
        return Ur(l), e(a);
      }
    );
  }
  function xr(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ue,
      baseState: ue,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: he,
        lastRenderedState: ue
      },
      next: null
    };
    var e = {};
    return t.next = {
      memoizedState: e,
      baseState: e,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: he,
        lastRenderedState: e
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function Ur(l) {
    var t = xr(l);
    t.next === null && (t = l.alternate.memoizedState), qu(
      l,
      t.next.queue,
      {},
      Ot()
    );
  }
  function Pc() {
    return Wl(iu);
  }
  function jr() {
    return jl().memoizedState;
  }
  function Rr() {
    return jl().memoizedState;
  }
  function Hv(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var e = Ot();
          l = xe(e);
          var a = Ue(t, l, e);
          a !== null && (mt(a, t, e), Mu(a, t, e)), t = { cache: pc() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function qv(l, t, e) {
    var a = Ot();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, $n(l) ? qr(t, e) : (e = Sc(l, t, e, a), e !== null && (mt(e, l, a), Yr(e, t, a)));
  }
  function Hr(l, t, e) {
    var a = Ot();
    qu(l, t, e, a);
  }
  function qu(l, t, e, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if ($n(l)) qr(t, u);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var i = t.lastRenderedState, c = n(i, e);
          if (u.hasEagerState = !0, u.eagerState = c, Tt(c, i))
            return pn(l, t, u, 0), bl === null && An(), !1;
        } catch {
        }
      if (e = Sc(l, t, u, a), e !== null)
        return mt(e, l, a), Yr(e, t, a), !0;
    }
    return !1;
  }
  function lf(l, t, e, a) {
    if (a = {
      lane: 2,
      revertLane: Kf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, $n(l)) {
      if (t) throw Error(o(479));
    } else
      t = Sc(
        l,
        e,
        a,
        2
      ), t !== null && mt(t, l, 2);
  }
  function $n(l) {
    var t = l.alternate;
    return l === I || t !== null && t === I;
  }
  function qr(l, t) {
    Ga = Vn = !0;
    var e = l.pending;
    e === null ? t.next = t : (t.next = e.next, e.next = t), l.pending = t;
  }
  function Yr(l, t, e) {
    if ((e & 4194048) !== 0) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Ys(l, e);
    }
  }
  var kn = {
    readContext: Wl,
    use: wn,
    useCallback: Dl,
    useContext: Dl,
    useEffect: Dl,
    useImperativeHandle: Dl,
    useLayoutEffect: Dl,
    useInsertionEffect: Dl,
    useMemo: Dl,
    useReducer: Dl,
    useRef: Dl,
    useState: Dl,
    useDebugValue: Dl,
    useDeferredValue: Dl,
    useTransition: Dl,
    useSyncExternalStore: Dl,
    useId: Dl,
    useHostTransitionStatus: Dl,
    useFormState: Dl,
    useActionState: Dl,
    useOptimistic: Dl,
    useMemoCache: Dl,
    useCacheRefresh: Dl,
    useEffectEvent: Dl
  }, Br = {
    readContext: Wl,
    use: wn,
    useCallback: function(l, t) {
      return nt().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: Wl,
    useEffect: Er,
    useImperativeHandle: function(l, t, e) {
      e = e != null ? e.concat([l]) : null, Fn(
        4194308,
        4,
        Or.bind(null, t, l),
        e
      );
    },
    useLayoutEffect: function(l, t) {
      return Fn(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      Fn(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var e = nt();
      t = t === void 0 ? null : t;
      var a = l();
      if (ra) {
        ze(!0);
        try {
          l();
        } finally {
          ze(!1);
        }
      }
      return e.memoizedState = [a, t], a;
    },
    useReducer: function(l, t, e) {
      var a = nt();
      if (e !== void 0) {
        var u = e(t);
        if (ra) {
          ze(!0);
          try {
            e(t);
          } finally {
            ze(!1);
          }
        }
      } else u = t;
      return a.memoizedState = a.baseState = u, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: u
      }, a.queue = l, l = l.dispatch = qv.bind(
        null,
        I,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = nt();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = Jc(l);
      var t = l.queue, e = Hr.bind(null, I, t);
      return t.dispatch = e, [l.memoizedState, e];
    },
    useDebugValue: $c,
    useDeferredValue: function(l, t) {
      var e = nt();
      return kc(e, l, t);
    },
    useTransition: function() {
      var l = Jc(!1);
      return l = Mr.bind(
        null,
        I,
        l.queue,
        !0,
        !1
      ), nt().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, e) {
      var a = I, u = nt();
      if (el) {
        if (e === void 0)
          throw Error(o(407));
        e = e();
      } else {
        if (e = t(), bl === null)
          throw Error(o(349));
        (nl & 127) !== 0 || nr(a, t, e);
      }
      u.memoizedState = e;
      var n = { value: e, getSnapshot: t };
      return u.queue = n, Er(cr.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, Qa(
        9,
        { destroy: void 0 },
        ir.bind(
          null,
          a,
          n,
          e,
          t
        ),
        null
      ), e;
    },
    useId: function() {
      var l = nt(), t = bl.identifierPrefix;
      if (el) {
        var e = Ft, a = Jt;
        e = (a & ~(1 << 32 - St(a) - 1)).toString(32) + e, t = "_" + t + "R_" + e, e = Ln++, 0 < e && (t += "H" + e.toString(32)), t += "_";
      } else
        e = Dv++, t = "_" + t + "r_" + e.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: Pc,
    useFormState: yr,
    useActionState: yr,
    useOptimistic: function(l) {
      var t = nt();
      t.memoizedState = t.baseState = l;
      var e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = e, t = lf.bind(
        null,
        I,
        !0,
        e
      ), e.dispatch = t, [l, t];
    },
    useMemoCache: Lc,
    useCacheRefresh: function() {
      return nt().memoizedState = Hv.bind(
        null,
        I
      );
    },
    useEffectEvent: function(l) {
      var t = nt(), e = { impl: l };
      return t.memoizedState = e, function() {
        if ((dl & 2) !== 0)
          throw Error(o(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, Gr = {
    readContext: Wl,
    use: wn,
    useCallback: pr,
    useContext: Wl,
    useEffect: Wc,
    useImperativeHandle: Ar,
    useInsertionEffect: _r,
    useLayoutEffect: Nr,
    useMemo: Cr,
    useReducer: Jn,
    useRef: Tr,
    useState: function() {
      return Jn(he);
    },
    useDebugValue: $c,
    useDeferredValue: function(l, t) {
      var e = jl();
      return Dr(
        e,
        Sl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Jn(he)[0], t = jl().memoizedState;
      return [
        typeof l == "boolean" ? l : Hu(l),
        t
      ];
    },
    useSyncExternalStore: ur,
    useId: jr,
    useHostTransitionStatus: Pc,
    useFormState: gr,
    useActionState: gr,
    useOptimistic: function(l, t) {
      var e = jl();
      return or(e, Sl, l, t);
    },
    useMemoCache: Lc,
    useCacheRefresh: Rr,
    useEffectEvent: zr
  }, Yv = {
    readContext: Wl,
    use: wn,
    useCallback: pr,
    useContext: Wl,
    useEffect: Wc,
    useImperativeHandle: Ar,
    useInsertionEffect: _r,
    useLayoutEffect: Nr,
    useMemo: Cr,
    useReducer: wc,
    useRef: Tr,
    useState: function() {
      return wc(he);
    },
    useDebugValue: $c,
    useDeferredValue: function(l, t) {
      var e = jl();
      return Sl === null ? kc(e, l, t) : Dr(
        e,
        Sl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = wc(he)[0], t = jl().memoizedState;
      return [
        typeof l == "boolean" ? l : Hu(l),
        t
      ];
    },
    useSyncExternalStore: ur,
    useId: jr,
    useHostTransitionStatus: Pc,
    useFormState: br,
    useActionState: br,
    useOptimistic: function(l, t) {
      var e = jl();
      return Sl !== null ? or(e, Sl, l, t) : (e.baseState = l, [l, e.queue.dispatch]);
    },
    useMemoCache: Lc,
    useCacheRefresh: Rr,
    useEffectEvent: zr
  };
  function tf(l, t, e, a) {
    t = l.memoizedState, e = e(a, t), e = e == null ? t : W({}, t, e), l.memoizedState = e, l.lanes === 0 && (l.updateQueue.baseState = e);
  }
  var ef = {
    enqueueSetState: function(l, t, e) {
      l = l._reactInternals;
      var a = Ot(), u = xe(a);
      u.payload = t, e != null && (u.callback = e), t = Ue(l, u, a), t !== null && (mt(t, l, a), Mu(t, l, a));
    },
    enqueueReplaceState: function(l, t, e) {
      l = l._reactInternals;
      var a = Ot(), u = xe(a);
      u.tag = 1, u.payload = t, e != null && (u.callback = e), t = Ue(l, u, a), t !== null && (mt(t, l, a), Mu(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var e = Ot(), a = xe(e);
      a.tag = 2, t != null && (a.callback = t), t = Ue(l, a, e), t !== null && (mt(t, l, e), Mu(t, l, e));
    }
  };
  function Xr(l, t, e, a, u, n, i) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, i) : t.prototype && t.prototype.isPureReactComponent ? !zu(e, a) || !zu(u, n) : !0;
  }
  function Qr(l, t, e, a) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(e, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(e, a), t.state !== l && ef.enqueueReplaceState(t, t.state, null);
  }
  function da(l, t) {
    var e = t;
    if ("ref" in t) {
      e = {};
      for (var a in t)
        a !== "ref" && (e[a] = t[a]);
    }
    if (l = l.defaultProps) {
      e === t && (e = W({}, e));
      for (var u in l)
        e[u] === void 0 && (e[u] = l[u]);
    }
    return e;
  }
  function Zr(l) {
    On(l);
  }
  function Vr(l) {
    console.error(l);
  }
  function Lr(l) {
    On(l);
  }
  function In(l, t) {
    try {
      var e = l.onUncaughtError;
      e(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Kr(l, t, e) {
    try {
      var a = l.onCaughtError;
      a(e.value, {
        componentStack: e.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function af(l, t, e) {
    return e = xe(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      In(l, t);
    }, e;
  }
  function wr(l) {
    return l = xe(l), l.tag = 3, l;
  }
  function Jr(l, t, e, a) {
    var u = e.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = a.value;
      l.payload = function() {
        return u(n);
      }, l.callback = function() {
        Kr(t, e, a);
      };
    }
    var i = e.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (l.callback = function() {
      Kr(t, e, a), typeof u != "function" && (Xe === null ? Xe = /* @__PURE__ */ new Set([this]) : Xe.add(this));
      var c = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function Bv(l, t, e, a, u) {
    if (e.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = e.alternate, t !== null && ua(
        t,
        e,
        u,
        !0
      ), e = $l.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return tt === null ? bi() : e.alternate === null && Ml === 0 && (Ml = 3), e.flags &= -257, e.flags |= 65536, e.lanes = u, a === Bn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Zf(l, a, u)), !1;
          case 22:
            return e.flags |= 65536, a === Bn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = t) : (e = t.retryQueue, e === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), Zf(l, a, u)), !1;
        }
        throw Error(o(435, e.tag));
      }
      return Zf(l, a, u), bi(), !1;
    }
    if (el)
      return t = $l.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, a !== _c && (l = Error(o(422), { cause: a }), Ou(xt(l, e)))) : (a !== _c && (t = Error(o(423), {
        cause: a
      }), Ou(
        xt(t, e)
      )), l = l.current.alternate, l.flags |= 65536, u &= -u, l.lanes |= u, a = xt(a, e), u = af(
        l.stateNode,
        a,
        u
      ), jc(l, u), Ml !== 4 && (Ml = 2)), !1;
    var n = Error(o(520), { cause: a });
    if (n = xt(n, e), Lu === null ? Lu = [n] : Lu.push(n), Ml !== 4 && (Ml = 2), t === null) return !0;
    a = xt(a, e), e = t;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, l = u & -u, e.lanes |= l, l = af(e.stateNode, a, l), jc(e, l), !1;
        case 1:
          if (t = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Xe === null || !Xe.has(n))))
            return e.flags |= 65536, u &= -u, e.lanes |= u, u = wr(u), Jr(
              u,
              l,
              e,
              a
            ), jc(e, u), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var uf = Error(o(461)), Bl = !1;
  function Xl(l, t, e, a) {
    t.child = l === null ? ko(t, null, e, a) : oa(
      t,
      l.child,
      e,
      a
    );
  }
  function Fr(l, t, e, a, u) {
    e = e.render;
    var n = t.ref;
    if ("ref" in a) {
      var i = {};
      for (var c in a)
        c !== "ref" && (i[c] = a[c]);
    } else i = a;
    return na(t), a = Xc(
      l,
      t,
      e,
      i,
      n,
      u
    ), c = Qc(), l !== null && !Bl ? (Zc(l, t, u), ye(l, t, u)) : (el && c && xn(t), t.flags |= 1, Xl(l, t, a, u), t.child);
  }
  function Wr(l, t, e, a, u) {
    if (l === null) {
      var n = e.type;
      return typeof n == "function" && !bc(n) && n.defaultProps === void 0 && e.compare === null ? (t.tag = 15, t.type = n, $r(
        l,
        t,
        n,
        a,
        u
      )) : (l = Dn(
        e.type,
        null,
        a,
        t,
        t.mode,
        u
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !mf(l, u)) {
      var i = n.memoizedProps;
      if (e = e.compare, e = e !== null ? e : zu, e(i, a) && l.ref === t.ref)
        return ye(l, t, u);
    }
    return t.flags |= 1, l = oe(n, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function $r(l, t, e, a, u) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (zu(n, a) && l.ref === t.ref)
        if (Bl = !1, t.pendingProps = a = n, mf(l, u))
          (l.flags & 131072) !== 0 && (Bl = !0);
        else
          return t.lanes = l.lanes, ye(l, t, u);
    }
    return nf(
      l,
      t,
      e,
      a,
      u
    );
  }
  function kr(l, t, e, a) {
    var u = a.children, n = l !== null ? l.memoizedState : null;
    if (l === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | e : e, l !== null) {
          for (a = t.child = l.child, u = 0; a !== null; )
            u = u | a.lanes | a.childLanes, a = a.sibling;
          a = u & ~n;
        } else a = 0, t.child = null;
        return Ir(
          l,
          t,
          n,
          e,
          a
        );
      }
      if ((e & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && qn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? lr(t, n) : Hc(), tr(t);
      else
        return a = t.lanes = 536870912, Ir(
          l,
          t,
          n !== null ? n.baseLanes | e : e,
          e,
          a
        );
    } else
      n !== null ? (qn(t, n.cachePool), lr(t, n), He(), t.memoizedState = null) : (l !== null && qn(t, null), Hc(), He());
    return Xl(l, t, u, e), t.child;
  }
  function Yu(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Ir(l, t, e, a, u) {
    var n = Dc();
    return n = n === null ? null : { parent: ql._currentValue, pool: n }, t.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, l !== null && qn(t, null), Hc(), tr(t), l !== null && ua(l, t, a, !0), t.childLanes = u, null;
  }
  function Pn(l, t) {
    return t = li(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function Pr(l, t, e) {
    return oa(t, l.child, null, e), l = Pn(t, t.pendingProps), l.flags |= 2, Et(t), t.memoizedState = null, l;
  }
  function Gv(l, t, e) {
    var a = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (el) {
        if (a.mode === "hidden")
          return l = Pn(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Yu(null, l);
        if (Yc(t), (l = El) ? (l = Om(
          l,
          Rt
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Oe !== null ? { id: Jt, overflow: Ft } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = qo(l), e.return = t, t.child = e, Ll = t, El = null)) : l = null, l === null) throw pe(t);
        return t.lanes = 536870912, null;
      }
      return Pn(t, a);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var i = n.dehydrated;
      if (Yc(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = Pr(
            l,
            t,
            e
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(o(558));
      else if (Bl || ua(l, t, e, !1), u = (e & l.childLanes) !== 0, Bl || u) {
        if (je.current === null) {
          if (a = bl, a !== null && (i = Bs(a, e), i !== 0 && i !== n.retryLane))
            throw n.retryLane = i, la(l, i), mt(a, l, i), uf;
          bi();
        }
        t = Pr(
          l,
          t,
          e
        );
      } else
        l = n.treeContext, El = qt(i.nextSibling), Ll = t, el = !0, Ae = null, Rt = !1, l !== null && Go(t, l), t = Pn(t, a), t.flags |= 134221824;
      return t;
    }
    return l = oe(l.child, {
      mode: a.mode,
      children: a.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function Za(l, t) {
    var e = t.ref;
    if (e === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(o(284));
      (l === null || l.ref !== e) && (t.flags |= 4194816);
    }
  }
  function nf(l, t, e, a, u) {
    return na(t), e = Xc(
      l,
      t,
      e,
      a,
      void 0,
      u
    ), a = Qc(), l !== null && !Bl ? (Zc(l, t, u), ye(l, t, u)) : (el && a && xn(t), t.flags |= 1, Xl(l, t, e, u), t.child);
  }
  function ld(l, t, e, a, u, n) {
    return na(t), t.updateQueue = null, e = ar(
      t,
      a,
      e,
      u
    ), er(l), a = Qc(), l !== null && !Bl ? (Zc(l, t, n), ye(l, t, n)) : (el && a && xn(t), t.flags |= 1, Xl(l, t, e, n), t.child);
  }
  function td(l, t, e, a, u) {
    if (na(t), t.stateNode === null) {
      var n = Ua, i = e.contextType;
      typeof i == "object" && i !== null && (n = Wl(i)), n = new e(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = ef, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, xc(t), i = e.contextType, n.context = typeof i == "object" && i !== null ? Wl(i) : Ua, n.state = t.memoizedState, i = e.getDerivedStateFromProps, typeof i == "function" && (tf(
        t,
        e,
        i,
        a
      ), n.state = t.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && ef.enqueueReplaceState(n, n.state, null), Uu(t, a, n, u), xu(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var c = t.memoizedProps, f = da(e, c);
      n.props = f;
      var v = n.context, b = e.contextType;
      i = Ua, typeof b == "object" && b !== null && (i = Wl(b));
      var z = e.getDerivedStateFromProps;
      b = typeof z == "function" || typeof n.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, b || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c || v !== i) && Qr(
        t,
        n,
        a,
        i
      ), Me = !1;
      var d = t.memoizedState;
      n.state = d, Uu(t, a, n, u), xu(), v = t.memoizedState, c || d !== v || Me ? (typeof z == "function" && (tf(
        t,
        e,
        z,
        a
      ), v = t.memoizedState), (f = Me || Xr(
        t,
        e,
        f,
        a,
        d,
        v,
        i
      )) ? (b || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = v), n.props = a, n.state = v, n.context = i, a = f) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, Uc(l, t), i = t.memoizedProps, b = da(e, i), n.props = b, z = t.pendingProps, d = n.context, v = e.contextType, f = Ua, typeof v == "object" && v !== null && (f = Wl(v)), c = e.getDerivedStateFromProps, (v = typeof c == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== z || d !== f) && Qr(
        t,
        n,
        a,
        f
      ), Me = !1, d = t.memoizedState, n.state = d, Uu(t, a, n, u), xu();
      var S = t.memoizedState;
      i !== z || d !== S || Me || l !== null && l.dependencies !== null && Rn(l.dependencies) ? (typeof c == "function" && (tf(
        t,
        e,
        c,
        a
      ), S = t.memoizedState), (b = Me || Xr(
        t,
        e,
        b,
        a,
        d,
        S,
        f
      ) || l !== null && l.dependencies !== null && Rn(l.dependencies)) ? (v || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, S, f), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        S,
        f
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && d === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && d === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = S), n.props = a, n.state = S, n.context = f, a = b) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && d === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && d === l.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, Za(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, e = a && typeof e.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = oa(
      t,
      l.child,
      null,
      u
    ), t.child = oa(
      t,
      null,
      e,
      u
    )) : Xl(l, t, e, u), t.memoizedState = n.state, l = t.child) : l = ye(
      l,
      t,
      u
    ), l;
  }
  function ed(l, t, e, a) {
    return ea(), t.flags |= 256, Xl(l, t, e, a), t.child;
  }
  var cf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function ff(l) {
    return { baseLanes: l, cachePool: Ko() };
  }
  function sf(l, t, e) {
    return l = l !== null ? l.childLanes & ~e : 0, t && (l |= Nt), l;
  }
  function ad(l, t, e) {
    var a = t.pendingProps, u = !1, n = (t.flags & 128) !== 0, i;
    if ((i = n) || (i = l !== null && l.memoizedState === null ? !1 : (kl.current & 2) !== 0), i && (u = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (el) {
        if (u ? Re(t) : He(), (l = El) ? (l = Om(
          l,
          Rt
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Oe !== null ? { id: Jt, overflow: Ft } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = qo(l), e.return = t, t.child = e, Ll = t, El = null)) : l = null, l === null) throw pe(t);
        return fs(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, u ? (He(), u = t.mode, n = li(
        { mode: "hidden", children: n },
        u
      ), a = ta(
        a,
        u,
        e,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = ff(e), a.childLanes = sf(
        l,
        i,
        e
      ), t.memoizedState = cf, Yu(null, a)) : (Re(t), of(t, n));
    }
    var c = l.memoizedState;
    if (c !== null) {
      var f = c.dehydrated;
      if (f !== null)
        return Xv(
          l,
          t,
          n,
          i,
          a,
          f,
          c,
          e
        );
    }
    return u ? (He(), u = a.fallback, n = t.mode, c = l.child, f = c.sibling, a = oe(c, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = c.subtreeFlags & 1206910976, f !== null ? u = oe(f, u) : (u = ta(
      u,
      n,
      e,
      null
    ), u.flags |= 2), u.return = t, a.return = t, a.sibling = u, t.child = a, Yu(null, a), a = t.child, u = l.child.memoizedState, u === null ? u = ff(e) : (n = u.cachePool, n !== null ? (c = ql._currentValue, n = n.parent !== c ? { parent: c, pool: c } : n) : n = Ko(), u = {
      baseLanes: u.baseLanes | e,
      cachePool: n
    }), a.memoizedState = u, a.childLanes = sf(
      l,
      i,
      e
    ), t.memoizedState = cf, Yu(l.child, a)) : (Re(t), e = l.child, l = e.sibling, e = oe(e, {
      mode: "visible",
      children: a.children
    }), e.return = t, e.sibling = null, l !== null && (i = t.deletions, i === null ? (t.deletions = [l], t.flags |= 16) : i.push(l)), t.child = e, t.memoizedState = null, e);
  }
  function of(l, t) {
    return t = li(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function li(l, t) {
    return l = st(22, l, null, t), l.lanes = 0, l;
  }
  function ti(l, t, e) {
    return oa(t, l.child, null, e), l = of(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function Xv(l, t, e, a, u, n, i, c) {
    if (e)
      return t.flags & 256 ? (Re(t), t.flags &= -257, ti(
        l,
        t,
        c
      )) : t.memoizedState !== null ? (He(), t.child = l.child, t.flags |= 128, null) : (He(), n = u.fallback, i = t.mode, u = li(
        { mode: "visible", children: u.children },
        i
      ), n = ta(
        n,
        i,
        c,
        null
      ), n.flags |= 2, u.return = t, n.return = t, u.sibling = n, t.child = u, oa(t, l.child, null, c), u = t.child, u.memoizedState = ff(c), u.childLanes = sf(
        l,
        a,
        c
      ), t.memoizedState = cf, Yu(null, u));
    if (Re(t), fs(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var f = a.dgst;
      return a = f, a !== "" && (u = Error(o(419)), u.stack = "", u.digest = a, Ou({ value: u, source: null, stack: null })), ti(
        l,
        t,
        c
      );
    }
    if (Bl || ua(l, t, c, !1), a = (c & l.childLanes) !== 0, Bl || a) {
      if (je.current !== null)
        return ti(
          l,
          t,
          c
        );
      if (a = bl, a !== null && (u = Bs(
        a,
        c
      ), u !== 0 && u !== i.retryLane))
        throw i.retryLane = u, la(l, u), mt(a, l, u), uf;
      return cs(n) || bi(), ti(
        l,
        t,
        c
      );
    }
    return cs(n) ? (t.flags |= 192, t.child = l.child, null) : (l = i.treeContext, El = qt(n.nextSibling), Ll = t, el = !0, Ae = null, Rt = !1, l !== null && Go(t, l), t = of(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function ud(l, t, e) {
    l.lanes |= t;
    var a = l.alternate;
    a !== null && (a.lanes |= t), jn(l.return, t, e);
  }
  function nd(l) {
    for (var t = null; l !== null; ) {
      var e = l.alternate;
      e !== null && Zn(e) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function ei(l, t, e, a, u, n) {
    var i = l.memoizedState;
    i === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: e,
      tailMode: u,
      treeForkCount: n
    } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = a, i.tail = e, i.tailMode = u, i.treeForkCount = n);
  }
  function rf(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var e = t.sibling;
      t.sibling = l.child, l.child = t, t = e;
    }
  }
  function df(l, t, e) {
    var a = t.pendingProps, u = a.revealOrder, n = a.tail;
    a = a.children;
    var i = kl.current;
    if (t.flags & 128)
      return ju(t, i), null;
    var c = (i & 2) !== 0;
    if (c ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, ju(t, i), u === "backwards" && l !== null ? (rf(l), Xl(l, t, a, e), rf(l)) : Xl(l, t, a, e), a = el ? Nu : 0, !c && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && ud(l, e, t);
        else if (l.tag === 19)
          ud(l, e, t);
        else if (l.child !== null) {
          l.child.return = l, l = l.child;
          continue;
        }
        if (l === t) break l;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t)
            break l;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    switch (u) {
      case "backwards":
        e = nd(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null, rf(t)), ei(
          t,
          !0,
          u,
          null,
          n,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (e = null, u = t.child, t.child = null; u !== null; ) {
          if (l = u.alternate, l !== null && Zn(l) === null) {
            t.child = u;
            break;
          }
          l = u.sibling, u.sibling = e, e = u, u = l;
        }
        ei(
          t,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "together":
        ei(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        e = nd(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null), ei(
          t,
          !1,
          u,
          e,
          n,
          a
        );
    }
    return t.child;
  }
  function id(l, t, e) {
    var a = t.pendingProps;
    return Ce(t, t.type, a.value), Xl(l, t, a.children, e), t.child;
  }
  function ye(l, t, e) {
    if (l !== null && (t.dependencies = l.dependencies), Ge |= t.lanes, (e & t.childLanes) === 0)
      if (l !== null) {
        if (ua(
          l,
          t,
          e,
          !1
        ), (e & t.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && t.child !== l.child)
      throw Error(o(153));
    if (t.child !== null) {
      for (l = t.child, e = oe(l, l.pendingProps), t.child = e, e.return = t; l.sibling !== null; )
        l = l.sibling, e = e.sibling = oe(l, l.pendingProps), e.return = t;
      e.sibling = null;
    }
    return t.child;
  }
  function mf(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && Rn(l)));
  }
  function Qv(l, t, e) {
    switch (t.tag) {
      case 3:
        cn(t, t.stateNode.containerInfo), Ce(t, ql, l.memoizedState.cache), ea();
        break;
      case 27:
      case 5:
        Gi(t);
        break;
      case 4:
        cn(t, t.stateNode.containerInfo);
        break;
      case 10:
        Ce(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Yc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Re(t), t.flags |= 128, null;
          a = ua(
            l,
            t,
            e,
            !1
          );
          var u = t.child.childLanes;
          return a || (e & u) !== 0 ? ad(l, t, e) : (Re(t), l = ye(
            l,
            t,
            e
          ), l !== null ? l.sibling : null);
        }
        Re(t);
        break;
      case 19:
        if (t.flags & 128)
          return df(
            l,
            t,
            e
          );
        if (u = (l.flags & 128) !== 0, a = (e & t.childLanes) !== 0, a || (ua(
          l,
          t,
          e,
          !1
        ), a = (e & t.childLanes) !== 0), u) {
          if (a)
            return df(
              l,
              t,
              e
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), ju(t, kl.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, kr(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        Ce(t, ql, l.memoizedState.cache);
    }
    return ye(l, t, e);
  }
  function cd(l, t, e) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Bl = !0;
      else {
        if (!mf(l, e) && (t.flags & 128) === 0)
          return Bl = !1, Qv(
            l,
            t,
            e
          );
        Bl = (l.flags & 131072) !== 0;
      }
    else
      Bl = !1, el && (t.flags & 1048576) !== 0 && Bo(t, Nu, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = fa(t.elementType), t.type = l, typeof l == "function")
            bc(l) ? (a = da(l, a), t.tag = 1, t = td(
              null,
              t,
              l,
              a,
              e
            )) : (t.tag = 0, t = nf(
              null,
              t,
              l,
              a,
              e
            ));
          else {
            if (l != null) {
              var u = l.$$typeof;
              if (u === D) {
                t.tag = 11, t = Fr(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === K) {
                t.tag = 14, t = Wr(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === Hl) {
                t.tag = 10, t.type = l, t = id(
                  null,
                  t,
                  e
                );
                break l;
              }
            }
            throw t = sl(l) || l, Error(o(306, t, ""));
          }
        }
        return t;
      case 0:
        return nf(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 1:
        return a = t.type, u = da(
          a,
          t.pendingProps
        ), td(
          l,
          t,
          a,
          u,
          e
        );
      case 3:
        l: {
          if (cn(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(o(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          u = n.element, Uc(l, t), Uu(t, a, null, e);
          var i = t.memoizedState;
          if (a = i.cache, Ce(t, ql, a), a !== n.cache && Ac(
            t,
            [ql],
            e,
            !0
          ), xu(), a = i.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = ed(
                l,
                t,
                a,
                e
              );
              break l;
            } else if (a !== u) {
              u = xt(
                Error(o(424)),
                t
              ), Ou(u), t = ed(
                l,
                t,
                a,
                e
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, El = qt(l.firstChild), Ll = t, el = !0, Ae = null, Rt = !0, e = ko(
                t,
                null,
                a,
                e
              ), t.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
          else {
            if (ea(), a === u) {
              t = ye(
                l,
                t,
                e
              );
              break l;
            }
            Xl(l, t, a, e);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Za(l, t), l === null ? (e = Um(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = e : el || (t.stateNode = rm(
          t.type,
          t.pendingProps,
          Te.current,
          t
        )) : t.memoizedState = Um(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Gi(t), l === null && el && (a = t.stateNode = Cm(
          t.type,
          t.pendingProps,
          Te.current
        ), Ll = t, Rt = !0, u = El, Ve(t.type) ? (ss = u, El = qt(a.firstChild)) : El = u), Xl(
          l,
          t,
          t.pendingProps.children,
          e
        ), Za(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && el && ((u = a = El) && (a = Hh(
          a,
          t.type,
          t.pendingProps,
          Rt
        ), a !== null ? (t.stateNode = a, Ll = t, El = qt(a.firstChild), Rt = !1, u = !0) : u = !1), u || pe(t)), Gi(t), u = t.type, n = t.pendingProps, i = l !== null ? l.memoizedProps : null, a = n.children, ls(u, n) ? a = null : i !== null && ls(u, i) && (t.flags |= 32), t.memoizedState !== null && (u = Xc(
          l,
          t,
          Mv,
          null,
          null,
          e
        ), iu._currentValue = u), Za(l, t), Xl(l, t, a, e), t.child;
      case 6:
        return l === null && el && ((l = e = El) && (e = qh(
          e,
          t.pendingProps,
          Rt
        ), e !== null ? (t.stateNode = e, Ll = t, El = null, l = !0) : l = !1), l || pe(t)), null;
      case 13:
        return ad(l, t, e);
      case 4:
        return cn(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, l === null ? t.child = oa(
          t,
          null,
          a,
          e
        ) : Xl(l, t, a, e), t.child;
      case 11:
        return Fr(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 7:
        return a = t.pendingProps, Za(l, t), Xl(l, t, a, e), t.child;
      case 8:
        return Xl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 12:
        return Xl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 10:
        return id(l, t, e);
      case 9:
        return u = t.type._context, a = t.pendingProps.children, na(t), u = Wl(u), a = a(u), t.flags |= 1, Xl(l, t, a, e), t.child;
      case 14:
        return Wr(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 15:
        return $r(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 19:
        return df(l, t, e);
      case 31:
        return Gv(l, t, e);
      case 22:
        return kr(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        return na(t), a = Wl(ql), l === null ? (u = Dc(), u === null && (u = bl, n = pc(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= e), u = n), t.memoizedState = { parent: a, cache: u }, xc(t), Ce(t, ql, u)) : ((l.lanes & e) !== 0 && (Uc(l, t), Uu(t, null, null, e), xu()), u = l.memoizedState, n = t.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), Ce(t, ql, a)) : (a = n.cache, Ce(t, ql, a), a !== u.cache && Ac(
          t,
          [ql],
          e,
          !0
        ))), Xl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : el && xn(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : Za(l, t), Xl(l, t, a.children, e), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function ge(l) {
    l.flags |= 4;
  }
  function vf(l, t, e, a, u) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = e === null ? qm(t, a) : qm(t, a) && (a.src !== e.src || a.srcSet !== e.srcSet)), n) {
      if (l.flags |= 16777216, (u & 335544128) === u)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (Zd()) l.flags |= 8192;
        else
          throw sa = Bn, Mc;
    } else l.flags &= -16777217;
  }
  function fd(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Ym(t))
      if (Zd()) l.flags |= 8192;
      else
        throw sa = Bn, Mc;
  }
  function ai(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Hs() : 536870912, l.lanes |= t, Ja |= t);
  }
  function Bu(l, t) {
    if (!el)
      switch (l.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var e = l.tail, a = null; e !== null; )
            e.alternate !== null && (a = e), e = e.sibling;
          a === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = l.tail, e = null; t !== null; )
            t.alternate !== null && (e = t), t = t.sibling;
          e === null ? l.tail = null : e.sibling = null;
      }
  }
  function zl(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, e = 0, a = 0;
    if (t)
      for (var u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags & 1206910976, a |= u.flags & 1206910976, u.return = l, u = u.sibling;
    else
      for (u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = l, u = u.sibling;
    return l.subtreeFlags |= a, l.childLanes = e, t;
  }
  function Zv(l, t, e) {
    var a = t.pendingProps;
    switch (zc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return zl(t), null;
      case 1:
        return zl(t), null;
      case 3:
        return e = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), me(ql), ba(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (l === null || l.child === null) && (Ha(t) ? ge(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Nc())), zl(t), null;
      case 26:
        var u = t.type, n = t.memoizedState;
        return l === null ? (ge(t), n !== null ? (zl(t), fd(t, n)) : (zl(t), vf(
          t,
          u,
          null,
          a,
          e
        ))) : n ? n !== l.memoizedState ? (ge(t), zl(t), fd(t, n)) : (zl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && ge(t), zl(t), vf(
          t,
          u,
          l,
          a,
          e
        )), null;
      case 27:
        if (fn(t), e = Te.current, u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && ge(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return zl(t), t.subtreeFlags &= -33554433, null;
          }
          l = Kt.current, Ha(t) ? Xo(t) : (l = Cm(u, a, e), t.stateNode = l, ge(t));
        }
        return zl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (fn(t), u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && ge(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return zl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Kt.current, Ha(t))
            Xo(t);
          else {
            var i = Wu(
              Te.current
            );
            switch (n) {
              case 1:
                n = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                n = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    n = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    n = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    n = i.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof a.is == "string" ? i.createElement("select", {
                      is: a.is
                    }) : i.createElement("select"), a.multiple ? n.multiple = !0 : a.size && (n.size = a.size);
                    break;
                  default:
                    n = typeof a.is == "string" ? i.createElement(u, { is: a.is }) : i.createElement(u);
                }
            }
            n[Fl] = t, n[ft] = a;
            l: for (i = t.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                n.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === t) break l;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === t)
                  break l;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            t.stateNode = n;
            l: switch (Pl(n, u, a), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break l;
              case "img":
                a = !0;
                break l;
              default:
                a = !1;
            }
            a && ge(t);
          }
        }
        return zl(t), t.subtreeFlags &= -33554433, vf(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          e
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== a && ge(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(o(166));
          if (l = Te.current, Ha(t)) {
            if (l = t.stateNode, e = t.memoizedProps, a = null, u = Ll, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            l[Fl] = t, l = !!(l.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || cm(l.nodeValue, e)), l || pe(t, !0);
          } else
            l = Wu(l).createTextNode(
              a
            ), l[Fl] = t, t.stateNode = l;
        }
        return zl(t), null;
      case 31:
        if (e = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = Ha(t), e !== null) {
            if (l === null) {
              if (!a) throw Error(o(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(o(557));
              l[Fl] = t;
            } else
              ea(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            zl(t), l = !1;
          } else
            e = Nc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), l = !0;
          if (!l)
            return t.flags & 256 ? (Et(t), t) : (Et(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(o(558));
        }
        return zl(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (u = Ha(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!u) throw Error(o(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(o(317));
              u[Fl] = t;
            } else
              ea(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            zl(t), u = !1;
          } else
            u = Nc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (Et(t), t) : (Et(t), null);
        }
        return Et(t), (t.flags & 128) !== 0 ? (t.lanes = e, t) : (e = a !== null, l = l !== null && l.memoizedState !== null, e && (a = t.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== u && (a.flags |= 2048)), e !== l && e && (t.child.flags |= 8192), ai(t, t.updateQueue), zl(t), null);
      case 4:
        return ba(), l === null && Wf(t.stateNode.containerInfo), t.flags |= 67108864, zl(t), null;
      case 10:
        return me(t.type), zl(t), null;
      case 19:
        if (Bc(t), a = t.memoizedState, a === null) return zl(t), null;
        if (u = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (u) Bu(a, !1);
          else {
            if (Ml !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = Zn(l), n !== null) {
                  for (t.flags |= 128, Bu(a, !1), l = n.updateQueue, t.updateQueue = l, ai(t, l), t.subtreeFlags = 0, l = e, e = t.child; e !== null; )
                    Ho(e, l), e = e.sibling;
                  return ju(
                    t,
                    kl.current & 1 | 2
                  ), el && re(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && yt() > hi && (t.flags |= 128, u = !0, Bu(a, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (l = Zn(n), l !== null) {
              if (t.flags |= 128, u = !0, l = l.updateQueue, t.updateQueue = l, ai(t, l), Bu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !el)
                return zl(t), null;
            } else
              2 * yt() - a.renderingStartTime > hi && e !== 536870912 && (t.flags |= 128, u = !0, Bu(a, !1), t.lanes = 4194304);
          a.isBackwards ? (n.sibling = t.child, t.child = n) : (l = a.last, l !== null ? l.sibling = n : t.child = n, a.last = n);
        }
        if (a.tail !== null) {
          l = a.tail;
          l: {
            for (e = l; e !== null; ) {
              if (e.alternate !== null) {
                e = !1;
                break l;
              }
              e = e.sibling;
            }
            e = !0;
          }
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = yt(), l.sibling = null, n = kl.current, n = u ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !e || el ? ju(t, n) : (e = n, Tl($l, t), Tl(kl, e), tt === null && (tt = t)), el && re(t, a.treeForkCount), l;
        }
        return zl(t), null;
      case 22:
      case 23:
        return Et(t), qc(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (e & 536870912) !== 0 && (t.flags & 128) === 0 && (zl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : zl(t), e = t.updateQueue, e !== null && ai(t, e.retryQueue), e = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== e && (t.flags |= 2048), l !== null && Jl(ca), null;
      case 24:
        return e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), me(ql), zl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, zl(t), null;
    }
    throw Error(o(156, t.tag));
  }
  function Vv(l, t) {
    switch (zc(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return me(ql), ba(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return fn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Et(t), t.alternate === null)
            throw Error(o(340));
          ea();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (Et(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(o(340));
          ea();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Bc(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return ba(), null;
      case 10:
        return me(t.type), null;
      case 22:
      case 23:
        return Et(t), qc(), l !== null && Jl(ca), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return me(ql), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function sd(l, t) {
    switch (zc(t), t.tag) {
      case 3:
        me(ql), ba();
        break;
      case 26:
      case 27:
      case 5:
        fn(t);
        break;
      case 4:
        ba();
        break;
      case 31:
        t.memoizedState !== null && Et(t);
        break;
      case 13:
        Et(t);
        break;
      case 19:
        Bc(t);
        break;
      case 10:
        me(t.type);
        break;
      case 22:
      case 23:
        Et(t), qc(), l !== null && Jl(ca);
        break;
      case 24:
        me(ql);
    }
  }
  function Gu(l, t) {
    try {
      var e = t.updateQueue, a = e !== null ? e.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        e = u;
        do {
          if ((e.tag & l) === l) {
            a = void 0;
            var n = e.create, i = e.inst;
            a = n(), i.destroy = a;
          }
          e = e.next;
        } while (e !== u);
      }
    } catch (c) {
      hl(t, t.return, c);
    }
  }
  function qe(l, t, e) {
    try {
      var a = t.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        a = n;
        do {
          if ((a.tag & l) === l) {
            var i = a.inst, c = i.destroy;
            if (c !== void 0) {
              i.destroy = void 0, u = t;
              var f = e, v = c;
              try {
                v();
              } catch (b) {
                hl(
                  u,
                  f,
                  b
                );
              }
            }
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (b) {
      hl(t, t.return, b);
    }
  }
  function od(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var e = l.stateNode;
      try {
        Po(t, e);
      } catch (a) {
        hl(l, l.return, a);
      }
    }
  }
  function rd(l, t, e) {
    e.props = da(
      l.type,
      l.memoizedProps
    ), e.state = l.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (a) {
      hl(l, t, a);
    }
  }
  function Wt(l, t) {
    try {
      var e = l.ref;
      if (e !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var a = l.stateNode;
            break;
          case 30:
            var u = l.stateNode, n = fe(l.memoizedProps, u);
            (u.ref === null || u.ref.name !== n) && (u.ref = Sm(n)), a = u.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var i = new At(l);
              T(
                l.child,
                !1,
                jh,
                i,
                void 0,
                void 0
              ), l.stateNode = i;
            }
            a = l.stateNode;
            break;
          default:
            a = l.stateNode;
        }
        typeof e == "function" ? l.refCleanup = e(a) : e.current = a;
      }
    } catch (c) {
      hl(l, t, c);
    }
  }
  function Il(l, t) {
    var e = l.ref, a = l.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          hl(l, t, u);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (u) {
          hl(l, t, u);
        }
      else e.current = null;
  }
  function ui(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var e = 0; e < t.length; e++)
        Nm(
          l.stateNode,
          t[e]
        );
  }
  function dd(l) {
    for (var t = l.return; t !== null && (yf(t) && Nm(l.stateNode, t.stateNode), !hf(t)); )
      t = t.return;
  }
  function Xu(l) {
    for (var t = l.return; t !== null && (yf(t) && Rh(l.stateNode, t.stateNode), !hf(t)); )
      t = t.return;
  }
  function hf(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function yf(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function gf(l) {
    var t = l.type, e = l.memoizedProps, a = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          e.autoFocus && a.focus();
          break l;
        case "img":
          e.src ? a.src = e.src : e.srcSet && (a.srcset = e.srcSet);
      }
    } catch (u) {
      hl(l, l.return, u);
    }
  }
  function Sf(l, t, e) {
    try {
      var a = l.stateNode;
      hh(a, l.type, e, t), a[ft] = t;
    } catch (u) {
      hl(l, l.return, u);
    }
  }
  function md(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Ve(l.type) || l.tag === 4;
  }
  function bf(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || md(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Ve(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function Tf(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(u, t) : (t = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, t.appendChild(u), e = e._reactRootContainer, e != null || t.onclick !== null || (t.onclick = wt)), ui(l, a), ol = !0;
    else if (u !== 4 && (u === 27 && (ui(l, a), a = null, Ve(l.type) && (e = l.stateNode, t = null)), l = l.child, l !== null))
      for (Tf(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        Tf(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function ni(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? e.insertBefore(u, t) : e.appendChild(u), ui(l, a), ol = !0;
    else if (u !== 4 && (u === 27 && (ui(l, a), a = null, Ve(l.type) && (e = l.stateNode)), l = l.child, l !== null))
      for (ni(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        ni(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function vd(l) {
    var t = l.stateNode, e = l.memoizedProps;
    try {
      for (var a = l.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      Pl(t, a, e), t[Fl] = l, t[ft] = e;
    } catch (n) {
      hl(l, l.return, n);
    }
  }
  var ii = !1, zt = null;
  function hd(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (ii = !0);
  }
  var $t = null;
  function yd() {
    var l = $t;
    return $t = null, l;
  }
  var ot = 0;
  function Va(l, t, e, a, u) {
    return ot = 0, gd(
      l.child,
      t,
      e,
      a,
      u
    );
  }
  function gd(l, t, e, a, u) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var i = l.stateNode;
        if (a !== null) {
          var c = as(i);
          a.push(c), c.view && (n = !0);
        } else
          n || as(i).view && (n = !0);
        ii = !0, ym(
          i,
          ot === 0 ? t : t + "_" + ot,
          e
        ), ot++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && u || gd(
        l.child,
        t,
        e,
        a,
        u
      ) && (n = !0));
      l = l.sibling;
    }
    return n;
  }
  function kt(l, t) {
    for (; l !== null; )
      l.tag === 5 ? gm(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || kt(
        l.child,
        t
      )), l = l.sibling;
  }
  function ci(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (ci(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
          var t = l.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(o(544));
          var e = t.name;
          t = se(t.default, t.share), t !== "none" && (Va(
            l,
            e,
            t,
            null,
            !1
          ) || kt(l.child, !1));
        }
        l = l.sibling;
      }
  }
  function Ef(l, t) {
    if (l.tag === 30) {
      var e = l.stateNode, a = l.memoizedProps, u = fe(a, e), n = se(
        a.default,
        e.paired ? a.share : a.enter
      );
      n !== "none" ? Va(l, u, n, null, !1) ? (ci(l), e.paired || t || ka(l, a.onEnter)) : kt(l.child, !1) : ci(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Ef(l, t), l = l.sibling;
    else ci(l);
  }
  function zf(l) {
    if (zt !== null && zt.size !== 0) {
      var t = zt;
      if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var e = l.memoizedProps, a = e.name;
              if (a != null && a !== "auto") {
                var u = t.get(a);
                if (u !== void 0) {
                  var n = se(
                    e.default,
                    e.share
                  );
                  if (n !== "none" && (Va(
                    l,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, u.paired = n, n.paired = u, ka(l, e.onShare)) : kt(l.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            zf(l);
          }
          l = l.sibling;
        }
    }
  }
  function _f(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, e = fe(t, l.stateNode), a = zt !== null ? zt.get(e) : void 0, u = se(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      u !== "none" && (Va(l, e, u, null, !1) ? a !== void 0 ? (u = l.stateNode, a.paired = u, u.paired = a, zt.delete(e), ka(l, t.onShare)) : ka(l, t.onExit) : kt(l.child, !1)), zt !== null && zf(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        _f(l), l = l.sibling;
    else
      zt !== null && zf(l);
  }
  function Sd(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, e = fe(t, l.stateNode);
        t = se(t.default, t.update), l.flags &= -5, t !== "none" && Va(
          l,
          e,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && Sd(l);
      l = l.sibling;
    }
  }
  function Nf(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, kt(l.child, !1));
          }
          Nf(l);
        }
        l = l.sibling;
      }
  }
  function fi(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, kt(l.child, !1), Nf(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        fi(l), l = l.sibling;
    else Nf(l);
  }
  function bd(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? kt(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && bd(l), l = l.sibling;
  }
  function Of(l, t, e, a, u, n, i) {
    for (var c = !1; t !== null; ) {
      if (t.tag === 5) {
        var f = t.stateNode;
        if (n !== null && ot < n.length) {
          var v = n[ot], b = as(f);
          (v.view || b.view) && (c = !0);
          var z;
          if (z = (l.flags & 4) === 0)
            if (b.clip) z = !0;
            else {
              z = v.rect;
              var d = b.rect;
              z = z.y !== d.y || z.x !== d.x || z.height !== d.height || z.width !== d.width;
            }
          z && (l.flags |= 4), b.abs ? b = !v.abs : (v = v.rect, b = b.rect, b = v.height !== b.height || v.width !== b.width), b && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && ym(
          f,
          ot === 0 ? e : e + "_" + ot,
          u
        ), c && (l.flags & 4) !== 0 || ($t === null && ($t = []), $t.push(
          f,
          ot === 0 ? a : a + "_" + ot,
          t.memoizedProps
        )), ot++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && i ? l.flags |= t.flags & 32 : Of(
        l,
        t.child,
        e,
        a,
        u,
        n,
        i
      ) && (c = !0));
      t = t.sibling;
    }
    return c;
  }
  function Td(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var e = l.memoizedProps, a = l.stateNode, u = fe(e, a), n = se(e.default, e.update), i;
        i = l.memoizedState, l.memoizedState = null, a = l;
        var c = l.child;
        ot = 0, u = Of(
          a,
          c,
          u,
          u,
          n,
          i,
          !1
        ), (l.flags & 4) !== 0 && u && ka(l, e.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && Td(l);
      l = l.sibling;
    }
  }
  var Kl = !1, ml = !1, It = !1, Af = !1, Ed = typeof WeakSet == "function" ? WeakSet : Set, wl = null, Pt = !1, Qu = !1, si = !1, pf = !1;
  function Lv(l, t, e) {
    if (l = l.containerInfo, If = cu, l = Oo(l), dc(l)) {
      if ("selectionStart" in l)
        var a = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        l: {
          a = (a = l.ownerDocument) && a.defaultView || window;
          var u = a.getSelection && a.getSelection();
          if (u && u.rangeCount !== 0) {
            a = u.anchorNode;
            var n = u.anchorOffset, i = u.focusNode;
            u = u.focusOffset;
            try {
              a.nodeType, i.nodeType;
            } catch {
              a = null;
              break l;
            }
            var c = 0, f = -1, v = -1, b = 0, z = 0, d = l, S = null;
            t: for (; ; ) {
              for (var p; d !== a || n !== 0 && d.nodeType !== 3 || (f = c + n), d !== i || u !== 0 && d.nodeType !== 3 || (v = c + u), d.nodeType === 3 && (c += d.nodeValue.length), (p = d.firstChild) !== null; )
                S = d, d = p;
              for (; ; ) {
                if (d === l) break t;
                if (S === a && ++b === n && (f = c), S === i && ++z === u && (v = c), (p = d.nextSibling) !== null) break;
                d = S, S = d.parentNode;
              }
              d = p;
            }
            a = f === -1 || v === -1 ? null : { start: f, end: v };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Pf = { focusedElem: l, selectionRange: a }, cu = !1, e = (e & 335544064) === e, wl = t, t = e ? 9270 : 1024; wl !== null; ) {
      if (l = wl, e && (a = l.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          e && _f(a[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        e && hd(l), oi(e);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && e && _f(a), oi(e);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            e && hd(l), oi(e);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, wl = a) : (e && Sd(l), oi(e));
      }
    }
    zt = null;
  }
  function oi(l) {
    for (; wl !== null; ) {
      var t = wl, e = l, a = t.alternate, u = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && a !== null) {
            e = void 0, u = a.memoizedProps, a = a.memoizedState;
            var n = t.stateNode;
            try {
              var i = da(
                t.type,
                u
              );
              e = n.getSnapshotBeforeUpdate(
                i,
                a
              ), n.__reactInternalSnapshotBeforeUpdate = e;
            } catch (c) {
              hl(t, t.return, c);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, e = a.nodeType, e === 9)
              is(a);
            else if (e === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  is(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          e && a !== null && (e = fe(
            a.memoizedProps,
            a.stateNode
          ), u = t.memoizedProps, u = se(u.default, u.update), u !== "none" && Va(
            a,
            e,
            u,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(o(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, wl = a;
        break;
      }
      wl = t.return;
    }
  }
  function zd(l, t, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        le(l, e), a & 4 && Gu(5, e);
        break;
      case 1:
        if (le(l, e), a & 4)
          if (l = e.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (i) {
              hl(e, e.return, i);
            }
          else {
            var u = da(
              e.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              l.componentDidUpdate(
                u,
                t,
                l.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              hl(
                e,
                e.return,
                i
              );
            }
          }
        a & 64 && od(e), a & 512 && Wt(e, e.return);
        break;
      case 3:
        if (le(l, e), a & 64 && (l = e.updateQueue, l !== null)) {
          if (t = null, e.child !== null)
            switch (e.child.tag) {
              case 27:
              case 5:
                t = e.child.stateNode;
                break;
              case 1:
                t = e.child.stateNode;
            }
          try {
            Po(l, t);
          } catch (i) {
            hl(e, e.return, i);
          }
        }
        break;
      case 27:
        t === null && a & 4 && vd(e);
      case 26:
      case 5:
        le(l, e), t === null && a & 4 && gf(e), a & 512 && Wt(e, e.return);
        break;
      case 12:
        le(l, e);
        break;
      case 31:
        le(l, e), a & 4 && Ad(l, e);
        break;
      case 13:
        le(l, e), a & 4 && pd(l, e), a & 64 && (l = e.memoizedState, l !== null && (l = l.dehydrated, l !== null && (e = eh.bind(
          null,
          e
        ), Yh(l, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || Kl, !a) {
          var n = t !== null && t.memoizedState !== null || ml;
          t = Kl, u = ml, Kl = a, (ml = n) && !u ? (a = 2, (e.subtreeFlags & 8772) !== 0 && (a |= 1), Qt(
            l,
            e,
            a
          )) : le(l, e), Kl = t, ml = u;
        }
        break;
      case 30:
        le(l, e), a & 512 && Wt(e, e.return);
        break;
      case 7:
        a & 512 && Wt(e, e.return);
      default:
        le(l, e);
    }
  }
  function Cf(l, t) {
    for (l = l.child; l !== null; )
      _d(l, t), l = l.sibling;
  }
  function _d(l, t) {
    switch (l.tag) {
      case 5:
      case 26:
        try {
          var e = l.stateNode;
          if (t) {
            var a = e.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var u = l.stateNode, n = l.memoizedProps.style, i = n != null && n.hasOwnProperty("display") ? n.display : null;
            u.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (f) {
          hl(l, l.return, f);
        }
        Df(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, ol = !0;
        } catch (f) {
          hl(l, l.return, f);
        }
        break;
      case 18:
        try {
          var c = l.stateNode;
          t ? hm(c, !0) : hm(l.stateNode, !1);
        } catch (f) {
          hl(l, l.return, f);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && Cf(l, t);
        break;
      default:
        Cf(l, t);
    }
  }
  function Df(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var e = l, a = t;
          switch (e.tag) {
            case 4:
              _d(e, a);
              break l;
            case 22:
              e.memoizedState === null && Df(e, a);
              break l;
            default:
              Df(e, a);
          }
        }
        l = l.sibling;
      }
  }
  function Nd(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, Nd(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && hn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var Nl = null, rt = !1;
  function Gt(l, t, e) {
    for (e = e.child; e !== null; )
      Od(l, t, e), e = e.sibling;
  }
  function Od(l, t, e) {
    if (gt && typeof gt.onCommitFiberUnmount == "function")
      try {
        gt.onCommitFiberUnmount(ou, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        ml || Il(e, t), Gt(
          l,
          t,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !ml && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        ml || Il(e, t), Xu(e);
        var a = Nl, u = rt;
        Ve(e.type) && (Nl = e.stateNode, rt = !1), Gt(
          l,
          t,
          e
        ), Dm(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), Nl = a, rt = u;
        break;
      case 5:
        ml || Il(e, t), Xu(e);
      case 6:
        if (e.tag === 6 && Xu(e), a = Nl, u = rt, Nl = null, Gt(
          l,
          t,
          e
        ), Nl = a, rt = u, Nl !== null)
          if (rt)
            try {
              (Nl.nodeType === 9 ? Nl.body : Nl.nodeName === "HTML" ? Nl.ownerDocument.body : Nl).removeChild(e.stateNode), ol = !0;
            } catch (n) {
              hl(
                e,
                t,
                n
              );
            }
          else
            try {
              Nl.removeChild(e.stateNode), ol = !0;
            } catch (n) {
              hl(
                e,
                t,
                n
              );
            }
        break;
      case 18:
        Nl !== null && (rt ? (l = Nl, vm(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          e.stateNode
        ), fu(l)) : vm(Nl, e.stateNode));
        break;
      case 4:
        a = Nl, u = rt, Nl = e.stateNode.containerInfo, rt = !0, Gt(
          l,
          t,
          e
        ), Nl = a, rt = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        qe(2, e, t), ml || qe(4, e, t), Gt(
          l,
          t,
          e
        );
        break;
      case 1:
        ml || (Il(e, t), a = e.stateNode, typeof a.componentWillUnmount == "function" && rd(
          e,
          t,
          a
        )), Gt(
          l,
          t,
          e
        );
        break;
      case 21:
        Gt(
          l,
          t,
          e
        );
        break;
      case 22:
        ml = (a = ml) || e.memoizedState !== null, Gt(
          l,
          t,
          e
        ), ml = a;
        break;
      case 30:
        Il(e, t), Gt(
          l,
          t,
          e
        );
        break;
      case 7:
        ml || Il(e, t), Gt(
          l,
          t,
          e
        );
        break;
      default:
        Gt(
          l,
          t,
          e
        );
    }
  }
  function Ad(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        fu(l);
      } catch (e) {
        hl(t, t.return, e);
      }
    }
  }
  function pd(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        fu(l);
      } catch (e) {
        hl(t, t.return, e);
      }
  }
  function Kv(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new Ed()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new Ed()), t;
      default:
        throw Error(o(435, l.tag));
    }
  }
  function ri(l, t) {
    var e = Kv(l);
    t.forEach(function(a) {
      if (!e.has(a)) {
        e.add(a);
        var u = ah.bind(null, l, a);
        a.then(u, u);
      }
    });
  }
  function it(l, t, e) {
    var a = t.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var n = a[u], i = l, c = t, f = c;
        l: for (; f !== null; ) {
          switch (f.tag) {
            case 27:
              if (Ve(f.type)) {
                Nl = f.stateNode, rt = !1;
                break l;
              }
              break;
            case 5:
              Nl = f.stateNode, rt = !1;
              break l;
            case 3:
            case 4:
              Nl = f.stateNode.containerInfo, rt = !0;
              break l;
          }
          f = f.return;
        }
        if (Nl === null) throw Error(o(160));
        Od(i, c, n), Nl = null, rt = !1, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Cd(t, l, e), t = t.sibling;
  }
  var Xt = null;
  function Cd(l, t, e) {
    var a = l.alternate, u = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (a = l.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var n = 0; n < a.length; n++) {
            var i = a[n];
            i.ref.impl = i.nextImpl;
          }
        it(t, l, e), ct(l), u & 4 && (qe(3, l, l.return), Gu(3, l), qe(5, l, l.return));
        break;
      case 1:
        it(t, l, e), ct(l), u & 512 && (ml || a === null || Il(a, a.return)), u & 64 && Kl && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (e = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = e === null ? t : e.concat(t))));
        break;
      case 26:
        if (n = Xt, it(t, l, e), ct(l), u & 512 && (ml || a === null || Il(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, e = l.memoizedState, a === null)
            if (e === null)
              if (l.stateNode === null)
                if (Kl)
                  l.stateNode = rm(
                    l.type,
                    l.memoizedProps,
                    t.containerInfo,
                    l
                  );
                else {
                  l: {
                    t = l.type, e = l.memoizedProps, u = n.ownerDocument || n;
                    t: switch (t) {
                      case "title":
                        a = u.getElementsByTagName("title")[0], (!a || a[mu] || a[Fl] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(t), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), Pl(a, t, e), a[Fl] = l, Vl(a), t = a;
                        break l;
                      case "link":
                        if (n = Hm(
                          "link",
                          "href",
                          u
                        ).get(t + (e.href || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (a = n[i], a.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && a.getAttribute("rel") === (e.rel == null ? null : e.rel) && a.getAttribute("title") === (e.title == null ? null : e.title) && a.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                              n.splice(i, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), Pl(a, t, e), u.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = Hm(
                          "meta",
                          "content",
                          u
                        ).get(t + (e.content || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (a = n[i], a.getAttribute("content") === (e.content == null ? null : "" + e.content) && a.getAttribute("name") === (e.name == null ? null : e.name) && a.getAttribute("property") === (e.property == null ? null : e.property) && a.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && a.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                              n.splice(i, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), Pl(a, t, e), u.head.appendChild(a);
                        break;
                      default:
                        throw Error(o(468, t));
                    }
                    a[Fl] = l, Vl(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                Kl || ms(n, l.type, l.stateNode);
            else
              l.stateNode = Rm(
                n,
                e,
                l.memoizedProps
              );
          else
            u !== e ? (u === null ? (t = a.stateNode, t === null || ml || t.parentNode.removeChild(t)) : u.count--, e === null ? Kl || ms(n, l.type, l.stateNode) : Rm(n, e, l.memoizedProps)) : e === null && l.stateNode !== null && Sf(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        it(t, l, e), ct(l), u & 512 && (ml || a === null || Il(a, a.return)), a !== null && u & 4 && Sf(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = It, It = !1, it(t, l, e), It = n, ct(l), u & 512 && (ml || a === null || Il(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Oa(t, ""), ol = !0;
          } catch (b) {
            hl(l, l.return, b);
          }
        }
        u & 4 && l.stateNode != null && (t = l.memoizedProps, Sf(
          l,
          t,
          a !== null ? a.memoizedProps : t
        )), u & 1024 && (Af = !0);
        break;
      case 6:
        if (it(t, l, e), ct(l), u & 4) {
          if (l.stateNode === null)
            throw Error(o(162));
          t = l.memoizedProps, e = l.stateNode;
          try {
            e.nodeValue = t, ol = !0;
          } catch (b) {
            hl(l, l.return, b);
          }
        }
        break;
      case 3:
        if (ol = !1, Ai = null, n = Xt, Xt = $u(t.containerInfo), it(t, l, e), Xt = n, ct(l), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            fu(t.containerInfo);
          } catch (b) {
            hl(l, l.return, b);
          }
        Af && (Af = !1, Dd(l)), ol = !1;
        break;
      case 4:
        u = It, It = Kl, a = Fs(), n = Xt, Xt = $u(
          l.stateNode.containerInfo
        ), it(t, l, e), ct(l), Xt = n, ol && Qu && (si = !0), ol = a, It = u;
        break;
      case 12:
        it(t, l, e), ct(l);
        break;
      case 31:
        it(t, l, e), ct(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, ri(l, t)));
        break;
      case 13:
        it(t, l, e), ct(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (vi = yt()), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, ri(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var c = Kl, f = ml, v = It;
        Kl = c || n, It = v || n, ml = f || i, it(t, l, e), ml = f, It = v, Kl = c, ct(l), u & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || i || Kl || ml || (t = i || ml, e = Kl, a = ml, Kl = n || Kl, ml = t, Ye(l, 2), Kl = e, ml = a), !n && It || Cf(l, n)), u & 4 && (t = l.updateQueue, t !== null && (e = t.retryQueue, e !== null && (t.retryQueue = null, ri(l, e))));
        break;
      case 19:
        it(t, l, e), ct(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, ri(l, t)));
        break;
      case 30:
        u & 512 && (ml || a === null || Il(a, a.return)), u = Fs(), n = Qu, i = (e & 335544064) === e, c = l.memoizedProps, Qu = i && se(
          c.default,
          c.update
        ) !== "none", it(t, l, e), ct(l), i && a !== null && ol && (l.flags |= 4), Qu = n, ol = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (ml || a === null || Il(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
      default:
        it(t, l, e), ct(l);
    }
  }
  function ct(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var e, a = l.return; a !== null; ) {
          if (md(a)) {
            e = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var u = l.return; u !== null; ) {
          if (yf(u)) {
            var n = u.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (hf(u)) break;
          u = u.return;
        }
        var i = a;
        if (e == null) throw Error(o(160));
        switch (e.tag) {
          case 27:
            var c = e.stateNode, f = bf(l);
            ni(
              l,
              f,
              c,
              i
            );
            break;
          case 5:
            var v = e.stateNode;
            e.flags & 32 && (Oa(v, ""), e.flags &= -33);
            var b = bf(l);
            ni(
              l,
              b,
              v,
              i
            );
            break;
          case 3:
          case 4:
            var z = e.stateNode.containerInfo, d = bf(l);
            Tf(
              l,
              d,
              z,
              i
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (S) {
        hl(l, l.return, S);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function Dd(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        Dd(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, cu = !0, t.reset(), cu = !1), l = l.sibling;
      }
  }
  function La(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Md(t, l), t = t.sibling;
    else Td(t);
  }
  function Md(l, t) {
    var e = l.alternate;
    if (e === null) Ef(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (pf = Pt = !1, yd(), La(t, l), !Pt && !si) {
            if (l = $t, l !== null)
              for (var a = 0; a < l.length; a += 3) {
                e = l[a];
                var u = l[a + 1];
                gm(e, l[a + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + u + ")"
                  }
                );
              }
            l = t.containerInfo, l = l.nodeType === 9 ? l.documentElement : l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "" && (l.style.viewTransitionName = "none", l.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), l.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), pf = !0;
          }
          $t = null;
          break;
        case 5:
          La(t, l);
          break;
        case 4:
          a = Pt, Pt = !1, La(t, l), Pt && (si = !0), Pt = a;
          break;
        case 22:
          l.memoizedState === null && (e.memoizedState !== null ? Ef(l, !1) : La(t, l));
          break;
        case 30:
          a = Pt, u = yd(), Pt = !1, La(t, l), Pt && (l.flags |= 4);
          var n = l.memoizedProps, i = l.stateNode;
          t = fe(n, i), i = fe(e.memoizedProps, i);
          var c = se(n.default, n.update);
          c === "none" ? t = !1 : (n = e.memoizedState, e.memoizedState = null, e = l.child, ot = 0, t = Of(
            l,
            e,
            t,
            i,
            c,
            n,
            !0
          ), ot !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (ka(
            l,
            l.memoizedProps.onUpdate
          ), $t = u) : u !== null && (u.push.apply(u, $t), $t = u), Pt = (l.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          La(t, l);
      }
  }
  function le(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        zd(l, t.alternate, t), t = t.sibling;
  }
  function Ye(l, t) {
    for (l = l.child; l !== null; ) {
      var e = l, a = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          qe(4, e, e.return), Ye(
            e,
            a
          );
          break;
        case 1:
          Il(e, e.return);
          var u = e.stateNode;
          typeof u.componentWillUnmount == "function" && rd(
            e,
            e.return,
            u
          ), Ye(
            e,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Dm(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          Il(e, e.return), e.tag !== 5 && e.tag !== 27 || Xu(e), Ye(
            e,
            a
          );
          break;
        case 6:
          Xu(e);
          break;
        case 26:
          Il(e, e.return), u = e.stateNode, e.memoizedState !== null || u === null || ml || u.parentNode.removeChild(u), Ye(
            e,
            a
          );
          break;
        case 22:
          e.memoizedState === null && Ye(
            e,
            a
          );
          break;
        case 30:
          Il(e, e.return), Ye(
            e,
            a
          );
          break;
        case 7:
          Il(e, e.return);
        default:
          Ye(
            e,
            a
          );
      }
      l = l.sibling;
    }
  }
  function Qt(l, t, e) {
    for (e = (t.subtreeFlags & 8772) !== 0 ? e : e & -2, t = t.child; t !== null; ) {
      var a = t.alternate, u = l, n = t, i = n.flags, c = (e & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Qt(
            u,
            n,
            e
          ), Gu(4, n);
          break;
        case 1:
          if (Qt(
            u,
            n,
            e
          ), a = n, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (b) {
              hl(a, a.return, b);
            }
          if (a = n, u = a.updateQueue, u !== null) {
            var f = a.stateNode;
            try {
              var v = u.shared.hiddenCallbacks;
              if (v !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < v.length; u++)
                  Io(v[u], f);
            } catch (b) {
              hl(a, a.return, b);
            }
          }
          c && i & 64 && od(n), Wt(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && vd(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || dd(n), Qt(
            u,
            n,
            e
          ), c && a === null && i & 4 && gf(n), Wt(n, n.return);
          break;
        case 6:
          dd(n);
          break;
        case 26:
          f = n.stateNode, n.memoizedState !== null || f === null || Kl || ms(
            $u(f.ownerDocument),
            n.type,
            f
          ), Qt(
            u,
            n,
            e
          ), c && a === null && i & 4 && gf(n), Wt(n, n.return);
          break;
        case 12:
          Qt(
            u,
            n,
            e
          );
          break;
        case 31:
          Qt(
            u,
            n,
            e
          ), c && i & 4 && Ad(u, n);
          break;
        case 13:
          Qt(
            u,
            n,
            e
          ), c && i & 4 && pd(u, n);
          break;
        case 22:
          n.memoizedState === null && Qt(
            u,
            n,
            e
          ), Wt(n, n.return);
          break;
        case 30:
          Qt(
            u,
            n,
            e
          ), Wt(n, n.return);
          break;
        case 7:
          Wt(n, n.return);
        default:
          Qt(
            u,
            n,
            e
          );
      }
      t = t.sibling;
    }
  }
  function Mf(l, t) {
    var e = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== e && (l != null && l.refCount++, e != null && Au(e));
  }
  function xf(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Au(l));
  }
  function Ht(l, t, e, a) {
    var u = (e & 335544064) === e;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        xd(
          l,
          t,
          e,
          a
        ), t = t.sibling;
    else u && bd(t);
  }
  function xd(l, t, e, a) {
    var u = (e & 335544064) === e;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && fi(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Ht(
          l,
          t,
          e,
          a
        ), n & 2048 && Gu(9, t);
        break;
      case 1:
        Ht(
          l,
          t,
          e,
          a
        );
        break;
      case 3:
        Ht(
          l,
          t,
          e,
          a
        ), u && pf && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && Au(n)));
        break;
      case 12:
        if (n & 2048) {
          Ht(
            l,
            t,
            e,
            a
          ), n = t.stateNode;
          try {
            var i = t.memoizedProps, c = i.id, f = i.onPostCommit;
            typeof f == "function" && f(
              c,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (v) {
            hl(t, t.return, v);
          }
        } else
          Ht(
            l,
            t,
            e,
            a
          );
        break;
      case 31:
        Ht(
          l,
          t,
          e,
          a
        );
        break;
      case 13:
        Ht(
          l,
          t,
          e,
          a
        );
        break;
      case 23:
        break;
      case 22:
        i = t.stateNode, c = t.alternate, t.memoizedState !== null ? (u && c !== null && c.memoizedState === null && fi(c), i._visibility & 2 ? Ht(
          l,
          t,
          e,
          a
        ) : Zu(
          l,
          t
        )) : (u && c !== null && c.memoizedState !== null && fi(t), i._visibility & 2 ? Ht(
          l,
          t,
          e,
          a
        ) : (i._visibility |= 2, Ka(
          l,
          t,
          e,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Mf(c, t);
        break;
      case 24:
        Ht(
          l,
          t,
          e,
          a
        ), n & 2048 && xf(t.alternate, t);
        break;
      case 30:
        u && (n = t.alternate, n !== null && (kt(n.child, !0), kt(t.child, !0))), Ht(
          l,
          t,
          e,
          a
        );
        break;
      default:
        Ht(
          l,
          t,
          e,
          a
        );
    }
  }
  function Ka(l, t, e, a, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, i = t, c = e, f = a, v = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Ka(
            n,
            i,
            c,
            f,
            u
          ), Gu(8, i);
          break;
        case 23:
          break;
        case 22:
          var b = i.stateNode;
          i.memoizedState !== null ? b._visibility & 2 ? Ka(
            n,
            i,
            c,
            f,
            u
          ) : Zu(
            n,
            i
          ) : (b._visibility |= 2, Ka(
            n,
            i,
            c,
            f,
            u
          )), u && v & 2048 && Mf(
            i.alternate,
            i
          );
          break;
        case 24:
          Ka(
            n,
            i,
            c,
            f,
            u
          ), u && v & 2048 && xf(i.alternate, i);
          break;
        default:
          Ka(
            n,
            i,
            c,
            f,
            u
          );
      }
      t = t.sibling;
    }
  }
  function Zu(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var e = l, a = t, u = a.flags;
        switch (a.tag) {
          case 22:
            Zu(e, a), u & 2048 && Mf(
              a.alternate,
              a
            );
            break;
          case 24:
            Zu(e, a), u & 2048 && xf(a.alternate, a);
            break;
          default:
            Zu(e, a);
        }
        t = t.sibling;
      }
  }
  var ma = 8192;
  function va(l, t, e) {
    if (l.subtreeFlags & ma)
      for (l = l.child; l !== null; )
        Ud(
          l,
          t,
          e
        ), l = l.sibling;
  }
  function Ud(l, t, e) {
    switch (l.tag) {
      case 26:
        va(
          l,
          t,
          e
        ), l.flags & ma && (l.memoizedState !== null ? kh(
          e,
          Xt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && Gm(e, l)));
        break;
      case 5:
        va(
          l,
          t,
          e
        ), l.flags & ma && (l = l.stateNode, (t & 335544128) === t && Gm(e, l));
        break;
      case 3:
      case 4:
        var a = Xt;
        Xt = $u(l.stateNode.containerInfo), va(
          l,
          t,
          e
        ), Xt = a;
        break;
      case 22:
        l.memoizedState === null && (a = l.alternate, a !== null && a.memoizedState !== null ? (a = ma, ma = 16777216, va(
          l,
          t,
          e
        ), ma = a) : va(
          l,
          t,
          e
        ));
        break;
      case 30:
        if ((l.flags & ma) !== 0 && (a = l.memoizedProps.name, a != null && a !== "auto")) {
          var u = l.stateNode;
          u.paired = null, zt === null && (zt = /* @__PURE__ */ new Map()), zt.set(a, u);
        }
        va(
          l,
          t,
          e
        );
        break;
      default:
        va(
          l,
          t,
          e
        );
    }
  }
  function jd(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function Vu(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          wl = a, Hd(
            a,
            l
          );
        }
      jd(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        Rd(l), l = l.sibling;
  }
  function Rd(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Vu(l), l.flags & 2048 && qe(9, l, l.return);
        break;
      case 3:
        Vu(l);
        break;
      case 12:
        Vu(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, di(l)) : Vu(l);
        break;
      default:
        Vu(l);
    }
  }
  function di(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          wl = a, Hd(
            a,
            l
          );
        }
      jd(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          qe(8, t, t.return), di(t);
          break;
        case 22:
          e = t.stateNode, e._visibility & 2 && (e._visibility &= -3, di(t));
          break;
        default:
          di(t);
      }
      l = l.sibling;
    }
  }
  function Hd(l, t) {
    for (; wl !== null; ) {
      var e = wl;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          qe(8, e, t);
          break;
        case 23:
        case 22:
          if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            var a = e.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Au(e.memoizedState.cache);
      }
      if (a = e.child, a !== null) a.return = e, wl = a;
      else
        l: for (e = l; wl !== null; ) {
          a = wl;
          var u = a.sibling, n = a.return;
          if (Nd(a), a === e) {
            wl = null;
            break l;
          }
          if (u !== null) {
            u.return = n, wl = u;
            break l;
          }
          wl = n;
        }
    }
  }
  var wv = {
    getCacheForType: function(l) {
      var t = Wl(ql), e = t.data.get(l);
      return e === void 0 && (e = l(), t.data.set(l, e)), e;
    },
    cacheSignal: function() {
      return Wl(ql).controller.signal;
    }
  }, Jv = typeof WeakMap == "function" ? WeakMap : Map, dl = 0, bl = null, al = null, nl = 0, vl = 0, _t = null, Be = !1, wa = !1, Uf = !1, Se = 0, Ml = 0, Ge = 0, ha = 0, mi = 0, Nt = 0, Ja = 0, Lu = null, dt = null, jf = !1, vi = 0, qd = 0, hi = 1 / 0, yi = null, Xe = null, Al = 0, Zt = null, ya = null, te = 0, Rf = 0, Hf = null, Yd = null, Fa = null, Wa = null, $a = null, Ku = 0, gi = null;
  function Ot() {
    return (dl & 2) !== 0 && nl !== 0 ? nl & -nl : H.T !== null ? Kf() : Gs();
  }
  function Bd() {
    if (Nt === 0)
      if ((nl & 536870912) === 0 || el) {
        var l = rn;
        rn <<= 1, (rn & 3932160) === 0 && (rn = 262144), Nt = l;
      } else Nt = 536870912;
    return l = $l.current, l !== null && (l.flags |= 32), Nt;
  }
  function ka(l, t) {
    if (t != null) {
      var e = l.stateNode, a = e.ref;
      a === null && (a = e.ref = Sm(
        fe(l.memoizedProps, e)
      )), Wa === null && (Wa = []), Wa.push(t.bind(null, a));
    }
  }
  function mt(l, t, e) {
    (l === bl && (vl === 2 || vl === 9) || l.cancelPendingCommit !== null) && (Ia(l, 0), Qe(
      l,
      nl,
      Nt,
      !1
    )), du(l, e), ((dl & 2) === 0 || l !== bl) && (l === bl && ((dl & 2) === 0 && (ha |= e), Ml === 4 && Qe(
      l,
      nl,
      Nt,
      !1
    )), ee(l));
  }
  function Gd(l, t, e) {
    if ((dl & 6) !== 0) throw Error(o(327));
    var a = !e && (t & 127) === 0 && (t & l.expiredLanes) === 0 || ru(l, t), u = a ? $v(l, t) : Yf(l, t, !0), n = a;
    do {
      if (u === 0) {
        wa && !a && Qe(l, t, 0, !1);
        break;
      } else {
        if (e = l.current.alternate, n && !Fv(e)) {
          u = Yf(l, t, !1), n = !1;
          continue;
        }
        if (u === 2) {
          if (n = t, l.errorRecoveryDisabledLanes & n)
            var i = 0;
          else
            i = l.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            t = i;
            l: {
              var c = l;
              u = Lu;
              var f = c.current.memoizedState.isDehydrated;
              if (f && (Ia(c, i).flags |= 256), i = Yf(
                c,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (Uf && !f) {
                  c.errorRecoveryDisabledLanes |= n, ha |= n, u = 4;
                  break l;
                }
                n = dt, dt = u, n !== null && (dt === null ? dt = n : dt.push.apply(
                  dt,
                  n
                ));
              }
              u = i;
            }
            if (n = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          Ia(l, 0), Qe(l, t, 0, !0);
          break;
        }
        l: {
          switch (a = l, n = u, n) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Qe(
                a,
                t,
                Nt,
                !Be
              );
              break l;
            case 2:
              dt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && (u = vi + 300 - yt(), 10 < u)) {
            if (Qe(
              a,
              t,
              Nt,
              !Be
            ), mn(a, 0, !0) !== 0) break l;
            te = t, a.timeoutHandle = es(
              Xd.bind(
                null,
                a,
                e,
                dt,
                yi,
                jf,
                t,
                Nt,
                ha,
                Ja,
                Be,
                n,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break l;
          }
          Xd(
            a,
            e,
            dt,
            yi,
            jf,
            t,
            Nt,
            ha,
            Ja,
            Be,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    ee(l);
  }
  function Xd(l, t, e, a, u, n, i, c, f, v, b, z, d, S) {
    l.timeoutHandle = -1;
    var p = t.subtreeFlags, j = (n & 335544064) === n;
    if (z = null, (j || p & 8192 || (p & 16785408) === 16785408) && (z = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: wt
    }, zt = null, Ud(
      t,
      n,
      z
    ), j && (p = z, j = l.containerInfo, j = (j.nodeType === 9 ? j : j.ownerDocument).__reactViewTransition, j != null && (p.count++, p.waitingForViewTransition = !0, p = Pu.bind(p), j.finished.then(p, p))), p = (n & 62914560) === n ? vi - yt() : (n & 4194048) === n ? qd - yt() : 0, p = Ih(
      z,
      p
    ), p !== null)) {
      te = n, l.cancelPendingCommit = p(
        Fd.bind(
          null,
          l,
          t,
          n,
          e,
          a,
          u,
          i,
          c,
          f,
          v,
          b,
          z,
          null,
          d,
          S
        )
      ), Qe(l, n, i, !v);
      return;
    }
    Fd(
      l,
      t,
      n,
      e,
      a,
      u,
      i,
      c,
      f,
      v,
      b,
      z
    );
  }
  function Fv(l) {
    for (var t = l; ; ) {
      var e = t.tag;
      if ((e === 0 || e === 11 || e === 15) && t.flags & 16384 && (e = t.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var a = 0; a < e.length; a++) {
          var u = e[a], n = u.getSnapshot;
          u = u.value;
          try {
            if (!Tt(n(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (e = t.child, t.subtreeFlags & 16384 && e !== null)
        e.return = t, t = e;
      else {
        if (t === l) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Qe(l, t, e, a) {
    t = Rs(l, t), t &= ~mi, t &= ~ha, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var u = t; 0 < u; ) {
      var n = 31 - St(u), i = 1 << n;
      a[n] = -1, u &= ~i;
    }
    e !== 0 && qs(l, e, t);
  }
  function Si() {
    return (dl & 6) === 0 ? (wu(0), !1) : !0;
  }
  function qf() {
    if (al !== null) {
      if (vl === 0)
        var l = al.return;
      else
        l = al, de = aa = null, Vc(l), Ba = null, Du = 0, l = al;
      for (; l !== null; )
        sd(l.alternate, l), l = l.return;
      al = null;
    }
  }
  function Ia(l, t) {
    var e = l.timeoutHandle;
    return e !== -1 && (l.timeoutHandle = -1, Sh(e)), e = l.cancelPendingCommit, e !== null && (l.cancelPendingCommit = null, e()), te = 0, qf(), bl = l, al = e = oe(l.current, null), nl = t, vl = 0, _t = null, Be = !1, wa = ru(l, t), Uf = !1, Ja = Nt = mi = ha = Ge = Ml = 0, dt = Lu = null, jf = !1, Se = Rs(l, t), An(), e;
  }
  function Qd(l, t) {
    I = null, H.H = kn, t === Ya || t === Yn ? (t = Fo(), vl = 3) : t === Mc ? (t = Fo(), vl = 4) : vl = t === uf ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, _t = t, al === null && (Ml = 1, In(
      l,
      xt(t, l.current)
    ));
  }
  function Zd() {
    var l = $l.current;
    return l === null ? !0 : (nl & 4194048) === nl ? tt === null : (nl & 62914560) === nl || (nl & 536870912) !== 0 ? l === tt : !1;
  }
  function Vd() {
    var l = H.H;
    return H.H = kn, l === null ? kn : l;
  }
  function Ld() {
    var l = H.A;
    return H.A = wv, l;
  }
  function bi() {
    Ml = 4, Be || (nl & 4194048) !== nl && $l.current !== null || (wa = !0), (Ge & 134217727) === 0 && (ha & 134217727) === 0 || bl === null || Qe(
      bl,
      nl,
      Nt,
      !1
    );
  }
  function Yf(l, t, e) {
    var a = dl;
    dl |= 2;
    var u = Vd(), n = Ld();
    (bl !== l || nl !== t) && (yi = null, Ia(l, t)), t = !1;
    var i = Ml;
    l: do
      try {
        if (vl !== 0 && al !== null) {
          var c = al, f = _t;
          switch (vl) {
            case 8:
              qf(), i = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              $l.current === null && (t = !0);
              var v = vl;
              if (vl = 0, _t = null, Pa(l, c, f, v), e && wa) {
                i = 0;
                break l;
              }
              break;
            default:
              v = vl, vl = 0, _t = null, Pa(l, c, f, v);
          }
        }
        Wv(), i = Ml;
        break;
      } catch (b) {
        Qd(l, b);
      }
    while (!0);
    return t && l.shellSuspendCounter++, de = aa = null, dl = a, H.H = u, H.A = n, al === null && (bl = null, nl = 0, An()), i;
  }
  function Wv() {
    for (; al !== null; ) Kd(al);
  }
  function $v(l, t) {
    var e = dl;
    dl |= 2;
    var a = Vd(), u = Ld();
    bl !== l || nl !== t ? (yi = null, hi = yt() + 500, Ia(l, t)) : wa = ru(
      l,
      t
    );
    l: do
      try {
        if (vl !== 0 && al !== null) {
          t = al;
          var n = _t;
          t: switch (vl) {
            case 1:
              vl = 0, _t = null, Pa(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (wo(n)) {
                vl = 0, _t = null, wd(t);
                break;
              }
              t = function() {
                vl !== 2 && vl !== 9 || bl !== l || (vl = 7), ee(l);
              }, n.then(t, t);
              break l;
            case 3:
              vl = 7;
              break l;
            case 4:
              vl = 5;
              break l;
            case 7:
              wo(n) ? (vl = 0, _t = null, wd(t)) : (vl = 0, _t = null, Pa(l, t, n, 7));
              break;
            case 5:
              var i = null;
              switch (al.tag) {
                case 26:
                  i = al.memoizedState;
                case 5:
                case 27:
                  var c = al;
                  if (i ? Ym(i) : c.stateNode.complete) {
                    vl = 0, _t = null;
                    var f = c.sibling;
                    if (f !== null) al = f;
                    else {
                      var v = c.return;
                      v !== null ? (al = v, Ti(v)) : al = null;
                    }
                    break t;
                  }
              }
              vl = 0, _t = null, Pa(l, t, n, 5);
              break;
            case 6:
              vl = 0, _t = null, Pa(l, t, n, 6);
              break;
            case 8:
              qf(), Ml = 6;
              break l;
            default:
              throw Error(o(462));
          }
        }
        kv();
        break;
      } catch (b) {
        Qd(l, b);
      }
    while (!0);
    return de = aa = null, H.H = a, H.A = u, dl = e, al !== null ? 0 : (bl = null, nl = 0, An(), Ml);
  }
  function kv() {
    for (; al !== null && !v0(); )
      Kd(al);
  }
  function Kd(l) {
    var t = cd(l.alternate, l, Se);
    l.memoizedProps = l.pendingProps, t === null ? Ti(l) : al = t;
  }
  function wd(l) {
    var t = l, e = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = ld(
          e,
          t,
          t.pendingProps,
          t.type,
          void 0,
          nl
        );
        break;
      case 11:
        t = ld(
          e,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          nl
        );
        break;
      case 5:
        Vc(t);
        var a = t;
        a === Ll && (el ? (Un(a), a.tag === 5 && a.stateNode != null && (El = a.stateNode)) : (Un(a), el = !0));
      default:
        sd(e, t), t = al = Ho(t, Se), t = cd(e, t, Se);
    }
    l.memoizedProps = l.pendingProps, t === null ? Ti(l) : al = t;
  }
  function Pa(l, t, e, a) {
    de = aa = null, Vc(t), Ba = null, Du = 0;
    var u = t.return;
    try {
      if (Bv(
        l,
        u,
        t,
        e,
        nl
      )) {
        Ml = 1, In(
          l,
          xt(e, l.current)
        ), al = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw al = u, n;
      Ml = 1, In(
        l,
        xt(e, l.current)
      ), al = null;
      return;
    }
    t.flags & 32768 ? (el || a === 1 ? l = !0 : wa || (nl & 536870912) !== 0 ? l = !1 : (Be = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = $l.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Jd(t, l)) : Ti(t);
  }
  function Ti(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        Jd(
          t,
          Be
        );
        return;
      }
      l = t.return;
      var e = Zv(
        t.alternate,
        t,
        Se
      );
      if (e !== null) {
        al = e;
        return;
      }
      if (t = t.sibling, t !== null) {
        al = t;
        return;
      }
      al = t = l;
    } while (t !== null);
    Ml === 0 && (Ml = 5);
  }
  function Jd(l, t) {
    do {
      var e = Vv(l.alternate, l);
      if (e !== null) {
        e.flags &= 32767, al = e;
        return;
      }
      if (e = l.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !t && (l = l.sibling, l !== null)) {
        al = l;
        return;
      }
      al = l = e;
    } while (l !== null);
    Ml = 6, al = null;
  }
  function Fd(l, t, e, a, u, n, i, c, f, v, b, z) {
    l.cancelPendingCommit = null;
    do
      Ei();
    while (Al !== 0);
    if ((dl & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === l.current) throw Error(o(177));
      l === bl && (al = bl = null, nl = 0), ya = t, Zt = l, te = e, Hf = u, Yd = a, Iv(
        l,
        t,
        e,
        i,
        c,
        f,
        z
      );
    }
  }
  function Iv(l, t, e, a, u, n, i) {
    var c = t.lanes | t.childLanes;
    if (Rf = c, c |= gc, N0(
      l,
      e,
      c,
      a,
      u,
      n
    ), Wa = null, (e & 335544064) === e ? ($a = Av(l), a = 10262) : ($a = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, uh(sn, function() {
      return Qf(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), ii = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = H.T, H.T = null, u = w.p, w.p = 2, n = dl, dl |= 4;
      try {
        Lv(l, t, e);
      } finally {
        dl = n, w.p = u, H.T = a;
      }
    }
    Al = 1, ii ? Fa = Nh(
      i,
      l.containerInfo,
      $a,
      Bf,
      Gf,
      lh,
      Xf,
      Qf,
      Pv
    ) : (Bf(), Gf(), Xf());
  }
  function Pv(l) {
    if (Al !== 0) {
      var t = Zt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function lh() {
    Al === 3 && (Al = 0, Md(ya, Zt), Al = 4);
  }
  function Bf() {
    if (Al === 1) {
      Al = 0;
      var l = Zt, t = ya, e = te, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = H.T, H.T = null;
        var u = w.p;
        w.p = 2;
        var n = dl;
        dl |= 4;
        try {
          Qu = si = !1, Cd(t, l, e), e = Pf;
          var i = Oo(l.containerInfo), c = e.focusedElem, f = e.selectionRange;
          if (i !== c && c && c.ownerDocument && No(
            c.ownerDocument.documentElement,
            c
          )) {
            if (f !== null && dc(c)) {
              var v = f.start, b = f.end;
              if (b === void 0 && (b = v), "selectionStart" in c)
                c.selectionStart = v, c.selectionEnd = Math.min(
                  b,
                  c.value.length
                );
              else {
                var z = c.ownerDocument || document, d = z && z.defaultView || window;
                if (d.getSelection) {
                  var S = d.getSelection(), p = c.textContent.length, j = Math.min(f.start, p), P = f.end === void 0 ? j : Math.min(f.end, p);
                  !S.extend && j > P && (i = P, P = j, j = i);
                  var m = _o(
                    c,
                    j
                  ), s = _o(
                    c,
                    P
                  );
                  if (m && s && (S.rangeCount !== 1 || S.anchorNode !== m.node || S.anchorOffset !== m.offset || S.focusNode !== s.node || S.focusOffset !== s.offset)) {
                    var g = z.createRange();
                    g.setStart(m.node, m.offset), S.removeAllRanges(), j > P ? (S.addRange(g), S.extend(s.node, s.offset)) : (g.setEnd(s.node, s.offset), S.addRange(g));
                  }
                }
              }
            }
            for (z = [], S = c; S = S.parentNode; )
              S.nodeType === 1 && z.push({
                element: S,
                left: S.scrollLeft,
                top: S.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < z.length; c++) {
              var E = z[c];
              E.element.scrollLeft = E.left, E.element.scrollTop = E.top;
            }
          }
          cu = !!If, Pf = If = null;
        } finally {
          dl = n, w.p = u, H.T = a;
        }
      }
      l.current = t, Al = 2;
    }
  }
  function Gf() {
    if (Al === 2) {
      Al = 0;
      var l = Zt, t = ya, e = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || e) {
        e = H.T, H.T = null;
        var a = w.p;
        w.p = 2;
        var u = dl;
        dl |= 4;
        try {
          zd(l, t.alternate, t);
        } finally {
          dl = u, w.p = a, H.T = e;
        }
      }
      Al = 3;
    }
  }
  function Xf() {
    if (Al === 4 || Al === 3) {
      Al = 0;
      var l = Fa;
      Fa = null, h0();
      var t = Zt, e = ya, a = te, u = Yd, n = (a & 335544064) === a ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? Al = 5 : (Al = 0, ya = Zt = null, Wd(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Xe = null), Fi(a), e = e.stateNode, gt && typeof gt.onCommitFiberRoot == "function")
        try {
          gt.onCommitFiberRoot(
            ou,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        e = H.T, n = w.p, w.p = 2, H.T = null;
        try {
          for (var i = t.onRecoverableError, c = 0; c < u.length; c++) {
            var f = u[c];
            i(f.value, {
              componentStack: f.stack
            });
          }
        } finally {
          H.T = e, w.p = n;
        }
      }
      if (u = Wa, i = $a, $a = null, u !== null && (Wa = null, i === null && (i = []), l !== null))
        for (f = 0; f < u.length; f++)
          e = (0, u[f])(
            i
          ), e !== void 0 && l.finished.finally(e);
      (te & 3) !== 0 && Ei(), ee(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === gi ? Ku++ : (Ku = 0, gi = t) : (Ku = 0, gi = null), wu(0);
    }
  }
  function Wd(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, Au(t)));
  }
  function Ei() {
    return Fa !== null && (Fa.skipTransition(), Fa = null), Bf(), Gf(), Xf(), Qf();
  }
  function Qf() {
    if (Al !== 5) return !1;
    var l = Zt, t = Rf;
    Rf = 0;
    var e = Fi(te), a = H.T, u = w.p;
    try {
      w.p = 32 > e ? 32 : e, H.T = null, e = Hf, Hf = null;
      var n = Zt, i = te;
      if (Al = 0, ya = Zt = null, te = 0, (dl & 6) !== 0) throw Error(o(331));
      var c = dl;
      if (dl |= 4, Rd(n.current), xd(
        n,
        n.current,
        i,
        e
      ), dl = c, wu(0, !1), gt && typeof gt.onPostCommitFiberRoot == "function")
        try {
          gt.onPostCommitFiberRoot(ou, n);
        } catch {
        }
      return !0;
    } finally {
      w.p = u, H.T = a, Wd(l, t);
    }
  }
  function $d(l, t, e) {
    t = xt(e, t), t = af(l.stateNode, t, 2), l = Ue(l, t, 2), l !== null && (du(l, 2), ee(l));
  }
  function hl(l, t, e) {
    if (l.tag === 3)
      $d(l, l, e);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          $d(
            t,
            l,
            e
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Xe === null || !Xe.has(a))) {
            l = xt(e, l), e = wr(2), a = Ue(t, e, 2), a !== null && (Jr(
              e,
              a,
              t,
              l
            ), du(a, 2), ee(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Zf(l, t, e) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new Jv();
      var u = /* @__PURE__ */ new Set();
      a.set(t, u);
    } else
      u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
    u.has(e) || (Uf = !0, u.add(e), l = th.bind(null, l, t, e), t.then(l, l));
  }
  function th(l, t, e) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & e, l.warmLanes &= ~e, bl === l && (nl & e) === e && ((Ml === 4 || Ml === 3 && (nl & 62914560) === nl && 300 > yt() - vi) && (dl & 2) === 0 ? Ia(l, 0) : mi |= e, Ja === nl && (Ja = 0)), ee(l);
  }
  function kd(l, t) {
    t === 0 && (t = Hs()), l = la(l, t), l !== null && (du(l, t), ee(l));
  }
  function eh(l) {
    var t = l.memoizedState, e = 0;
    t !== null && (e = t.retryLane), kd(l, e);
  }
  function ah(l, t) {
    var e = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var a = l.stateNode, u = l.memoizedState;
        u !== null && (e = u.retryLane);
        break;
      case 19:
        a = l.stateNode;
        break;
      case 22:
        a = l.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    a !== null && a.delete(t), kd(l, e);
  }
  function uh(l, t) {
    return Li(l, t);
  }
  var lu = null, tu = null, Vf = !1, zi = !1, Lf = !1, Ze = 0;
  function ee(l) {
    l !== tu && l.next === null && (tu === null ? lu = tu = l : tu = tu.next = l), zi = !0, Vf || (Vf = !0, ih());
  }
  function wu(l, t) {
    if (!Lf && zi) {
      Lf = !0;
      do
        for (var e = !1, a = lu; a !== null; ) {
          if (l !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var i = a.suspendedLanes, c = a.pingedLanes;
              n = (1 << 31 - St(42 | l) + 1) - 1, n &= u & ~(i & ~c), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, tm(a, n));
          } else
            n = nl, n = mn(
              a,
              a === bl ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || ru(a, n) || (e = !0, tm(a, n));
          a = a.next;
        }
      while (e);
      Lf = !1;
    }
  }
  function nh() {
    Id();
  }
  function Id() {
    zi = Vf = !1;
    var l = 0;
    Ze !== 0 && gh() && (l = Ze);
    for (var t = yt(), e = null, a = lu; a !== null; ) {
      var u = a.next, n = Pd(a, t);
      n === 0 ? (a.next = null, e === null ? lu = u : e.next = u, u === null && (tu = e)) : (e = a, (l !== 0 || (n & 3) !== 0) && (zi = !0)), a = u;
    }
    Al !== 0 && Al !== 5 || wu(l), Ze !== 0 && (Ze = 0);
  }
  function Pd(l, t) {
    for (var e = l.suspendedLanes, a = l.pingedLanes, u = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - St(n), c = 1 << i, f = u[i];
      f === -1 ? ((c & e) === 0 || (c & a) !== 0) && (u[i] = _0(c, t)) : f <= t && (l.expiredLanes |= c), n &= ~c;
    }
    if (t = bl, e = nl, e = mn(
      l,
      l === t ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, e === 0 || l === t && (vl === 2 || vl === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && Ki(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((e & 3) === 0 || ru(l, e)) {
      if (t = e & -e, t === l.callbackPriority) return t;
      switch (a !== null && Ki(a), Fi(e)) {
        case 2:
        case 8:
          e = Us;
          break;
        case 32:
          e = sn;
          break;
        case 268435456:
          e = js;
          break;
        default:
          e = sn;
      }
      return a = lm.bind(null, l), e = Li(e, a), l.callbackPriority = t, l.callbackNode = e, t;
    }
    return a !== null && a !== null && Ki(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function lm(l, t) {
    if (Al !== 0 && Al !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var e = l.callbackNode;
    if (Ei() && l.callbackNode !== e)
      return null;
    var a = nl;
    return a = mn(
      l,
      l === bl ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (Gd(l, a, t), Pd(l, yt()), l.callbackNode != null && l.callbackNode === e ? lm.bind(null, l) : null);
  }
  function tm(l, t) {
    if (Ei()) return null;
    Gd(l, t, !0);
  }
  function ih() {
    bh(function() {
      (dl & 6) !== 0 ? Li(
        xs,
        nh
      ) : Id();
    });
  }
  function Kf() {
    if (Ze === 0) {
      var l = ia;
      l === 0 && (l = on, on <<= 1, (on & 261888) === 0 && (on = 256)), Ze = l;
    }
    return Ze;
  }
  function em(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : Sn(l);
  }
  function ch(l, t, e, a, u) {
    if (t === "submit" && e && e.stateNode === u) {
      var n = em(
        (u[ft] || null).action
      ), i = a.submitter;
      i && (t = (t = i[ft] || null) ? em(t.formAction) : i.getAttribute("formAction"), t !== null && (n = t, i = null));
      var c = new zn(
        "action",
        "action",
        null,
        a,
        u
      );
      l.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Ze !== 0) {
                  var f = new FormData(u, i);
                  Ic(
                    e,
                    {
                      pending: !0,
                      data: f,
                      method: u.method,
                      action: n
                    },
                    null,
                    f
                  );
                }
              } else
                typeof n == "function" && (c.preventDefault(), f = new FormData(u, i), Ic(
                  e,
                  {
                    pending: !0,
                    data: f,
                    method: u.method,
                    action: n
                  },
                  n,
                  f
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var wf = 0; wf < yc.length; wf++) {
    var Jf = yc[wf], fh = Jf.toLowerCase(), sh = Jf[0].toUpperCase() + Jf.slice(1);
    Bt(
      fh,
      "on" + sh
    );
  }
  Bt(Co, "onAnimationEnd"), Bt(Do, "onAnimationIteration"), Bt(Mo, "onAnimationStart"), Bt("dblclick", "onDoubleClick"), Bt("focusin", "onFocus"), Bt("focusout", "onBlur"), Bt(Sv, "onTransitionRun"), Bt(bv, "onTransitionStart"), Bt(Tv, "onTransitionCancel"), Bt(xo, "onTransitionEnd"), _a("onMouseEnter", ["mouseout", "mouseover"]), _a("onMouseLeave", ["mouseout", "mouseover"]), _a("onPointerEnter", ["pointerout", "pointerover"]), _a("onPointerLeave", ["pointerout", "pointerover"]), ke(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ke(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ke("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ke(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ke(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ke(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Ju = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), oh = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ju)
  );
  function am(l, t) {
    t = (t & 4) !== 0;
    for (var e = 0; e < l.length; e++) {
      var a = l[e], u = a.event;
      a = a.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var i = a.length - 1; 0 <= i; i--) {
            var c = a[i], f = c.instance, v = c.currentTarget;
            if (c = c.listener, f !== n && u.isPropagationStopped())
              break l;
            n = c, u.currentTarget = v;
            try {
              n(u);
            } catch (b) {
              On(b);
            }
            u.currentTarget = null, n = f;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (c = a[i], f = c.instance, v = c.currentTarget, c = c.listener, f !== n && u.isPropagationStopped())
              break l;
            n = c, u.currentTarget = v;
            try {
              n(u);
            } catch (b) {
              On(b);
            }
            u.currentTarget = null, n = f;
          }
      }
    }
  }
  function ul(l, t) {
    var e = t[Qs];
    e === void 0 && (e = t[Qs] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    e.has(a) || (um(t, l, 2, !1), e.add(a));
  }
  function Ff(l, t, e) {
    var a = 0;
    t && (a |= 4), um(
      e,
      l,
      a,
      t
    );
  }
  var _i = "_reactListening" + Math.random().toString(36).slice(2);
  function Wf(l) {
    if (!l[_i]) {
      l[_i] = !0, Ls.forEach(function(e) {
        e !== "selectionchange" && (oh.has(e) || Ff(e, !1, l), Ff(e, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[_i] || (t[_i] = !0, Ff("selectionchange", !1, t));
    }
  }
  function um(l, t, e, a) {
    switch (Jm(t)) {
      case 2:
        var u = ey;
        break;
      case 8:
        u = ay;
        break;
      default:
        u = hs;
    }
    e = u.bind(
      null,
      t,
      e,
      l
    ), u = void 0, !ec || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), a ? u !== void 0 ? l.addEventListener(t, e, {
      capture: !0,
      passive: u
    }) : l.addEventListener(t, e, !0) : u !== void 0 ? l.addEventListener(t, e, {
      passive: u
    }) : l.addEventListener(t, e, !1);
  }
  function $f(l, t, e, a, u) {
    var n = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      l: for (; ; ) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var c = a.stateNode.containerInfo;
          if (c === u) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var f = i.tag;
              if ((f === 3 || f === 4) && i.stateNode.containerInfo === u)
                return;
              i = i.return;
            }
          for (; c !== null; ) {
            if (i = $e(c), i === null) return;
            if (f = i.tag, f === 5 || f === 6 || f === 26 || f === 27) {
              a = n = i;
              continue l;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    ao(function() {
      var v = n, b = lc(e), z = [];
      l: {
        var d = Uo.get(l);
        if (d !== void 0) {
          var S = zn, p = l;
          switch (l) {
            case "keypress":
              if (Tn(e) === 0) break l;
            case "keydown":
            case "keyup":
              S = F0;
              break;
            case "focusin":
              p = "focus", S = ic;
              break;
            case "focusout":
              p = "blur", S = ic;
              break;
            case "beforeblur":
            case "afterblur":
              S = ic;
              break;
            case "click":
              if (e.button === 2) break l;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              S = io;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              S = q0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              S = P0;
              break;
            case Co:
            case Do:
            case Mo:
              S = G0;
              break;
            case xo:
              S = tv;
              break;
            case "scroll":
            case "scrollend":
              S = R0;
              break;
            case "wheel":
              S = av;
              break;
            case "copy":
            case "cut":
            case "paste":
              S = Q0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              S = fo;
              break;
            case "submit":
              S = k0;
              break;
            case "toggle":
            case "beforetoggle":
              S = nv;
          }
          var j = (t & 4) !== 0, P = !j && (l === "scroll" || l === "scrollend"), m = j ? d !== null ? d + "Capture" : null : d;
          j = [];
          for (var s = v, g; s !== null; ) {
            var E = s;
            if (g = E.stateNode, E = E.tag, E !== 5 && E !== 26 && E !== 27 || g === null || m === null || (E = hu(s, m), E != null && j.push(
              Fu(s, E, g)
            )), P) break;
            s = s.return;
          }
          0 < j.length && (d = new S(
            d,
            p,
            null,
            e,
            b
          ), z.push({ event: d, listeners: j }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (S = l === "mouseover" || l === "pointerover", d = l === "mouseout" || l === "pointerout", S && e !== Pi && (p = e.relatedTarget || e.fromElement) && ($e(p) || p[Ta]))
            break l;
          (d || S) && (p = b.window === b ? b : (S = b.ownerDocument) ? S.defaultView || S.parentWindow : window, d ? (S = e.relatedTarget || e.toElement, d = v, S = S ? $e(S) : null, S !== null && (P = V(S), j = S.tag, S !== P || j !== 5 && j !== 27 && j !== 6) && (S = null)) : (d = null, S = v), d !== S && (j = io, E = "onMouseLeave", m = "onMouseEnter", s = "mouse", (l === "pointerout" || l === "pointerover") && (j = fo, E = "onPointerLeave", m = "onPointerEnter", s = "pointer"), P = d == null ? p : vu(d), g = S == null ? p : vu(S), p = new j(
            E,
            s + "leave",
            d,
            e,
            b
          ), p.target = P, p.relatedTarget = g, E = null, $e(b) === v && (j = new j(
            m,
            s + "enter",
            S,
            e,
            b
          ), j.target = g, j.relatedTarget = P, E = j), P = E, j = d && S ? Ul(
            d,
            S,
            rh
          ) : null, d !== null && nm(
            z,
            p,
            d,
            j,
            !1
          ), S !== null && P !== null && nm(
            z,
            P,
            S,
            j,
            !0
          )));
        }
        l: {
          if (d = v ? vu(v) : window, S = d.nodeName && d.nodeName.toLowerCase(), S === "select" || S === "input" && d.type === "file")
            var x = go;
          else if (ho(d))
            if (So)
              x = hv;
            else {
              x = mv;
              var il = dv;
            }
          else
            S = d.nodeName, !S || S.toLowerCase() !== "input" || d.type !== "checkbox" && d.type !== "radio" ? v && Ii(v.elementType) && (x = go) : x = vv;
          if (x && (x = x(l, v))) {
            yo(
              z,
              x,
              e,
              b
            );
            break l;
          }
          il && il(l, d, v);
        }
        switch (il = v ? vu(v) : window, l) {
          case "focusin":
            (ho(il) || il.contentEditable === "true") && (Da = il, mc = v, _u = null);
            break;
          case "focusout":
            _u = mc = Da = null;
            break;
          case "mousedown":
            vc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            vc = !1, Ao(z, e, b);
            break;
          case "selectionchange":
            if (gv) break;
          case "keydown":
          case "keyup":
            Ao(z, e, b);
        }
        var Y;
        if (fc)
          l: {
            switch (l) {
              case "compositionstart":
                var Z = "onCompositionStart";
                break l;
              case "compositionend":
                Z = "onCompositionEnd";
                break l;
              case "compositionupdate":
                Z = "onCompositionUpdate";
                break l;
            }
            Z = void 0;
          }
        else
          Ca ? mo(l, e) && (Z = "onCompositionEnd") : l === "keydown" && e.keyCode === 229 && (Z = "onCompositionStart");
        Z && (so && e.locale !== "ko" && (Ca || Z !== "onCompositionStart" ? Z === "onCompositionEnd" && Ca && (Y = uo()) : (_e = b, ac = "value" in _e ? _e.value : _e.textContent, Ca = !0)), il = Ni(v, Z), 0 < il.length && (Z = new co(
          Z,
          l,
          null,
          e,
          b
        ), z.push({ event: Z, listeners: il }), Y ? Z.data = Y : (Y = vo(e), Y !== null && (Z.data = Y)))), (Y = cv ? fv(l, e) : sv(l, e)) && (Z = Ni(v, "onBeforeInput"), 0 < Z.length && (il = new co(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          b
        ), z.push({
          event: il,
          listeners: Z
        }), il.data = Y)), ch(
          z,
          l,
          v,
          e,
          b
        );
      }
      am(z, t);
    });
  }
  function Fu(l, t, e) {
    return {
      instance: l,
      listener: t,
      currentTarget: e
    };
  }
  function Ni(l, t) {
    for (var e = t + "Capture", a = []; l !== null; ) {
      var u = l, n = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || n === null || (u = hu(l, e), u != null && a.unshift(
        Fu(l, u, n)
      ), u = hu(l, t), u != null && a.push(
        Fu(l, u, n)
      )), l.tag === 3) return a;
      l = l.return;
    }
    return [];
  }
  function rh(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function nm(l, t, e, a, u) {
    for (var n = t._reactName, i = []; e !== null && e !== a; ) {
      var c = e, f = c.alternate, v = c.stateNode;
      if (c = c.tag, f !== null && f === a) break;
      c !== 5 && c !== 26 && c !== 27 || v === null || (f = v, u ? (v = hu(e, n), v != null && i.unshift(
        Fu(e, v, f)
      )) : u || (v = hu(e, n), v != null && i.push(
        Fu(e, v, f)
      ))), e = e.return;
    }
    i.length !== 0 && l.push({ event: t, listeners: i });
  }
  var dh = /\r\n?/g, mh = /\u0000|\uFFFD/g;
  function im(l) {
    return (typeof l == "string" ? l : "" + l).replace(dh, `
`).replace(mh, "");
  }
  function cm(l, t) {
    return t = im(t), im(l) === t;
  }
  function yl(l, t, e, a, u, n) {
    switch (e) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Oa(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Oa(l, "" + a);
        else return;
        break;
      case "className":
        gn(l, "class", a);
        break;
      case "tabIndex":
        gn(l, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        gn(l, e, a);
        break;
      case "style":
        to(l, a, n);
        return;
      case "data":
        if (t !== "object") {
          gn(l, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || e !== "href")) {
          l.removeAttribute(e);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = Sn(a), l.setAttribute(e, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          l.setAttribute(
            e,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (e === "formAction" ? (t !== "input" && yl(l, t, "name", u.name, u, null), yl(
            l,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), yl(
            l,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), yl(
            l,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (yl(l, t, "encType", u.encType, u, null), yl(l, t, "method", u.method, u, null), yl(l, t, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = Sn(a), l.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (l.onclick = wt);
        return;
      case "onScroll":
        a != null && ul("scroll", l);
        return;
      case "onScrollEnd":
        a != null && ul("scrollend", l);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(o(60));
            n?.__html !== e && (l.innerHTML = e);
          }
        }
        break;
      case "multiple":
        l.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        l.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          l.removeAttribute("xlink:href");
          break;
        }
        e = Sn(a), l.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          e
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, "") : l.removeAttribute(e);
        break;
      case "capture":
      case "download":
        a === !0 ? l.setAttribute(e, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? l.removeAttribute(e) : l.setAttribute(e, a);
        break;
      case "popover":
        ul("beforetoggle", l), ul("toggle", l), yn(l, "popover", a);
        break;
      case "xlinkActuate":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        ie(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        ie(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        ie(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        yn(l, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = U0.get(e) || e, yn(l, e, a);
        else return;
    }
    ol = !0;
  }
  function kf(l, t, e, a, u, n) {
    switch (e) {
      case "style":
        to(l, a, n);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(o(60));
            n?.__html !== e && (l.innerHTML = e);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Oa(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Oa(l, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && ul("scroll", l);
        return;
      case "onScrollEnd":
        a != null && ul("scrollend", l);
        return;
      case "onClick":
        a != null && (l.onclick = wt);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Ks.hasOwnProperty(e))
          l: {
            if (e[0] === "o" && e[1] === "n" && (u = e.endsWith("Capture"), n = e.slice(2, u ? e.length - 7 : void 0), t = l[ft] || null, t = t != null ? t[e] : null, typeof t == "function" && l.removeEventListener(n, t, u), typeof a == "function")) {
              typeof t != "function" && t !== null && (e in l ? l[e] = null : l.hasAttribute(e) && l.removeAttribute(e)), l.addEventListener(n, a, u);
              break l;
            }
            ol = !0, e in l ? l[e] = a : a === !0 ? l.setAttribute(e, "") : yn(l, e, a);
          }
        return;
    }
    ol = !0;
  }
  function Pl(l, t, e) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        ul("error", l), ul("load", l);
        var a = !1, u = !1, n;
        for (n in e)
          if (e.hasOwnProperty(n)) {
            var i = e[n];
            if (i != null)
              switch (n) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, t));
                default:
                  yl(l, t, n, i, e, null);
              }
          }
        u && yl(l, t, "srcSet", e.srcSet, e, null), a && yl(l, t, "src", e.src, e, null);
        return;
      case "input":
        ul("invalid", l);
        var c = n = i = u = null, f = null, v = null;
        for (a in e)
          if (e.hasOwnProperty(a)) {
            var b = e[a];
            if (b != null)
              switch (a) {
                case "name":
                  u = b;
                  break;
                case "type":
                  i = b;
                  break;
                case "checked":
                  f = b;
                  break;
                case "defaultChecked":
                  v = b;
                  break;
                case "value":
                  n = b;
                  break;
                case "defaultValue":
                  c = b;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (b != null)
                    throw Error(o(137, t));
                  break;
                default:
                  yl(l, t, a, b, e, null);
              }
          }
        ks(
          l,
          n,
          c,
          f,
          v,
          i,
          u,
          !1
        );
        return;
      case "select":
        ul("invalid", l), a = i = n = null;
        for (u in e)
          if (e.hasOwnProperty(u) && (c = e[u], c != null))
            switch (u) {
              case "value":
                n = c;
                break;
              case "defaultValue":
                i = c;
                break;
              case "multiple":
                a = c;
              default:
                yl(l, t, u, c, e, null);
            }
        t = n, e = i, l.multiple = !!a, t != null ? Na(l, !!a, t, !1) : e != null && Na(l, !!a, e, !0);
        return;
      case "textarea":
        ul("invalid", l), n = u = a = null;
        for (i in e)
          if (e.hasOwnProperty(i) && (c = e[i], c != null))
            switch (i) {
              case "value":
                a = c;
                break;
              case "defaultValue":
                u = c;
                break;
              case "children":
                n = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(o(91));
                break;
              default:
                yl(l, t, i, c, e, null);
            }
        Ps(l, a, u, n);
        return;
      case "option":
        for (f in e)
          e.hasOwnProperty(f) && (a = e[f], a != null) && (f === "selected" ? l.selected = a && typeof a != "function" && typeof a != "symbol" : yl(l, t, f, a, e, null));
        return;
      case "dialog":
        ul("beforetoggle", l), ul("toggle", l), ul("cancel", l), ul("close", l);
        break;
      case "iframe":
      case "object":
        ul("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Ju.length; a++)
          ul(Ju[a], l);
        break;
      case "image":
        ul("error", l), ul("load", l);
        break;
      case "details":
        ul("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        ul("error", l), ul("load", l);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (v in e)
          if (e.hasOwnProperty(v) && (a = e[v], a != null))
            switch (v) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                yl(l, t, v, a, e, null);
            }
        return;
      default:
        if (Ii(t)) {
          for (b in e)
            e.hasOwnProperty(b) && (a = e[b], a !== void 0 && kf(
              l,
              t,
              b,
              a,
              e,
              void 0
            ));
          return;
        }
    }
    for (c in e)
      e.hasOwnProperty(c) && (a = e[c], a != null && yl(l, t, c, a, e, null));
  }
  var vh = {};
  function hh(l, t, e, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var u = null, n = null, i = null, c = null, f = null, v = null, b = null;
        for (S in e) {
          var z = e[S];
          if (e.hasOwnProperty(S) && z != null)
            switch (S) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                f = z;
              default:
                a.hasOwnProperty(S) || yl(l, t, S, null, a, z);
            }
        }
        for (var d in a) {
          var S = a[d];
          if (z = e[d], a.hasOwnProperty(d) && (S != null || z != null))
            switch (d) {
              case "type":
                S !== z && (ol = !0), n = S;
                break;
              case "name":
                S !== z && (ol = !0), u = S;
                break;
              case "checked":
                S !== z && (ol = !0), v = S;
                break;
              case "defaultChecked":
                S !== z && (ol = !0), b = S;
                break;
              case "value":
                S !== z && (ol = !0), i = S;
                break;
              case "defaultValue":
                S !== z && (ol = !0), c = S;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (S != null)
                  throw Error(o(137, t));
                break;
              default:
                S !== z && yl(
                  l,
                  t,
                  d,
                  S,
                  a,
                  z
                );
            }
        }
        $i(
          l,
          i,
          c,
          f,
          v,
          b,
          n,
          u
        );
        return;
      case "select":
        S = i = c = d = null;
        for (n in e)
          if (f = e[n], e.hasOwnProperty(n) && f != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                S = f;
              default:
                a.hasOwnProperty(n) || yl(
                  l,
                  t,
                  n,
                  null,
                  a,
                  f
                );
            }
        for (u in a)
          if (n = a[u], f = e[u], a.hasOwnProperty(u) && (n != null || f != null))
            switch (u) {
              case "value":
                n !== f && (ol = !0), d = n;
                break;
              case "defaultValue":
                n !== f && (ol = !0), c = n;
                break;
              case "multiple":
                n !== f && (ol = !0), i = n;
              default:
                n !== f && yl(
                  l,
                  t,
                  u,
                  n,
                  a,
                  f
                );
            }
        t = c, e = i, a = S, d != null ? Na(l, !!e, d, !1) : !!a != !!e && (t != null ? Na(l, !!e, t, !0) : Na(l, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        S = d = null;
        for (c in e)
          if (u = e[c], e.hasOwnProperty(c) && u != null && !a.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                yl(l, t, c, null, a, u);
            }
        for (i in a)
          if (u = a[i], n = e[i], a.hasOwnProperty(i) && (u != null || n != null))
            switch (i) {
              case "value":
                u !== n && (ol = !0), d = u;
                break;
              case "defaultValue":
                u !== n && (ol = !0), S = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(o(91));
                break;
              default:
                u !== n && yl(l, t, i, u, a, n);
            }
        Is(l, d, S);
        return;
      case "option":
        for (var p in e)
          d = e[p], e.hasOwnProperty(p) && d != null && !a.hasOwnProperty(p) && (p === "selected" ? l.selected = !1 : yl(
            l,
            t,
            p,
            null,
            a,
            d
          ));
        for (f in a)
          d = a[f], S = e[f], a.hasOwnProperty(f) && d !== S && (d != null || S != null) && (f === "selected" ? (d !== S && (ol = !0), l.selected = d && typeof d != "function" && typeof d != "symbol") : yl(
            l,
            t,
            f,
            d,
            a,
            S
          ));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var j in e)
          d = e[j], e.hasOwnProperty(j) && d != null && !a.hasOwnProperty(j) && yl(l, t, j, null, a, d);
        for (v in a)
          if (d = a[v], S = e[v], a.hasOwnProperty(v) && d !== S && (d != null || S != null))
            switch (v) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (d != null)
                  throw Error(o(137, t));
                break;
              default:
                yl(
                  l,
                  t,
                  v,
                  d,
                  a,
                  S
                );
            }
        return;
      default:
        if (Ii(t)) {
          for (var P in e)
            d = e[P], e.hasOwnProperty(P) && d !== void 0 && !a.hasOwnProperty(P) && kf(
              l,
              t,
              P,
              void 0,
              a,
              d
            );
          for (b in a)
            d = a[b], S = e[b], !a.hasOwnProperty(b) || d === S || d === void 0 && S === void 0 || kf(
              l,
              t,
              b,
              d,
              a,
              S
            );
          return;
        }
    }
    for (var m in e)
      d = e[m], e.hasOwnProperty(m) && d != null && !a.hasOwnProperty(m) && yl(l, t, m, null, a, d);
    for (z in a)
      d = a[z], S = e[z], !a.hasOwnProperty(z) || d === S || d == null && S == null || yl(l, t, z, d, a, S);
  }
  function fm(l) {
    switch (l) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function yh() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
        var u = e[a], n = u.transferSize, i = u.initiatorType, c = u.duration;
        if (n && c && fm(i)) {
          for (i = 0, c = u.responseEnd, a += 1; a < e.length; a++) {
            var f = e[a], v = f.startTime;
            if (v > c) break;
            var b = f.transferSize, z = f.initiatorType;
            b && fm(z) && (f = f.responseEnd, i += b * (f < c ? 1 : (c - v) / (f - v)));
          }
          if (--a, t += 8 * (n + i) / (u.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var If = null, Pf = null;
  function Wu(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function sm(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function om(l, t) {
    if (l === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return l === 1 && t === "foreignObject" ? 0 : l;
  }
  function rm(l, t, e, a) {
    return e = Wu(
      e
    ).createElement(l), e[Fl] = a, e[ft] = t, Pl(e, l, t), Vl(e), e;
  }
  function ls(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var ts = null;
  function gh() {
    var l = window.event;
    return l && l.type === "popstate" ? l === ts ? !1 : (ts = l, !0) : (ts = null, !1);
  }
  var es = typeof setTimeout == "function" ? setTimeout : void 0, Sh = typeof clearTimeout == "function" ? clearTimeout : void 0, dm = typeof Promise == "function" ? Promise : void 0, mm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : es, bh = typeof queueMicrotask == "function" ? queueMicrotask : typeof dm < "u" ? function(l) {
    return dm.resolve(null).then(l).catch(Th);
  } : es;
  function Th(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Ve(l) {
    return l === "head";
  }
  function vm(l, t) {
    var e = t, a = 0;
    do {
      var u = e.nextSibling;
      if (l.removeChild(e), u && u.nodeType === 8)
        if (e = u.data, e === "/$" || e === "/&") {
          if (a === 0) {
            l.removeChild(u), fu(t);
            return;
          }
          a--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
          a++;
        else if (e === "html")
          os(
            l.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = l.ownerDocument.head, os(e);
          for (var n = e.firstChild; n; ) {
            var i = n.nextSibling, c = n.nodeName;
            n[mu] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = i;
          }
        } else
          e === "body" && os(l.ownerDocument.body);
      e = u;
    } while (e);
    fu(t);
  }
  function hm(l, t) {
    var e = l;
    l = 0;
    do {
      var a = e.nextSibling;
      if (e.nodeType === 1 ? t ? (e._stashedDisplay = e.style.display, e.style.display = "none") : (e.style.display = e._stashedDisplay || "", e.getAttribute("style") === "" && e.removeAttribute("style")) : e.nodeType === 3 && (t ? (e._stashedText = e.nodeValue, e.nodeValue = "") : e.nodeValue = e._stashedText || ""), a && a.nodeType === 8)
        if (e = a.data, e === "/$") {
          if (l === 0) break;
          l--;
        } else
          e !== "$" && e !== "$?" && e !== "$~" && e !== "$!" || l++;
      e = a;
    } while (e);
  }
  function ym(l, t, e) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, l.style.viewTransitionName = t, e != null && (l.style.viewTransitionClass = e), e = getComputedStyle(l), e.display === "inline") {
      if (t = l.getClientRects(), t.length === 1) var a = 1;
      else
        for (var u = a = 0; u < t.length; u++) {
          var n = t[u];
          0 < n.width && 0 < n.height && a++;
        }
      a === 1 && (l = l.style, l.display = t.length === 1 ? "inline-block" : "block", l.marginTop = "-" + e.paddingTop, l.marginBottom = "-" + e.paddingBottom);
    }
  }
  function gm(l, t) {
    l = l.style, t = t.style;
    var e = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (e = t.display, l.display = e == null || typeof e == "boolean" ? "" : e, e = t.margin, e != null ? l.margin = e : (e = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = e == null || typeof e == "boolean" ? "" : e, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Eh(l, t, e) {
    return e = e.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= e.innerHeight && l.left <= e.innerWidth
    };
  }
  function as(l) {
    var t = l.getBoundingClientRect(), e = getComputedStyle(l);
    return Eh(t, e, l);
  }
  function zh(l) {
    return l.documentElement.clientHeight;
  }
  function _h(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function Nh(l, t, e, a, u, n, i, c, f) {
    var v = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var b = v.startViewTransition({
        update: function() {
          var d = v.defaultView, S = d.navigation && d.navigation.transition, p = v.fonts.status;
          a();
          var j = [];
          if (p === "loaded" && (zh(v), v.fonts.status === "loading" && j.push(v.fonts.ready)), p = j.length, l !== null)
            for (var P = l.suspenseyImages, m = 0, s = 0; s < P.length; s++) {
              var g = P[s];
              if (!g.complete) {
                var E = g.getBoundingClientRect();
                if (0 < E.bottom && 0 < E.right && E.top < d.innerHeight && E.left < d.innerWidth) {
                  if (m += Bm(g), m > pi) {
                    j.length = p;
                    break;
                  }
                  g = new Promise(
                    _h.bind(g)
                  ), j.push(g);
                }
              }
            }
          if (0 < j.length)
            return d = Promise.race([
              Promise.all(j),
              new Promise(function(x) {
                return setTimeout(x, 500);
              })
            ]).then(u, u), (S ? Promise.allSettled([S.finished, d]) : d).then(n, n);
          if (u(), S)
            return S.finished.then(
              n,
              n
            );
          n();
        },
        types: e
      });
      v.__reactViewTransition = b;
      var z = [];
      return b.ready.then(
        function() {
          for (var d = v.documentElement.getAnimations({
            subtree: !0
          }), S = 0; S < d.length; S++) {
            var p = d[S], j = p.effect, P = j.pseudoElement;
            if (P != null && P.startsWith("::view-transition")) {
              z.push(p), p = j.getKeyframes();
              for (var m = P = void 0, s = !0, g = 0; g < p.length; g++) {
                var E = p[g], x = E.width;
                if (P === void 0) P = x;
                else if (P !== x) {
                  s = !1;
                  break;
                }
                if (x = E.height, m === void 0) m = x;
                else if (m !== x) {
                  s = !1;
                  break;
                }
                delete E.width, delete E.height, E.transform === "none" && delete E.transform;
              }
              s && P !== void 0 && m !== void 0 && (j.setKeyframes(p), s = getComputedStyle(
                j.target,
                j.pseudoElement
              ), s.width !== P || s.height !== m) && (s = p[0], s.width = P, s.height = m, s = p[p.length - 1], s.width = P, s.height = m, j.setKeyframes(p));
            }
          }
          i();
        },
        function(d) {
          v.__reactViewTransition === b && (v.__reactViewTransition = null);
          try {
            typeof d == "object" && d !== null && d.name === "InvalidStateError" && (d.message === "View transition was skipped because document visibility state is hidden." || d.message === "Skipping view transition because document visibility state has become hidden." || d.message === "Skipping view transition because viewport size changed." || d.message === "Transition was aborted because of invalid state") && (d = null), d !== null && f(d);
          } finally {
            a(), u(), i();
          }
        }
      ), b.finished.finally(function() {
        for (var d = 0; d < z.length; d++)
          z[d].cancel();
        v.__reactViewTransition === b && (v.__reactViewTransition = null), c();
      }), b;
    } catch {
      return a(), u(), i(), null;
    }
  }
  function ga(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  ga.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : W({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, ga.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, e = l.getAnimations({ subtree: !0 }), a = [], u = 0; u < e.length; u++) {
      var n = e[u].effect;
      n !== null && n.target === l && n.pseudoElement === t && a.push(e[u]);
    }
    return a;
  }, ga.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Sm(l) {
    return {
      name: l,
      group: new ga("group", l),
      imagePair: new ga("image-pair", l),
      old: new ga("old", l),
      new: new ga("new", l)
    };
  }
  function At(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  At.prototype.addEventListener = function(l, t, e) {
    var a = null, u = null;
    if (!(e != null && typeof e != "boolean" && (a = e.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (Tm(n, l, t, e) === -1) {
        var i = this, c = t;
        e != null && typeof e != "boolean" && e.once === !0 && (c = function(f) {
          i.removeEventListener(
            l,
            t,
            e
          ), typeof t == "function" ? t.call(this, f) : t.handleEvent(f);
        }), a !== null && (u = i.removeEventListener.bind(
          i,
          l,
          t,
          e
        ), a.addEventListener("abort", u, { once: !0 }), u = a.removeEventListener.bind(a, "abort", u)), a = eu(e), n.push({
          type: l,
          listener: t,
          optionsOrUseCapture: e,
          attachedListener: c,
          cleanup: u
        }), T(
          this._fragmentFiber.child,
          !1,
          Oh,
          l,
          c,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function Oh(l, t, e, a) {
    return q(l).addEventListener(
      t,
      e,
      a
    ), !1;
  }
  At.prototype.removeEventListener = function(l, t, e) {
    var a = this._eventListeners;
    if (a !== null && (t = Tm(
      a,
      l,
      t,
      e
    ), t !== -1)) {
      var u = a[t];
      e = u.attachedListener;
      var n = u.cleanup;
      u = eu(u.optionsOrUseCapture), T(
        this._fragmentFiber.child,
        !1,
        Ah,
        l,
        e,
        u
      ), a.splice(t, 1), n !== null && n();
    }
  };
  function Ah(l, t, e, a) {
    return q(l).removeEventListener(
      t,
      e,
      a
    ), !1;
  }
  function eu(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function bm(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function Tm(l, t, e, a) {
    if (l.length === 0) return -1;
    a = bm(a);
    for (var u = 0; u < l.length; u++) {
      var n = l[u];
      if (n.type === t && n.listener === e && bm(n.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  At.prototype.dispatchEvent = function(l) {
    var t = _(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = q(t);
    var e = this._eventListeners;
    if (e !== null && 0 < e.length || !l.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (e)
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.addEventListener(
            n.type,
            n.attachedListener,
            eu(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), l = a.dispatchEvent(l), e)
        for (u = 0; u < e.length; u++)
          n = e[u], a.removeEventListener(
            n.type,
            n.attachedListener,
            eu(n.optionsOrUseCapture)
          );
      return t.removeChild(a), l;
    }
    return t.dispatchEvent(l);
  }, At.prototype.focus = function(l) {
    T(
      this._fragmentFiber.child,
      !0,
      Em,
      l,
      void 0,
      void 0
    );
  };
  function Em(l, t) {
    return l.tag === 6 ? !1 : (l = q(l), Bh(l, t));
  }
  At.prototype.focusLast = function(l) {
    var t = [];
    T(
      this._fragmentFiber.child,
      !0,
      us,
      t,
      void 0,
      void 0
    );
    for (var e = t.length - 1; 0 <= e && !Em(t[e], l); e--) ;
  };
  function us(l, t) {
    return t.push(l), !1;
  }
  At.prototype.blur = function() {
    var l = _(
      this._fragmentFiber
    );
    l !== null && (l = q(l), l = Wu(l).activeElement, l !== null && T(
      this._fragmentFiber.child,
      !1,
      ph,
      l,
      void 0,
      void 0
    ));
  };
  function ph(l, t) {
    return l.tag === 6 ? !1 : (l = q(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  At.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), T(
      this._fragmentFiber.child,
      !1,
      Ch,
      l,
      void 0,
      void 0
    );
  };
  function Ch(l, t) {
    return l.tag === 6 || (l = q(l), t.observe(l)), !1;
  }
  At.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), T(
        this._fragmentFiber.child,
        !1,
        Dh,
        l,
        void 0,
        void 0
      );
      for (var e = t = 0; e < Vt.length; e++) {
        var a = Vt[e];
        a.fragmentInstance === this && a.observer === l ? l.unobserve(a.instance) : Vt[t++] = a;
      }
      Vt.length = t;
    }
  };
  function Dh(l, t) {
    return l.tag === 6 || (l = q(l), t.unobserve(l)), !1;
  }
  var Vt = [], ns = !1;
  function Mh(l, t, e) {
    Vt.push({
      fragmentInstance: l,
      observer: t,
      instance: e
    }), ns || (ns = !0, Gh(function() {
      ns = !1;
      var a = Vt;
      Vt = [];
      for (var u = 0; u < a.length; u++) {
        var n = a[u];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  At.prototype.getClientRects = function() {
    var l = [];
    return T(
      this._fragmentFiber.child,
      !1,
      xh,
      l,
      void 0,
      void 0
    ), l;
  };
  function xh(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var e = l.ownerDocument.createRange();
      e.selectNodeContents(l), t.push.apply(t, e.getClientRects());
    } else
      l = q(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  At.prototype.getRootNode = function(l) {
    var t = _(
      this._fragmentFiber
    );
    return t === null ? this : q(t).getRootNode(l);
  }, At.prototype.compareDocumentPosition = function(l) {
    var t = _(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    T(
      this._fragmentFiber.child,
      !1,
      us,
      e,
      void 0,
      void 0
    );
    var a = q(t);
    if (e.length === 0) {
      if (e = a, k(this._fragmentFiber)) {
        l: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break l;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (e = t);
      }
      t = this._fragmentFiber;
      var u = a = e.compareDocumentPosition(l);
      return e === l ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = Ol(t)[1], e === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (l = q(e).compareDocumentPosition(
        l
      ), u = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = q(e[0]), u = q(e[e.length - 1]);
    var n = k(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = t.compareDocumentPosition(l), c = u.compareDocumentPosition(l), f = i & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return c = a && n && i & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && u === l || f || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && u === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Uh(
      t,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Uh(l, t, e, a, u) {
    var n = $e(u);
    if (l & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (e = !!n)
        l: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === t || n.alternate === t)) {
              e = !0;
              break l;
            }
            n = n.return;
          }
          e = !1;
        }
      return e;
    }
    if (l & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = u.ownerDocument, u === n || u === n.documentElement || u === n.body;
      l: {
        for (n = t, t = _(t); n !== null; ) {
          if (!(n.tag !== 5 && n.tag !== 3 && n.tag !== 27 || n !== t && n.alternate !== t)) {
            n = !0;
            break l;
          }
          n = n.return;
        }
        n = !1;
      }
      return n;
    }
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === e) && (t = Ul(
      e,
      n,
      Rl
    ), t === null ? t = !1 : (T(
      t,
      !0,
      vt,
      n,
      e
    ), n = pl, pl = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = Ul(
      a,
      n,
      Rl
    ), t === null ? t = !1 : (T(
      t,
      !0,
      Cl,
      n,
      a
    ), n = pl, gl = pl = null, t = n !== null)), t) : !1;
  }
  function zm(l, t) {
    var e = l.ownerDocument.createRange();
    e.selectNodeContents(l), l = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  At.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(o(566));
    var t = [];
    T(
      this._fragmentFiber.child,
      !1,
      us,
      t,
      void 0,
      void 0
    );
    var e = l !== !1;
    if (t.length === 0) {
      var a = Ol(
        this._fragmentFiber
      );
      if (a = e ? a[1] || a[0] || _(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = q(a), zm(l, e);
        return;
      }
      if (a = q(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          e = "host" in a ? a.host : null, e !== null && e.scrollIntoView(l);
          return;
        }
        a.scrollIntoView(l);
      }
    }
    for (a = e ? t.length - 1 : 0; a !== (e ? -1 : t.length); ) {
      var u = t[a];
      u.tag === 6 ? (u = q(u), zm(u, e)) : q(u).scrollIntoView(l), a += e ? -1 : 1;
    }
  };
  function jh(l, t) {
    return l = q(l), _m(l, t), !1;
  }
  function _m(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function Nm(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.addEventListener(
          u.type,
          u.attachedListener,
          eu(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      for (var i = 0, c = 0; c < Vt.length; c++) {
        var f = Vt[c];
        (f.fragmentInstance !== t || f.observer !== n || f.instance !== l) && (Vt[i++] = f);
      }
      Vt.length = i, n.observe(l);
    }), _m(l, t));
  }
  function Rh(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.removeEventListener(
          u.type,
          u.attachedListener,
          eu(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      typeof n.rootMargin == "string" ? Mh(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function is(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var e = t;
      switch (t = t.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          is(e), hn(e);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (e.rel.toLowerCase() === "stylesheet") continue;
      }
      l.removeChild(e);
    }
  }
  function Hh(l, t, e, a) {
    for (; l.nodeType === 1; ) {
      var u = e;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (a) {
        if (!l[mu])
          switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence"))
                break;
              if (n !== u.rel || l.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || l.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (n = l.getAttribute("src"), (n !== (u.src == null ? null : u.src) || l.getAttribute("type") !== (u.type == null ? null : u.type) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                break;
              return l;
            default:
              return l;
          }
      } else if (t === "input" && l.type === "hidden") {
        var n = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && l.getAttribute("name") === n)
          return l;
      } else return l;
      if (l = qt(l.nextSibling), l === null) break;
    }
    return null;
  }
  function qh(l, t, e) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !e || (l = qt(l.nextSibling), l === null)) return null;
    return l;
  }
  function Om(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = qt(l.nextSibling), l === null)) return null;
    return l;
  }
  function cs(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function fs(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function Yh(l, t) {
    var e = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || e.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), e.removeEventListener("DOMContentLoaded", a);
      };
      e.addEventListener("DOMContentLoaded", a), l._reactRetry = a;
    }
  }
  function qt(l) {
    for (; l != null; l = l.nextSibling) {
      var t = l.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = l.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return l;
  }
  var ss = null;
  function Am(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "/$" || e === "/&") {
          if (t === 0)
            return qt(l.nextSibling);
          t--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function pm(l) {
    l = l.previousSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
          if (t === 0) return l;
          t--;
        } else e !== "/$" && e !== "/&" || t++;
      }
      l = l.previousSibling;
    }
    return null;
  }
  function Bh(l, t) {
    function e() {
      a = !0;
    }
    if (l.ownerDocument.activeElement === l) return !0;
    var a = !1;
    try {
      l.ownerDocument.addEventListener("focus", e, !0), (l.focus || HTMLElement.prototype.focus).call(l, t);
    } finally {
      l.ownerDocument.removeEventListener("focus", e, !0);
    }
    return a;
  }
  function Gh(l) {
    mm(function() {
      mm(function(t) {
        return l(t);
      });
    });
  }
  function Cm(l, t, e) {
    switch (t = Wu(e), l) {
      case "html":
        if (l = t.documentElement, !l) throw Error(o(452));
        return l;
      case "head":
        if (l = t.head, !l) throw Error(o(453));
        return l;
      case "body":
        if (l = t.body, !l) throw Error(o(454));
        return l;
      default:
        throw Error(o(451));
    }
  }
  function Dm(l, t, e) {
    for (var a in e) {
      var u = e[a];
      e.hasOwnProperty(a) && u != null && yl(l, t, a, null, vh, u);
    }
    e.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === wt && (l.onclick = null), hn(l);
  }
  function os(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    hn(l);
  }
  var Yt = /* @__PURE__ */ new Map(), Mm = /* @__PURE__ */ new Set();
  function $u(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var be = w.d;
  w.d = {
    f: Xh,
    r: Qh,
    D: Zh,
    C: Vh,
    L: Lh,
    m: Kh,
    X: Jh,
    S: wh,
    M: Fh
  };
  function Xh() {
    var l = be.f(), t = Si();
    return l || t;
  }
  function Qh(l) {
    var t = Ea(l);
    t !== null && t.tag === 5 && t.type === "form" ? Ur(t) : be.r(l);
  }
  var au = typeof document > "u" ? null : document;
  function xm(l, t, e) {
    var a = au;
    if (a && typeof t == "string" && t) {
      var u = Dt(t);
      u = 'link[rel="' + l + '"][href="' + u + '"]', typeof e == "string" && (u += '[crossorigin="' + e + '"]'), Mm.has(u) || (Mm.add(u), l = { rel: l, crossOrigin: e, href: t }, a.querySelector(u) === null && (t = a.createElement("link"), Pl(t, "link", l), Vl(t), a.head.appendChild(t)));
    }
  }
  function Zh(l) {
    be.D(l), xm("dns-prefetch", l, null);
  }
  function Vh(l, t) {
    be.C(l, t), xm("preconnect", l, t);
  }
  function Lh(l, t, e) {
    be.L(l, t, e);
    var a = au;
    if (a && l && t) {
      var u = 'link[rel="preload"][as="' + Dt(t) + '"]';
      t === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + Dt(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (u += '[imagesizes="' + Dt(
        e.imageSizes
      ) + '"]')) : u += '[href="' + Dt(l) + '"]';
      var n = u;
      switch (t) {
        case "style":
          n = uu(l);
          break;
        case "script":
          n = nu(l);
      }
      if (!(Yt.has(n) || (l = W(
        {
          rel: "preload",
          href: t === "image" && e && e.imageSrcSet ? void 0 : l,
          as: t
        },
        e
      ), Yt.set(n, l), a.querySelector(u) !== null || t === "style" && a.querySelector(ku(n)) || t === "script" && a.querySelector(Iu(n))))) {
        var i = a.createElement("link");
        Pl(i, "link", l), t === "style" && (i[vn] = !0, i.onload = i.onerror = function() {
          Vs(i);
        }), Vl(i), a.head.appendChild(i);
      }
    }
  }
  function Kh(l, t) {
    be.m(l, t);
    var e = au;
    if (e && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + Dt(a) + '"][href="' + Dt(l) + '"]', n = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = nu(l);
      }
      if (!Yt.has(n) && (l = W({ rel: "modulepreload", href: l }, t), Yt.set(n, l), e.querySelector(u) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(Iu(n)))
              return;
        }
        a = e.createElement("link"), Pl(a, "link", l), Vl(a), e.head.appendChild(a);
      }
    }
  }
  function wh(l, t, e) {
    be.S(l, t, e);
    var a = au;
    if (a && l) {
      var u = za(a).hoistableStyles, n = uu(l);
      t = t || "default";
      var i = u.get(n);
      if (!i) {
        var c = { loading: 0, preload: null };
        if (i = a.querySelector(
          ku(n)
        ))
          c.loading = 5;
        else {
          l = W(
            { rel: "stylesheet", href: l, "data-precedence": t },
            e
          ), (e = Yt.get(n)) && rs(l, e);
          var f = i = a.createElement("link");
          Vl(f), Pl(f, "link", l), f._p = new Promise(function(v, b) {
            f.onload = v, f.onerror = b;
          }), f.addEventListener("load", function() {
            c.loading |= 1;
          }), f.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, Oi(i, t, a);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: c
        }, u.set(n, i);
      }
    }
  }
  function Jh(l, t) {
    be.X(l, t);
    var e = au;
    if (e && l) {
      var a = za(e).hoistableScripts, u = nu(l), n = a.get(u);
      n || (n = e.querySelector(Iu(u)), n || (l = W({ src: l, async: !0 }, t), (t = Yt.get(u)) && ds(l, t), n = e.createElement("script"), Vl(n), Pl(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Fh(l, t) {
    be.M(l, t);
    var e = au;
    if (e && l) {
      var a = za(e).hoistableScripts, u = nu(l), n = a.get(u);
      n || (n = e.querySelector(Iu(u)), n || (l = W({ src: l, async: !0, type: "module" }, t), (t = Yt.get(u)) && ds(l, t), n = e.createElement("script"), Vl(n), Pl(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Um(l, t, e, a) {
    var u = (u = Te.current) ? $u(u) : null;
    if (!u) throw Error(o(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = uu(e.href), t = za(
          u
        ).hoistableStyles, a = t.get(e), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          l = uu(e.href);
          var n = za(
            u
          ).hoistableStyles, i = n.get(l);
          if (i || (u = u.ownerDocument || u, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, i), (n = u.querySelector(
            ku(l)
          )) ? n._p || (i.instance = n, i.state.loading = 5) : (n = Yt.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, Yt.set(l, n)), Wh(
            u,
            l,
            n,
            i.state
          ))), t && a === null)
            throw Error(o(528, ""));
          return i;
        }
        if (t && a !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return t = e.async, e = e.src, typeof e == "string" && t && typeof t != "function" && typeof t != "symbol" ? (e = nu(e), t = za(
          u
        ).hoistableScripts, a = t.get(e), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, l));
    }
  }
  function uu(l) {
    return 'href="' + Dt(l) + '"';
  }
  function ku(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function jm(l) {
    return W({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function Wh(l, t, e, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[vn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[vn] = !0, t.onload = t.onerror = Vs.bind(null, t), Pl(t, "link", e), Vl(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function nu(l) {
    return '[src="' + Dt(l) + '"]';
  }
  function Iu(l) {
    return "script[async]" + l;
  }
  function Rm(l, t, e) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + Dt(e.href) + '"]'
          );
          if (a)
            return t.instance = a, Vl(a), a;
          var u = W({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), Vl(a), Pl(a, "style", u), Oi(a, e.precedence, l), t.instance = a;
        case "stylesheet":
          u = uu(e.href);
          var n = l.querySelector(
            ku(u)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Vl(n), n;
          a = jm(e), (u = Yt.get(u)) && rs(a, u), n = (l.ownerDocument || l).createElement("link"), Vl(n);
          var i = n;
          return i._p = new Promise(function(c, f) {
            i.onload = c, i.onerror = f;
          }), Pl(n, "link", a), t.state.loading |= 4, Oi(n, e.precedence, l), t.instance = n;
        case "script":
          return n = nu(e.src), (u = l.querySelector(
            Iu(n)
          )) ? (t.instance = u, Vl(u), u) : (a = e, (u = Yt.get(n)) && (a = W({}, e), ds(a, u)), l = l.ownerDocument || l, u = l.createElement("script"), Vl(u), Pl(u, "link", a), l.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Oi(a, e.precedence, l));
    return t.instance;
  }
  function Oi(l, t, e) {
    for (var a = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, n = u, i = 0; i < a.length; i++) {
      var c = a[i];
      if (c.dataset.precedence === t) n = c;
      else if (n !== u) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = e.nodeType === 9 ? e.head : e, t.insertBefore(l, t.firstChild));
  }
  function rs(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function ds(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Ai = null;
  function Hm(l, t, e) {
    if (Ai === null) {
      var a = /* @__PURE__ */ new Map(), u = Ai = /* @__PURE__ */ new Map();
      u.set(e, a);
    } else
      u = Ai, a = u.get(e), a || (a = /* @__PURE__ */ new Map(), u.set(e, a));
    if (a.has(l)) return a;
    for (a.set(l, null), e = e.getElementsByTagName(l), u = 0; u < e.length; u++) {
      var n = e[u];
      if (!(n[mu] || n[Fl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = n.getAttribute(t) || "";
        i = l + i;
        var c = a.get(i);
        c ? c.push(n) : a.set(i, [n]);
      }
    }
    return a;
  }
  function ms(l, t, e) {
    l = l.ownerDocument || l, l.head.insertBefore(
      e,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function $h(l, t, e) {
    if (e === 1 || t.itemProp != null) return !1;
    switch (l) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        return t.rel === "stylesheet" ? (l = t.disabled, typeof t.precedence == "string" && l == null) : !0;
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function qm(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Ym(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function Bm(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Gm(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += Bm(t), l.suspenseyImages.push(t)), l = Ph.bind(l), t.decode().then(l, l));
  }
  function kh(l, t, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var u = uu(a.href), n = t.querySelector(
          ku(u)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = Pu.bind(l), t.then(l, l)), e.state.loading |= 4, e.instance = n, Vl(n);
          return;
        }
        n = t.ownerDocument || t, a = jm(a), (u = Yt.get(u)) && rs(a, u), n = n.createElement("link"), Vl(n);
        var i = n;
        i._p = new Promise(function(c, f) {
          i.onload = c, i.onerror = f;
        }), Pl(n, "link", a), e.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(e, t), (t = e.state.preload) && (e.state.loading & 3) === 0 && (l.count++, e = Pu.bind(l), t.addEventListener("load", e), t.addEventListener("error", e));
    }
  }
  var pi = 0;
  function Ih(l, t) {
    return l.stylesheets && l.count === 0 && Di(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (l.stylesheets && Di(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && pi === 0 && (pi = 62500 * yh());
      var u = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Di(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > pi ? 50 : 800) + t
      );
      return l.unsuspend = e, function() {
        l.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function Xm(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Di(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function Pu() {
    this.count--, Xm(this);
  }
  function Ph() {
    this.imgCount--, Xm(this);
  }
  var Ci = null;
  function Di(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Ci = /* @__PURE__ */ new Map(), t.forEach(ly, l), Ci = null, Pu.call(l));
  }
  function ly(l, t) {
    if (!(t.state.loading & 4)) {
      var e = Ci.get(l);
      if (e) var a = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), Ci.set(l, e);
        for (var u = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < u.length; n++) {
          var i = u[n];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (e.set(i.dataset.precedence, i), a = i);
        }
        a && e.set(null, a);
      }
      u = t.instance, i = u.getAttribute("data-precedence"), n = e.get(i) || a, n === a && e.set(null, u), e.set(i, u), this.count++, a = Pu.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), n ? n.parentNode.insertBefore(u, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(u, l.firstChild)), t.state.loading |= 4;
    }
  }
  var iu = {
    $$typeof: Hl,
    Provider: null,
    Consumer: null,
    _currentValue: ue,
    _currentValue2: ue,
    _threadCount: 0
  };
  function ty(l, t, e, a, u, n, i, c, f) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = wi(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = wi(0), this.hiddenUpdates = wi(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = f, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Qm(l, t, e, a, u, n, i, c, f, v, b, z) {
    return l = new ty(
      l,
      t,
      e,
      i,
      f,
      v,
      b,
      z,
      c
    ), t = 1, n === !0 && (t |= 24), n = st(3, null, null, t), l.current = n, n.stateNode = l, t = pc(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: t
    }, xc(n), l;
  }
  function Zm(l) {
    return l ? (l = Ua, l) : Ua;
  }
  function Vm(l, t, e, a, u, n) {
    u = Zm(u), a.context === null ? a.context = u : a.pendingContext = u, a = xe(t), a.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (a.callback = n), e = Ue(l, a, t), e !== null && (mt(e, l, t), Mu(e, l, t));
  }
  function Lm(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var e = l.retryLane;
      l.retryLane = e !== 0 && e < t ? e : t;
    }
  }
  function vs(l, t) {
    Lm(l, t), (l = l.alternate) && Lm(l, t);
  }
  function Km(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = la(l, 67108864);
      t !== null && mt(t, l, 67108864), vs(l, 67108864);
    }
  }
  function wm(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = Ot();
      t = Ji(t);
      var e = la(l, t);
      e !== null && mt(e, l, t), vs(l, t);
    }
  }
  var cu = !0;
  function ey(l, t, e, a) {
    var u = H.T;
    H.T = null;
    var n = w.p;
    try {
      w.p = 2, hs(l, t, e, a);
    } finally {
      w.p = n, H.T = u;
    }
  }
  function ay(l, t, e, a) {
    var u = H.T;
    H.T = null;
    var n = w.p;
    try {
      w.p = 8, hs(l, t, e, a);
    } finally {
      w.p = n, H.T = u;
    }
  }
  function hs(l, t, e, a) {
    if (cu) {
      var u = ys(a);
      if (u === null)
        $f(
          l,
          t,
          a,
          Mi,
          e
        ), Fm(l, a);
      else if (ny(
        u,
        l,
        t,
        e,
        a
      ))
        a.stopPropagation();
      else if (Fm(l, a), t & 4 && -1 < uy.indexOf(l)) {
        for (; u !== null; ) {
          var n = Ea(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var i = We(n.pendingLanes);
                  if (i !== 0) {
                    var c = n;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                      var f = 1 << 31 - St(i);
                      c.entanglements[1] |= f, i &= ~f;
                    }
                    ee(n), (dl & 6) === 0 && (hi = yt() + 500, wu(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = la(n, 2), c !== null && mt(c, n, 2), Si(), vs(n, 2);
            }
          if (n = ys(a), n === null && $f(
            l,
            t,
            a,
            Mi,
            e
          ), n === u) break;
          u = n;
        }
        u !== null && a.stopPropagation();
      } else
        $f(
          l,
          t,
          a,
          null,
          e
        );
    }
  }
  function ys(l) {
    return l = lc(l), gs(l);
  }
  var Mi = null;
  function gs(l) {
    if (Mi = null, l = $e(l), l !== null) {
      var t = V(l);
      if (t === null) l = null;
      else {
        var e = t.tag;
        if (e === 13) {
          if (l = L(t), l !== null) return l;
          l = null;
        } else if (e === 31) {
          if (l = ll(t), l !== null) return l;
          l = null;
        } else if (e === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return Mi = l, null;
  }
  function Jm(l) {
    switch (l) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (y0()) {
          case xs:
            return 2;
          case Us:
            return 8;
          case sn:
          case g0:
            return 32;
          case js:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Ss = !1, Le = null, Ke = null, we = null, ln = /* @__PURE__ */ new Map(), tn = /* @__PURE__ */ new Map(), Je = [], uy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Fm(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        Le = null;
        break;
      case "dragenter":
      case "dragleave":
        Ke = null;
        break;
      case "mouseover":
      case "mouseout":
        we = null;
        break;
      case "pointerover":
      case "pointerout":
        ln.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        tn.delete(t.pointerId);
    }
  }
  function en(l, t, e, a, u, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: e,
      eventSystemFlags: a,
      nativeEvent: n,
      targetContainers: [u]
    }, t !== null && (t = Ea(t), t !== null && Km(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), l);
  }
  function ny(l, t, e, a, u) {
    switch (t) {
      case "focusin":
        return Le = en(
          Le,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "dragenter":
        return Ke = en(
          Ke,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "mouseover":
        return we = en(
          we,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "pointerover":
        var n = u.pointerId;
        return ln.set(
          n,
          en(
            ln.get(n) || null,
            l,
            t,
            e,
            a,
            u
          )
        ), !0;
      case "gotpointercapture":
        return n = u.pointerId, tn.set(
          n,
          en(
            tn.get(n) || null,
            l,
            t,
            e,
            a,
            u
          )
        ), !0;
    }
    return !1;
  }
  function Wm(l) {
    var t = $e(l.target);
    if (t !== null) {
      var e = V(t);
      if (e !== null) {
        if (t = e.tag, t === 13) {
          if (t = L(e), t !== null) {
            l.blockedOn = t, Xs(l.priority, function() {
              wm(e);
            });
            return;
          }
        } else if (t === 31) {
          if (t = ll(e), t !== null) {
            l.blockedOn = t, Xs(l.priority, function() {
              wm(e);
            });
            return;
          }
        } else if (t === 3 && e.stateNode.current.memoizedState.isDehydrated) {
          l.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
          return;
        }
      }
    }
    l.blockedOn = null;
  }
  function xi(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var e = ys(l.nativeEvent);
      if (e === null) {
        e = l.nativeEvent;
        var a = new e.constructor(
          e.type,
          e
        );
        Pi = a, e.target.dispatchEvent(a), Pi = null;
      } else
        return t = Ea(e), t !== null && Km(t), l.blockedOn = e, !1;
      t.shift();
    }
    return !0;
  }
  function $m(l, t, e) {
    xi(l) && e.delete(t);
  }
  function iy() {
    Ss = !1, Le !== null && xi(Le) && (Le = null), Ke !== null && xi(Ke) && (Ke = null), we !== null && xi(we) && (we = null), ln.forEach($m), tn.forEach($m);
  }
  function Ui(l, t) {
    l.blockedOn === t && (l.blockedOn = null, Ss || (Ss = !0, y.unstable_scheduleCallback(
      y.unstable_NormalPriority,
      iy
    )));
  }
  var ji = null;
  function km(l) {
    ji !== l && (ji = l, y.unstable_scheduleCallback(
      y.unstable_NormalPriority,
      function() {
        ji === l && (ji = null);
        for (var t = 0; t < l.length; t += 3) {
          var e = l[t], a = l[t + 1], u = l[t + 2];
          if (typeof a != "function") {
            if (gs(a || e) === null)
              continue;
            break;
          }
          var n = Ea(e);
          n !== null && (l.splice(t, 3), t -= 3, Ic(
            n,
            {
              pending: !0,
              data: u,
              method: e.method,
              action: a
            },
            a,
            u
          ));
        }
      }
    ));
  }
  function fu(l) {
    function t(f) {
      return Ui(f, l);
    }
    Le !== null && Ui(Le, l), Ke !== null && Ui(Ke, l), we !== null && Ui(we, l), ln.forEach(t), tn.forEach(t);
    for (var e = 0; e < Je.length; e++) {
      var a = Je[e];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < Je.length && (e = Je[0], e.blockedOn === null); )
      Wm(e), e.blockedOn === null && Je.shift();
    if (e = (l.ownerDocument || l).$$reactFormReplay, e != null)
      for (a = 0; a < e.length; a += 3) {
        var u = e[a], n = e[a + 1], i = u[ft] || null;
        if (typeof n == "function")
          i || km(e);
        else if (i) {
          var c = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, i = n[ft] || null)
              c = i.formAction;
            else if (gs(u) !== null) continue;
          } else c = i.action;
          typeof c == "function" ? e[a + 1] = c : (e.splice(a, 3), a -= 3), km(e);
        }
      }
  }
  function Im() {
    function l(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(i) {
            return u = i;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      u !== null && (u(), u = null), a || setTimeout(e, 20);
    }
    function e() {
      if (!a && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, u = null;
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(e, 100), function() {
        a = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function bs(l) {
    this._internalRoot = l;
  }
  Ri.prototype.render = bs.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    var e = t.current, a = Ot();
    Vm(e, a, l, t, null, null);
  }, Ri.prototype.unmount = bs.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      Vm(l.current, 2, null, l, null, null), Si(), t[Ta] = null;
    }
  };
  function Ri(l) {
    this._internalRoot = l;
  }
  Ri.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = Gs();
      l = { blockedOn: null, target: l, priority: t };
      for (var e = 0; e < Je.length && t !== 0 && t < Je[e].priority; e++) ;
      Je.splice(e, 0, l), e === 0 && Wm(l);
    }
  };
  var Pm = M.version;
  if (Pm !== "19.3.1")
    throw Error(
      o(
        527,
        Pm,
        "19.3.1"
      )
    );
  w.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(o(188)) : (l = Object.keys(l).join(","), Error(o(268, l)));
    return l = F(t), l = l !== null ? U(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var cy = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: H,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Hi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Hi.isDisabled && Hi.supportsFiber)
      try {
        ou = Hi.inject(
          cy
        ), gt = Hi;
      } catch {
      }
  }
  return un.createRoot = function(l, t) {
    if (!R(l)) throw Error(o(299));
    var e = !1, a = "", u = Zr, n = Vr, i = Lr;
    return t != null && (t.unstable_strictMode === !0 && (e = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = Qm(
      l,
      1,
      !1,
      null,
      null,
      e,
      a,
      null,
      u,
      n,
      i,
      Im
    ), l[Ta] = t.current, Wf(l), new bs(t);
  }, un.hydrateRoot = function(l, t, e) {
    if (!R(l)) throw Error(o(299));
    var a = !1, u = "", n = Zr, i = Vr, c = Lr, f = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (c = e.onRecoverableError), e.formState !== void 0 && (f = e.formState)), t = Qm(
      l,
      1,
      !0,
      t,
      e ?? null,
      a,
      u,
      f,
      n,
      i,
      c,
      Im
    ), t.context = Zm(null), e = t.current, a = Ot(), a = Ji(a), u = xe(a), u.callback = null, Ue(e, u, a), e = a, t.current.lanes = e, du(t, e), ee(t), l[Ta] = t.current, Wf(l), new Ri(t);
  }, un.version = "19.3.1", un;
}
var s0;
function gy() {
  if (s0) return zs.exports;
  s0 = 1;
  function y() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(y);
      } catch (M) {
        console.error(M);
      }
  }
  return y(), zs.exports = yy(), zs.exports;
}
var Sy = gy();
const by = {
  work: "Work",
  supplies: "Supplies",
  hotel: "Hotel",
  food: "Food",
  gas: "Gas",
  place: "Other place"
}, r0 = {
  home: "Home",
  hotel: "Hotel",
  place: "Other place",
  work: "Workplace",
  supplies: "Supplies",
  food: "Food",
  gas: "Gas"
}, qi = (y = !1) => ({
  ...y ? { kind: "place" } : {},
  id: "",
  name: "",
  color: y ? "#547fdb" : "#159d91",
  contact: "",
  notes: "",
  timelineCategory: y ? "place" : "work",
  timelineContext: y ? "personal" : "work",
  timelineAliases: [],
  timelineLocations: [],
  businessProfiles: []
});
function Yi(y) {
  const M = Math.round(y / 60);
  return M >= 60 ? Math.floor(M / 60) + "h " + M % 60 + "m" : M + "m";
}
const ps = (y) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(y), Cs = (y, ...M) => M.join(" ").toLowerCase().includes(y.trim().toLowerCase()), d0 = (y) => !y || window.confirm("Discard your unsaved changes?");
function Ty(y) {
  return y.customer ? "record:" + y.customer : y.via === "home" ? "zone:home" : y.via === "place" ? "saved:" + y.name.toLowerCase() : y.street ? "street:" + y.street.toLowerCase() : y.business && y.address !== y.business ? "address:" + y.address.toLowerCase() : "fix:" + y.address.toLowerCase() + "|" + (y.coords?.map((M) => M.toFixed(4)).join(",") ?? y.name);
}
function Ey(y) {
  const M = new Map(y.customers.map((o) => [o.id, o])), C = /* @__PURE__ */ new Map();
  for (const o of y.visits) {
    if (o.side !== "end") continue;
    const R = M.get(o.customer || ""), V = Ty(o), L = C.get(V) ?? {
      key: V,
      visit: o,
      count: 0,
      total: 0,
      longest: 0,
      known: 0,
      category: R?.timelineCategory || (o.via === "home" ? "home" : o.via === "place" ? "place" : "unlinked"),
      place: R?.kind === "place" || o.via === "home" || o.via === "place",
      variants: /* @__PURE__ */ new Map(),
      search: R?.timelineAliases.join(" ") ?? ""
    };
    L.count++, L.total += o.seconds || 0, L.longest = Math.max(L.longest, o.seconds || 0), o.seconds !== null && L.known++, Date.parse(o.time) > Date.parse(L.visit.time) && (L.visit = o);
    const A = o.street || o.address || "" || o.coords?.join(",") || o.name, F = L.variants.get(A);
    F ? (F.count++, !F.visit.coords && o.coords && (F.visit = o)) : L.variants.set(A, { visit: o, count: 1 }), L.search += " " + [o.street, o.address, o.business, o.coords?.join(" ")].join(" "), C.set(V, L);
  }
  return Array.from(C.values());
}
const zy = (y) => y.flatMap(
  (M) => Array.from(M.variants.values(), ({ visit: C }) => ({
    coords: C.coords,
    street: C.street,
    address: C.address,
    name: C.via ? C.name : C.business,
    via: C.via
  }))
);
function _y({ visits: y, host: M }) {
  const [C, o] = xl.useState(""), [R, V] = xl.useState("newest"), L = new Intl.DateTimeFormat(void 0, {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: M.timeZone
  }), ll = y.filter((A) => Cs(C, A.day, A.address, A.name)).sort(
    (A, F) => R === "longest" ? (F.seconds || 0) - (A.seconds || 0) : (R === "oldest" ? 1 : -1) * (Date.parse(A.time) - Date.parse(F.time))
  );
  return /* @__PURE__ */ h.jsxs("section", { className: "box", children: [
    /* @__PURE__ */ h.jsx("h3", { children: "Trip history" }),
    /* @__PURE__ */ h.jsxs("p", { children: [
      y.filter((A) => A.side === "end").length,
      " arrivals ·",
      " ",
      Yi(y.reduce((A, F) => A + (F.seconds || 0), 0)),
      " estimated on site"
    ] }),
    /* @__PURE__ */ h.jsxs("div", { className: "controls", children: [
      /* @__PURE__ */ h.jsx(
        "input",
        {
          "aria-label": "Search history",
          type: "search",
          placeholder: "Address or date",
          value: C,
          onChange: (A) => o(A.target.value)
        }
      ),
      /* @__PURE__ */ h.jsxs(
        "select",
        {
          "aria-label": "Sort history",
          value: R,
          onChange: (A) => V(A.target.value),
          children: [
            /* @__PURE__ */ h.jsx("option", { value: "newest", children: "Newest" }),
            /* @__PURE__ */ h.jsx("option", { value: "oldest", children: "Oldest" }),
            /* @__PURE__ */ h.jsx("option", { value: "longest", children: "Longest" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ h.jsxs("div", { className: "history", children: [
      ll.map((A, F) => /* @__PURE__ */ h.jsxs(
        "button",
        {
          type: "button",
          className: "visit",
          onClick: () => M.navigate("timeline", { day: A.day }),
          children: [
            /* @__PURE__ */ h.jsx("strong", { children: L.format(new Date(A.time)) }),
            /* @__PURE__ */ h.jsxs("span", { children: [
              A.side === "end" ? "Arrival" : "Departure",
              " ·",
              " ",
              A.via === "gps" ? "GPS" : A.via === "address" ? "Address" : A.via === "home" ? "Home" : A.via === "place" ? "Saved place" : "Name",
              A.seconds !== null ? " · " + Yi(A.seconds) : ""
            ] }),
            /* @__PURE__ */ h.jsx("small", { children: A.address || A.coords?.join(", ") })
          ]
        },
        A.time + F
      )),
      !ll.length && /* @__PURE__ */ h.jsx("p", { children: "No matching trips." })
    ] }),
    /* @__PURE__ */ h.jsx("small", { children: "Times use nearby arrivals and departures up to 24 hours apart. Select an entry to open the day." })
  ] });
}
function o0({ groups: y, host: M }) {
  const C = zy(y);
  return /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
    /* @__PURE__ */ h.jsx("button", { onClick: () => M.navigate("places", { points: C }), children: "Link known place" }),
    !y.some((o) => o.place) && /* @__PURE__ */ h.jsx("button", { onClick: () => M.navigate("customers", { points: C }), children: "Link customer" })
  ] });
}
function Ny({ data: y, host: M }) {
  const [C, o] = xl.useState(""), [R, V] = xl.useState("visits"), [L, ll] = xl.useState("0"), [A, F] = xl.useState("all"), U = xl.useMemo(() => Ey(y), [y]), [T, _] = xl.useState([]), k = U.filter((X) => T.includes(X.key)), Ol = U.filter(
    (X) => Cs(C, X.visit.name, X.search) && (A === "all" || A === X.category || A === "known" && X.place || A === "customer" && X.visit.customer && !X.place) && X.longest >= Number(L) * 60
  ).sort(
    (X, q) => R === "recent" ? Date.parse(q.visit.time) - Date.parse(X.visit.time) : R === "name" ? X.visit.name.localeCompare(q.visit.name) : R === "longest" ? q.longest - X.longest : R === "total" ? q.total - X.total : q.count - X.count
  );
  return /* @__PURE__ */ h.jsxs("section", { className: "box", children: [
    /* @__PURE__ */ h.jsx("h2", { children: "Locations" }),
    /* @__PURE__ */ h.jsxs("p", { children: [
      Ol.length,
      " ",
      Ol.length === 1 ? "destination" : "destinations",
      " · Select stops to save them under one name. Time on site is estimated from consecutive trips."
    ] }),
    /* @__PURE__ */ h.jsxs("div", { className: "controls", children: [
      /* @__PURE__ */ h.jsx(
        "input",
        {
          type: "search",
          "aria-label": "Search locations",
          placeholder: "Find a customer or address",
          value: C,
          onChange: (X) => o(X.target.value)
        }
      ),
      /* @__PURE__ */ h.jsxs(
        "select",
        {
          value: A,
          "aria-label": "Category",
          onChange: (X) => F(X.target.value),
          children: [
            /* @__PURE__ */ h.jsx("option", { value: "all", children: "All categories" }),
            /* @__PURE__ */ h.jsx("option", { value: "unlinked", children: "Unlinked" }),
            /* @__PURE__ */ h.jsx("option", { value: "known", children: "Known places" }),
            /* @__PURE__ */ h.jsx("option", { value: "customer", children: "Customers" }),
            Object.entries(r0).map(([X, q]) => /* @__PURE__ */ h.jsx("option", { value: X, children: q }, X))
          ]
        }
      ),
      /* @__PURE__ */ h.jsx(
        "select",
        {
          value: R,
          "aria-label": "Sort locations",
          onChange: (X) => V(X.target.value),
          children: Object.entries({
            visits: "Most visits",
            longest: "Longest stay",
            total: "Total time",
            recent: "Most recent",
            name: "Name"
          }).map(([X, q]) => /* @__PURE__ */ h.jsx("option", { value: X, children: q }, X))
        }
      ),
      /* @__PURE__ */ h.jsxs("label", { className: "inline", children: [
        "Min stay (min)",
        /* @__PURE__ */ h.jsx(
          "input",
          {
            "aria-label": "Minimum stay in minutes",
            type: "number",
            min: "0",
            value: L,
            onChange: (X) => ll(X.target.value)
          }
        )
      ] })
    ] }),
    !!k.length && /* @__PURE__ */ h.jsxs("div", { className: "controls picked", children: [
      /* @__PURE__ */ h.jsxs("strong", { "aria-live": "polite", children: [
        k.length,
        " selected"
      ] }),
      /* @__PURE__ */ h.jsx(o0, { host: M, groups: k }),
      /* @__PURE__ */ h.jsx("button", { onClick: () => _([]), children: "Clear selection" })
    ] }),
    Ol.map((X) => {
      const { visit: q, key: pl, count: gl, total: vt, longest: Cl, known: Rl, variants: Ul } = X, W = !q.customer && !!(q.coords || q.street || q.business);
      return /* @__PURE__ */ h.jsxs("article", { className: "destination", children: [
        /* @__PURE__ */ h.jsxs("div", { children: [
          /* @__PURE__ */ h.jsxs("label", { className: "inline", children: [
            W && /* @__PURE__ */ h.jsx(
              "input",
              {
                type: "checkbox",
                "aria-label": "Select " + q.name + " " + (q.street || q.address || q.coords?.join(", ")),
                checked: T.includes(pl),
                onChange: () => _(
                  (tl) => tl.includes(pl) ? tl.filter((_l) => _l !== pl) : [...tl, pl]
                )
              }
            ),
            /* @__PURE__ */ h.jsx("strong", { children: q.name })
          ] }),
          Ul.size > 1 ? /* @__PURE__ */ h.jsxs("details", { children: [
            /* @__PURE__ */ h.jsxs("summary", { children: [
              Ul.size,
              " linked addresses or points"
            ] }),
            Array.from(Ul, ([tl, _l]) => /* @__PURE__ */ h.jsxs("small", { children: [
              tl,
              " · ",
              _l.count
            ] }, tl))
          ] }) : /* @__PURE__ */ h.jsx("small", { children: q.address || q.coords?.join(", ") }),
          q.coords && /* @__PURE__ */ h.jsx(
            "a",
            {
              href: ps(q.coords.join(",")),
              target: "_blank",
              rel: "noreferrer",
              children: "Map ↗"
            }
          )
        ] }),
        /* @__PURE__ */ h.jsxs("div", { children: [
          gl,
          " ",
          gl === 1 ? "arrival" : "arrivals",
          /* @__PURE__ */ h.jsx("small", { children: Rl ? Yi(vt) + " total · " + Yi(Cl) + " longest" : "Duration unknown" })
        ] }),
        /* @__PURE__ */ h.jsx("button", { onClick: () => M.navigate("timeline", { day: q.day }), children: q.day }),
        /* @__PURE__ */ h.jsx("div", { className: "links", children: q.customer ? /* @__PURE__ */ h.jsx(
          "button",
          {
            onClick: () => M.navigate(X.place ? "places" : "customers", {
              id: q.customer
            }),
            children: X.place ? "View place" : "View customer"
          }
        ) : W && !k.length ? /* @__PURE__ */ h.jsx(o0, { groups: [X], host: M }) : null })
      ] }, pl);
    }),
    !Ol.length && /* @__PURE__ */ h.jsx("p", { children: "No destinations match these filters." })
  ] });
}
function Oy({ p: y }) {
  const M = (C) => /^https?:\/\//i.test(C);
  return /* @__PURE__ */ h.jsxs("article", { children: [
    /* @__PURE__ */ h.jsx("strong", { children: y.name }),
    /* @__PURE__ */ h.jsx("small", { children: y.category }),
    /* @__PURE__ */ h.jsxs(
      "a",
      {
        href: M(y.mapsUrl) ? y.mapsUrl : ps(y.address || y.name),
        rel: "noreferrer",
        target: "_blank",
        children: [
          y.address || "View in Maps",
          " ↗"
        ]
      }
    ),
    y.phone && /* @__PURE__ */ h.jsx("a", { href: "tel:" + y.phone.replace(/[^0-9+]/g, ""), children: y.phone }),
    M(y.website) && /* @__PURE__ */ h.jsx("a", { href: y.website, rel: "noreferrer", target: "_blank", children: "Website ↗" }),
    y.currentHours && /* @__PURE__ */ h.jsxs("small", { children: [
      "Saved hours · ",
      y.currentHours
    ] })
  ] });
}
function Ay({ pins: y, set: M }) {
  return /* @__PURE__ */ h.jsxs("section", { className: "rules", children: [
    /* @__PURE__ */ h.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ h.jsx("h3", { children: "GPS pins" }),
      /* @__PURE__ */ h.jsx(
        "button",
        {
          type: "button",
          onClick: () => M([...y, { latitude: NaN, longitude: NaN, radiusMeters: 150 }]),
          children: "+ Add pin"
        }
      )
    ] }),
    /* @__PURE__ */ h.jsx("p", { children: "Use one pin per building or lot. Smaller circles help separate neighboring sites." }),
    y.map((C, o) => /* @__PURE__ */ h.jsxs("div", { className: "pin", children: [
      ["latitude", "longitude", "radiusMeters"].map((R, V) => /* @__PURE__ */ h.jsxs("label", { children: [
        ["Latitude", "Longitude", "Radius (m)"][V],
        /* @__PURE__ */ h.jsx(
          "input",
          {
            required: !0,
            type: "number",
            step: "any",
            min: [-90, -180, 1][V],
            max: [90, 180, 5e3][V],
            value: Number.isFinite(C[R]) ? C[R] : "",
            onChange: (L) => M(
              y.map(
                (ll, A) => A === o ? { ...ll, [R]: L.target.valueAsNumber } : ll
              )
            )
          }
        )
      ] }, R)),
      /* @__PURE__ */ h.jsxs("div", { className: "row", children: [
        Number.isFinite(C.latitude) && Number.isFinite(C.longitude) && /* @__PURE__ */ h.jsx(
          "a",
          {
            target: "_blank",
            rel: "noreferrer",
            href: ps(C.latitude + "," + C.longitude),
            children: "Map ↗"
          }
        ),
        /* @__PURE__ */ h.jsx(
          "button",
          {
            type: "button",
            "aria-label": "Remove pin " + (o + 1),
            onClick: () => M(y.filter((R, V) => V !== o)),
            children: "Remove"
          }
        )
      ] })
    ] }, o))
  ] });
}
function py({
  record: y,
  change: M,
  save: C,
  remove: o,
  busy: R,
  dirty: V,
  cancel: L
}) {
  const ll = (_) => M({ ...y, ..._ }), A = y.kind === "place", F = A ? "place" : "customer", [U, T] = xl.useState(!1);
  return /* @__PURE__ */ h.jsx(
    "form",
    {
      className: "box record",
      onSubmit: (_) => {
        _.preventDefault(), !R && !U && C();
      },
      children: /* @__PURE__ */ h.jsxs("fieldset", { disabled: R, children: [
        /* @__PURE__ */ h.jsxs("div", { className: "row", children: [
          /* @__PURE__ */ h.jsx("span", { className: "eyebrow", children: A ? y.id ? "Known place" : "New known place" : y.id ? "Customer record" : "New customer" }),
          V && /* @__PURE__ */ h.jsx("small", { children: "Unsaved changes" })
        ] }),
        /* @__PURE__ */ h.jsx("h2", { children: y.name || "Add " + F }),
        /* @__PURE__ */ h.jsxs("div", { className: "identity", children: [
          /* @__PURE__ */ h.jsxs("label", { children: [
            "Color",
            /* @__PURE__ */ h.jsx(
              "input",
              {
                type: "color",
                value: y.color,
                onChange: (_) => ll({ color: _.target.value })
              }
            )
          ] }),
          /* @__PURE__ */ h.jsxs("label", { children: [
            A ? "Place name" : "Customer name",
            /* @__PURE__ */ h.jsx(
              "input",
              {
                required: !0,
                maxLength: 200,
                value: y.name,
                onChange: (_) => ll({ name: _.target.value })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ h.jsxs("label", { children: [
          "Contact",
          /* @__PURE__ */ h.jsx(
            "input",
            {
              value: y.contact,
              placeholder: "Phone or email",
              maxLength: 500,
              onChange: (_) => ll({ contact: _.target.value })
            }
          )
        ] }),
        /* @__PURE__ */ h.jsxs("div", { className: "pair", children: [
          /* @__PURE__ */ h.jsxs("label", { children: [
            "Category",
            /* @__PURE__ */ h.jsx(
              "select",
              {
                value: y.timelineCategory,
                onChange: (_) => ll({
                  timelineCategory: _.target.value,
                  ..._.target.value === "home" ? { timelineContext: "personal", name: y.name || "Home" } : {}
                }),
                children: Object.entries(A ? r0 : by).map(
                  ([_, k]) => /* @__PURE__ */ h.jsx("option", { value: _, children: k }, _)
                )
              }
            )
          ] }),
          /* @__PURE__ */ h.jsxs("label", { children: [
            "Lane",
            /* @__PURE__ */ h.jsxs(
              "select",
              {
                disabled: y.timelineCategory === "home",
                value: y.timelineContext,
                onChange: (_) => ll({ timelineContext: _.target.value }),
                children: [
                  /* @__PURE__ */ h.jsx("option", { value: "work", children: "Work" }),
                  /* @__PURE__ */ h.jsx("option", { value: "personal", children: "Personal" })
                ]
              }
            )
          ] })
        ] }),
        y.timelineCategory === "home" && /* @__PURE__ */ h.jsx("small", { children: "Includes Home Assistant’s home zone and trips labeled Home. Add any other addresses and pins below." }),
        /* @__PURE__ */ h.jsx(
          Ay,
          {
            pins: y.timelineLocations,
            set: (_) => ll({ timelineLocations: _ })
          }
        ),
        /* @__PURE__ */ h.jsxs("label", { children: [
          "Names and street addresses",
          /* @__PURE__ */ h.jsx(
            "textarea",
            {
              rows: 3,
              placeholder: "One name or street address per line",
              value: y.timelineAliases.join(`
`),
              onChange: (_) => ll({ timelineAliases: _.target.value.split(`
`) })
            }
          )
        ] }),
        /* @__PURE__ */ h.jsx("small", { children: "Include the city for addresses shared across towns. Keep one name or address per line. Nearby businesses keep their names unless a saved rule matches them." }),
        /* @__PURE__ */ h.jsxs("label", { children: [
          "Notes",
          /* @__PURE__ */ h.jsx(
            "textarea",
            {
              rows: 3,
              maxLength: 1e4,
              value: y.notes,
              onChange: (_) => ll({ notes: _.target.value })
            }
          )
        ] }),
        y.businessProfiles.length > 0 && /* @__PURE__ */ h.jsxs("details", { children: [
          /* @__PURE__ */ h.jsxs("summary", { children: [
            "Saved business details (",
            y.businessProfiles.length,
            ")"
          ] }),
          y.businessProfiles.map((_, k) => /* @__PURE__ */ h.jsx(Oy, { p: _ }, k))
        ] }),
        U ? /* @__PURE__ */ h.jsxs("section", { className: "confirm", role: "alert", children: [
          /* @__PURE__ */ h.jsxs("strong", { children: [
            "Delete ",
            y.name,
            "?"
          ] }),
          /* @__PURE__ */ h.jsxs("p", { children: [
            "This removes the ",
            F,
            " and matching rules. Archived trips and addresses will be kept."
          ] }),
          /* @__PURE__ */ h.jsxs("div", { className: "controls", children: [
            /* @__PURE__ */ h.jsxs("button", { type: "button", onClick: () => T(!1), children: [
              "Keep ",
              F
            ] }),
            /* @__PURE__ */ h.jsx("button", { type: "button", className: "danger", onClick: o, children: "Confirm deletion" })
          ] })
        ] }) : /* @__PURE__ */ h.jsxs("div", { className: "controls", children: [
          /* @__PURE__ */ h.jsx(
            "button",
            {
              className: "primary",
              disabled: !V || !y.name.trim(),
              type: "submit",
              children: y.id ? "Save changes" : "Add " + F
            }
          ),
          V && /* @__PURE__ */ h.jsx("button", { type: "button", onClick: L, children: "Discard" }),
          y.id && /* @__PURE__ */ h.jsxs(
            "button",
            {
              type: "button",
              className: "danger",
              onClick: () => T(!0),
              children: [
                "Delete ",
                F
              ]
            }
          )
        ] })
      ] })
    }
  );
}
function Cy(y, M) {
  const C = y.timelineLocations.slice(), o = new Set(y.timelineAliases);
  for (const R of M) {
    if (R.coords) {
      const [L, ll] = R.coords;
      C.some(
        (A) => A.latitude === L && A.longitude === ll
      ) || C.push({
        latitude: L,
        longitude: ll,
        radiusMeters: y.kind === "place" ? 30 : 100
      });
    }
    const V = R.street || (R.via ? "" : R.name);
    V && V !== y.name && o.add(V), R.via === "place" && R.name && R.name !== y.name && o.add(R.name);
  }
  return { ...y, timelineLocations: C, timelineAliases: [...o] };
}
function Dy({ points: y, place: M, records: C, review: o, cancel: R }) {
  const V = C.find(
    (_) => _.timelineCategory === "home" || _.name.toLowerCase() === "home"
  ), L = M && y.some((_) => _.via === "home"), ll = M && y.find((_) => _.via === "place"), [A, F] = xl.useState(
    L ? V?.id || ":home" : ll && C.find((_) => _.name === ll.name)?.id || ""
  ), U = M ? "known place" : "customer";
  function T() {
    const _ = C.find((Ol) => Ol.id === A), k = qi(M);
    A === ":home" ? (k.name = "Home", k.timelineCategory = "home") : A === ":hotel" && (k.timelineCategory = "hotel"), k.name || (k.name = ll ? ll.name || "" : y[0].name || ""), o(Cy(_ || k, y));
  }
  return /* @__PURE__ */ h.jsxs("section", { className: "box linking", children: [
    /* @__PURE__ */ h.jsx("h3", { children: y.length === 1 ? "Link this stop" : "Link " + y.length + " stops" }),
    /* @__PURE__ */ h.jsx("div", { className: "points", children: y.map((_, k) => /* @__PURE__ */ h.jsxs("div", { children: [
      /* @__PURE__ */ h.jsx("strong", { children: _.street || _.address || _.name || "GPS point" }),
      _.coords && /* @__PURE__ */ h.jsx("small", { children: _.coords.join(", ") })
    ] }, k)) }),
    /* @__PURE__ */ h.jsxs("div", { className: "controls", children: [
      /* @__PURE__ */ h.jsxs(
        "select",
        {
          "aria-label": "Link to " + U,
          value: A,
          onChange: (_) => F(_.target.value),
          children: [
            !L && /* @__PURE__ */ h.jsxs("option", { value: "", children: [
              "New ",
              U
            ] }),
            M && !V && /* @__PURE__ */ h.jsx("option", { value: ":home", children: "Home" }),
            M && !L && /* @__PURE__ */ h.jsx("option", { value: ":hotel", children: "New hotel" }),
            C.filter((_) => !L || _ === V).map((_) => /* @__PURE__ */ h.jsx("option", { value: _.id, children: _.name }, _.id))
          ]
        }
      ),
      /* @__PURE__ */ h.jsx("button", { className: "primary", onClick: T, children: "Review matching rules" }),
      /* @__PURE__ */ h.jsx("button", { onClick: R, children: "Cancel" })
    ] }),
    /* @__PURE__ */ h.jsx("small", { children: "Check the suggested pins and addresses before saving. The same rules apply to past and future trips." })
  ] });
}
const My = ".sunrise{--ink: var(--primary-text-color, #152e3b);--muted: var(--secondary-text-color, #465b67);--surface: var(--tl-card, #fff);--accent: var(--tl-accent, #086965);--line: var(--tl-line, #ccd9da);--wash: color-mix(in srgb, var(--accent) 8%, var(--surface));font-size:14px;line-height:1.45;color:var(--ink);container-type:inline-size}.sunrise *{box-sizing:border-box;min-width:0}.sunrise h2,.sunrise h3,.sunrise p{margin:0}.sunrise h2{letter-spacing:-.035em;font-size:1.4rem;line-height:1.22;overflow-wrap:anywhere}.sunrise h3{font-size:1rem;font-weight:650}.sunrise small,.sunrise p{display:block;color:var(--muted);overflow-wrap:anywhere}.sunrise small{font-size:.79rem}.sunrise [role=alert]{color:var(--error-color, #b43b33)}.sunrise .feedback{position:sticky;top:.25rem;background:var(--surface);padding:1rem;z-index:1;border-left:4px solid currentColor;margin-bottom:.75rem}.sunrise .workspace{display:grid;gap:1rem;align-items:start;grid-template-columns:minmax(16rem,.92fr) minmax(23rem,1.46fr) minmax(15rem,1fr)}.sunrise .box{display:grid;gap:.8rem;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:clamp(.85rem,1.5cqw,1.25rem);margin:0 0 .9rem}.sunrise .record{background:linear-gradient(160deg,var(--wash),transparent 12rem),var(--surface)}.sunrise .eyebrow{font-size:.72rem;font-weight:700;letter-spacing:.11em;text-transform:uppercase;color:var(--muted)}.sunrise .controls,.sunrise .row,.sunrise .inline{display:flex;align-items:center;flex-wrap:wrap;gap:.5rem}.sunrise .row{justify-content:space-between}.sunrise .controls>input{flex:1 1 9rem}.sunrise .inline input{width:5.5rem}.sunrise .inline input[type=checkbox]{width:1rem;height:1rem;min-height:1rem;accent-color:var(--accent);margin:0}.sunrise label{display:grid;gap:.3rem;font-size:.85rem;font-weight:550}.sunrise fieldset{padding:0;margin:0;border:0;display:grid;gap:.85rem}.sunrise input,.sunrise textarea,.sunrise button,.sunrise select{font:inherit;font-weight:400;color:inherit;max-width:100%;border-radius:9px;background-color:var(--surface);border:1px solid var(--line);min-height:40px;padding:.5rem .62rem}.sunrise textarea{resize:vertical}.sunrise input[type=file]{width:100%}.sunrise input[type=color]{padding:.18rem;width:3rem}.sunrise button{cursor:pointer;font-weight:550;justify-content:center}.sunrise button:disabled{opacity:.6;cursor:default}.sunrise button:hover:not(:disabled),.sunrise button[aria-pressed=true]{background:var(--wash);border-color:var(--accent)}.sunrise button.primary:not(:disabled){background:var(--accent);color:var(--text-primary-color, #fff);border-color:transparent}.sunrise button.primary:hover:not(:disabled){filter:brightness(1.1)}.sunrise button.danger{color:var(--error-color, #af2828)}.sunrise :focus-visible{outline:2px solid var(--accent);outline-offset:2px}.sunrise a,.sunrise summary{color:var(--accent);text-decoration:underline;text-underline-offset:3px;display:block;overflow-wrap:anywhere}.sunrise summary{cursor:pointer;display:list-item}.sunrise .list,.sunrise .history{display:grid;grid-auto-rows:max-content;align-content:start;gap:.3rem;max-height:57vh;overflow-y:auto;padding:.25rem;scrollbar-width:thin}.sunrise .person{display:grid;grid-template-columns:.45rem 1fr auto;align-items:center;text-align:left;gap:.65rem;border-color:transparent;padding:.7rem .45rem}.sunrise .person i{border-radius:4px;width:.35rem;height:1.9rem}.sunrise .person b{font-variant-numeric:tabular-nums;border-radius:7px;background:var(--wash);font-weight:600;padding:.12rem .4rem}.sunrise strong{font-weight:630;overflow-wrap:anywhere}.sunrise .identity,.sunrise .pair,.sunrise .pin{display:grid;grid-template-columns:auto 1fr;gap:.65rem;align-items:end}.sunrise .pair{grid-template-columns:1fr 1fr}.sunrise .pin{grid-template-columns:1fr 1fr .75fr;border-top:1px solid var(--line);margin-top:.7rem;padding-top:.65rem;font-variant-numeric:tabular-nums}.sunrise .pin .row{grid-column:1/-1}.sunrise .pin input{padding:.4rem;font-size:.8rem;width:100%}.sunrise .rules,.sunrise .confirm{background:var(--wash);border-radius:12px;padding:.9rem;display:grid;gap:.4rem}.sunrise .visit{display:grid;text-align:left;justify-content:stretch;gap:.2rem;padding:.75rem;border-color:transparent;border-bottom-color:var(--line)}.sunrise .visit span{font-size:.8rem}.sunrise article{border-top:1px solid var(--line);padding:.8rem 0;display:grid;gap:.4rem}.sunrise .destination{grid-template-columns:1.7fr 1fr 8rem 10rem;gap:1rem;align-items:center}.sunrise .points,.sunrise .links{display:grid;gap:.45rem}.sunrise .points{max-height:15rem;overflow:auto}.sunrise .picked{position:sticky;top:.4rem;z-index:1;background:var(--surface);border:1px solid var(--accent);padding:.65rem;border-radius:12px}.sunrise .destination:has(input:checked){background:var(--wash)}.sunrise .destination .inline{font-size:1rem}@container (max-width: 990px){.sunrise .workspace{grid-template-columns:minmax(15rem,.8fr) minmax(22rem,1.2fr)}.sunrise .workspace>.box:last-child:not(.directory){grid-column:2}}@container (max-width: 680px){.sunrise .workspace{display:block}.sunrise .list{max-height:15rem}.sunrise .destination,.sunrise .pin{grid-template-columns:1fr 1fr}.sunrise .pin .row{grid-column:2}.sunrise .box{padding:.8rem}}";
function xy({ host: y, guard: M }) {
  const [C, o] = xl.useState(), [R, V] = xl.useState(""), [L, ll] = xl.useState(!1), [A, F] = xl.useState(), [U, T] = xl.useState(!1), [_, k] = xl.useState(""), [Ol, X] = xl.useState(""), [q, pl] = xl.useState(y.target?.points), gl = y.section === "places", vt = gl ? "place" : "customer", Cl = gl ? "places" : "customers", Rl = (N) => (N?.customers ?? []).filter((K) => K.kind === "place" === gl), [Ul, W] = xl.useState(), tl = xl.useRef(null), _l = Rl(C), Ql = _l.find((N) => N.id === A?.id), Zl = !!A && JSON.stringify(A) !== JSON.stringify(Ql || qi(gl));
  M.dirty = Zl;
  const et = xl.useMemo(() => {
    const N = /* @__PURE__ */ new Map();
    for (const K of C?.visits || [])
      K.customer && K.side === "end" && N.set(K.customer, (N.get(K.customer) || 0) + 1);
    return N;
  }, [C]);
  function pt(N) {
    U || !d0(Zl) || (F(N), pl(void 0), k(""), X(""), W(void 0), N && requestAnimationFrame(
      () => tl.current?.scrollIntoView({ block: "nearest" })
    ));
  }
  async function ht(N = "list", K) {
    if (!M.busy) {
      T(!0), M.busy = !0, k(""), X("");
      try {
        const $ = await y.command({
          action: N,
          ...C ? { revision: C.revision, payload: K } : {}
        });
        if (o($), N === "list")
          F(
            Rl($).find((at) => at.id === y.target?.id) ?? (q ? void 0 : Rl($)[0])
          );
        else {
          const at = N === "save" ? Rl($).find(
            (ae) => ae.id === (A?.id || Rl($).at(-1)?.id)
          ) : Rl($)[0];
          F(at), W(void 0), V(""), ll(!1), pl(void 0);
          const Ct = Rl($).length - _l.length;
          X(
            N === "save" ? "Saved. Timeline names updated." : N === "delete" ? (gl ? "Place" : "Customer") + " deleted. Trips preserved." : Ct + " " + (Ct === 1 ? vt : Cl) + " added. Existing records kept."
          );
        }
      } catch ($) {
        k($.message || "Unable to load the customer directory.");
      } finally {
        M.busy = !1, T(!1);
      }
    }
  }
  xl.useEffect(() => {
    ht();
    const N = (K) => {
      (M.dirty || M.busy) && (K.preventDefault(), K.returnValue = !0);
    };
    return window.addEventListener("beforeunload", N), () => window.removeEventListener("beforeunload", N);
  }, []);
  async function Hl(N) {
    if (N)
      try {
        if (N.size > 4e6) throw Error();
        const K = JSON.parse(await N.text())[Cl];
        if (!Array.isArray(K) || !K.length || !K.every(
          ($) => typeof $?.name == "string" && $.kind === "place" === gl
        ))
          throw Error();
        W(K), k("");
      } catch {
        k("Choose a " + vt + " JSON export up to 4 MB.");
      }
  }
  function D() {
    const N = document.createElement("a");
    N.download = "Sunrise-" + Cl + ".json", N.href = URL.createObjectURL(
      new Blob([JSON.stringify({ [Cl]: _l }, null, 2)], {
        type: "application/json"
      })
    ), N.click(), setTimeout(() => URL.revokeObjectURL(N.href), 3e3);
  }
  if (!C)
    return _ ? /* @__PURE__ */ h.jsxs("p", { role: "alert", children: [
      _,
      " ",
      /* @__PURE__ */ h.jsx("button", { onClick: () => ht(), children: "Retry" })
    ] }) : /* @__PURE__ */ h.jsx("p", { role: "status", children: "Reading trip history…" });
  if (y.section === "locations")
    return /* @__PURE__ */ h.jsx(Ny, { data: C, host: y });
  const Q = _l.filter((N) => !L || N.timelineLocations.length === 0).filter((N) => Cs(R, N.name, N.contact, N.notes, ...N.timelineAliases)).sort((N, K) => N.name.localeCompare(K.name));
  return /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
    _ && /* @__PURE__ */ h.jsx("p", { className: "feedback", role: "alert", children: _ }),
    Ol && /* @__PURE__ */ h.jsx("p", { className: "feedback", role: "status", children: Ol }),
    q && /* @__PURE__ */ h.jsx(
      Dy,
      {
        points: q,
        place: gl,
        records: _l,
        review: pt,
        cancel: () => pl(void 0)
      }
    ),
    /* @__PURE__ */ h.jsxs("div", { className: "workspace", children: [
      /* @__PURE__ */ h.jsxs("section", { className: "box directory", children: [
        /* @__PURE__ */ h.jsxs("div", { className: "row", children: [
          /* @__PURE__ */ h.jsx("h2", { children: gl ? "Known places" : "Customers" }),
          /* @__PURE__ */ h.jsx(
            "button",
            {
              disabled: U,
              className: "primary",
              onClick: () => pt(qi(gl)),
              children: "+ New"
            }
          )
        ] }),
        /* @__PURE__ */ h.jsxs("p", { children: [
          _l.length,
          " ",
          _l.length === 1 ? "record" : "records",
          " ·",
          " ",
          _l.filter((N) => !N.timelineLocations.length).length,
          " ",
          "without GPS pins"
        ] }),
        /* @__PURE__ */ h.jsxs("label", { className: "inline", children: [
          /* @__PURE__ */ h.jsx(
            "input",
            {
              type: "checkbox",
              checked: L,
              onChange: (N) => ll(N.target.checked)
            }
          ),
          "Only ",
          Cl,
          " without GPS pins"
        ] }),
        /* @__PURE__ */ h.jsx(
          "input",
          {
            "aria-label": "Search " + Cl,
            type: "search",
            placeholder: "Name, address or alias",
            value: R,
            onChange: (N) => V(N.target.value)
          }
        ),
        /* @__PURE__ */ h.jsxs("div", { className: "list", children: [
          Q.map((N) => /* @__PURE__ */ h.jsxs(
            "button",
            {
              disabled: U,
              className: "person",
              "aria-pressed": A?.id === N.id,
              onClick: () => pt(N),
              children: [
                /* @__PURE__ */ h.jsx("i", { style: { backgroundColor: N.color } }),
                /* @__PURE__ */ h.jsxs("span", { children: [
                  /* @__PURE__ */ h.jsx("strong", { children: N.name }),
                  /* @__PURE__ */ h.jsx("small", { children: N.timelineLocations.length ? N.timelineLocations.length + " GPS · " + N.timelineAliases.length + (N.timelineAliases.length === 1 ? " alias" : " aliases") : "No GPS pin" })
                ] }),
                /* @__PURE__ */ h.jsx("b", { title: "Arrivals", children: et.get(N.id) || 0 })
              ]
            },
            N.id
          )),
          !Q.length && /* @__PURE__ */ h.jsx("p", { children: _l.length ? "No " + Cl + " match." : gl ? "Add your home, a hotel or a regular stop." : "Import your directory or create your first customer." })
        ] }),
        /* @__PURE__ */ h.jsxs("div", { className: "controls", children: [
          /* @__PURE__ */ h.jsxs("label", { children: [
            "Import ",
            Cl,
            /* @__PURE__ */ h.jsx(
              "input",
              {
                disabled: Zl || U,
                type: "file",
                accept: ".json,application/json",
                onChange: (N) => {
                  Hl(N.target.files?.[0]), N.target.value = "";
                }
              }
            )
          ] }),
          Ul && /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
            /* @__PURE__ */ h.jsxs("p", { children: [
              "Import ",
              Ul.length,
              " records? Existing names and IDs will be skipped."
            ] }),
            /* @__PURE__ */ h.jsx(
              "button",
              {
                disabled: Zl || U,
                onClick: () => ht("import", Ul),
                children: "Confirm import"
              }
            ),
            /* @__PURE__ */ h.jsx("button", { onClick: () => W(void 0), children: "Cancel" })
          ] }),
          !!_l.length && /* @__PURE__ */ h.jsxs("button", { disabled: U, onClick: D, children: [
            "Export saved ",
            Cl
          ] })
        ] })
      ] }),
      /* @__PURE__ */ h.jsx("div", { className: "editor", ref: tl, children: A ? /* @__PURE__ */ h.jsx(
        py,
        {
          record: A,
          change: F,
          busy: U,
          dirty: Zl,
          cancel: () => F(Ql ?? qi(gl)),
          save: () => ht("save", A),
          remove: () => ht("delete", A.id)
        },
        A.id
      ) : /* @__PURE__ */ h.jsxs("p", { children: [
        "Select a ",
        vt,
        " or add one to connect stops across your timeline."
      ] }) }),
      Ql && /* @__PURE__ */ h.jsx(
        _y,
        {
          host: y,
          visits: C.visits.filter((N) => N.customer === Ql.id)
        },
        Ql.id
      )
    ] })
  ] });
}
function Uy(y, M) {
  const C = Sy.createRoot(y), o = { dirty: !1, busy: !1 };
  return C.render(
    /* @__PURE__ */ h.jsxs("div", { className: "sunrise", children: [
      /* @__PURE__ */ h.jsx("style", { children: My }),
      /* @__PURE__ */ h.jsx(xy, { host: M, guard: o })
    ] })
  ), {
    destroy: () => C.unmount(),
    canLeave: () => !o.busy && d0(o.dirty)
  };
}
export {
  Uy as mount
};
