var ps = { exports: {} }, an = {};
var tv;
function ry() {
  if (tv) return an;
  tv = 1;
  var r = /* @__PURE__ */ Symbol.for("react.transitional.element"), N = /* @__PURE__ */ Symbol.for("react.fragment");
  function _(o, j, q) {
    var B = null;
    if (q !== void 0 && (B = "" + q), j.key !== void 0 && (B = "" + j.key), "key" in j) {
      q = {};
      for (var R in j)
        R !== "key" && (q[R] = j[R]);
    } else q = j;
    return j = q.ref, {
      $$typeof: r,
      type: o,
      key: B,
      ref: j !== void 0 ? j : null,
      props: q
    };
  }
  return an.Fragment = N, an.jsx = _, an.jsxs = _, an;
}
var ev;
function dy() {
  return ev || (ev = 1, ps.exports = ry()), ps.exports;
}
var f = dy(), zs = { exports: {} }, W = {};
var av;
function my() {
  if (av) return W;
  av = 1;
  var r = /* @__PURE__ */ Symbol.for("react.transitional.element"), N = /* @__PURE__ */ Symbol.for("react.portal"), _ = /* @__PURE__ */ Symbol.for("react.fragment"), o = /* @__PURE__ */ Symbol.for("react.strict_mode"), j = /* @__PURE__ */ Symbol.for("react.profiler"), q = /* @__PURE__ */ Symbol.for("react.consumer"), B = /* @__PURE__ */ Symbol.for("react.context"), R = /* @__PURE__ */ Symbol.for("react.forward_ref"), O = /* @__PURE__ */ Symbol.for("react.suspense"), w = /* @__PURE__ */ Symbol.for("react.memo"), M = /* @__PURE__ */ Symbol.for("react.lazy"), T = /* @__PURE__ */ Symbol.for("react.activity"), A = /* @__PURE__ */ Symbol.for("react.view_transition"), Y = Symbol.iterator;
  function ml(m) {
    return m === null || typeof m != "object" ? null : (m = Y && m[Y] || m["@@iterator"], typeof m == "function" ? m : null);
  }
  var Z = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, X = Object.assign, Al = {};
  function bl(m, x, V) {
    this.props = m, this.context = x, this.refs = Al, this.updater = V || Z;
  }
  bl.prototype.isReactComponent = {}, bl.prototype.setState = function(m, x) {
    if (typeof m != "object" && typeof m != "function" && m != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, m, x, "setState");
  }, bl.prototype.forceUpdate = function(m) {
    this.updater.enqueueForceUpdate(this, m, "forceUpdate");
  };
  function vt() {
  }
  vt.prototype = bl.prototype;
  function jl(m, x, V) {
    this.props = m, this.context = x, this.refs = Al, this.updater = V || Z;
  }
  var Rl = jl.prototype = new vt();
  Rl.constructor = jl, X(Rl, bl.prototype), Rl.isPureReactComponent = !0;
  var Ml = Array.isArray;
  function $() {
  }
  var tl = { H: null, A: null, T: null, S: null }, _l = Object.prototype.hasOwnProperty;
  function Ql(m, x, V) {
    var L = V.ref;
    return {
      $$typeof: r,
      type: m,
      key: x,
      ref: L !== void 0 ? L : null,
      props: V
    };
  }
  function Zl(m, x) {
    return Ql(m.type, x, m.props);
  }
  function et(m) {
    return typeof m == "object" && m !== null && m.$$typeof === r;
  }
  function Ot(m) {
    var x = { "=": "=0", ":": "=2" };
    return "$" + m.replace(/[=:]/g, function(V) {
      return x[V];
    });
  }
  var ht = /\/+/g;
  function Hl(m, x) {
    return typeof m == "object" && m !== null && m.key != null ? Ot("" + m.key) : x.toString(36);
  }
  function D(m) {
    switch (m.status) {
      case "fulfilled":
        return m.value;
      case "rejected":
        throw m.reason;
      default:
        switch (typeof m.status == "string" ? m.then($, $) : (m.status = "pending", m.then(
          function(x) {
            m.status === "pending" && (m.status = "fulfilled", m.value = x);
          },
          function(x) {
            m.status === "pending" && (m.status = "rejected", m.reason = x);
          }
        )), m.status) {
          case "fulfilled":
            return m.value;
          case "rejected":
            throw m.reason;
        }
    }
    throw m;
  }
  function K(m, x, V, L, fl) {
    var sl = typeof m;
    (sl === "undefined" || sl === "boolean") && (m = null);
    var rl = !1;
    if (m === null) rl = !0;
    else
      switch (sl) {
        case "bigint":
        case "string":
        case "number":
          rl = !0;
          break;
        case "object":
          switch (m.$$typeof) {
            case r:
            case N:
              rl = !0;
              break;
            case M:
              return rl = m._init, K(
                rl(m._payload),
                x,
                V,
                L,
                fl
              );
          }
      }
    if (rl)
      return fl = fl(m), rl = L === "" ? "." + Hl(m, 0) : L, Ml(fl) ? (V = "", rl != null && (V = rl.replace(ht, "$&/") + "/"), K(fl, x, V, "", function(ue) {
        return ue;
      })) : fl != null && (et(fl) && (fl = Zl(
        fl,
        V + (fl.key == null || m && m.key === fl.key ? "" : ("" + fl.key).replace(
          ht,
          "$&/"
        ) + "/") + rl
      )), x.push(fl)), 1;
    rl = 0;
    var G = L === "" ? "." : L + ":";
    if (Ml(m))
      for (var F = 0; F < m.length; F++)
        L = m[F], sl = G + Hl(L, F), rl += K(
          L,
          x,
          V,
          sl,
          fl
        );
    else if (F = ml(m), typeof F == "function")
      for (m = F.call(m), F = 0; !(L = m.next()).done; )
        L = L.value, sl = G + Hl(L, F++), rl += K(
          L,
          x,
          V,
          sl,
          fl
        );
    else if (sl === "object") {
      if (typeof m.then == "function")
        return K(
          D(m),
          x,
          V,
          L,
          fl
        );
      throw x = String(m), Error(
        "Objects are not valid as a React child (found: " + (x === "[object Object]" ? "object with keys {" + Object.keys(m).join(", ") + "}" : x) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return rl;
  }
  function E(m, x, V) {
    if (m == null) return m;
    var L = [], fl = 0;
    return K(m, L, "", "", function(sl) {
      return x.call(V, sl, fl++);
    }), L;
  }
  function k(m) {
    if (m._status === -1) {
      var x = m._result, V = x();
      V.then(
        function(L) {
          (m._status === 0 || m._status === -1) && (m._status = 1, m._result = L, V.status === void 0 && (V.status = "fulfilled", V.value = L));
        },
        function(L) {
          (m._status === 0 || m._status === -1) && (m._status = 2, m._result = L, V.status === void 0 && (V.status = "rejected", V.reason = L));
        }
      ), m._status === -1 && (m._status = 0, m._result = V);
    }
    if (m._status === 1) return m._result.default;
    throw m._result;
  }
  var I = typeof reportError == "function" ? reportError : function(m) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var x = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof m == "object" && m !== null && typeof m.message == "string" ? String(m.message) : String(m),
        error: m
      });
      if (!window.dispatchEvent(x)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", m);
      return;
    }
    console.error(m);
  };
  function at(m) {
    var x = tl.T, V = {};
    V.types = x !== null ? x.types : null, tl.T = V;
    try {
      var L = m(), fl = tl.S;
      fl !== null && fl(V, L), typeof L == "object" && L !== null && typeof L.then == "function" && L.then($, I);
    } catch (sl) {
      I(sl);
    } finally {
      x !== null && V.types !== null && (x.types = V.types), tl.T = x;
    }
  }
  function At(m) {
    var x = tl.T;
    if (x !== null) {
      var V = x.types;
      V === null ? x.types = [m] : V.indexOf(m) === -1 && V.push(m);
    } else at(At.bind(null, m));
  }
  var ae = {
    map: E,
    forEach: function(m, x, V) {
      E(
        m,
        function() {
          x.apply(this, arguments);
        },
        V
      );
    },
    count: function(m) {
      var x = 0;
      return E(m, function() {
        x++;
      }), x;
    },
    toArray: function(m) {
      return E(m, function(x) {
        return x;
      }) || [];
    },
    only: function(m) {
      if (!et(m))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return m;
    }
  };
  return W.Activity = T, W.Children = ae, W.Component = bl, W.Fragment = _, W.Profiler = j, W.PureComponent = jl, W.StrictMode = o, W.Suspense = O, W.ViewTransition = A, W.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = tl, W.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(m) {
      return tl.H.useMemoCache(m);
    }
  }, W.addTransitionType = At, W.cache = function(m) {
    return function() {
      return m.apply(null, arguments);
    };
  }, W.cacheSignal = function() {
    return null;
  }, W.cloneElement = function(m, x, V) {
    if (m == null)
      throw Error(
        "The argument must be a React element, but you passed " + m + "."
      );
    var L = X({}, m.props), fl = m.key;
    if (x != null)
      for (sl in x.key !== void 0 && (fl = "" + x.key), x)
        !_l.call(x, sl) || sl === "key" || sl === "__self" || sl === "__source" || sl === "ref" && x.ref === void 0 || (L[sl] = x[sl]);
    var sl = arguments.length - 2;
    if (sl === 1) L.children = V;
    else if (1 < sl) {
      for (var rl = Array(sl), G = 0; G < sl; G++)
        rl[G] = arguments[G + 2];
      L.children = rl;
    }
    return Ql(m.type, fl, L);
  }, W.createContext = function(m) {
    return m = {
      $$typeof: B,
      _currentValue: m,
      _currentValue2: m,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, m.Provider = m, m.Consumer = {
      $$typeof: q,
      _context: m
    }, m;
  }, W.createElement = function(m, x, V) {
    var L, fl = {}, sl = null;
    if (x != null)
      for (L in x.key !== void 0 && (sl = "" + x.key), x)
        _l.call(x, L) && L !== "key" && L !== "__self" && L !== "__source" && (fl[L] = x[L]);
    var rl = arguments.length - 2;
    if (rl === 1) fl.children = V;
    else if (1 < rl) {
      for (var G = Array(rl), F = 0; F < rl; F++)
        G[F] = arguments[F + 2];
      fl.children = G;
    }
    if (m && m.defaultProps)
      for (L in rl = m.defaultProps, rl)
        fl[L] === void 0 && (fl[L] = rl[L]);
    return Ql(m, sl, fl);
  }, W.createRef = function() {
    return { current: null };
  }, W.forwardRef = function(m) {
    return { $$typeof: R, render: m };
  }, W.isValidElement = et, W.lazy = function(m) {
    return {
      $$typeof: M,
      _payload: { _status: -1, _result: m },
      _init: k
    };
  }, W.memo = function(m, x) {
    return {
      $$typeof: w,
      type: m,
      compare: x === void 0 ? null : x
    };
  }, W.startTransition = at, W.unstable_useCacheRefresh = function() {
    return tl.H.useCacheRefresh();
  }, W.use = function(m) {
    return tl.H.use(m);
  }, W.useActionState = function(m, x, V) {
    return tl.H.useActionState(m, x, V);
  }, W.useCallback = function(m, x) {
    return tl.H.useCallback(m, x);
  }, W.useContext = function(m) {
    return tl.H.useContext(m);
  }, W.useDebugValue = function() {
  }, W.useDeferredValue = function(m, x) {
    return tl.H.useDeferredValue(m, x);
  }, W.useEffect = function(m, x) {
    return tl.H.useEffect(m, x);
  }, W.useEffectEvent = function(m) {
    return tl.H.useEffectEvent(m);
  }, W.useId = function() {
    return tl.H.useId();
  }, W.useImperativeHandle = function(m, x, V) {
    return tl.H.useImperativeHandle(m, x, V);
  }, W.useInsertionEffect = function(m, x) {
    return tl.H.useInsertionEffect(m, x);
  }, W.useLayoutEffect = function(m, x) {
    return tl.H.useLayoutEffect(m, x);
  }, W.useMemo = function(m, x) {
    return tl.H.useMemo(m, x);
  }, W.useOptimistic = function(m, x) {
    return tl.H.useOptimistic(m, x);
  }, W.useReducer = function(m, x, V) {
    return tl.H.useReducer(m, x, V);
  }, W.useRef = function(m) {
    return tl.H.useRef(m);
  }, W.useState = function(m) {
    return tl.H.useState(m);
  }, W.useSyncExternalStore = function(m, x, V) {
    return tl.H.useSyncExternalStore(
      m,
      x,
      V
    );
  }, W.useTransition = function() {
    return tl.H.useTransition();
  }, W.version = "19.3.1", W;
}
var uv;
function Os() {
  return uv || (uv = 1, zs.exports = my()), zs.exports;
}
var Nl = Os(), Es = { exports: {} }, un = {}, _s = { exports: {} }, Ns = {};
var nv;
function vy() {
  return nv || (nv = 1, (function(r) {
    function N(D, K) {
      var E = D.length;
      D.push(K);
      l: for (; 0 < E; ) {
        var k = E - 1 >>> 1, I = D[k];
        if (0 < j(I, K))
          D[k] = K, D[E] = I, E = k;
        else break l;
      }
    }
    function _(D) {
      return D.length === 0 ? null : D[0];
    }
    function o(D) {
      if (D.length === 0) return null;
      var K = D[0], E = D.pop();
      if (E !== K) {
        D[0] = E;
        l: for (var k = 0, I = D.length, at = I >>> 1; k < at; ) {
          var At = 2 * (k + 1) - 1, ae = D[At], m = At + 1, x = D[m];
          if (0 > j(ae, E))
            m < I && 0 > j(x, ae) ? (D[k] = x, D[m] = E, k = m) : (D[k] = ae, D[At] = E, k = At);
          else if (m < I && 0 > j(x, E))
            D[k] = x, D[m] = E, k = m;
          else break l;
        }
      }
      return K;
    }
    function j(D, K) {
      var E = D.sortIndex - K.sortIndex;
      return E !== 0 ? E : D.id - K.id;
    }
    if (r.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var q = performance;
      r.unstable_now = function() {
        return q.now();
      };
    } else {
      var B = Date, R = B.now();
      r.unstable_now = function() {
        return B.now() - R;
      };
    }
    var O = [], w = [], M = 1, T = null, A = 3, Y = !1, ml = !1, Z = !1, X = !1, Al = typeof setTimeout == "function" ? setTimeout : null, bl = typeof clearTimeout == "function" ? clearTimeout : null, vt = typeof setImmediate < "u" ? setImmediate : null;
    function jl(D) {
      for (var K = _(w); K !== null; ) {
        if (K.callback === null) o(w);
        else if (K.startTime <= D)
          o(w), K.sortIndex = K.expirationTime, N(O, K);
        else break;
        K = _(w);
      }
    }
    function Rl(D) {
      if (Z = !1, jl(D), !ml)
        if (_(O) !== null)
          ml = !0, Ml || (Ml = !0, et());
        else {
          var K = _(w);
          K !== null && Hl(Rl, K.startTime - D);
        }
    }
    var Ml = !1, $ = -1, tl = 5, _l = -1;
    function Ql() {
      return X ? !0 : !(r.unstable_now() - _l < tl);
    }
    function Zl() {
      if (X = !1, Ml) {
        var D = r.unstable_now();
        _l = D;
        var K = !0;
        try {
          l: {
            ml = !1, Z && (Z = !1, bl($), $ = -1), Y = !0;
            var E = A;
            try {
              t: {
                for (jl(D), T = _(O); T !== null && !(T.expirationTime > D && Ql()); ) {
                  var k = T.callback;
                  if (typeof k == "function") {
                    T.callback = null, A = T.priorityLevel;
                    var I = k(
                      T.expirationTime <= D
                    );
                    if (D = r.unstable_now(), typeof I == "function") {
                      T.callback = I, jl(D), K = !0;
                      break t;
                    }
                    T === _(O) && o(O), jl(D);
                  } else o(O);
                  T = _(O);
                }
                if (T !== null) K = !0;
                else {
                  var at = _(w);
                  at !== null && Hl(
                    Rl,
                    at.startTime - D
                  ), K = !1;
                }
              }
              break l;
            } finally {
              T = null, A = E, Y = !1;
            }
            K = void 0;
          }
        } finally {
          K ? et() : Ml = !1;
        }
      }
    }
    var et;
    if (typeof vt == "function")
      et = function() {
        vt(Zl);
      };
    else if (typeof MessageChannel < "u") {
      var Ot = new MessageChannel(), ht = Ot.port2;
      Ot.port1.onmessage = Zl, et = function() {
        ht.postMessage(null);
      };
    } else
      et = function() {
        Al(Zl, 0);
      };
    function Hl(D, K) {
      $ = Al(function() {
        D(r.unstable_now());
      }, K);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(D) {
      D.callback = null;
    }, r.unstable_forceFrameRate = function(D) {
      0 > D || 125 < D ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : tl = 0 < D ? Math.floor(1e3 / D) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return A;
    }, r.unstable_next = function(D) {
      switch (A) {
        case 1:
        case 2:
        case 3:
          var K = 3;
          break;
        default:
          K = A;
      }
      var E = A;
      A = K;
      try {
        return D();
      } finally {
        A = E;
      }
    }, r.unstable_requestPaint = function() {
      X = !0;
    }, r.unstable_runWithPriority = function(D, K) {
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
      var E = A;
      A = D;
      try {
        return K();
      } finally {
        A = E;
      }
    }, r.unstable_scheduleCallback = function(D, K, E) {
      var k = r.unstable_now();
      switch (typeof E == "object" && E !== null ? (E = E.delay, E = typeof E == "number" && 0 < E ? k + E : k) : E = k, D) {
        case 1:
          var I = -1;
          break;
        case 2:
          I = 250;
          break;
        case 5:
          I = 1073741823;
          break;
        case 4:
          I = 1e4;
          break;
        default:
          I = 5e3;
      }
      return I = E + I, D = {
        id: M++,
        callback: K,
        priorityLevel: D,
        startTime: E,
        expirationTime: I,
        sortIndex: -1
      }, E > k ? (D.sortIndex = E, N(w, D), _(O) === null && D === _(w) && (Z ? (bl($), $ = -1) : Z = !0, Hl(Rl, E - k))) : (D.sortIndex = I, N(O, D), ml || Y || (ml = !0, Ml || (Ml = !0, et()))), D;
    }, r.unstable_shouldYield = Ql, r.unstable_wrapCallback = function(D) {
      var K = A;
      return function() {
        var E = A;
        A = K;
        try {
          return D.apply(this, arguments);
        } finally {
          A = E;
        }
      };
    };
  })(Ns)), Ns;
}
var iv;
function hy() {
  return iv || (iv = 1, _s.exports = vy()), _s.exports;
}
var xs = { exports: {} }, lt = {};
var cv;
function yy() {
  if (cv) return lt;
  cv = 1;
  var r = Os();
  function N(M) {
    var T = "https://react.dev/errors/" + M;
    if (1 < arguments.length) {
      T += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var A = 2; A < arguments.length; A++)
        T += "&args[]=" + encodeURIComponent(arguments[A]);
    }
    return "Minified React error #" + M + "; visit " + T + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function _() {
  }
  var o = {
    d: {
      f: _,
      r: function() {
        throw Error(N(522));
      },
      D: _,
      C: _,
      L: _,
      m: _,
      X: _,
      S: _,
      M: _
    },
    p: 0,
    findDOMNode: null
  }, j = /* @__PURE__ */ Symbol.for("react.portal"), q = /* @__PURE__ */ Symbol.for("react.recoverable"), B = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function R(M, T, A) {
    var Y = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: j,
      key: Y == null ? null : Y === B ? B : "" + Y,
      children: M,
      containerInfo: T,
      implementation: A
    };
  }
  var O = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function w(M, T) {
    if (M === "font") return "";
    if (typeof T == "string")
      return T === "use-credentials" ? T : "";
  }
  return lt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, lt.browser = function(M) {
    return { $$typeof: q, _reason: M };
  }, lt.createPortal = function(M, T) {
    var A = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!T || T.nodeType !== 1 && T.nodeType !== 9 && T.nodeType !== 11)
      throw Error(N(299));
    return R(M, T, null, A);
  }, lt.flushSync = function(M) {
    var T = O.T, A = o.p;
    try {
      if (O.T = null, o.p = 2, M) return M();
    } finally {
      O.T = T, o.p = A, o.d.f();
    }
  }, lt.preconnect = function(M, T) {
    typeof M == "string" && (T ? (T = T.crossOrigin, T = typeof T == "string" ? T === "use-credentials" ? T : "" : void 0) : T = null, o.d.C(M, T));
  }, lt.prefetchDNS = function(M) {
    typeof M == "string" && o.d.D(M);
  }, lt.preinit = function(M, T) {
    if (typeof M == "string" && T && typeof T.as == "string") {
      var A = T.as, Y = w(A, T.crossOrigin), ml = typeof T.integrity == "string" ? T.integrity : void 0, Z = typeof T.fetchPriority == "string" ? T.fetchPriority : void 0;
      A === "style" ? o.d.S(
        M,
        typeof T.precedence == "string" ? T.precedence : void 0,
        {
          crossOrigin: Y,
          integrity: ml,
          fetchPriority: Z
        }
      ) : A === "script" && o.d.X(M, {
        crossOrigin: Y,
        integrity: ml,
        fetchPriority: Z,
        nonce: typeof T.nonce == "string" ? T.nonce : void 0
      });
    }
  }, lt.preinitModule = function(M, T) {
    if (typeof M == "string")
      if (typeof T == "object" && T !== null) {
        if (T.as == null || T.as === "script") {
          var A = w(
            T.as,
            T.crossOrigin
          );
          o.d.M(M, {
            crossOrigin: A,
            integrity: typeof T.integrity == "string" ? T.integrity : void 0,
            nonce: typeof T.nonce == "string" ? T.nonce : void 0,
            fetchPriority: typeof T.fetchPriority == "string" ? T.fetchPriority : void 0
          });
        }
      } else T == null && o.d.M(M);
  }, lt.preload = function(M, T) {
    if (typeof M == "string" && typeof T == "object" && T !== null && typeof T.as == "string") {
      var A = T.as, Y = w(A, T.crossOrigin);
      o.d.L(M, A, {
        crossOrigin: Y,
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
  }, lt.preloadModule = function(M, T) {
    if (typeof M == "string")
      if (T) {
        var A = w(T.as, T.crossOrigin);
        o.d.m(M, {
          as: typeof T.as == "string" && T.as !== "script" ? T.as : void 0,
          crossOrigin: A,
          integrity: typeof T.integrity == "string" ? T.integrity : void 0,
          nonce: typeof T.nonce == "string" ? T.nonce : void 0,
          fetchPriority: typeof T.fetchPriority == "string" ? T.fetchPriority : void 0
        });
      } else o.d.m(M);
  }, lt.requestFormReset = function(M) {
    o.d.r(M);
  }, lt.unstable_batchedUpdates = function(M, T) {
    return M(T);
  }, lt.useFormState = function(M, T, A) {
    return O.H.useFormState(M, T, A);
  }, lt.useFormStatus = function() {
    return O.H.useHostTransitionStatus();
  }, lt.version = "19.3.1", lt;
}
var fv;
function gy() {
  if (fv) return xs.exports;
  fv = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (N) {
        console.error(N);
      }
  }
  return r(), xs.exports = yy(), xs.exports;
}
var sv;
function by() {
  if (sv) return un;
  sv = 1;
  var r = hy(), N = Os(), _ = gy();
  function o(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        t += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function j(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function q(l) {
    for (var t = l, e = t; e && !e.alternate; )
      t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function B(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function R(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function O(l) {
    if (q(l) !== l)
      throw Error(o(188));
  }
  function w(l) {
    var t = l.alternate;
    if (!t) {
      if (t = q(l), t === null) throw Error(o(188));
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
          if (n === e) return O(u), l;
          if (n === a) return O(u), t;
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
  function M(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = M(l), t !== null) return t;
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
  function A(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function Y(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function ml(l) {
    var t = [null, null], e = A(l);
    return e === null || Z(
      t,
      l,
      e.child,
      { foundSelf: !1 }
    ), t;
  }
  function Z(l, t, e, a) {
    for (; e !== null; ) {
      if (e === t) a.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (a.foundSelf) return l[1] = e, !0;
        l[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && Z(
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
  function X(l) {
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
  var Al = null, bl = null;
  function vt(l, t, e) {
    return l === e ? !0 : l === t ? (Al = l, !0) : !1;
  }
  function jl(l, t, e) {
    return l === e ? (bl = l, !1) : l === t ? (bl !== null && (Al = l), !0) : !1;
  }
  function Rl(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function Ml(l, t, e) {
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
  var $ = Object.assign, tl = /* @__PURE__ */ Symbol.for("react.element"), _l = /* @__PURE__ */ Symbol.for("react.transitional.element"), Ql = /* @__PURE__ */ Symbol.for("react.portal"), Zl = /* @__PURE__ */ Symbol.for("react.fragment"), et = /* @__PURE__ */ Symbol.for("react.strict_mode"), Ot = /* @__PURE__ */ Symbol.for("react.profiler"), ht = /* @__PURE__ */ Symbol.for("react.consumer"), Hl = /* @__PURE__ */ Symbol.for("react.context"), D = /* @__PURE__ */ Symbol.for("react.forward_ref"), K = /* @__PURE__ */ Symbol.for("react.suspense"), E = /* @__PURE__ */ Symbol.for("react.suspense_list"), k = /* @__PURE__ */ Symbol.for("react.memo"), I = /* @__PURE__ */ Symbol.for("react.lazy"), at = /* @__PURE__ */ Symbol.for("react.activity"), At = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), ae = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), m = /* @__PURE__ */ Symbol.for("react.view_transition"), x = /* @__PURE__ */ Symbol.for("react.recoverable"), V = Symbol.iterator;
  function L(l) {
    return l === null || typeof l != "object" ? null : (l = V && l[V] || l["@@iterator"], typeof l == "function" ? l : null);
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
      case Ot:
        return "Profiler";
      case et:
        return "StrictMode";
      case K:
        return "Suspense";
      case E:
        return "SuspenseList";
      case at:
        return "Activity";
      case m:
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
        case k:
          return t = l.displayName || null, t !== null ? t : sl(l.type) || "Memo";
        case I:
          t = l._payload, l = l._init;
          try {
            return sl(l(t));
          } catch {
          }
      }
    return null;
  }
  var rl = Array.isArray, G = N.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, F = _.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ue = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Gi = [], ba = -1;
  function Lt(l) {
    return { current: l };
  }
  function Jl(l) {
    0 > ba || (l.current = Gi[ba], Gi[ba] = null, ba--);
  }
  function pl(l, t) {
    ba++, Gi[ba] = l.current, l.current = t;
  }
  var wt = Lt(null), su = Lt(null), Te = Lt(null), cn = Lt(null);
  function fn(l, t) {
    switch (pl(Te, t), pl(su, l), pl(wt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? om(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = om(t), l = rm(t, l);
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
    Jl(wt), pl(wt, l);
  }
  function Sa() {
    Jl(wt), Jl(su), Jl(Te);
  }
  function Xi(l) {
    var t = l.memoizedState;
    t !== null && (iu._currentValue = t.memoizedState, pl(cn, l)), t = wt.current;
    var e = rm(t, l.type);
    t !== e && (pl(su, l), pl(wt, e));
  }
  function sn(l) {
    su.current === l && (Jl(wt), Jl(su)), cn.current === l && (Jl(cn), iu._currentValue = ue);
  }
  var Qi, Cs;
  function pe(l) {
    if (Qi === void 0)
      try {
        throw Error();
      } catch (e) {
        var t = e.stack.trim().match(/\n( *(at )?)/);
        Qi = t && t[1] || "", Cs = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Qi + l + Cs;
  }
  var Zi = !1;
  function Vi(l, t) {
    if (!l || Zi) return "";
    Zi = !0;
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
                } catch (C) {
                  var v = C;
                }
                Reflect.construct(l, [], z);
              } else {
                try {
                  z.call();
                } catch (C) {
                  v = C;
                }
                z = !1;
                try {
                  var b = Object.getOwnPropertyDescriptor(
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
                  z && (b !== void 0 ? Object.defineProperty(l.prototype, "props", b) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (C) {
                v = C;
              }
              (z = l()) && typeof z.catch == "function" && z.catch(function() {
              });
            }
          } catch (C) {
            if (C && v && typeof C.stack == "string")
              return [C.stack, v.stack];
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
        var s = i.split(`
`), y = c.split(`
`);
        for (u = a = 0; a < s.length && !s[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < y.length && !y[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === s.length || u === y.length)
          for (a = s.length - 1, u = y.length - 1; 1 <= a && 0 <= u && s[a] !== y[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (s[a] !== y[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || s[a] !== y[u]) {
                  var S = `
` + s[a].replace(" at new ", " at ");
                  return l.displayName && S.includes("<anonymous>") && (S = S.replace("<anonymous>", l.displayName)), S;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      Zi = !1, Error.prepareStackTrace = e;
    }
    return (e = l ? l.displayName || l.name : "") ? pe(e) : "";
  }
  function hv(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return pe(l.type);
      case 16:
        return pe("Lazy");
      case 13:
        return l.child !== t && t !== null ? pe("Suspense Fallback") : pe("Suspense");
      case 19:
        return pe("SuspenseList");
      case 0:
      case 15:
        return Vi(l.type, !1);
      case 11:
        return Vi(l.type.render, !1);
      case 1:
        return Vi(l.type, !0);
      case 31:
        return pe("Activity");
      case 30:
        return pe("ViewTransition");
      default:
        return "";
    }
  }
  function Ds(l) {
    try {
      var t = "", e = null;
      do
        t += hv(l, e), e = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Li = Object.prototype.hasOwnProperty, wi = r.unstable_scheduleCallback, Ki = r.unstable_cancelCallback, yv = r.unstable_shouldYield, gv = r.unstable_requestPaint, yt = r.unstable_now, bv = r.unstable_getCurrentPriorityLevel, Ms = r.unstable_ImmediatePriority, Us = r.unstable_UserBlockingPriority, on = r.unstable_NormalPriority, Sv = r.unstable_LowPriority, Rs = r.unstable_IdlePriority, Tv = r.log, pv = r.unstable_setDisableYieldValue, ou = null, gt = null;
  function ze(l) {
    if (typeof Tv == "function" && pv(l), gt && typeof gt.setStrictMode == "function")
      try {
        gt.setStrictMode(ou, l);
      } catch {
      }
  }
  var bt = Math.clz32 ? Math.clz32 : _v, zv = Math.log, Ev = Math.LN2;
  function _v(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (zv(l) / Ev | 0) | 0;
  }
  var rn = 256, dn = 262144, mn = 4194304;
  function Fe(l) {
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
  function vn(l, t, e) {
    var a = l.pendingLanes;
    if (a === 0) return 0;
    var u = 0, n = l.suspendedLanes, i = l.pingedLanes;
    l = l.warmLanes;
    var c = a & 134217727;
    return c !== 0 ? (a = c & ~n, a !== 0 ? u = Fe(a) : (i &= c, i !== 0 ? u = Fe(i) : e || (e = c & ~l, e !== 0 && (u = Fe(e))))) : (c = a & ~n, c !== 0 ? u = Fe(c) : i !== 0 ? u = Fe(i) : e || (e = a & ~l, e !== 0 && (u = Fe(e)))), u === 0 ? 0 : t !== 0 && t !== u && (t & n) === 0 && (n = u & -u, e = t & -t, n >= e || n === 32 && (e & 4194048) !== 0) ? t : u;
  }
  function ru(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function Hs(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var e = l.entangledLanes;
    if (e !== 0)
      for (l = l.entanglements, e &= t; 0 < e; ) {
        var a = 31 - bt(e), u = 1 << a;
        t |= l[a], e &= ~u;
      }
    return t;
  }
  function Nv(l, t) {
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
  function qs() {
    var l = mn;
    return mn <<= 1, (mn & 62914560) === 0 && (mn = 4194304), l;
  }
  function Ji(l) {
    for (var t = [], e = 0; 31 > e; e++) t.push(l);
    return t;
  }
  function du(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function xv(l, t, e, a, u, n) {
    var i = l.pendingLanes;
    l.pendingLanes = e, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= e, l.entangledLanes &= e, l.errorRecoveryDisabledLanes &= e, l.shellSuspendCounter = 0;
    var c = l.entanglements, s = l.expirationTimes, y = l.hiddenUpdates;
    for (e = i & ~e; 0 < e; ) {
      var S = 31 - bt(e), z = 1 << S;
      c[S] = 0, s[S] = -1;
      var v = y[S];
      if (v !== null)
        for (y[S] = null, S = 0; S < v.length; S++) {
          var b = v[S];
          b !== null && (b.lane &= -536870913);
        }
      e &= ~z;
    }
    a !== 0 && Ys(l, a, 0), n !== 0 && u === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(i & ~t));
  }
  function Ys(l, t, e) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - bt(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | e & 261930;
  }
  function Bs(l, t) {
    var e = l.entangledLanes |= t;
    for (l = l.entanglements; e; ) {
      var a = 31 - bt(e), u = 1 << a;
      u & t | l[a] & t && (l[a] |= t), e &= ~u;
    }
  }
  function Gs(l, t) {
    var e = t & -t;
    return e = (e & 42) !== 0 ? 1 : ki(e), (e & (l.suspendedLanes | t)) !== 0 ? 0 : e;
  }
  function ki(l) {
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
  function Xs() {
    var l = F.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : km(l.type));
  }
  function Qs(l, t) {
    var e = F.p;
    try {
      return F.p = l, t();
    } finally {
      F.p = e;
    }
  }
  var ne = Math.random().toString(36).slice(2), kl = "__reactFiber$" + ne, ft = "__reactProps$" + ne, Ta = "__reactContainer$" + ne, Zs = "__reactEvents$" + ne, Ov = "__reactListeners$" + ne, Av = "__reactHandles$" + ne, Vs = "__reactResources$" + ne, mu = "__reactMarker$" + ne, hn = "__reactLoad$" + ne;
  function yn(l) {
    delete l[kl], delete l[ft], delete l[Ov], delete l[Av];
  }
  function We(l) {
    var t;
    if (t = l[kl]) return t;
    for (var e = l.parentNode; e; ) {
      if (t = e[Ta] || e[kl]) {
        if (e = t.alternate, t.child !== null || e !== null && e.child !== null)
          for (l = Am(l); l !== null; ) {
            if (e = l[kl]) return e;
            l = Am(l);
          }
        return t;
      }
      l = e, e = l.parentNode;
    }
    return null;
  }
  function pa(l) {
    if (l = l[kl] || l[Ta]) {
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
    var t = l[Vs];
    return t || (t = l[Vs] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Vl(l) {
    l[mu] = !0;
  }
  function Ls(l) {
    l[hn] = void 0;
  }
  var ws = /* @__PURE__ */ new Set(), Ks = {};
  function $e(l, t) {
    Ea(l, t), Ea(l + "Capture", t);
  }
  function Ea(l, t) {
    for (Ks[l] = t, l = 0; l < t.length; l++)
      ws.add(t[l]);
  }
  var jv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Js = {}, ks = {};
  function Cv(l) {
    return Li.call(ks, l) ? !0 : Li.call(Js, l) ? !1 : jv.test(l) ? ks[l] = !0 : (Js[l] = !0, !1);
  }
  var ol = !1;
  function Fs() {
    var l = ol;
    return ol = !1, l;
  }
  function gn(l, t, e) {
    if (Cv(t))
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
  function bn(l, t, e) {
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
  function St(l) {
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
  function Dv(l, t, e) {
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
      l._valueTracker = Dv(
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
  var Mv = /[\n"\\]/g;
  function jt(l) {
    return l.replace(
      Mv,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function $i(l, t, e, a, u, n, i, c) {
    l.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.type = i : l.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + St(t)) : l.value !== "" + St(t) && (l.value = "" + St(t)) : i !== "submit" && i !== "reset" || l.removeAttribute("value"), t != null ? i === "number" && l.value == t ? Ii(l, St(l.value)) : Ii(l, St(t)) : e != null ? Ii(l, St(e)) : a != null && l.removeAttribute("value"), u == null && n != null && (l.defaultChecked = !!n), u != null && (l.checked = u && typeof u != "function" && typeof u != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.name = "" + St(c) : l.removeAttribute("name");
  }
  function Is(l, t, e, a, u, n, i, c) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        Wi(l);
        return;
      }
      e = e != null ? "" + St(e) : "", t = t != null ? "" + St(t) : e, c || t === l.value || (l.value = t), l.defaultValue = t;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = c ? l.checked : !!a, l.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (l.name = i), Wi(l);
  }
  function Ii(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function _a(l, t, e, a) {
    if (l = l.options, t) {
      t = {};
      for (var u = 0; u < e.length; u++)
        t["$" + e[u]] = !0;
      for (e = 0; e < l.length; e++)
        u = t.hasOwnProperty("$" + l[e].value), l[e].selected !== u && (l[e].selected = u), u && a && (l[e].defaultSelected = !0);
    } else {
      for (e = "" + St(e), t = null, u = 0; u < l.length; u++) {
        if (l[u].value === e) {
          l[u].selected = !0, a && (l[u].defaultSelected = !0);
          return;
        }
        t !== null || l[u].disabled || (t = l[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Ps(l, t, e) {
    if (t != null && (t = "" + St(t), t !== l.value && (l.value = t), e == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = e != null ? "" + St(e) : "";
  }
  function lo(l, t, e, a) {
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
    e = St(t), l.defaultValue = e, a = l.textContent, a === e && a !== "" && a !== null && (l.value = a), Wi(l);
  }
  function Na(l, t) {
    if (t) {
      var e = l.firstChild;
      if (e && e === l.lastChild && e.nodeType === 3) {
        e.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var Uv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function to(l, t, e) {
    var a = t.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, e) : typeof e != "number" || e === 0 || Uv.has(t) ? t === "float" ? l.cssFloat = e : l[t] = ("" + e).trim() : l[t] = e + "px";
  }
  function eo(l, t, e) {
    if (t != null && typeof t != "object")
      throw Error(o(62));
    if (l = l.style, e != null) {
      for (var a in e)
        !e.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", ol = !0);
      for (var u in t)
        a = t[u], t.hasOwnProperty(u) && e[u] !== a && (to(l, u, a), ol = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && to(l, n, t[n]);
  }
  function Pi(l) {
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
  var Rv = /* @__PURE__ */ new Map([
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
  ]), Hv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Sn(l) {
    return Hv.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Kt() {
  }
  var lc = null;
  function tc(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var xa = null, Oa = null;
  function ao(l) {
    var t = pa(l);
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
              'input[name="' + jt(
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
          Ps(l, e.value, e.defaultValue);
          break l;
        case "select":
          t = e.value, t != null && _a(l, !!e.multiple, t, !1);
      }
    }
  }
  var ec = !1;
  function uo(l, t, e) {
    if (ec) return l(t, e);
    ec = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (ec = !1, (xa !== null || Oa !== null) && (Si(), xa && (t = xa, l = Oa, Oa = xa = null, ao(t), l)))
        for (t = 0; t < l.length; t++) ao(l[t]);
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
  var ce = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ac = !1;
  if (ce)
    try {
      var yu = {};
      Object.defineProperty(yu, "passive", {
        get: function() {
          ac = !0;
        }
      }), window.addEventListener("test", yu, yu), window.removeEventListener("test", yu, yu);
    } catch {
      ac = !1;
    }
  var Ee = null, uc = null, Tn = null;
  function no() {
    if (Tn) return Tn;
    var l, t = uc, e = t.length, a, u = "value" in Ee ? Ee.value : Ee.textContent, n = u.length;
    for (l = 0; l < e && t[l] === u[l]; l++) ;
    var i = e - l;
    for (a = 1; a <= i && t[e - a] === u[n - a]; a++) ;
    return Tn = u.slice(l, 1 < a ? 1 - a : void 0);
  }
  function pn(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function zn() {
    return !0;
  }
  function io() {
    return !1;
  }
  function ut(l) {
    function t(e, a, u, n, i) {
      this._reactName = e, this._targetInst = u, this.type = a, this.nativeEvent = n, this.target = i, this.currentTarget = null;
      for (var c in l)
        l.hasOwnProperty(c) && (e = l[c], this[c] = e ? e(n) : n[c]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? zn : io, this.isPropagationStopped = io, this;
    }
    return $(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = zn);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = zn);
      },
      persist: function() {
      },
      isPersistent: zn
    }), t;
  }
  var _e = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, En = ut(_e), gu = $({}, _e, { view: 0, detail: 0 }), qv = ut(gu), nc, ic, bu, _n = $({}, gu, {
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
    getModifierState: fc,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== bu && (bu && l.type === "mousemove" ? (nc = l.screenX - bu.screenX, ic = l.screenY - bu.screenY) : ic = nc = 0, bu = l), nc);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : ic;
    }
  }), co = ut(_n), Yv = $({}, _n, { dataTransfer: 0 }), Bv = ut(Yv), Gv = $({}, gu, { relatedTarget: 0 }), cc = ut(Gv), Xv = $({}, _e, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Qv = ut(Xv), Zv = $({}, _e, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), Vv = ut(Zv), Lv = $({}, _e, { data: 0 }), fo = ut(Lv), wv = {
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
  }, Kv = {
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
  }, Jv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function kv(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = Jv[l]) ? !!t[l] : !1;
  }
  function fc() {
    return kv;
  }
  var Fv = $({}, gu, {
    key: function(l) {
      if (l.key) {
        var t = wv[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = pn(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? Kv[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: fc,
    charCode: function(l) {
      return l.type === "keypress" ? pn(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? pn(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), Wv = ut(Fv), $v = $({}, _n, {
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
  }), so = ut($v), Iv = $({}, _e, { submitter: 0 }), Pv = ut(Iv), l0 = $({}, gu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: fc
  }), t0 = ut(l0), e0 = $({}, _e, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), a0 = ut(e0), u0 = $({}, _n, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), n0 = ut(u0), i0 = $({}, _e, {
    newState: 0,
    oldState: 0,
    source: 0
  }), c0 = ut(i0), f0 = [9, 13, 27, 32], sc = ce && "CompositionEvent" in window, Su = null;
  ce && "documentMode" in document && (Su = document.documentMode);
  var s0 = ce && "TextEvent" in window && !Su, oo = ce && (!sc || Su && 8 < Su && 11 >= Su), ro = " ", mo = !1;
  function vo(l, t) {
    switch (l) {
      case "keyup":
        return f0.indexOf(t.keyCode) !== -1;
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
  function ho(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var Aa = !1;
  function o0(l, t) {
    switch (l) {
      case "compositionend":
        return ho(t);
      case "keypress":
        return t.which !== 32 ? null : (mo = !0, ro);
      case "textInput":
        return l = t.data, l === ro && mo ? null : l;
      default:
        return null;
    }
  }
  function r0(l, t) {
    if (Aa)
      return l === "compositionend" || !sc && vo(l, t) ? (l = no(), Tn = uc = Ee = null, Aa = !1, l) : null;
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
        return oo && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var d0 = {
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
  function yo(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!d0[l.type] : t === "textarea";
  }
  function go(l, t, e, a) {
    xa ? Oa ? Oa.push(a) : Oa = [a] : xa = a, t = Ni(t, "onChange"), 0 < t.length && (e = new En(
      "onChange",
      "change",
      null,
      e,
      a
    ), l.push({ event: e, listeners: t }));
  }
  var Tu = null, pu = null;
  function m0(l) {
    um(l, 0);
  }
  function Nn(l) {
    var t = vu(l);
    if ($s(t)) return l;
  }
  function bo(l, t) {
    if (l === "change") return t;
  }
  var So = !1;
  if (ce) {
    var oc;
    if (ce) {
      var rc = "oninput" in document;
      if (!rc) {
        var To = document.createElement("div");
        To.setAttribute("oninput", "return;"), rc = typeof To.oninput == "function";
      }
      oc = rc;
    } else oc = !1;
    So = oc && (!document.documentMode || 9 < document.documentMode);
  }
  function po() {
    Tu && (Tu.detachEvent("onpropertychange", zo), pu = Tu = null);
  }
  function zo(l) {
    if (l.propertyName === "value" && Nn(pu)) {
      var t = [];
      go(
        t,
        pu,
        l,
        tc(l)
      ), uo(m0, t);
    }
  }
  function v0(l, t, e) {
    l === "focusin" ? (po(), Tu = t, pu = e, Tu.attachEvent("onpropertychange", zo)) : l === "focusout" && po();
  }
  function h0(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return Nn(pu);
  }
  function y0(l, t) {
    if (l === "click") return Nn(t);
  }
  function g0(l, t) {
    if (l === "input" || l === "change")
      return Nn(t);
  }
  function b0(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var Tt = typeof Object.is == "function" ? Object.is : b0;
  function zu(l, t) {
    if (Tt(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var e = Object.keys(l), a = Object.keys(t);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var u = e[a];
      if (!Li.call(t, u) || !Tt(l[u], t[u]))
        return !1;
    }
    return !0;
  }
  function dc(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function Eo(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function _o(l, t) {
    var e = Eo(l);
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
      e = Eo(e);
    }
  }
  function No(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? No(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function xo(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = dc(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var e = typeof t.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) l = t.contentWindow;
      else break;
      t = dc(l.document);
    }
    return t;
  }
  function mc(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var S0 = ce && "documentMode" in document && 11 >= document.documentMode, ja = null, vc = null, Eu = null, hc = !1;
  function Oo(l, t, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    hc || ja == null || ja !== dc(a) || (a = ja, "selectionStart" in a && mc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Eu && zu(Eu, a) || (Eu = a, a = Ni(vc, "onSelect"), 0 < a.length && (t = new En(
      "onSelect",
      "select",
      null,
      t,
      e
    ), l.push({ event: t, listeners: a }), t.target = ja)));
  }
  function Ie(l, t) {
    var e = {};
    return e[l.toLowerCase()] = t.toLowerCase(), e["Webkit" + l] = "webkit" + t, e["Moz" + l] = "moz" + t, e;
  }
  var Ca = {
    animationend: Ie("Animation", "AnimationEnd"),
    animationiteration: Ie("Animation", "AnimationIteration"),
    animationstart: Ie("Animation", "AnimationStart"),
    transitionrun: Ie("Transition", "TransitionRun"),
    transitionstart: Ie("Transition", "TransitionStart"),
    transitioncancel: Ie("Transition", "TransitionCancel"),
    transitionend: Ie("Transition", "TransitionEnd")
  }, yc = {}, Ao = {};
  ce && (Ao = document.createElement("div").style, "AnimationEvent" in window || (delete Ca.animationend.animation, delete Ca.animationiteration.animation, delete Ca.animationstart.animation), "TransitionEvent" in window || delete Ca.transitionend.transition);
  function Pe(l) {
    if (yc[l]) return yc[l];
    if (!Ca[l]) return l;
    var t = Ca[l], e;
    for (e in t)
      if (t.hasOwnProperty(e) && e in Ao)
        return yc[l] = t[e];
    return l;
  }
  var jo = Pe("animationend"), Co = Pe("animationiteration"), Do = Pe("animationstart"), T0 = Pe("transitionrun"), p0 = Pe("transitionstart"), z0 = Pe("transitioncancel"), Mo = Pe("transitionend"), Uo = /* @__PURE__ */ new Map(), gc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  gc.push("scrollEnd");
  function Bt(l, t) {
    Uo.set(l, t), $e(t, [l]);
  }
  var E0 = 0;
  function fe(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Zt.identifierPrefix;
    var e = E0++;
    return l = "_" + l + "t_" + e.toString(32) + "_", t.autoName = l;
  }
  function Ro(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, e = Wa;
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
    return l = Ro(l), t = Ro(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var xn = typeof reportError == "function" ? reportError : function(l) {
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
  }, Ct = [], Da = 0, bc = 0;
  function On() {
    for (var l = Da, t = bc = Da = 0; t < l; ) {
      var e = Ct[t];
      Ct[t++] = null;
      var a = Ct[t];
      Ct[t++] = null;
      var u = Ct[t];
      Ct[t++] = null;
      var n = Ct[t];
      if (Ct[t++] = null, a !== null && u !== null) {
        var i = a.pending;
        i === null ? u.next = u : (u.next = i.next, i.next = u), a.pending = u;
      }
      n !== 0 && Ho(e, u, n);
    }
  }
  function An(l, t, e, a) {
    Ct[Da++] = l, Ct[Da++] = t, Ct[Da++] = e, Ct[Da++] = a, bc |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function Sc(l, t, e, a) {
    return An(l, t, e, a), jn(l);
  }
  function la(l, t) {
    return An(l, null, null, t), jn(l);
  }
  function Ho(l, t, e) {
    l.lanes |= e;
    var a = l.alternate;
    a !== null && (a.lanes |= e);
    for (var u = !1, n = l.return; n !== null; )
      n.childLanes |= e, a = n.alternate, a !== null && (a.childLanes |= e), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (u = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, u && t !== null && (u = 31 - bt(e), l = n.hiddenUpdates, a = l[u], a === null ? l[u] = [t] : a.push(t), t.lane = e | 536870912), n) : null;
  }
  function jn(l) {
    if (50 < wu)
      throw wu = 0, bi = null, Error(o(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Ma = {};
  function _0(l, t, e, a) {
    this.tag = l, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function st(l, t, e, a) {
    return new _0(l, t, e, a);
  }
  function Tc(l) {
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
  function qo(l, t) {
    l.flags &= 1206910978;
    var e = l.alternate;
    return e === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, l.type = e.type, t = e.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Cn(l, t, e, a, u, n) {
    var i = 0;
    if (a = l, typeof a == "function") Tc(a) && (i = 1);
    else if (typeof a == "string")
      i = Ih(
        l,
        e,
        wt.current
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
        case Ot:
          return l = st(12, e, t, u | 2), l.elementType = Ot, l.lanes = n, l;
        case K:
          return l = st(13, e, t, u), l.elementType = K, l.lanes = n, l;
        case E:
          return l = st(19, e, t, u), l.elementType = E, l.lanes = n, l;
        case At:
        case m:
          return l = u | 32, l = st(30, e, t, l), l.elementType = m, l.lanes = n, l.stateNode = {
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
              case k:
                i = 14;
                break l;
              case I:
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
  function pc(l, t, e) {
    return l = st(6, l, null, t), l.lanes = e, l;
  }
  function Yo(l) {
    var t = st(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function zc(l, t, e) {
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
  var Bo = /* @__PURE__ */ new WeakMap();
  function Dt(l, t) {
    if (typeof l == "object" && l !== null) {
      var e = Bo.get(l);
      return e !== void 0 ? e : (t = {
        value: l,
        source: t,
        stack: Ds(t)
      }, Bo.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: Ds(t)
    };
  }
  var Ua = [], Ra = 0, Dn = null, _u = 0, Mt = [], Ut = 0, Ne = null, Jt = 1, kt = "";
  function re(l, t) {
    Ua[Ra++] = _u, Ua[Ra++] = Dn, Dn = l, _u = t;
  }
  function Go(l, t, e) {
    Mt[Ut++] = Jt, Mt[Ut++] = kt, Mt[Ut++] = Ne, Ne = l;
    var a = Jt;
    l = kt;
    var u = 32 - bt(a) - 1;
    a &= ~(1 << u), e += 1;
    var n = 32 - bt(t) + u;
    if (30 < n) {
      var i = u - u % 5;
      n = (a & (1 << i) - 1).toString(32), a >>= i, u -= i, Jt = 1 << 32 - bt(t) + u | e << u | a, kt = n + l;
    } else
      Jt = 1 << n | e << u | a, kt = l;
  }
  function Mn(l) {
    l.return !== null && (re(l, 1), Go(l, 1, 0));
  }
  function Ec(l) {
    for (; l === Dn; )
      Dn = Ua[--Ra], Ua[Ra] = null, _u = Ua[--Ra], Ua[Ra] = null;
    for (; l === Ne; )
      Ne = Mt[--Ut], Mt[Ut] = null, kt = Mt[--Ut], Mt[Ut] = null, Jt = Mt[--Ut], Mt[Ut] = null;
  }
  function Xo(l, t) {
    Mt[Ut++] = Jt, Mt[Ut++] = kt, Mt[Ut++] = Ne, Jt = t.id, kt = t.overflow, Ne = l;
  }
  var Ll = null, zl = null, el = !1, xe = null, Rt = !1, _c = Error(o(519));
  function Oe(l) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Nu(Dt(t, l)), _c;
  }
  function Qo(l) {
    var t = l.stateNode, e = l.type, a = l.memoizedProps;
    switch (t[kl] = l, t[ft] = a, e) {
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
        ul("invalid", t), Is(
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
        ul("invalid", t), lo(t, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || t.textContent === "" + e || a.suppressHydrationWarning === !0 || fm(t.textContent, e) ? (a.popover != null && (ul("beforetoggle", t), ul("toggle", t)), a.onScroll != null && ul("scroll", t), a.onScrollEnd != null && ul("scrollend", t), a.onClick != null && (t.onclick = Kt), t = !0) : t = !1, t || Oe(l, !0);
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
    if ((e = t !== 3 && t !== 27) && ((e = t === 5) && (e = l.type, e = !(e !== "form" && e !== "button") || ts(l.type, l.memoizedProps)), e = !e), e && zl && Oe(l), Un(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(o(317));
      zl = Om(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(o(317));
      zl = Om(l);
    } else
      t === 27 ? (t = zl, Ve(l.type) ? (l = os, os = null, zl = l) : zl = t) : zl = Ll ? qt(l.stateNode.nextSibling) : null;
    return !0;
  }
  function ea() {
    zl = Ll = null, el = !1;
  }
  function Nc() {
    var l = xe;
    return l !== null && (dt === null ? dt = l : dt.push.apply(
      dt,
      l
    ), xe = null), l;
  }
  function Nu(l) {
    xe === null ? xe = [l] : xe.push(l);
  }
  var xc = Lt(null), aa = null, de = null;
  function Ae(l, t, e) {
    pl(xc, t._currentValue), t._currentValue = e;
  }
  function me(l) {
    l._currentValue = xc.current, Jl(xc);
  }
  function Rn(l, t, e) {
    for (; l !== null; ) {
      var a = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === e) break;
      l = l.return;
    }
  }
  function Oc(l, t, e, a) {
    var u = l.child;
    for (u !== null && (u.return = l); u !== null; ) {
      var n = u.dependencies;
      if (n !== null) {
        var i = u.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var c = n;
          n = u;
          for (var s = 0; s < t.length; s++)
            if (c.context === t[s]) {
              n.lanes |= e, c = n.alternate, c !== null && (c.lanes |= e), Rn(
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
        i.lanes |= e, n = i.alternate, n !== null && (n.lanes |= e), Rn(i, e, l), i = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= e, i = u.alternate, i !== null && (i.lanes |= e), Rn(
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
      } else if (u === cn.current) {
        if (i = u.alternate, i === null) throw Error(o(387));
        i.memoizedState.memoizedState !== u.memoizedState.memoizedState && (l !== null ? l.push(iu) : l = [iu]);
      }
      u = u.return;
    }
    return l !== null && Oc(
      t,
      l,
      e,
      a
    ), t.flags |= 262144, l !== null;
  }
  function Hn(l) {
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
  function Fl(l) {
    return Zo(aa, l);
  }
  function qn(l, t) {
    return aa === null && na(l), Zo(l, t);
  }
  function Zo(l, t) {
    var e = t._currentValue;
    if (t = { context: t, memoizedValue: e, next: null }, de === null) {
      if (l === null) throw Error(o(308));
      de = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else de = de.next = t;
    return e;
  }
  var N0 = typeof AbortController < "u" ? AbortController : function() {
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
  }, x0 = r.unstable_scheduleCallback, O0 = r.unstable_NormalPriority, ql = {
    $$typeof: Hl,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Ac() {
    return {
      controller: new N0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function xu(l) {
    l.refCount--, l.refCount === 0 && x0(O0, function() {
      l.controller.abort();
    });
  }
  function Vo(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var e = l.transitionTypes;
      for (e === null && (e = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var a = t[l];
        e.indexOf(a) === -1 && e.push(a);
      }
    }
  }
  var Ou = null;
  function A0(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var Au = null, jc = 0, ia = 0, qa = null;
  function j0(l, t) {
    if (Au === null) {
      var e = Au = [];
      jc = 0, ia = Kf(), qa = {
        status: "pending",
        value: void 0,
        then: function(a) {
          e.push(a);
        }
      };
    }
    return jc++, t.then(Lo, Lo), t;
  }
  function Lo() {
    if (--jc === 0 && (Ou = null, Au !== null)) {
      qa !== null && (qa.status = "fulfilled");
      var l = Au;
      Au = null, ia = 0, qa = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function C0(l, t) {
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
  var wo = G.S;
  G.S = function(l, t) {
    if (Yd = yt(), typeof t == "object" && t !== null && typeof t.then == "function" && j0(l, t), Ou !== null)
      for (var e = lu; e !== null; )
        Vo(e, Ou), e = e.next;
    if (e = l.types, e !== null) {
      for (var a = lu; a !== null; )
        Vo(a, e), a = a.next;
      if (ia !== 0) {
        a = Ou, a === null && (a = Ou = []);
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    wo !== null && wo(l, t);
  };
  var ca = Lt(null);
  function Cc() {
    var l = ca.current;
    return l !== null ? l : Tl.pooledCache;
  }
  function Yn(l, t) {
    t === null ? pl(ca, ca.current) : pl(ca, t.pool);
  }
  function Ko() {
    var l = Cc();
    return l === null ? null : { parent: ql._currentValue, pool: l };
  }
  var Ya = Error(o(460)), Dc = Error(o(474)), Bn = Error(o(542)), Gn = { then: function() {
  } };
  function Jo(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function ko(l, t, e) {
    switch (e = l[e], e === void 0 ? l.push(t) : e !== t && (t.then(Kt, Kt), t = e), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, Wo(l), l === void 0 && !("reason" in t) ? Error(o(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Kt, Kt);
        else {
          if (l = Tl, l !== null && 100 < l.shellSuspendCounter)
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
    if (l === Ya || l === Bn)
      throw Error(o(483));
  }
  var Ba = null, ju = 0;
  function Xn(l) {
    var t = ju;
    return ju += 1, Ba === null && (Ba = []), ko(Ba, l, t);
  }
  function je(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Qn(l, t) {
    throw t.$$typeof === tl ? Error(o(525)) : (l = Object.prototype.toString.call(t), Error(
      o(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function $o(l) {
    function t(h, d) {
      if (l) {
        var g = h.deletions;
        g === null ? (h.deletions = [d], h.flags |= 16) : g.push(d);
      }
    }
    function e(h, d) {
      if (!l) return null;
      for (; d !== null; )
        t(h, d), d = d.sibling;
      return null;
    }
    function a(h) {
      for (var d = /* @__PURE__ */ new Map(); h !== null; )
        h.key === null ? d.set(h.index, h) : d.set(h.key, h), h = h.sibling;
      return d;
    }
    function u(h, d) {
      return h = oe(h, d), h.index = 0, h.sibling = null, h;
    }
    function n(h, d, g) {
      return h.index = g, l ? (g = h.alternate, g !== null ? (g = g.index, g < d ? (h.flags |= 2, d) : g) : (h.flags |= 134217730, d)) : (h.flags |= 1048576, d);
    }
    function i(h) {
      return l && h.alternate === null && (h.flags |= 134217730), h;
    }
    function c(h, d, g, p) {
      return d === null || d.tag !== 6 ? (d = pc(g, h.mode, p), d.return = h, d) : (d = u(d, g), d.return = h, d);
    }
    function s(h, d, g, p) {
      var U = g.type;
      return U === Zl ? (h = S(
        h,
        d,
        g.props.children,
        p,
        g.key
      ), je(h, g), h) : d !== null && (d.elementType === U || typeof U == "object" && U !== null && U.$$typeof === I && fa(U) === d.type) ? (d = u(d, g.props), je(d, g), d.return = h, d) : (d = Cn(
        g.type,
        g.key,
        g.props,
        null,
        h.mode,
        p
      ), je(d, g), d.return = h, d);
    }
    function y(h, d, g, p) {
      return d === null || d.tag !== 4 || d.stateNode.containerInfo !== g.containerInfo || d.stateNode.implementation !== g.implementation ? (d = zc(g, h.mode, p), d.return = h, d) : (d = u(d, g.children || []), d.return = h, d);
    }
    function S(h, d, g, p, U) {
      return d === null || d.tag !== 7 ? (d = ta(
        g,
        h.mode,
        p,
        U
      ), d.return = h, d) : (d = u(d, g), d.return = h, d);
    }
    function z(h, d, g) {
      if (typeof d == "string" && d !== "" || typeof d == "number" || typeof d == "bigint")
        return d = pc(
          "" + d,
          h.mode,
          g
        ), d.return = h, d;
      if (typeof d == "object" && d !== null) {
        switch (d.$$typeof) {
          case _l:
            return g = Cn(
              d.type,
              d.key,
              d.props,
              null,
              h.mode,
              g
            ), je(g, d), g.return = h, g;
          case Ql:
            return d = zc(
              d,
              h.mode,
              g
            ), d.return = h, d;
          case I:
            return d = fa(d), z(h, d, g);
        }
        if (rl(d) || L(d))
          return d = ta(
            d,
            h.mode,
            g,
            null
          ), d.return = h, d;
        if (typeof d.then == "function")
          return z(h, Xn(d), g);
        if (d.$$typeof === Hl)
          return z(
            h,
            qn(h, d),
            g
          );
        Qn(h, d);
      }
      return null;
    }
    function v(h, d, g, p) {
      var U = d !== null ? d.key : null;
      if (typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint")
        return U !== null ? null : c(h, d, "" + g, p);
      if (typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case _l:
            return g.key === U ? s(h, d, g, p) : null;
          case Ql:
            return g.key === U ? y(h, d, g, p) : null;
          case I:
            return g = fa(g), v(h, d, g, p);
        }
        if (rl(g) || L(g))
          return U !== null ? null : S(h, d, g, p, null);
        if (typeof g.then == "function")
          return v(
            h,
            d,
            Xn(g),
            p
          );
        if (g.$$typeof === Hl)
          return v(
            h,
            d,
            qn(h, g),
            p
          );
        Qn(h, g);
      }
      return null;
    }
    function b(h, d, g, p, U) {
      if (typeof p == "string" && p !== "" || typeof p == "number" || typeof p == "bigint")
        return h = h.get(g) || null, c(d, h, "" + p, U);
      if (typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case _l:
            return h = h.get(
              p.key === null ? g : p.key
            ) || null, s(d, h, p, U);
          case Ql:
            return h = h.get(
              p.key === null ? g : p.key
            ) || null, y(d, h, p, U);
          case I:
            return p = fa(p), b(
              h,
              d,
              g,
              p,
              U
            );
        }
        if (rl(p) || L(p))
          return h = h.get(g) || null, S(d, h, p, U, null);
        if (typeof p.then == "function")
          return b(
            h,
            d,
            g,
            Xn(p),
            U
          );
        if (p.$$typeof === Hl)
          return b(
            h,
            d,
            g,
            qn(d, p),
            U
          );
        Qn(d, p);
      }
      return null;
    }
    function C(h, d, g, p) {
      for (var U = null, il = null, Q = d, J = d = 0, Gl = null; Q !== null && J < g.length; J++) {
        Q.index > J ? (Gl = Q, Q = null) : Gl = Q.sibling;
        var cl = v(
          h,
          Q,
          g[J],
          p
        );
        if (cl === null) {
          Q === null && (Q = Gl);
          break;
        }
        l && Q && cl.alternate === null && t(h, Q), d = n(cl, d, J), il === null ? U = cl : il.sibling = cl, il = cl, Q = Gl;
      }
      if (J === g.length)
        return e(h, Q), el && re(h, J), U;
      if (Q === null) {
        for (; J < g.length; J++)
          Q = z(h, g[J], p), Q !== null && (d = n(
            Q,
            d,
            J
          ), il === null ? U = Q : il.sibling = Q, il = Q);
        return el && re(h, J), U;
      }
      for (Q = a(Q); J < g.length; J++)
        Gl = b(
          Q,
          h,
          J,
          g[J],
          p
        ), Gl !== null && (l && (cl = Gl.alternate, cl !== null && Q.delete(cl.key === null ? J : cl.key)), d = n(
          Gl,
          d,
          J
        ), il === null ? U = Gl : il.sibling = Gl, il = Gl);
      return l && Q.forEach(function(ke) {
        return t(h, ke);
      }), el && re(h, J), U;
    }
    function H(h, d, g, p) {
      if (g == null) throw Error(o(151));
      for (var U = null, il = null, Q = d, J = d = 0, Gl = null, cl = g.next(); Q !== null && !cl.done; J++, cl = g.next()) {
        Q.index > J ? (Gl = Q, Q = null) : Gl = Q.sibling;
        var ke = v(h, Q, cl.value, p);
        if (ke === null) {
          Q === null && (Q = Gl);
          break;
        }
        l && Q && ke.alternate === null && t(h, Q), d = n(ke, d, J), il === null ? U = ke : il.sibling = ke, il = ke, Q = Gl;
      }
      if (cl.done)
        return e(h, Q), el && re(h, J), U;
      if (Q === null) {
        for (; !cl.done; J++, cl = g.next())
          cl = z(h, cl.value, p), cl !== null && (d = n(cl, d, J), il === null ? U = cl : il.sibling = cl, il = cl);
        return el && re(h, J), U;
      }
      for (Q = a(Q); !cl.done; J++, cl = g.next())
        cl = b(Q, h, J, cl.value, p), cl !== null && (l && (Gl = cl.alternate, Gl !== null && Q.delete(
          Gl.key === null ? J : Gl.key
        )), d = n(cl, d, J), il === null ? U = cl : il.sibling = cl, il = cl);
      return l && Q.forEach(function(oy) {
        return t(h, oy);
      }), el && re(h, J), U;
    }
    function ll(h, d, g, p) {
      if (typeof g == "object" && g !== null && g.type === Zl && g.key === null && g.props.ref === void 0 && (g = g.props.children), typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case _l:
            l: {
              for (var U = g.key; d !== null; ) {
                if (d.key === U) {
                  if (U = g.type, U === Zl) {
                    if (d.tag === 7) {
                      e(
                        h,
                        d.sibling
                      ), p = u(
                        d,
                        g.props.children
                      ), je(p, g), p.return = h, h = p;
                      break l;
                    }
                  } else if (d.elementType === U || typeof U == "object" && U !== null && U.$$typeof === I && fa(U) === d.type) {
                    e(
                      h,
                      d.sibling
                    ), p = u(d, g.props), je(p, g), p.return = h, h = p;
                    break l;
                  }
                  e(h, d);
                  break;
                } else t(h, d);
                d = d.sibling;
              }
              g.type === Zl ? (p = ta(
                g.props.children,
                h.mode,
                p,
                g.key
              ), je(p, g), p.return = h, h = p) : (p = Cn(
                g.type,
                g.key,
                g.props,
                null,
                h.mode,
                p
              ), je(p, g), p.return = h, h = p);
            }
            return i(h);
          case Ql:
            l: {
              for (U = g.key; d !== null; ) {
                if (d.key === U)
                  if (d.tag === 4 && d.stateNode.containerInfo === g.containerInfo && d.stateNode.implementation === g.implementation) {
                    e(
                      h,
                      d.sibling
                    ), p = u(d, g.children || []), p.return = h, h = p;
                    break l;
                  } else {
                    e(h, d);
                    break;
                  }
                else t(h, d);
                d = d.sibling;
              }
              p = zc(g, h.mode, p), p.return = h, h = p;
            }
            return i(h);
          case I:
            return g = fa(g), ll(
              h,
              d,
              g,
              p
            );
        }
        if (rl(g))
          return C(
            h,
            d,
            g,
            p
          );
        if (L(g)) {
          if (U = L(g), typeof U != "function") throw Error(o(150));
          return g = U.call(g), H(
            h,
            d,
            g,
            p
          );
        }
        if (typeof g.then == "function")
          return ll(
            h,
            d,
            Xn(g),
            p
          );
        if (g.$$typeof === Hl)
          return ll(
            h,
            d,
            qn(h, g),
            p
          );
        Qn(h, g);
      }
      return typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint" ? (g = "" + g, d !== null && d.tag === 6 ? (e(h, d.sibling), p = u(d, g), p.return = h, h = p) : (e(h, d), p = pc(g, h.mode, p), p.return = h, h = p), i(h)) : e(h, d);
    }
    return function(h, d, g, p) {
      try {
        ju = 0;
        var U = ll(
          h,
          d,
          g,
          p
        );
        return Ba = null, U;
      } catch (Q) {
        if (Q === Ya || Q === Bn) throw Q;
        var il = st(29, Q, null, h.mode);
        return il.lanes = p, il.return = h, il;
      }
    };
  }
  var oa = $o(!0), Io = $o(!1), Ce = !1;
  function Mc(l) {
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
  function De(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function Me(l, t, e) {
    var a = l.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (dl & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, t = jn(l), Ho(l, null, e), t;
    }
    return An(l, a, t, e), jn(l);
  }
  function Cu(l, t, e) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (e & 4194048) !== 0)) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Bs(l, e);
    }
  }
  function Rc(l, t) {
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
  var Hc = !1;
  function Du() {
    if (Hc) {
      var l = qa;
      if (l !== null) throw l;
    }
  }
  function Mu(l, t, e, a) {
    Hc = !1;
    var u = l.updateQueue;
    Ce = !1;
    var n = u.firstBaseUpdate, i = u.lastBaseUpdate, c = u.shared.pending;
    if (c !== null) {
      u.shared.pending = null;
      var s = c, y = s.next;
      s.next = null, i === null ? n = y : i.next = y, i = s;
      var S = l.alternate;
      S !== null && (S = S.updateQueue, c = S.lastBaseUpdate, c !== i && (c === null ? S.firstBaseUpdate = y : c.next = y, S.lastBaseUpdate = s));
    }
    if (n !== null) {
      var z = u.baseState;
      i = 0, S = y = s = null, c = n;
      do {
        var v = c.lane & -536870913, b = v !== c.lane;
        if (b ? (nl & v) === v : (a & v) === v) {
          v !== 0 && v === ia && (Hc = !0), S !== null && (S = S.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          l: {
            var C = l, H = c;
            v = t;
            var ll = e;
            switch (H.tag) {
              case 1:
                if (C = H.payload, typeof C == "function") {
                  z = C.call(ll, z, v);
                  break l;
                }
                z = C;
                break l;
              case 3:
                C.flags = C.flags & -65537 | 128;
              case 0:
                if (C = H.payload, v = typeof C == "function" ? C.call(ll, z, v) : C, v == null) break l;
                z = $({}, z, v);
                break l;
              case 2:
                Ce = !0;
            }
          }
          v = c.callback, v !== null && (l.flags |= 64, b && (l.flags |= 8192), b = u.callbacks, b === null ? u.callbacks = [v] : b.push(v));
        } else
          b = {
            lane: v,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, S === null ? (y = S = b, s = z) : S = S.next = b, i |= v;
        if (c = c.next, c === null) {
          if (c = u.shared.pending, c === null)
            break;
          b = c, c = b.next, b.next = null, u.lastBaseUpdate = b, u.shared.pending = null;
        }
      } while (!0);
      S === null && (s = z), u.baseState = s, u.firstBaseUpdate = y, u.lastBaseUpdate = S, n === null && (u.shared.lanes = 0), Ge |= i, l.lanes = i, l.memoizedState = z;
    }
  }
  function Po(l, t) {
    if (typeof l != "function")
      throw Error(o(191, l));
    l.call(t);
  }
  function lr(l, t) {
    var e = l.callbacks;
    if (e !== null)
      for (l.callbacks = null, l = 0; l < e.length; l++)
        Po(e[l], t);
  }
  var Ue = Lt(null), Zn = Lt(0);
  function tr(l, t) {
    l = be, pl(Zn, l), pl(Ue, t), be = l | t.baseLanes;
  }
  function qc() {
    pl(Zn, be), pl(Ue, Ue.current);
  }
  function Yc() {
    be = Zn.current, Jl(Ue), Jl(Zn);
  }
  var Wl = Lt(null), tt = null;
  function Re(l) {
    var t = l.alternate;
    pl($l, $l.current & 1), pl(Wl, l), tt === null && (t === null || Ue.current !== null || t.memoizedState !== null) && (tt = l);
  }
  function Bc(l) {
    pl($l, $l.current), pl(Wl, l), tt === null && (tt = l);
  }
  function er(l) {
    l.tag === 22 ? (pl($l, $l.current), pl(Wl, l), tt === null && (tt = l)) : He();
  }
  function He() {
    pl($l, $l.current), pl(Wl, Wl.current);
  }
  function pt(l) {
    Jl(Wl), tt === l && (tt = null), Jl($l);
  }
  var $l = Lt(0);
  function Uu(l, t) {
    pl(Wl, Wl.current), pl($l, t);
  }
  function Gc(l) {
    Jl($l), Jl(Wl), tt === l && (tt = null);
  }
  function Vn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || fs(e) || ss(e)))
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
  var ve = 0, P = null, Sl = null, Yl = null, Ln = !1, Ga = !1, ra = !1, wn = 0, Ru = 0, Xa = null, D0 = 0;
  function Cl() {
    throw Error(o(321));
  }
  function Xc(l, t) {
    if (t === null) return !1;
    for (var e = 0; e < t.length && e < l.length; e++)
      if (!Tt(l[e], t[e])) return !1;
    return !0;
  }
  function Qc(l, t, e, a, u, n) {
    return ve = n, P = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, G.H = l === null || l.memoizedState === null ? Gr : Xr, ra = !1, n = e(a, u), ra = !1, Ga && (n = ur(
      t,
      e,
      a,
      u
    )), ar(l), n;
  }
  function ar(l) {
    G.H = In;
    var t = Sl !== null && Sl.next !== null;
    if (ve = 0, Yl = Sl = P = null, Ln = !1, Ru = 0, Xa = null, t) throw Error(o(300));
    l === null || Bl || (l = l.dependencies, l !== null && Hn(l) && (Bl = !0));
  }
  function ur(l, t, e, a) {
    P = l;
    var u = 0;
    do {
      if (Ga && (Xa = null), Ru = 0, Ga = !1, 25 <= u) throw Error(o(301));
      if (u += 1, Yl = Sl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      G.H = G0, n = t(e, a);
    } while (Ga);
    return n;
  }
  function M0() {
    var l = G.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? Hu(t) : t, l = l.useState()[0], (Sl !== null ? Sl.memoizedState : null) !== l && (P.flags |= 1024), t;
  }
  function Zc() {
    var l = wn !== 0;
    return wn = 0, l;
  }
  function Vc(l, t, e) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~e;
  }
  function Lc(l) {
    if (Ln) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      Ln = !1;
    }
    ve = 0, Yl = Sl = P = null, Ga = !1, Ru = wn = 0, Xa = null;
  }
  function nt() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Yl === null ? P.memoizedState = Yl = l : Yl = Yl.next = l, Yl;
  }
  function Ul() {
    if (Sl === null) {
      var l = P.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = Sl.next;
    var t = Yl === null ? P.memoizedState : Yl.next;
    if (t !== null)
      Yl = t, Sl = l;
    else {
      if (l === null)
        throw P.alternate === null ? Error(o(467)) : Error(o(310));
      Sl = l, l = {
        memoizedState: Sl.memoizedState,
        baseState: Sl.baseState,
        baseQueue: Sl.baseQueue,
        queue: Sl.queue,
        next: null
      }, Yl === null ? P.memoizedState = Yl = l : Yl = Yl.next = l;
    }
    return Yl;
  }
  function Kn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Hu(l) {
    var t = Ru;
    return Ru += 1, Xa === null && (Xa = []), l = ko(Xa, l, t), t = P, (Yl === null ? t.memoizedState : Yl.next) === null && (t = t.alternate, G.H = t === null || t.memoizedState === null ? Gr : Xr), l;
  }
  function Jn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Hu(l);
      if (l.$$typeof === x) return;
      if (l.$$typeof === Hl) return Fl(l);
    }
    throw Error(o(438, String(l)));
  }
  function wc(l) {
    var t = null, e = P.updateQueue;
    if (e !== null && (t = e.memoCache), t == null) {
      var a = P.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), e === null && (e = Kn(), P.updateQueue = e), e.memoCache = t, e = t.data[t.index], e === void 0)
      for (e = t.data[t.index] = Array(l), a = 0; a < l; a++)
        e[a] = ae;
    return t.index++, e;
  }
  function he(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function kn(l) {
    var t = Ul();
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
      var c = i = null, s = null, y = t, S = !1;
      do {
        var z = y.lane & -536870913;
        if (z !== y.lane ? (nl & z) === z : (ve & z) === z) {
          var v = y.revertLane;
          if (v === 0)
            s !== null && (s = s.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: y.action,
              hasEagerState: y.hasEagerState,
              eagerState: y.eagerState,
              next: null
            }), z === ia && (S = !0);
          else if ((ve & v) === v) {
            y = y.next, v === ia && (S = !0);
            continue;
          } else
            z = {
              lane: 0,
              revertLane: y.revertLane,
              gesture: null,
              action: y.action,
              hasEagerState: y.hasEagerState,
              eagerState: y.eagerState,
              next: null
            }, s === null ? (c = s = z, i = n) : s = s.next = z, P.lanes |= v, Ge |= v;
          z = y.action, ra && e(n, z), n = y.hasEagerState ? y.eagerState : e(n, z);
        } else
          v = {
            lane: z,
            revertLane: y.revertLane,
            gesture: y.gesture,
            action: y.action,
            hasEagerState: y.hasEagerState,
            eagerState: y.eagerState,
            next: null
          }, s === null ? (c = s = v, i = n) : s = s.next = v, P.lanes |= z, Ge |= z;
        y = y.next;
      } while (y !== null && y !== t);
      if (s === null ? i = n : s.next = c, !Tt(n, l.memoizedState) && (Bl = !0, S && (e = qa, e !== null)))
        throw e;
      l.memoizedState = n, l.baseState = i, l.baseQueue = s, a.lastRenderedState = n;
    }
    return u === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function Jc(l) {
    var t = Ul(), e = t.queue;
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
  function nr(l, t, e) {
    var a = P, u = Ul(), n = el;
    if (n) {
      if (e === void 0) throw Error(o(407));
      e = e();
    } else e = t();
    var i = !Tt(
      (Sl || u).memoizedState,
      e
    );
    if (i && (u.memoizedState = e, Bl = !0), u = u.queue, Wc(fr.bind(null, a, u, l), [
      l
    ]), l = u.getSnapshot !== t || i || Yl !== null && (Yl.memoizedState.tag & 1) !== 0, Qa(
      l ? 9 : 8,
      { destroy: void 0 },
      cr.bind(null, a, u, e, t),
      null
    ), l) {
      if (a.flags |= 2048, Tl === null) throw Error(o(349));
      n || (ve & 127) !== 0 || ir(a, t, e);
    }
    return e;
  }
  function ir(l, t, e) {
    l.flags |= 16384, l = { getSnapshot: t, value: e }, t = P.updateQueue, t === null ? (t = Kn(), P.updateQueue = t, t.stores = [l]) : (e = t.stores, e === null ? t.stores = [l] : e.push(l));
  }
  function cr(l, t, e, a) {
    t.value = e, t.getSnapshot = a, sr(t) && or(l);
  }
  function fr(l, t, e) {
    return e(function() {
      sr(t) && or(l);
    });
  }
  function sr(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var e = t();
      return !Tt(l, e);
    } catch {
      return !0;
    }
  }
  function or(l) {
    var t = la(l, 2);
    t !== null && mt(t, l, 2);
  }
  function kc(l) {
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
  function rr(l, t, e, a) {
    return l.baseState = e, Kc(
      l,
      Sl,
      typeof a == "function" ? a : he
    );
  }
  function U0(l, t, e, a, u) {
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
      G.T !== null ? e(!0) : n.isTransition = !1, a(n), e = t.pending, e === null ? (n.next = t.pending = n, dr(t, n)) : (n.next = e.next, t.pending = e.next = n);
    }
  }
  function dr(l, t) {
    var e = t.action, a = t.payload, u = l.state;
    if (t.isTransition) {
      var n = G.T, i = {};
      i.types = n !== null ? n.types : null, G.T = i;
      try {
        var c = e(u, a), s = G.S;
        s !== null && s(i, c), mr(l, t, c);
      } catch (y) {
        Fc(l, t, y);
      } finally {
        n !== null && i.types !== null && (n.types = i.types), G.T = n;
      }
    } else
      try {
        n = e(u, a), mr(l, t, n);
      } catch (y) {
        Fc(l, t, y);
      }
  }
  function mr(l, t, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(a) {
        vr(l, t, a);
      },
      function(a) {
        return Fc(l, t, a);
      }
    ) : vr(l, t, e);
  }
  function vr(l, t, e) {
    t.status = "fulfilled", t.value = e, hr(t), l.state = e, t = l.pending, t !== null && (e = t.next, e === t ? l.pending = null : (e = e.next, t.next = e, dr(l, e)));
  }
  function Fc(l, t, e) {
    var a = l.pending;
    if (l.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = e, hr(t), t = t.next;
      while (t !== a);
    }
    l.action = null;
  }
  function hr(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function yr(l, t) {
    return t;
  }
  function gr(l, t) {
    if (el) {
      var e = Tl.formState;
      if (e !== null) {
        l: {
          var a = P;
          if (el) {
            if (zl) {
              t: {
                for (var u = zl, n = Rt; u.nodeType !== 8; ) {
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
                zl = qt(
                  u.nextSibling
                ), a = u.data === "F!";
                break l;
              }
            }
            Oe(a);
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
      lastRenderedReducer: yr,
      lastRenderedState: t
    }, e.queue = a, e = qr.bind(
      null,
      P,
      a
    ), a.dispatch = e, a = kc(!1), n = tf.bind(
      null,
      P,
      !1,
      a.queue
    ), a = nt(), u = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = u, e = U0.bind(
      null,
      P,
      u,
      n,
      e
    ), u.dispatch = e, a.memoizedState = l, [t, e, !1];
  }
  function br(l) {
    var t = Ul();
    return Sr(t, Sl, l);
  }
  function Sr(l, t, e) {
    if (t = Kc(
      l,
      t,
      yr
    )[0], l = kn(he)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Hu(t);
      } catch (i) {
        throw i === Ya ? Bn : i;
      }
    else a = t;
    t = Ul();
    var u = t.queue, n = u.dispatch;
    return e !== t.memoizedState && (P.flags |= 2048, Qa(
      9,
      { destroy: void 0 },
      R0.bind(null, u, e),
      null
    )), [a, n, l];
  }
  function R0(l, t) {
    l.action = t;
  }
  function Tr(l) {
    var t = Ul(), e = Sl;
    if (e !== null)
      return Sr(t, e, l);
    Ul(), t = t.memoizedState, e = Ul();
    var a = e.queue.dispatch;
    return e.memoizedState = l, [t, a, !1];
  }
  function Qa(l, t, e, a) {
    return l = { tag: l, create: e, deps: a, inst: t, next: null }, t = P.updateQueue, t === null && (t = Kn(), P.updateQueue = t), e = t.lastEffect, e === null ? t.lastEffect = l.next = l : (a = e.next, e.next = l, l.next = a, t.lastEffect = l), l;
  }
  function pr() {
    return Ul().memoizedState;
  }
  function Fn(l, t, e, a) {
    var u = nt();
    P.flags |= l, u.memoizedState = Qa(
      1 | t,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function Wn(l, t, e, a) {
    var u = Ul();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    Sl !== null && a !== null && Xc(a, Sl.memoizedState.deps) ? u.memoizedState = Qa(t, n, e, a) : (P.flags |= l, u.memoizedState = Qa(
      1 | t,
      n,
      e,
      a
    ));
  }
  function zr(l, t) {
    Fn(8390656, 8, l, t);
  }
  function Wc(l, t) {
    Wn(2048, 8, l, t);
  }
  function H0(l) {
    P.flags |= 4;
    var t = P.updateQueue;
    if (t === null)
      t = Kn(), P.updateQueue = t, t.events = [l];
    else {
      var e = t.events;
      e === null ? t.events = [l] : e.push(l);
    }
  }
  function Er(l) {
    var t = Ul().memoizedState;
    return H0({ ref: t, nextImpl: l }), function() {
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
  function xr(l, t) {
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
  function Or(l, t, e) {
    e = e != null ? e.concat([l]) : null, Wn(4, 4, xr.bind(null, t, l), e);
  }
  function $c() {
  }
  function Ar(l, t) {
    var e = Ul();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    return t !== null && Xc(t, a[1]) ? a[0] : (e.memoizedState = [l, t], l);
  }
  function jr(l, t) {
    var e = Ul();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    if (t !== null && Xc(t, a[1]))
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
  function Ic(l, t, e) {
    return e === void 0 || (ve & 1073741824) !== 0 && (nl & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = e, l = Gd(), P.lanes |= l, Ge |= l, e);
  }
  function Cr(l, t, e, a) {
    return Tt(e, t) ? e : Ue.current !== null ? (l = Ic(l, e, a), Tt(l, t) || (Bl = !0), l) : (ve & 106) === 0 || (ve & 1073741824) !== 0 && (nl & 261930) === 0 ? (Bl = !0, l.memoizedState = e) : (l = Gd(), P.lanes |= l, Ge |= l, t);
  }
  function Dr(l, t, e, a, u) {
    var n = F.p;
    F.p = n !== 0 && 8 > n ? n : 8;
    var i = G.T, c = {};
    c.types = i !== null ? i.types : null, G.T = c, tf(l, !1, t, e);
    try {
      var s = u(), y = G.S;
      if (y !== null && y(c, s), s !== null && typeof s == "object" && typeof s.then == "function") {
        var S = C0(
          s,
          a
        );
        qu(
          l,
          t,
          S,
          Nt(l)
        );
      } else
        qu(
          l,
          t,
          a,
          Nt(l)
        );
    } catch (z) {
      qu(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: z },
        Nt()
      );
    } finally {
      F.p = n, i !== null && c.types !== null && (i.types = c.types), G.T = i;
    }
  }
  function q0() {
  }
  function Pc(l, t, e, a) {
    if (l.tag !== 5) throw Error(o(476));
    var u = Mr(l).queue;
    Dr(
      l,
      u,
      t,
      ue,
      e === null ? q0 : function() {
        return Ur(l), e(a);
      }
    );
  }
  function Mr(l) {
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
    var t = Mr(l);
    t.next === null && (t = l.alternate.memoizedState), qu(
      l,
      t.next.queue,
      {},
      Nt()
    );
  }
  function lf() {
    return Fl(iu);
  }
  function Rr() {
    return Ul().memoizedState;
  }
  function Hr() {
    return Ul().memoizedState;
  }
  function Y0(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var e = Nt();
          l = De(e);
          var a = Me(t, l, e);
          a !== null && (mt(a, t, e), Cu(a, t, e)), t = { cache: Ac() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function B0(l, t, e) {
    var a = Nt();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, $n(l) ? Yr(t, e) : (e = Sc(l, t, e, a), e !== null && (mt(e, l, a), Br(e, t, a)));
  }
  function qr(l, t, e) {
    var a = Nt();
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
    if ($n(l)) Yr(t, u);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var i = t.lastRenderedState, c = n(i, e);
          if (u.hasEagerState = !0, u.eagerState = c, Tt(c, i))
            return An(l, t, u, 0), Tl === null && On(), !1;
        } catch {
        }
      if (e = Sc(l, t, u, a), e !== null)
        return mt(e, l, a), Br(e, t, a), !0;
    }
    return !1;
  }
  function tf(l, t, e, a) {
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
    return l === P || t !== null && t === P;
  }
  function Yr(l, t) {
    Ga = Ln = !0;
    var e = l.pending;
    e === null ? t.next = t : (t.next = e.next, e.next = t), l.pending = t;
  }
  function Br(l, t, e) {
    if ((e & 4194048) !== 0) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Bs(l, e);
    }
  }
  var In = {
    readContext: Fl,
    use: Jn,
    useCallback: Cl,
    useContext: Cl,
    useEffect: Cl,
    useImperativeHandle: Cl,
    useLayoutEffect: Cl,
    useInsertionEffect: Cl,
    useMemo: Cl,
    useReducer: Cl,
    useRef: Cl,
    useState: Cl,
    useDebugValue: Cl,
    useDeferredValue: Cl,
    useTransition: Cl,
    useSyncExternalStore: Cl,
    useId: Cl,
    useHostTransitionStatus: Cl,
    useFormState: Cl,
    useActionState: Cl,
    useOptimistic: Cl,
    useMemoCache: Cl,
    useCacheRefresh: Cl,
    useEffectEvent: Cl
  }, Gr = {
    readContext: Fl,
    use: Jn,
    useCallback: function(l, t) {
      return nt().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: Fl,
    useEffect: zr,
    useImperativeHandle: function(l, t, e) {
      e = e != null ? e.concat([l]) : null, Fn(
        4194308,
        4,
        xr.bind(null, t, l),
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
      }, a.queue = l, l = l.dispatch = B0.bind(
        null,
        P,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = nt();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = kc(l);
      var t = l.queue, e = qr.bind(null, P, t);
      return t.dispatch = e, [l.memoizedState, e];
    },
    useDebugValue: $c,
    useDeferredValue: function(l, t) {
      var e = nt();
      return Ic(e, l, t);
    },
    useTransition: function() {
      var l = kc(!1);
      return l = Dr.bind(
        null,
        P,
        l.queue,
        !0,
        !1
      ), nt().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, e) {
      var a = P, u = nt();
      if (el) {
        if (e === void 0)
          throw Error(o(407));
        e = e();
      } else {
        if (e = t(), Tl === null)
          throw Error(o(349));
        (nl & 127) !== 0 || ir(a, t, e);
      }
      u.memoizedState = e;
      var n = { value: e, getSnapshot: t };
      return u.queue = n, zr(fr.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, Qa(
        9,
        { destroy: void 0 },
        cr.bind(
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
      var l = nt(), t = Tl.identifierPrefix;
      if (el) {
        var e = kt, a = Jt;
        e = (a & ~(1 << 32 - bt(a) - 1)).toString(32) + e, t = "_" + t + "R_" + e, e = wn++, 0 < e && (t += "H" + e.toString(32)), t += "_";
      } else
        e = D0++, t = "_" + t + "r_" + e.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: lf,
    useFormState: gr,
    useActionState: gr,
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
      return t.queue = e, t = tf.bind(
        null,
        P,
        !0,
        e
      ), e.dispatch = t, [l, t];
    },
    useMemoCache: wc,
    useCacheRefresh: function() {
      return nt().memoizedState = Y0.bind(
        null,
        P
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
  }, Xr = {
    readContext: Fl,
    use: Jn,
    useCallback: Ar,
    useContext: Fl,
    useEffect: Wc,
    useImperativeHandle: Or,
    useInsertionEffect: _r,
    useLayoutEffect: Nr,
    useMemo: jr,
    useReducer: kn,
    useRef: pr,
    useState: function() {
      return kn(he);
    },
    useDebugValue: $c,
    useDeferredValue: function(l, t) {
      var e = Ul();
      return Cr(
        e,
        Sl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = kn(he)[0], t = Ul().memoizedState;
      return [
        typeof l == "boolean" ? l : Hu(l),
        t
      ];
    },
    useSyncExternalStore: nr,
    useId: Rr,
    useHostTransitionStatus: lf,
    useFormState: br,
    useActionState: br,
    useOptimistic: function(l, t) {
      var e = Ul();
      return rr(e, Sl, l, t);
    },
    useMemoCache: wc,
    useCacheRefresh: Hr,
    useEffectEvent: Er
  }, G0 = {
    readContext: Fl,
    use: Jn,
    useCallback: Ar,
    useContext: Fl,
    useEffect: Wc,
    useImperativeHandle: Or,
    useInsertionEffect: _r,
    useLayoutEffect: Nr,
    useMemo: jr,
    useReducer: Jc,
    useRef: pr,
    useState: function() {
      return Jc(he);
    },
    useDebugValue: $c,
    useDeferredValue: function(l, t) {
      var e = Ul();
      return Sl === null ? Ic(e, l, t) : Cr(
        e,
        Sl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Jc(he)[0], t = Ul().memoizedState;
      return [
        typeof l == "boolean" ? l : Hu(l),
        t
      ];
    },
    useSyncExternalStore: nr,
    useId: Rr,
    useHostTransitionStatus: lf,
    useFormState: Tr,
    useActionState: Tr,
    useOptimistic: function(l, t) {
      var e = Ul();
      return Sl !== null ? rr(e, Sl, l, t) : (e.baseState = l, [l, e.queue.dispatch]);
    },
    useMemoCache: wc,
    useCacheRefresh: Hr,
    useEffectEvent: Er
  };
  function ef(l, t, e, a) {
    t = l.memoizedState, e = e(a, t), e = e == null ? t : $({}, t, e), l.memoizedState = e, l.lanes === 0 && (l.updateQueue.baseState = e);
  }
  var af = {
    enqueueSetState: function(l, t, e) {
      l = l._reactInternals;
      var a = Nt(), u = De(a);
      u.payload = t, e != null && (u.callback = e), t = Me(l, u, a), t !== null && (mt(t, l, a), Cu(t, l, a));
    },
    enqueueReplaceState: function(l, t, e) {
      l = l._reactInternals;
      var a = Nt(), u = De(a);
      u.tag = 1, u.payload = t, e != null && (u.callback = e), t = Me(l, u, a), t !== null && (mt(t, l, a), Cu(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var e = Nt(), a = De(e);
      a.tag = 2, t != null && (a.callback = t), t = Me(l, a, e), t !== null && (mt(t, l, e), Cu(t, l, e));
    }
  };
  function Qr(l, t, e, a, u, n, i) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, i) : t.prototype && t.prototype.isPureReactComponent ? !zu(e, a) || !zu(u, n) : !0;
  }
  function Zr(l, t, e, a) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(e, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(e, a), t.state !== l && af.enqueueReplaceState(t, t.state, null);
  }
  function da(l, t) {
    var e = t;
    if ("ref" in t) {
      e = {};
      for (var a in t)
        a !== "ref" && (e[a] = t[a]);
    }
    if (l = l.defaultProps) {
      e === t && (e = $({}, e));
      for (var u in l)
        e[u] === void 0 && (e[u] = l[u]);
    }
    return e;
  }
  function Vr(l) {
    xn(l);
  }
  function Lr(l) {
    console.error(l);
  }
  function wr(l) {
    xn(l);
  }
  function Pn(l, t) {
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
  function uf(l, t, e) {
    return e = De(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      Pn(l, t);
    }, e;
  }
  function Jr(l) {
    return l = De(l), l.tag = 3, l;
  }
  function kr(l, t, e, a) {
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
  function X0(l, t, e, a, u) {
    if (e.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = e.alternate, t !== null && ua(
        t,
        e,
        u,
        !0
      ), e = Wl.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return tt === null ? Ti() : e.alternate === null && Dl === 0 && (Dl = 3), e.flags &= -257, e.flags |= 65536, e.lanes = u, a === Gn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Vf(l, a, u)), !1;
          case 22:
            return e.flags |= 65536, a === Gn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = t) : (e = t.retryQueue, e === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), Vf(l, a, u)), !1;
        }
        throw Error(o(435, e.tag));
      }
      return Vf(l, a, u), Ti(), !1;
    }
    if (el)
      return t = Wl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, a !== _c && (l = Error(o(422), { cause: a }), Nu(Dt(l, e)))) : (a !== _c && (t = Error(o(423), {
        cause: a
      }), Nu(
        Dt(t, e)
      )), l = l.current.alternate, l.flags |= 65536, u &= -u, l.lanes |= u, a = Dt(a, e), u = uf(
        l.stateNode,
        a,
        u
      ), Rc(l, u), Dl !== 4 && (Dl = 2)), !1;
    var n = Error(o(520), { cause: a });
    if (n = Dt(n, e), Lu === null ? Lu = [n] : Lu.push(n), Dl !== 4 && (Dl = 2), t === null) return !0;
    a = Dt(a, e), e = t;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, l = u & -u, e.lanes |= l, l = uf(e.stateNode, a, l), Rc(e, l), !1;
        case 1:
          if (t = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Xe === null || !Xe.has(n))))
            return e.flags |= 65536, u &= -u, e.lanes |= u, u = Jr(u), kr(
              u,
              l,
              e,
              a
            ), Rc(e, u), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var nf = Error(o(461)), Bl = !1;
  function Xl(l, t, e, a) {
    t.child = l === null ? Io(t, null, e, a) : oa(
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
    return na(t), a = Qc(
      l,
      t,
      e,
      i,
      n,
      u
    ), c = Zc(), l !== null && !Bl ? (Vc(l, t, u), ye(l, t, u)) : (el && c && Mn(t), t.flags |= 1, Xl(l, t, a, u), t.child);
  }
  function Wr(l, t, e, a, u) {
    if (l === null) {
      var n = e.type;
      return typeof n == "function" && !Tc(n) && n.defaultProps === void 0 && e.compare === null ? (t.tag = 15, t.type = n, $r(
        l,
        t,
        n,
        a,
        u
      )) : (l = Cn(
        e.type,
        null,
        a,
        t,
        t.mode,
        u
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !vf(l, u)) {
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
        if (Bl = !1, t.pendingProps = a = n, vf(l, u))
          (l.flags & 131072) !== 0 && (Bl = !0);
        else
          return t.lanes = l.lanes, ye(l, t, u);
    }
    return cf(
      l,
      t,
      e,
      a,
      u
    );
  }
  function Ir(l, t, e, a) {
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
        return Pr(
          l,
          t,
          n,
          e,
          a
        );
      }
      if ((e & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && Yn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? tr(t, n) : qc(), er(t);
      else
        return a = t.lanes = 536870912, Pr(
          l,
          t,
          n !== null ? n.baseLanes | e : e,
          e,
          a
        );
    } else
      n !== null ? (Yn(t, n.cachePool), tr(t, n), He(), t.memoizedState = null) : (l !== null && Yn(t, null), qc(), He());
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
  function Pr(l, t, e, a, u) {
    var n = Cc();
    return n = n === null ? null : { parent: ql._currentValue, pool: n }, t.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, l !== null && Yn(t, null), qc(), er(t), l !== null && ua(l, t, a, !0), t.childLanes = u, null;
  }
  function li(l, t) {
    return t = ti(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function ld(l, t, e) {
    return oa(t, l.child, null, e), l = li(t, t.pendingProps), l.flags |= 2, pt(t), t.memoizedState = null, l;
  }
  function Q0(l, t, e) {
    var a = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (el) {
        if (a.mode === "hidden")
          return l = li(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Yu(null, l);
        if (Bc(t), (l = zl) ? (l = xm(
          l,
          Rt
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Ne !== null ? { id: Jt, overflow: kt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Yo(l), e.return = t, t.child = e, Ll = t, zl = null)) : l = null, l === null) throw Oe(t);
        return t.lanes = 536870912, null;
      }
      return li(t, a);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var i = n.dehydrated;
      if (Bc(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = ld(
            l,
            t,
            e
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(o(558));
      else if (Bl || ua(l, t, e, !1), u = (e & l.childLanes) !== 0, Bl || u) {
        if (Ue.current === null) {
          if (a = Tl, a !== null && (i = Gs(a, e), i !== 0 && i !== n.retryLane))
            throw n.retryLane = i, la(l, i), mt(a, l, i), nf;
          Ti();
        }
        t = ld(
          l,
          t,
          e
        );
      } else
        l = n.treeContext, zl = qt(i.nextSibling), Ll = t, el = !0, xe = null, Rt = !1, l !== null && Xo(t, l), t = li(t, a), t.flags |= 134221824;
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
  function cf(l, t, e, a, u) {
    return na(t), e = Qc(
      l,
      t,
      e,
      a,
      void 0,
      u
    ), a = Zc(), l !== null && !Bl ? (Vc(l, t, u), ye(l, t, u)) : (el && a && Mn(t), t.flags |= 1, Xl(l, t, e, u), t.child);
  }
  function td(l, t, e, a, u, n) {
    return na(t), t.updateQueue = null, e = ur(
      t,
      a,
      e,
      u
    ), ar(l), a = Zc(), l !== null && !Bl ? (Vc(l, t, n), ye(l, t, n)) : (el && a && Mn(t), t.flags |= 1, Xl(l, t, e, n), t.child);
  }
  function ed(l, t, e, a, u) {
    if (na(t), t.stateNode === null) {
      var n = Ma, i = e.contextType;
      typeof i == "object" && i !== null && (n = Fl(i)), n = new e(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = af, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, Mc(t), i = e.contextType, n.context = typeof i == "object" && i !== null ? Fl(i) : Ma, n.state = t.memoizedState, i = e.getDerivedStateFromProps, typeof i == "function" && (ef(
        t,
        e,
        i,
        a
      ), n.state = t.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && af.enqueueReplaceState(n, n.state, null), Mu(t, a, n, u), Du(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var c = t.memoizedProps, s = da(e, c);
      n.props = s;
      var y = n.context, S = e.contextType;
      i = Ma, typeof S == "object" && S !== null && (i = Fl(S));
      var z = e.getDerivedStateFromProps;
      S = typeof z == "function" || typeof n.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, S || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c || y !== i) && Zr(
        t,
        n,
        a,
        i
      ), Ce = !1;
      var v = t.memoizedState;
      n.state = v, Mu(t, a, n, u), Du(), y = t.memoizedState, c || v !== y || Ce ? (typeof z == "function" && (ef(
        t,
        e,
        z,
        a
      ), y = t.memoizedState), (s = Ce || Qr(
        t,
        e,
        s,
        a,
        v,
        y,
        i
      )) ? (S || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = y), n.props = a, n.state = y, n.context = i, a = s) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, Uc(l, t), i = t.memoizedProps, S = da(e, i), n.props = S, z = t.pendingProps, v = n.context, y = e.contextType, s = Ma, typeof y == "object" && y !== null && (s = Fl(y)), c = e.getDerivedStateFromProps, (y = typeof c == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== z || v !== s) && Zr(
        t,
        n,
        a,
        s
      ), Ce = !1, v = t.memoizedState, n.state = v, Mu(t, a, n, u), Du();
      var b = t.memoizedState;
      i !== z || v !== b || Ce || l !== null && l.dependencies !== null && Hn(l.dependencies) ? (typeof c == "function" && (ef(
        t,
        e,
        c,
        a
      ), b = t.memoizedState), (S = Ce || Qr(
        t,
        e,
        S,
        a,
        v,
        b,
        s
      ) || l !== null && l.dependencies !== null && Hn(l.dependencies)) ? (y || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, b, s), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        b,
        s
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && v === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && v === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = b), n.props = a, n.state = b, n.context = s, a = S) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && v === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && v === l.memoizedState || (t.flags |= 1024), a = !1);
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
  function ad(l, t, e, a) {
    return ea(), t.flags |= 256, Xl(l, t, e, a), t.child;
  }
  var ff = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function sf(l) {
    return { baseLanes: l, cachePool: Ko() };
  }
  function of(l, t, e) {
    return l = l !== null ? l.childLanes & ~e : 0, t && (l |= _t), l;
  }
  function ud(l, t, e) {
    var a = t.pendingProps, u = !1, n = (t.flags & 128) !== 0, i;
    if ((i = n) || (i = l !== null && l.memoizedState === null ? !1 : ($l.current & 2) !== 0), i && (u = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (el) {
        if (u ? Re(t) : He(), (l = zl) ? (l = xm(
          l,
          Rt
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Ne !== null ? { id: Jt, overflow: kt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Yo(l), e.return = t, t.child = e, Ll = t, zl = null)) : l = null, l === null) throw Oe(t);
        return ss(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, u ? (He(), u = t.mode, n = ti(
        { mode: "hidden", children: n },
        u
      ), a = ta(
        a,
        u,
        e,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = sf(e), a.childLanes = of(
        l,
        i,
        e
      ), t.memoizedState = ff, Yu(null, a)) : (Re(t), rf(t, n));
    }
    var c = l.memoizedState;
    if (c !== null) {
      var s = c.dehydrated;
      if (s !== null)
        return Z0(
          l,
          t,
          n,
          i,
          a,
          s,
          c,
          e
        );
    }
    return u ? (He(), u = a.fallback, n = t.mode, c = l.child, s = c.sibling, a = oe(c, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = c.subtreeFlags & 1206910976, s !== null ? u = oe(s, u) : (u = ta(
      u,
      n,
      e,
      null
    ), u.flags |= 2), u.return = t, a.return = t, a.sibling = u, t.child = a, Yu(null, a), a = t.child, u = l.child.memoizedState, u === null ? u = sf(e) : (n = u.cachePool, n !== null ? (c = ql._currentValue, n = n.parent !== c ? { parent: c, pool: c } : n) : n = Ko(), u = {
      baseLanes: u.baseLanes | e,
      cachePool: n
    }), a.memoizedState = u, a.childLanes = of(
      l,
      i,
      e
    ), t.memoizedState = ff, Yu(l.child, a)) : (Re(t), e = l.child, l = e.sibling, e = oe(e, {
      mode: "visible",
      children: a.children
    }), e.return = t, e.sibling = null, l !== null && (i = t.deletions, i === null ? (t.deletions = [l], t.flags |= 16) : i.push(l)), t.child = e, t.memoizedState = null, e);
  }
  function rf(l, t) {
    return t = ti(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function ti(l, t) {
    return l = st(22, l, null, t), l.lanes = 0, l;
  }
  function ei(l, t, e) {
    return oa(t, l.child, null, e), l = rf(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function Z0(l, t, e, a, u, n, i, c) {
    if (e)
      return t.flags & 256 ? (Re(t), t.flags &= -257, ei(
        l,
        t,
        c
      )) : t.memoizedState !== null ? (He(), t.child = l.child, t.flags |= 128, null) : (He(), n = u.fallback, i = t.mode, u = ti(
        { mode: "visible", children: u.children },
        i
      ), n = ta(
        n,
        i,
        c,
        null
      ), n.flags |= 2, u.return = t, n.return = t, u.sibling = n, t.child = u, oa(t, l.child, null, c), u = t.child, u.memoizedState = sf(c), u.childLanes = of(
        l,
        a,
        c
      ), t.memoizedState = ff, Yu(null, u));
    if (Re(t), ss(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var s = a.dgst;
      return a = s, a !== "" && (u = Error(o(419)), u.stack = "", u.digest = a, Nu({ value: u, source: null, stack: null })), ei(
        l,
        t,
        c
      );
    }
    if (Bl || ua(l, t, c, !1), a = (c & l.childLanes) !== 0, Bl || a) {
      if (Ue.current !== null)
        return ei(
          l,
          t,
          c
        );
      if (a = Tl, a !== null && (u = Gs(
        a,
        c
      ), u !== 0 && u !== i.retryLane))
        throw i.retryLane = u, la(l, u), mt(a, l, u), nf;
      return fs(n) || Ti(), ei(
        l,
        t,
        c
      );
    }
    return fs(n) ? (t.flags |= 192, t.child = l.child, null) : (l = i.treeContext, zl = qt(n.nextSibling), Ll = t, el = !0, xe = null, Rt = !1, l !== null && Xo(t, l), t = rf(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function nd(l, t, e) {
    l.lanes |= t;
    var a = l.alternate;
    a !== null && (a.lanes |= t), Rn(l.return, t, e);
  }
  function id(l) {
    for (var t = null; l !== null; ) {
      var e = l.alternate;
      e !== null && Vn(e) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function ai(l, t, e, a, u, n) {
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
  function df(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var e = t.sibling;
      t.sibling = l.child, l.child = t, t = e;
    }
  }
  function mf(l, t, e) {
    var a = t.pendingProps, u = a.revealOrder, n = a.tail;
    a = a.children;
    var i = $l.current;
    if (t.flags & 128)
      return Uu(t, i), null;
    var c = (i & 2) !== 0;
    if (c ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, Uu(t, i), u === "backwards" && l !== null ? (df(l), Xl(l, t, a, e), df(l)) : Xl(l, t, a, e), a = el ? _u : 0, !c && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && nd(l, e, t);
        else if (l.tag === 19)
          nd(l, e, t);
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
        e = id(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null, df(t)), ai(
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
          if (l = u.alternate, l !== null && Vn(l) === null) {
            t.child = u;
            break;
          }
          l = u.sibling, u.sibling = e, e = u, u = l;
        }
        ai(
          t,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "together":
        ai(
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
        e = id(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null), ai(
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
  function cd(l, t, e) {
    var a = t.pendingProps;
    return Ae(t, t.type, a.value), Xl(l, t, a.children, e), t.child;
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
  function vf(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && Hn(l)));
  }
  function V0(l, t, e) {
    switch (t.tag) {
      case 3:
        fn(t, t.stateNode.containerInfo), Ae(t, ql, l.memoizedState.cache), ea();
        break;
      case 27:
      case 5:
        Xi(t);
        break;
      case 4:
        fn(t, t.stateNode.containerInfo);
        break;
      case 10:
        Ae(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Bc(t), null;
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
          return a || (e & u) !== 0 ? ud(l, t, e) : (Re(t), l = ye(
            l,
            t,
            e
          ), l !== null ? l.sibling : null);
        }
        Re(t);
        break;
      case 19:
        if (t.flags & 128)
          return mf(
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
            return mf(
              l,
              t,
              e
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Uu(t, $l.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Ir(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        Ae(t, ql, l.memoizedState.cache);
    }
    return ye(l, t, e);
  }
  function fd(l, t, e) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Bl = !0;
      else {
        if (!vf(l, e) && (t.flags & 128) === 0)
          return Bl = !1, V0(
            l,
            t,
            e
          );
        Bl = (l.flags & 131072) !== 0;
      }
    else
      Bl = !1, el && (t.flags & 1048576) !== 0 && Go(t, _u, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = fa(t.elementType), t.type = l, typeof l == "function")
            Tc(l) ? (a = da(l, a), t.tag = 1, t = ed(
              null,
              t,
              l,
              a,
              e
            )) : (t.tag = 0, t = cf(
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
              } else if (u === k) {
                t.tag = 14, t = Wr(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === Hl) {
                t.tag = 10, t.type = l, t = cd(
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
        return cf(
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
        ), ed(
          l,
          t,
          a,
          u,
          e
        );
      case 3:
        l: {
          if (fn(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(o(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          u = n.element, Uc(l, t), Mu(t, a, null, e);
          var i = t.memoizedState;
          if (a = i.cache, Ae(t, ql, a), a !== n.cache && Oc(
            t,
            [ql],
            e,
            !0
          ), Du(), a = i.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = ad(
                l,
                t,
                a,
                e
              );
              break l;
            } else if (a !== u) {
              u = Dt(
                Error(o(424)),
                t
              ), Nu(u), t = ad(
                l,
                t,
                a,
                e
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, zl = qt(l.firstChild), Ll = t, el = !0, xe = null, Rt = !0, e = Io(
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
        )) ? t.memoizedState = e : el || (t.stateNode = dm(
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
        return Xi(t), l === null && el && (a = t.stateNode = jm(
          t.type,
          t.pendingProps,
          Te.current
        ), Ll = t, Rt = !0, u = zl, Ve(t.type) ? (os = u, zl = qt(a.firstChild)) : zl = u), Xl(
          l,
          t,
          t.pendingProps.children,
          e
        ), Za(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && el && ((u = a = zl) && (a = Yh(
          a,
          t.type,
          t.pendingProps,
          Rt
        ), a !== null ? (t.stateNode = a, Ll = t, zl = qt(a.firstChild), Rt = !1, u = !0) : u = !1), u || Oe(t)), Xi(t), u = t.type, n = t.pendingProps, i = l !== null ? l.memoizedProps : null, a = n.children, ts(u, n) ? a = null : i !== null && ts(u, i) && (t.flags |= 32), t.memoizedState !== null && (u = Qc(
          l,
          t,
          M0,
          null,
          null,
          e
        ), iu._currentValue = u), Za(l, t), Xl(l, t, a, e), t.child;
      case 6:
        return l === null && el && ((l = e = zl) && (e = Bh(
          e,
          t.pendingProps,
          Rt
        ), e !== null ? (t.stateNode = e, Ll = t, zl = null, l = !0) : l = !1), l || Oe(t)), null;
      case 13:
        return ud(l, t, e);
      case 4:
        return fn(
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
        return cd(l, t, e);
      case 9:
        return u = t.type._context, a = t.pendingProps.children, na(t), u = Fl(u), a = a(u), t.flags |= 1, Xl(l, t, a, e), t.child;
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
        return mf(l, t, e);
      case 31:
        return Q0(l, t, e);
      case 22:
        return Ir(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        return na(t), a = Fl(ql), l === null ? (u = Cc(), u === null && (u = Tl, n = Ac(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= e), u = n), t.memoizedState = { parent: a, cache: u }, Mc(t), Ae(t, ql, u)) : ((l.lanes & e) !== 0 && (Uc(l, t), Mu(t, null, null, e), Du()), u = l.memoizedState, n = t.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), Ae(t, ql, a)) : (a = n.cache, Ae(t, ql, a), a !== u.cache && Oc(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : el && Mn(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : Za(l, t), Xl(l, t, a.children, e), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function ge(l) {
    l.flags |= 4;
  }
  function hf(l, t, e, a, u) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = e === null ? Ym(t, a) : Ym(t, a) && (a.src !== e.src || a.srcSet !== e.srcSet)), n) {
      if (l.flags |= 16777216, (u & 335544128) === u)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (Vd()) l.flags |= 8192;
        else
          throw sa = Gn, Dc;
    } else l.flags &= -16777217;
  }
  function sd(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Bm(t))
      if (Vd()) l.flags |= 8192;
      else
        throw sa = Gn, Dc;
  }
  function ui(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? qs() : 536870912, l.lanes |= t, Ja |= t);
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
  function El(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, e = 0, a = 0;
    if (t)
      for (var u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags & 1206910976, a |= u.flags & 1206910976, u.return = l, u = u.sibling;
    else
      for (u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = l, u = u.sibling;
    return l.subtreeFlags |= a, l.childLanes = e, t;
  }
  function L0(l, t, e) {
    var a = t.pendingProps;
    switch (Ec(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return El(t), null;
      case 1:
        return El(t), null;
      case 3:
        return e = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), me(ql), Sa(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (l === null || l.child === null) && (Ha(t) ? ge(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Nc())), El(t), null;
      case 26:
        var u = t.type, n = t.memoizedState;
        return l === null ? (ge(t), n !== null ? (El(t), sd(t, n)) : (El(t), hf(
          t,
          u,
          null,
          a,
          e
        ))) : n ? n !== l.memoizedState ? (ge(t), El(t), sd(t, n)) : (El(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && ge(t), El(t), hf(
          t,
          u,
          l,
          a,
          e
        )), null;
      case 27:
        if (sn(t), e = Te.current, u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && ge(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return El(t), t.subtreeFlags &= -33554433, null;
          }
          l = wt.current, Ha(t) ? Qo(t) : (l = jm(u, a, e), t.stateNode = l, ge(t));
        }
        return El(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (sn(t), u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && ge(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return El(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = wt.current, Ha(t))
            Qo(t);
          else {
            var i = Fu(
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
            n[kl] = t, n[ft] = a;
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
        return El(t), t.subtreeFlags &= -33554433, hf(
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
            l[kl] = t, l = !!(l.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || fm(l.nodeValue, e)), l || Oe(t, !0);
          } else
            l = Fu(l).createTextNode(
              a
            ), l[kl] = t, t.stateNode = l;
        }
        return El(t), null;
      case 31:
        if (e = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = Ha(t), e !== null) {
            if (l === null) {
              if (!a) throw Error(o(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(o(557));
              l[kl] = t;
            } else
              ea(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            El(t), l = !1;
          } else
            e = Nc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), l = !0;
          if (!l)
            return t.flags & 256 ? (pt(t), t) : (pt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(o(558));
        }
        return El(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (u = Ha(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!u) throw Error(o(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(o(317));
              u[kl] = t;
            } else
              ea(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            El(t), u = !1;
          } else
            u = Nc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (pt(t), t) : (pt(t), null);
        }
        return pt(t), (t.flags & 128) !== 0 ? (t.lanes = e, t) : (e = a !== null, l = l !== null && l.memoizedState !== null, e && (a = t.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== u && (a.flags |= 2048)), e !== l && e && (t.child.flags |= 8192), ui(t, t.updateQueue), El(t), null);
      case 4:
        return Sa(), l === null && Wf(t.stateNode.containerInfo), t.flags |= 67108864, El(t), null;
      case 10:
        return me(t.type), El(t), null;
      case 19:
        if (Gc(t), a = t.memoizedState, a === null) return El(t), null;
        if (u = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (u) Bu(a, !1);
          else {
            if (Dl !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = Vn(l), n !== null) {
                  for (t.flags |= 128, Bu(a, !1), l = n.updateQueue, t.updateQueue = l, ui(t, l), t.subtreeFlags = 0, l = e, e = t.child; e !== null; )
                    qo(e, l), e = e.sibling;
                  return Uu(
                    t,
                    $l.current & 1 | 2
                  ), el && re(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && yt() > yi && (t.flags |= 128, u = !0, Bu(a, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (l = Vn(n), l !== null) {
              if (t.flags |= 128, u = !0, l = l.updateQueue, t.updateQueue = l, ui(t, l), Bu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !el)
                return El(t), null;
            } else
              2 * yt() - a.renderingStartTime > yi && e !== 536870912 && (t.flags |= 128, u = !0, Bu(a, !1), t.lanes = 4194304);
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
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = yt(), l.sibling = null, n = $l.current, n = u ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !e || el ? Uu(t, n) : (e = n, pl(Wl, t), pl($l, e), tt === null && (tt = t)), el && re(t, a.treeForkCount), l;
        }
        return El(t), null;
      case 22:
      case 23:
        return pt(t), Yc(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (e & 536870912) !== 0 && (t.flags & 128) === 0 && (El(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : El(t), e = t.updateQueue, e !== null && ui(t, e.retryQueue), e = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== e && (t.flags |= 2048), l !== null && Jl(ca), null;
      case 24:
        return e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), me(ql), El(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, El(t), null;
    }
    throw Error(o(156, t.tag));
  }
  function w0(l, t) {
    switch (Ec(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return me(ql), Sa(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return sn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (pt(t), t.alternate === null)
            throw Error(o(340));
          ea();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (pt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(o(340));
          ea();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Gc(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Sa(), null;
      case 10:
        return me(t.type), null;
      case 22:
      case 23:
        return pt(t), Yc(), l !== null && Jl(ca), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return me(ql), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function od(l, t) {
    switch (Ec(t), t.tag) {
      case 3:
        me(ql), Sa();
        break;
      case 26:
      case 27:
      case 5:
        sn(t);
        break;
      case 4:
        Sa();
        break;
      case 31:
        t.memoizedState !== null && pt(t);
        break;
      case 13:
        pt(t);
        break;
      case 19:
        Gc(t);
        break;
      case 10:
        me(t.type);
        break;
      case 22:
      case 23:
        pt(t), Yc(), l !== null && Jl(ca);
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
      yl(t, t.return, c);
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
              var s = e, y = c;
              try {
                y();
              } catch (S) {
                yl(
                  u,
                  s,
                  S
                );
              }
            }
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (S) {
      yl(t, t.return, S);
    }
  }
  function rd(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var e = l.stateNode;
      try {
        lr(t, e);
      } catch (a) {
        yl(l, l.return, a);
      }
    }
  }
  function dd(l, t, e) {
    e.props = da(
      l.type,
      l.memoizedProps
    ), e.state = l.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (a) {
      yl(l, t, a);
    }
  }
  function Ft(l, t) {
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
              var i = new xt(l);
              T(
                l.child,
                !1,
                Hh,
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
      yl(l, t, c);
    }
  }
  function Il(l, t) {
    var e = l.ref, a = l.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          yl(l, t, u);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (u) {
          yl(l, t, u);
        }
      else e.current = null;
  }
  function ni(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var e = 0; e < t.length; e++)
        Nm(
          l.stateNode,
          t[e]
        );
  }
  function md(l) {
    for (var t = l.return; t !== null && (gf(t) && Nm(l.stateNode, t.stateNode), !yf(t)); )
      t = t.return;
  }
  function Xu(l) {
    for (var t = l.return; t !== null && (gf(t) && qh(l.stateNode, t.stateNode), !yf(t)); )
      t = t.return;
  }
  function yf(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function gf(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function bf(l) {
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
      yl(l, l.return, u);
    }
  }
  function Sf(l, t, e) {
    try {
      var a = l.stateNode;
      gh(a, l.type, e, t), a[ft] = t;
    } catch (u) {
      yl(l, l.return, u);
    }
  }
  function vd(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Ve(l.type) || l.tag === 4;
  }
  function Tf(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || vd(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Ve(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function pf(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(u, t) : (t = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, t.appendChild(u), e = e._reactRootContainer, e != null || t.onclick !== null || (t.onclick = Kt)), ni(l, a), ol = !0;
    else if (u !== 4 && (u === 27 && (ni(l, a), a = null, Ve(l.type) && (e = l.stateNode, t = null)), l = l.child, l !== null))
      for (pf(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        pf(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function ii(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? e.insertBefore(u, t) : e.appendChild(u), ni(l, a), ol = !0;
    else if (u !== 4 && (u === 27 && (ni(l, a), a = null, Ve(l.type) && (e = l.stateNode)), l = l.child, l !== null))
      for (ii(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        ii(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function hd(l) {
    var t = l.stateNode, e = l.memoizedProps;
    try {
      for (var a = l.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      Pl(t, a, e), t[kl] = l, t[ft] = e;
    } catch (n) {
      yl(l, l.return, n);
    }
  }
  var ci = !1, zt = null;
  function yd(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (ci = !0);
  }
  var Wt = null;
  function gd() {
    var l = Wt;
    return Wt = null, l;
  }
  var ot = 0;
  function Va(l, t, e, a, u) {
    return ot = 0, bd(
      l.child,
      t,
      e,
      a,
      u
    );
  }
  function bd(l, t, e, a, u) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var i = l.stateNode;
        if (a !== null) {
          var c = us(i);
          a.push(c), c.view && (n = !0);
        } else
          n || us(i).view && (n = !0);
        ci = !0, gm(
          i,
          ot === 0 ? t : t + "_" + ot,
          e
        ), ot++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && u || bd(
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
  function $t(l, t) {
    for (; l !== null; )
      l.tag === 5 ? bm(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || $t(
        l.child,
        t
      )), l = l.sibling;
  }
  function fi(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (fi(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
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
          ) || $t(l.child, !1));
        }
        l = l.sibling;
      }
  }
  function zf(l, t) {
    if (l.tag === 30) {
      var e = l.stateNode, a = l.memoizedProps, u = fe(a, e), n = se(
        a.default,
        e.paired ? a.share : a.enter
      );
      n !== "none" ? Va(l, u, n, null, !1) ? (fi(l), e.paired || t || $a(l, a.onEnter)) : $t(l.child, !1) : fi(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        zf(l, t), l = l.sibling;
    else fi(l);
  }
  function Ef(l) {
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
                  ) ? (n = l.stateNode, u.paired = n, n.paired = u, $a(l, e.onShare)) : $t(l.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Ef(l);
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
      u !== "none" && (Va(l, e, u, null, !1) ? a !== void 0 ? (u = l.stateNode, a.paired = u, u.paired = a, zt.delete(e), $a(l, t.onShare)) : $a(l, t.onExit) : $t(l.child, !1)), zt !== null && Ef(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        _f(l), l = l.sibling;
    else
      zt !== null && Ef(l);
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
            t.paired !== null && (t.paired = null, $t(l.child, !1));
          }
          Nf(l);
        }
        l = l.sibling;
      }
  }
  function si(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, $t(l.child, !1), Nf(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        si(l), l = l.sibling;
    else Nf(l);
  }
  function Td(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? $t(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && Td(l), l = l.sibling;
  }
  function xf(l, t, e, a, u, n, i) {
    for (var c = !1; t !== null; ) {
      if (t.tag === 5) {
        var s = t.stateNode;
        if (n !== null && ot < n.length) {
          var y = n[ot], S = us(s);
          (y.view || S.view) && (c = !0);
          var z;
          if (z = (l.flags & 4) === 0)
            if (S.clip) z = !0;
            else {
              z = y.rect;
              var v = S.rect;
              z = z.y !== v.y || z.x !== v.x || z.height !== v.height || z.width !== v.width;
            }
          z && (l.flags |= 4), S.abs ? S = !y.abs : (y = y.rect, S = S.rect, S = y.height !== S.height || y.width !== S.width), S && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && gm(
          s,
          ot === 0 ? e : e + "_" + ot,
          u
        ), c && (l.flags & 4) !== 0 || (Wt === null && (Wt = []), Wt.push(
          s,
          ot === 0 ? a : a + "_" + ot,
          t.memoizedProps
        )), ot++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && i ? l.flags |= t.flags & 32 : xf(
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
  function pd(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var e = l.memoizedProps, a = l.stateNode, u = fe(e, a), n = se(e.default, e.update), i;
        i = l.memoizedState, l.memoizedState = null, a = l;
        var c = l.child;
        ot = 0, u = xf(
          a,
          c,
          u,
          u,
          n,
          i,
          !1
        ), (l.flags & 4) !== 0 && u && $a(l, e.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && pd(l);
      l = l.sibling;
    }
  }
  var wl = !1, vl = !1, It = !1, Of = !1, zd = typeof WeakSet == "function" ? WeakSet : Set, Kl = null, Pt = !1, Qu = !1, oi = !1, Af = !1;
  function K0(l, t, e) {
    if (l = l.containerInfo, Pf = cu, l = xo(l), mc(l)) {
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
            var c = 0, s = -1, y = -1, S = 0, z = 0, v = l, b = null;
            t: for (; ; ) {
              for (var C; v !== a || n !== 0 && v.nodeType !== 3 || (s = c + n), v !== i || u !== 0 && v.nodeType !== 3 || (y = c + u), v.nodeType === 3 && (c += v.nodeValue.length), (C = v.firstChild) !== null; )
                b = v, v = C;
              for (; ; ) {
                if (v === l) break t;
                if (b === a && ++S === n && (s = c), b === i && ++z === u && (y = c), (C = v.nextSibling) !== null) break;
                v = b, b = v.parentNode;
              }
              v = C;
            }
            a = s === -1 || y === -1 ? null : { start: s, end: y };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (ls = { focusedElem: l, selectionRange: a }, cu = !1, e = (e & 335544064) === e, Kl = t, t = e ? 9270 : 1024; Kl !== null; ) {
      if (l = Kl, e && (a = l.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          e && _f(a[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        e && yd(l), ri(e);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && e && _f(a), ri(e);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            e && yd(l), ri(e);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, Kl = a) : (e && Sd(l), ri(e));
      }
    }
    zt = null;
  }
  function ri(l) {
    for (; Kl !== null; ) {
      var t = Kl, e = l, a = t.alternate, u = t.flags;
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
              yl(t, t.return, c);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, e = a.nodeType, e === 9)
              cs(a);
            else if (e === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  cs(a);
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
        a.return = t.return, Kl = a;
        break;
      }
      Kl = t.return;
    }
  }
  function Ed(l, t, e) {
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
              yl(e, e.return, i);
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
              yl(
                e,
                e.return,
                i
              );
            }
          }
        a & 64 && rd(e), a & 512 && Ft(e, e.return);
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
            lr(l, t);
          } catch (i) {
            yl(e, e.return, i);
          }
        }
        break;
      case 27:
        t === null && a & 4 && hd(e);
      case 26:
      case 5:
        le(l, e), t === null && a & 4 && bf(e), a & 512 && Ft(e, e.return);
        break;
      case 12:
        le(l, e);
        break;
      case 31:
        le(l, e), a & 4 && Od(l, e);
        break;
      case 13:
        le(l, e), a & 4 && Ad(l, e), a & 64 && (l = e.memoizedState, l !== null && (l = l.dehydrated, l !== null && (e = uh.bind(
          null,
          e
        ), Gh(l, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || wl, !a) {
          var n = t !== null && t.memoizedState !== null || vl;
          t = wl, u = vl, wl = a, (vl = n) && !u ? (a = 2, (e.subtreeFlags & 8772) !== 0 && (a |= 1), Qt(
            l,
            e,
            a
          )) : le(l, e), wl = t, vl = u;
        }
        break;
      case 30:
        le(l, e), a & 512 && Ft(e, e.return);
        break;
      case 7:
        a & 512 && Ft(e, e.return);
      default:
        le(l, e);
    }
  }
  function jf(l, t) {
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
        } catch (s) {
          yl(l, l.return, s);
        }
        Cf(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, ol = !0;
        } catch (s) {
          yl(l, l.return, s);
        }
        break;
      case 18:
        try {
          var c = l.stateNode;
          t ? ym(c, !0) : ym(l.stateNode, !1);
        } catch (s) {
          yl(l, l.return, s);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && jf(l, t);
        break;
      default:
        jf(l, t);
    }
  }
  function Cf(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var e = l, a = t;
          switch (e.tag) {
            case 4:
              _d(e, a);
              break l;
            case 22:
              e.memoizedState === null && Cf(e, a);
              break l;
            default:
              Cf(e, a);
          }
        }
        l = l.sibling;
      }
  }
  function Nd(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, Nd(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && yn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var xl = null, rt = !1;
  function Gt(l, t, e) {
    for (e = e.child; e !== null; )
      xd(l, t, e), e = e.sibling;
  }
  function xd(l, t, e) {
    if (gt && typeof gt.onCommitFiberUnmount == "function")
      try {
        gt.onCommitFiberUnmount(ou, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        vl || Il(e, t), Gt(
          l,
          t,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !vl && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        vl || Il(e, t), Xu(e);
        var a = xl, u = rt;
        Ve(e.type) && (xl = e.stateNode, rt = !1), Gt(
          l,
          t,
          e
        ), Cm(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), xl = a, rt = u;
        break;
      case 5:
        vl || Il(e, t), Xu(e);
      case 6:
        if (e.tag === 6 && Xu(e), a = xl, u = rt, xl = null, Gt(
          l,
          t,
          e
        ), xl = a, rt = u, xl !== null)
          if (rt)
            try {
              (xl.nodeType === 9 ? xl.body : xl.nodeName === "HTML" ? xl.ownerDocument.body : xl).removeChild(e.stateNode), ol = !0;
            } catch (n) {
              yl(
                e,
                t,
                n
              );
            }
          else
            try {
              xl.removeChild(e.stateNode), ol = !0;
            } catch (n) {
              yl(
                e,
                t,
                n
              );
            }
        break;
      case 18:
        xl !== null && (rt ? (l = xl, hm(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          e.stateNode
        ), fu(l)) : hm(xl, e.stateNode));
        break;
      case 4:
        a = xl, u = rt, xl = e.stateNode.containerInfo, rt = !0, Gt(
          l,
          t,
          e
        ), xl = a, rt = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        qe(2, e, t), vl || qe(4, e, t), Gt(
          l,
          t,
          e
        );
        break;
      case 1:
        vl || (Il(e, t), a = e.stateNode, typeof a.componentWillUnmount == "function" && dd(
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
        vl = (a = vl) || e.memoizedState !== null, Gt(
          l,
          t,
          e
        ), vl = a;
        break;
      case 30:
        Il(e, t), Gt(
          l,
          t,
          e
        );
        break;
      case 7:
        vl || Il(e, t), Gt(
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
  function Od(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        fu(l);
      } catch (e) {
        yl(t, t.return, e);
      }
    }
  }
  function Ad(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        fu(l);
      } catch (e) {
        yl(t, t.return, e);
      }
  }
  function J0(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new zd()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new zd()), t;
      default:
        throw Error(o(435, l.tag));
    }
  }
  function di(l, t) {
    var e = J0(l);
    t.forEach(function(a) {
      if (!e.has(a)) {
        e.add(a);
        var u = nh.bind(null, l, a);
        a.then(u, u);
      }
    });
  }
  function it(l, t, e) {
    var a = t.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var n = a[u], i = l, c = t, s = c;
        l: for (; s !== null; ) {
          switch (s.tag) {
            case 27:
              if (Ve(s.type)) {
                xl = s.stateNode, rt = !1;
                break l;
              }
              break;
            case 5:
              xl = s.stateNode, rt = !1;
              break l;
            case 3:
            case 4:
              xl = s.stateNode.containerInfo, rt = !0;
              break l;
          }
          s = s.return;
        }
        if (xl === null) throw Error(o(160));
        xd(i, c, n), xl = null, rt = !1, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        jd(t, l, e), t = t.sibling;
  }
  var Xt = null;
  function jd(l, t, e) {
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
        it(t, l, e), ct(l), u & 512 && (vl || a === null || Il(a, a.return)), u & 64 && wl && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (e = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = e === null ? t : e.concat(t))));
        break;
      case 26:
        if (n = Xt, it(t, l, e), ct(l), u & 512 && (vl || a === null || Il(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, e = l.memoizedState, a === null)
            if (e === null)
              if (l.stateNode === null)
                if (wl)
                  l.stateNode = dm(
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
                        a = u.getElementsByTagName("title")[0], (!a || a[mu] || a[kl] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(t), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), Pl(a, t, e), a[kl] = l, Vl(a), t = a;
                        break l;
                      case "link":
                        if (n = qm(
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
                        if (n = qm(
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
                    a[kl] = l, Vl(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                wl || vs(n, l.type, l.stateNode);
            else
              l.stateNode = Hm(
                n,
                e,
                l.memoizedProps
              );
          else
            u !== e ? (u === null ? (t = a.stateNode, t === null || vl || t.parentNode.removeChild(t)) : u.count--, e === null ? wl || vs(n, l.type, l.stateNode) : Hm(n, e, l.memoizedProps)) : e === null && l.stateNode !== null && Sf(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        it(t, l, e), ct(l), u & 512 && (vl || a === null || Il(a, a.return)), a !== null && u & 4 && Sf(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = It, It = !1, it(t, l, e), It = n, ct(l), u & 512 && (vl || a === null || Il(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Na(t, ""), ol = !0;
          } catch (S) {
            yl(l, l.return, S);
          }
        }
        u & 4 && l.stateNode != null && (t = l.memoizedProps, Sf(
          l,
          t,
          a !== null ? a.memoizedProps : t
        )), u & 1024 && (Of = !0);
        break;
      case 6:
        if (it(t, l, e), ct(l), u & 4) {
          if (l.stateNode === null)
            throw Error(o(162));
          t = l.memoizedProps, e = l.stateNode;
          try {
            e.nodeValue = t, ol = !0;
          } catch (S) {
            yl(l, l.return, S);
          }
        }
        break;
      case 3:
        if (ol = !1, Oi = null, n = Xt, Xt = Wu(t.containerInfo), it(t, l, e), Xt = n, ct(l), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            fu(t.containerInfo);
          } catch (S) {
            yl(l, l.return, S);
          }
        Of && (Of = !1, Cd(l)), ol = !1;
        break;
      case 4:
        u = It, It = wl, a = Fs(), n = Xt, Xt = Wu(
          l.stateNode.containerInfo
        ), it(t, l, e), ct(l), Xt = n, ol && Qu && (oi = !0), ol = a, It = u;
        break;
      case 12:
        it(t, l, e), ct(l);
        break;
      case 31:
        it(t, l, e), ct(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, di(l, t)));
        break;
      case 13:
        it(t, l, e), ct(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (hi = yt()), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, di(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var c = wl, s = vl, y = It;
        wl = c || n, It = y || n, vl = s || i, it(t, l, e), vl = s, It = y, wl = c, ct(l), u & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || i || wl || vl || (t = i || vl, e = wl, a = vl, wl = n || wl, vl = t, Ye(l, 2), wl = e, vl = a), !n && It || jf(l, n)), u & 4 && (t = l.updateQueue, t !== null && (e = t.retryQueue, e !== null && (t.retryQueue = null, di(l, e))));
        break;
      case 19:
        it(t, l, e), ct(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, di(l, t)));
        break;
      case 30:
        u & 512 && (vl || a === null || Il(a, a.return)), u = Fs(), n = Qu, i = (e & 335544064) === e, c = l.memoizedProps, Qu = i && se(
          c.default,
          c.update
        ) !== "none", it(t, l, e), ct(l), i && a !== null && ol && (l.flags |= 4), Qu = n, ol = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (vl || a === null || Il(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
      default:
        it(t, l, e), ct(l);
    }
  }
  function ct(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var e, a = l.return; a !== null; ) {
          if (vd(a)) {
            e = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var u = l.return; u !== null; ) {
          if (gf(u)) {
            var n = u.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (yf(u)) break;
          u = u.return;
        }
        var i = a;
        if (e == null) throw Error(o(160));
        switch (e.tag) {
          case 27:
            var c = e.stateNode, s = Tf(l);
            ii(
              l,
              s,
              c,
              i
            );
            break;
          case 5:
            var y = e.stateNode;
            e.flags & 32 && (Na(y, ""), e.flags &= -33);
            var S = Tf(l);
            ii(
              l,
              S,
              y,
              i
            );
            break;
          case 3:
          case 4:
            var z = e.stateNode.containerInfo, v = Tf(l);
            pf(
              l,
              v,
              z,
              i
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (b) {
        yl(l, l.return, b);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function Cd(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        Cd(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, cu = !0, t.reset(), cu = !1), l = l.sibling;
      }
  }
  function La(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Dd(t, l), t = t.sibling;
    else pd(t);
  }
  function Dd(l, t) {
    var e = l.alternate;
    if (e === null) zf(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (Af = Pt = !1, gd(), La(t, l), !Pt && !oi) {
            if (l = Wt, l !== null)
              for (var a = 0; a < l.length; a += 3) {
                e = l[a];
                var u = l[a + 1];
                bm(e, l[a + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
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
            )), Af = !0;
          }
          Wt = null;
          break;
        case 5:
          La(t, l);
          break;
        case 4:
          a = Pt, Pt = !1, La(t, l), Pt && (oi = !0), Pt = a;
          break;
        case 22:
          l.memoizedState === null && (e.memoizedState !== null ? zf(l, !1) : La(t, l));
          break;
        case 30:
          a = Pt, u = gd(), Pt = !1, La(t, l), Pt && (l.flags |= 4);
          var n = l.memoizedProps, i = l.stateNode;
          t = fe(n, i), i = fe(e.memoizedProps, i);
          var c = se(n.default, n.update);
          c === "none" ? t = !1 : (n = e.memoizedState, e.memoizedState = null, e = l.child, ot = 0, t = xf(
            l,
            e,
            t,
            i,
            c,
            n,
            !0
          ), ot !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? ($a(
            l,
            l.memoizedProps.onUpdate
          ), Wt = u) : u !== null && (u.push.apply(u, Wt), Wt = u), Pt = (l.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          La(t, l);
      }
  }
  function le(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Ed(l, t.alternate, t), t = t.sibling;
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
          typeof u.componentWillUnmount == "function" && dd(
            e,
            e.return,
            u
          ), Ye(
            e,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Cm(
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
          Il(e, e.return), u = e.stateNode, e.memoizedState !== null || u === null || vl || u.parentNode.removeChild(u), Ye(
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
            } catch (S) {
              yl(a, a.return, S);
            }
          if (a = n, u = a.updateQueue, u !== null) {
            var s = a.stateNode;
            try {
              var y = u.shared.hiddenCallbacks;
              if (y !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < y.length; u++)
                  Po(y[u], s);
            } catch (S) {
              yl(a, a.return, S);
            }
          }
          c && i & 64 && rd(n), Ft(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && hd(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || md(n), Qt(
            u,
            n,
            e
          ), c && a === null && i & 4 && bf(n), Ft(n, n.return);
          break;
        case 6:
          md(n);
          break;
        case 26:
          s = n.stateNode, n.memoizedState !== null || s === null || wl || vs(
            Wu(s.ownerDocument),
            n.type,
            s
          ), Qt(
            u,
            n,
            e
          ), c && a === null && i & 4 && bf(n), Ft(n, n.return);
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
          ), c && i & 4 && Od(u, n);
          break;
        case 13:
          Qt(
            u,
            n,
            e
          ), c && i & 4 && Ad(u, n);
          break;
        case 22:
          n.memoizedState === null && Qt(
            u,
            n,
            e
          ), Ft(n, n.return);
          break;
        case 30:
          Qt(
            u,
            n,
            e
          ), Ft(n, n.return);
          break;
        case 7:
          Ft(n, n.return);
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
  function Df(l, t) {
    var e = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== e && (l != null && l.refCount++, e != null && xu(e));
  }
  function Mf(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && xu(l));
  }
  function Ht(l, t, e, a) {
    var u = (e & 335544064) === e;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Md(
          l,
          t,
          e,
          a
        ), t = t.sibling;
    else u && Td(t);
  }
  function Md(l, t, e, a) {
    var u = (e & 335544064) === e;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && si(t);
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
        ), u && Af && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && xu(n)));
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
            var i = t.memoizedProps, c = i.id, s = i.onPostCommit;
            typeof s == "function" && s(
              c,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (y) {
            yl(t, t.return, y);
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
        i = t.stateNode, c = t.alternate, t.memoizedState !== null ? (u && c !== null && c.memoizedState === null && si(c), i._visibility & 2 ? Ht(
          l,
          t,
          e,
          a
        ) : Zu(
          l,
          t
        )) : (u && c !== null && c.memoizedState !== null && si(t), i._visibility & 2 ? Ht(
          l,
          t,
          e,
          a
        ) : (i._visibility |= 2, wa(
          l,
          t,
          e,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Df(c, t);
        break;
      case 24:
        Ht(
          l,
          t,
          e,
          a
        ), n & 2048 && Mf(t.alternate, t);
        break;
      case 30:
        u && (n = t.alternate, n !== null && ($t(n.child, !0), $t(t.child, !0))), Ht(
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
  function wa(l, t, e, a, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, i = t, c = e, s = a, y = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          wa(
            n,
            i,
            c,
            s,
            u
          ), Gu(8, i);
          break;
        case 23:
          break;
        case 22:
          var S = i.stateNode;
          i.memoizedState !== null ? S._visibility & 2 ? wa(
            n,
            i,
            c,
            s,
            u
          ) : Zu(
            n,
            i
          ) : (S._visibility |= 2, wa(
            n,
            i,
            c,
            s,
            u
          )), u && y & 2048 && Df(
            i.alternate,
            i
          );
          break;
        case 24:
          wa(
            n,
            i,
            c,
            s,
            u
          ), u && y & 2048 && Mf(i.alternate, i);
          break;
        default:
          wa(
            n,
            i,
            c,
            s,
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
            Zu(e, a), u & 2048 && Df(
              a.alternate,
              a
            );
            break;
          case 24:
            Zu(e, a), u & 2048 && Mf(a.alternate, a);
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
        ), l.flags & ma && (l.memoizedState !== null ? Ph(
          e,
          Xt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && Xm(e, l)));
        break;
      case 5:
        va(
          l,
          t,
          e
        ), l.flags & ma && (l = l.stateNode, (t & 335544128) === t && Xm(e, l));
        break;
      case 3:
      case 4:
        var a = Xt;
        Xt = Wu(l.stateNode.containerInfo), va(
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
  function Rd(l) {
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
          Kl = a, qd(
            a,
            l
          );
        }
      Rd(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        Hd(l), l = l.sibling;
  }
  function Hd(l) {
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
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, mi(l)) : Vu(l);
        break;
      default:
        Vu(l);
    }
  }
  function mi(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Kl = a, qd(
            a,
            l
          );
        }
      Rd(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          qe(8, t, t.return), mi(t);
          break;
        case 22:
          e = t.stateNode, e._visibility & 2 && (e._visibility &= -3, mi(t));
          break;
        default:
          mi(t);
      }
      l = l.sibling;
    }
  }
  function qd(l, t) {
    for (; Kl !== null; ) {
      var e = Kl;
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
          xu(e.memoizedState.cache);
      }
      if (a = e.child, a !== null) a.return = e, Kl = a;
      else
        l: for (e = l; Kl !== null; ) {
          a = Kl;
          var u = a.sibling, n = a.return;
          if (Nd(a), a === e) {
            Kl = null;
            break l;
          }
          if (u !== null) {
            u.return = n, Kl = u;
            break l;
          }
          Kl = n;
        }
    }
  }
  var k0 = {
    getCacheForType: function(l) {
      var t = Fl(ql), e = t.data.get(l);
      return e === void 0 && (e = l(), t.data.set(l, e)), e;
    },
    cacheSignal: function() {
      return Fl(ql).controller.signal;
    }
  }, F0 = typeof WeakMap == "function" ? WeakMap : Map, dl = 0, Tl = null, al = null, nl = 0, hl = 0, Et = null, Be = !1, Ka = !1, Uf = !1, be = 0, Dl = 0, Ge = 0, ha = 0, vi = 0, _t = 0, Ja = 0, Lu = null, dt = null, Rf = !1, hi = 0, Yd = 0, yi = 1 / 0, gi = null, Xe = null, Ol = 0, Zt = null, ya = null, te = 0, Hf = 0, qf = null, Bd = null, ka = null, Fa = null, Wa = null, wu = 0, bi = null;
  function Nt() {
    return (dl & 2) !== 0 && nl !== 0 ? nl & -nl : G.T !== null ? Kf() : Xs();
  }
  function Gd() {
    if (_t === 0)
      if ((nl & 536870912) === 0 || el) {
        var l = dn;
        dn <<= 1, (dn & 3932160) === 0 && (dn = 262144), _t = l;
      } else _t = 536870912;
    return l = Wl.current, l !== null && (l.flags |= 32), _t;
  }
  function $a(l, t) {
    if (t != null) {
      var e = l.stateNode, a = e.ref;
      a === null && (a = e.ref = Sm(
        fe(l.memoizedProps, e)
      )), Fa === null && (Fa = []), Fa.push(t.bind(null, a));
    }
  }
  function mt(l, t, e) {
    (l === Tl && (hl === 2 || hl === 9) || l.cancelPendingCommit !== null) && (Ia(l, 0), Qe(
      l,
      nl,
      _t,
      !1
    )), du(l, e), ((dl & 2) === 0 || l !== Tl) && (l === Tl && ((dl & 2) === 0 && (ha |= e), Dl === 4 && Qe(
      l,
      nl,
      _t,
      !1
    )), ee(l));
  }
  function Xd(l, t, e) {
    if ((dl & 6) !== 0) throw Error(o(327));
    var a = !e && (t & 127) === 0 && (t & l.expiredLanes) === 0 || ru(l, t), u = a ? I0(l, t) : Bf(l, t, !0), n = a;
    do {
      if (u === 0) {
        Ka && !a && Qe(l, t, 0, !1);
        break;
      } else {
        if (e = l.current.alternate, n && !W0(e)) {
          u = Bf(l, t, !1), n = !1;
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
              var s = c.current.memoizedState.isDehydrated;
              if (s && (Ia(c, i).flags |= 256), i = Bf(
                c,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (Uf && !s) {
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
                _t,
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
          if ((t & 62914560) === t && (u = hi + 300 - yt(), 10 < u)) {
            if (Qe(
              a,
              t,
              _t,
              !Be
            ), vn(a, 0, !0) !== 0) break l;
            te = t, a.timeoutHandle = as(
              Qd.bind(
                null,
                a,
                e,
                dt,
                gi,
                Rf,
                t,
                _t,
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
          Qd(
            a,
            e,
            dt,
            gi,
            Rf,
            t,
            _t,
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
  function Qd(l, t, e, a, u, n, i, c, s, y, S, z, v, b) {
    l.timeoutHandle = -1;
    var C = t.subtreeFlags, H = (n & 335544064) === n;
    if (z = null, (H || C & 8192 || (C & 16785408) === 16785408) && (z = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Kt
    }, zt = null, Ud(
      t,
      n,
      z
    ), H && (C = z, H = l.containerInfo, H = (H.nodeType === 9 ? H : H.ownerDocument).__reactViewTransition, H != null && (C.count++, C.waitingForViewTransition = !0, C = Pu.bind(C), H.finished.then(C, C))), C = (n & 62914560) === n ? hi - yt() : (n & 4194048) === n ? Yd - yt() : 0, C = ly(
      z,
      C
    ), C !== null)) {
      te = n, l.cancelPendingCommit = C(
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
          s,
          y,
          S,
          z,
          null,
          v,
          b
        )
      ), Qe(l, n, i, !y);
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
      s,
      y,
      S,
      z
    );
  }
  function W0(l) {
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
    t = Hs(l, t), t &= ~vi, t &= ~ha, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var u = t; 0 < u; ) {
      var n = 31 - bt(u), i = 1 << n;
      a[n] = -1, u &= ~i;
    }
    e !== 0 && Ys(l, e, t);
  }
  function Si() {
    return (dl & 6) === 0 ? (Ku(0), !1) : !0;
  }
  function Yf() {
    if (al !== null) {
      if (hl === 0)
        var l = al.return;
      else
        l = al, de = aa = null, Lc(l), Ba = null, ju = 0, l = al;
      for (; l !== null; )
        od(l.alternate, l), l = l.return;
      al = null;
    }
  }
  function Ia(l, t) {
    var e = l.timeoutHandle;
    return e !== -1 && (l.timeoutHandle = -1, Th(e)), e = l.cancelPendingCommit, e !== null && (l.cancelPendingCommit = null, e()), te = 0, Yf(), Tl = l, al = e = oe(l.current, null), nl = t, hl = 0, Et = null, Be = !1, Ka = ru(l, t), Uf = !1, Ja = _t = vi = ha = Ge = Dl = 0, dt = Lu = null, Rf = !1, be = Hs(l, t), On(), e;
  }
  function Zd(l, t) {
    P = null, G.H = In, t === Ya || t === Bn ? (t = Fo(), hl = 3) : t === Dc ? (t = Fo(), hl = 4) : hl = t === nf ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Et = t, al === null && (Dl = 1, Pn(
      l,
      Dt(t, l.current)
    ));
  }
  function Vd() {
    var l = Wl.current;
    return l === null ? !0 : (nl & 4194048) === nl ? tt === null : (nl & 62914560) === nl || (nl & 536870912) !== 0 ? l === tt : !1;
  }
  function Ld() {
    var l = G.H;
    return G.H = In, l === null ? In : l;
  }
  function wd() {
    var l = G.A;
    return G.A = k0, l;
  }
  function Ti() {
    Dl = 4, Be || (nl & 4194048) !== nl && Wl.current !== null || (Ka = !0), (Ge & 134217727) === 0 && (ha & 134217727) === 0 || Tl === null || Qe(
      Tl,
      nl,
      _t,
      !1
    );
  }
  function Bf(l, t, e) {
    var a = dl;
    dl |= 2;
    var u = Ld(), n = wd();
    (Tl !== l || nl !== t) && (gi = null, Ia(l, t)), t = !1;
    var i = Dl;
    l: do
      try {
        if (hl !== 0 && al !== null) {
          var c = al, s = Et;
          switch (hl) {
            case 8:
              Yf(), i = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              Wl.current === null && (t = !0);
              var y = hl;
              if (hl = 0, Et = null, Pa(l, c, s, y), e && Ka) {
                i = 0;
                break l;
              }
              break;
            default:
              y = hl, hl = 0, Et = null, Pa(l, c, s, y);
          }
        }
        $0(), i = Dl;
        break;
      } catch (S) {
        Zd(l, S);
      }
    while (!0);
    return t && l.shellSuspendCounter++, de = aa = null, dl = a, G.H = u, G.A = n, al === null && (Tl = null, nl = 0, On()), i;
  }
  function $0() {
    for (; al !== null; ) Kd(al);
  }
  function I0(l, t) {
    var e = dl;
    dl |= 2;
    var a = Ld(), u = wd();
    Tl !== l || nl !== t ? (gi = null, yi = yt() + 500, Ia(l, t)) : Ka = ru(
      l,
      t
    );
    l: do
      try {
        if (hl !== 0 && al !== null) {
          t = al;
          var n = Et;
          t: switch (hl) {
            case 1:
              hl = 0, Et = null, Pa(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (Jo(n)) {
                hl = 0, Et = null, Jd(t);
                break;
              }
              t = function() {
                hl !== 2 && hl !== 9 || Tl !== l || (hl = 7), ee(l);
              }, n.then(t, t);
              break l;
            case 3:
              hl = 7;
              break l;
            case 4:
              hl = 5;
              break l;
            case 7:
              Jo(n) ? (hl = 0, Et = null, Jd(t)) : (hl = 0, Et = null, Pa(l, t, n, 7));
              break;
            case 5:
              var i = null;
              switch (al.tag) {
                case 26:
                  i = al.memoizedState;
                case 5:
                case 27:
                  var c = al;
                  if (i ? Bm(i) : c.stateNode.complete) {
                    hl = 0, Et = null;
                    var s = c.sibling;
                    if (s !== null) al = s;
                    else {
                      var y = c.return;
                      y !== null ? (al = y, pi(y)) : al = null;
                    }
                    break t;
                  }
              }
              hl = 0, Et = null, Pa(l, t, n, 5);
              break;
            case 6:
              hl = 0, Et = null, Pa(l, t, n, 6);
              break;
            case 8:
              Yf(), Dl = 6;
              break l;
            default:
              throw Error(o(462));
          }
        }
        P0();
        break;
      } catch (S) {
        Zd(l, S);
      }
    while (!0);
    return de = aa = null, G.H = a, G.A = u, dl = e, al !== null ? 0 : (Tl = null, nl = 0, On(), Dl);
  }
  function P0() {
    for (; al !== null && !yv(); )
      Kd(al);
  }
  function Kd(l) {
    var t = fd(l.alternate, l, be);
    l.memoizedProps = l.pendingProps, t === null ? pi(l) : al = t;
  }
  function Jd(l) {
    var t = l, e = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = td(
          e,
          t,
          t.pendingProps,
          t.type,
          void 0,
          nl
        );
        break;
      case 11:
        t = td(
          e,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          nl
        );
        break;
      case 5:
        Lc(t);
        var a = t;
        a === Ll && (el ? (Un(a), a.tag === 5 && a.stateNode != null && (zl = a.stateNode)) : (Un(a), el = !0));
      default:
        od(e, t), t = al = qo(t, be), t = fd(e, t, be);
    }
    l.memoizedProps = l.pendingProps, t === null ? pi(l) : al = t;
  }
  function Pa(l, t, e, a) {
    de = aa = null, Lc(t), Ba = null, ju = 0;
    var u = t.return;
    try {
      if (X0(
        l,
        u,
        t,
        e,
        nl
      )) {
        Dl = 1, Pn(
          l,
          Dt(e, l.current)
        ), al = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw al = u, n;
      Dl = 1, Pn(
        l,
        Dt(e, l.current)
      ), al = null;
      return;
    }
    t.flags & 32768 ? (el || a === 1 ? l = !0 : Ka || (nl & 536870912) !== 0 ? l = !1 : (Be = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Wl.current, a !== null && a.tag === 13 && (a.flags |= 16384))), kd(t, l)) : pi(t);
  }
  function pi(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        kd(
          t,
          Be
        );
        return;
      }
      l = t.return;
      var e = L0(
        t.alternate,
        t,
        be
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
    Dl === 0 && (Dl = 5);
  }
  function kd(l, t) {
    do {
      var e = w0(l.alternate, l);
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
    Dl = 6, al = null;
  }
  function Fd(l, t, e, a, u, n, i, c, s, y, S, z) {
    l.cancelPendingCommit = null;
    do
      zi();
    while (Ol !== 0);
    if ((dl & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === l.current) throw Error(o(177));
      l === Tl && (al = Tl = null, nl = 0), ya = t, Zt = l, te = e, qf = u, Bd = a, lh(
        l,
        t,
        e,
        i,
        c,
        s,
        z
      );
    }
  }
  function lh(l, t, e, a, u, n, i) {
    var c = t.lanes | t.childLanes;
    if (Hf = c, c |= bc, xv(
      l,
      e,
      c,
      a,
      u,
      n
    ), Fa = null, (e & 335544064) === e ? (Wa = A0(l), a = 10262) : (Wa = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, ih(on, function() {
      return Zf(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), ci = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = G.T, G.T = null, u = F.p, F.p = 2, n = dl, dl |= 4;
      try {
        K0(l, t, e);
      } finally {
        dl = n, F.p = u, G.T = a;
      }
    }
    Ol = 1, ci ? ka = xh(
      i,
      l.containerInfo,
      Wa,
      Gf,
      Xf,
      eh,
      Qf,
      Zf,
      th
    ) : (Gf(), Xf(), Qf());
  }
  function th(l) {
    if (Ol !== 0) {
      var t = Zt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function eh() {
    Ol === 3 && (Ol = 0, Dd(ya, Zt), Ol = 4);
  }
  function Gf() {
    if (Ol === 1) {
      Ol = 0;
      var l = Zt, t = ya, e = te, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = G.T, G.T = null;
        var u = F.p;
        F.p = 2;
        var n = dl;
        dl |= 4;
        try {
          Qu = oi = !1, jd(t, l, e), e = ls;
          var i = xo(l.containerInfo), c = e.focusedElem, s = e.selectionRange;
          if (i !== c && c && c.ownerDocument && No(
            c.ownerDocument.documentElement,
            c
          )) {
            if (s !== null && mc(c)) {
              var y = s.start, S = s.end;
              if (S === void 0 && (S = y), "selectionStart" in c)
                c.selectionStart = y, c.selectionEnd = Math.min(
                  S,
                  c.value.length
                );
              else {
                var z = c.ownerDocument || document, v = z && z.defaultView || window;
                if (v.getSelection) {
                  var b = v.getSelection(), C = c.textContent.length, H = Math.min(s.start, C), ll = s.end === void 0 ? H : Math.min(s.end, C);
                  !b.extend && H > ll && (i = ll, ll = H, H = i);
                  var h = _o(
                    c,
                    H
                  ), d = _o(
                    c,
                    ll
                  );
                  if (h && d && (b.rangeCount !== 1 || b.anchorNode !== h.node || b.anchorOffset !== h.offset || b.focusNode !== d.node || b.focusOffset !== d.offset)) {
                    var g = z.createRange();
                    g.setStart(h.node, h.offset), b.removeAllRanges(), H > ll ? (b.addRange(g), b.extend(d.node, d.offset)) : (g.setEnd(d.node, d.offset), b.addRange(g));
                  }
                }
              }
            }
            for (z = [], b = c; b = b.parentNode; )
              b.nodeType === 1 && z.push({
                element: b,
                left: b.scrollLeft,
                top: b.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < z.length; c++) {
              var p = z[c];
              p.element.scrollLeft = p.left, p.element.scrollTop = p.top;
            }
          }
          cu = !!Pf, ls = Pf = null;
        } finally {
          dl = n, F.p = u, G.T = a;
        }
      }
      l.current = t, Ol = 2;
    }
  }
  function Xf() {
    if (Ol === 2) {
      Ol = 0;
      var l = Zt, t = ya, e = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || e) {
        e = G.T, G.T = null;
        var a = F.p;
        F.p = 2;
        var u = dl;
        dl |= 4;
        try {
          Ed(l, t.alternate, t);
        } finally {
          dl = u, F.p = a, G.T = e;
        }
      }
      Ol = 3;
    }
  }
  function Qf() {
    if (Ol === 4 || Ol === 3) {
      Ol = 0;
      var l = ka;
      ka = null, gv();
      var t = Zt, e = ya, a = te, u = Bd, n = (a & 335544064) === a ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? Ol = 5 : (Ol = 0, ya = Zt = null, Wd(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Xe = null), Fi(a), e = e.stateNode, gt && typeof gt.onCommitFiberRoot == "function")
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
        e = G.T, n = F.p, F.p = 2, G.T = null;
        try {
          for (var i = t.onRecoverableError, c = 0; c < u.length; c++) {
            var s = u[c];
            i(s.value, {
              componentStack: s.stack
            });
          }
        } finally {
          G.T = e, F.p = n;
        }
      }
      if (u = Fa, i = Wa, Wa = null, u !== null && (Fa = null, i === null && (i = []), l !== null))
        for (s = 0; s < u.length; s++)
          e = (0, u[s])(
            i
          ), e !== void 0 && l.finished.finally(e);
      (te & 3) !== 0 && zi(), ee(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === bi ? wu++ : (wu = 0, bi = t) : (wu = 0, bi = null), Ku(0);
    }
  }
  function Wd(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, xu(t)));
  }
  function zi() {
    return ka !== null && (ka.skipTransition(), ka = null), Gf(), Xf(), Qf(), Zf();
  }
  function Zf() {
    if (Ol !== 5) return !1;
    var l = Zt, t = Hf;
    Hf = 0;
    var e = Fi(te), a = G.T, u = F.p;
    try {
      F.p = 32 > e ? 32 : e, G.T = null, e = qf, qf = null;
      var n = Zt, i = te;
      if (Ol = 0, ya = Zt = null, te = 0, (dl & 6) !== 0) throw Error(o(331));
      var c = dl;
      if (dl |= 4, Hd(n.current), Md(
        n,
        n.current,
        i,
        e
      ), dl = c, Ku(0, !1), gt && typeof gt.onPostCommitFiberRoot == "function")
        try {
          gt.onPostCommitFiberRoot(ou, n);
        } catch {
        }
      return !0;
    } finally {
      F.p = u, G.T = a, Wd(l, t);
    }
  }
  function $d(l, t, e) {
    t = Dt(e, t), t = uf(l.stateNode, t, 2), l = Me(l, t, 2), l !== null && (du(l, 2), ee(l));
  }
  function yl(l, t, e) {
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
            l = Dt(e, l), e = Jr(2), a = Me(t, e, 2), a !== null && (kr(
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
  function Vf(l, t, e) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new F0();
      var u = /* @__PURE__ */ new Set();
      a.set(t, u);
    } else
      u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
    u.has(e) || (Uf = !0, u.add(e), l = ah.bind(null, l, t, e), t.then(l, l));
  }
  function ah(l, t, e) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & e, l.warmLanes &= ~e, Tl === l && (nl & e) === e && ((Dl === 4 || Dl === 3 && (nl & 62914560) === nl && 300 > yt() - hi) && (dl & 2) === 0 ? Ia(l, 0) : vi |= e, Ja === nl && (Ja = 0)), ee(l);
  }
  function Id(l, t) {
    t === 0 && (t = qs()), l = la(l, t), l !== null && (du(l, t), ee(l));
  }
  function uh(l) {
    var t = l.memoizedState, e = 0;
    t !== null && (e = t.retryLane), Id(l, e);
  }
  function nh(l, t) {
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
    a !== null && a.delete(t), Id(l, e);
  }
  function ih(l, t) {
    return wi(l, t);
  }
  var lu = null, tu = null, Lf = !1, Ei = !1, wf = !1, Ze = 0;
  function ee(l) {
    l !== tu && l.next === null && (tu === null ? lu = tu = l : tu = tu.next = l), Ei = !0, Lf || (Lf = !0, fh());
  }
  function Ku(l, t) {
    if (!wf && Ei) {
      wf = !0;
      do
        for (var e = !1, a = lu; a !== null; ) {
          if (l !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var i = a.suspendedLanes, c = a.pingedLanes;
              n = (1 << 31 - bt(42 | l) + 1) - 1, n &= u & ~(i & ~c), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, em(a, n));
          } else
            n = nl, n = vn(
              a,
              a === Tl ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || ru(a, n) || (e = !0, em(a, n));
          a = a.next;
        }
      while (e);
      wf = !1;
    }
  }
  function ch() {
    Pd();
  }
  function Pd() {
    Ei = Lf = !1;
    var l = 0;
    Ze !== 0 && Sh() && (l = Ze);
    for (var t = yt(), e = null, a = lu; a !== null; ) {
      var u = a.next, n = lm(a, t);
      n === 0 ? (a.next = null, e === null ? lu = u : e.next = u, u === null && (tu = e)) : (e = a, (l !== 0 || (n & 3) !== 0) && (Ei = !0)), a = u;
    }
    Ol !== 0 && Ol !== 5 || Ku(l), Ze !== 0 && (Ze = 0);
  }
  function lm(l, t) {
    for (var e = l.suspendedLanes, a = l.pingedLanes, u = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - bt(n), c = 1 << i, s = u[i];
      s === -1 ? ((c & e) === 0 || (c & a) !== 0) && (u[i] = Nv(c, t)) : s <= t && (l.expiredLanes |= c), n &= ~c;
    }
    if (t = Tl, e = nl, e = vn(
      l,
      l === t ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, e === 0 || l === t && (hl === 2 || hl === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && Ki(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((e & 3) === 0 || ru(l, e)) {
      if (t = e & -e, t === l.callbackPriority) return t;
      switch (a !== null && Ki(a), Fi(e)) {
        case 2:
        case 8:
          e = Us;
          break;
        case 32:
          e = on;
          break;
        case 268435456:
          e = Rs;
          break;
        default:
          e = on;
      }
      return a = tm.bind(null, l), e = wi(e, a), l.callbackPriority = t, l.callbackNode = e, t;
    }
    return a !== null && a !== null && Ki(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function tm(l, t) {
    if (Ol !== 0 && Ol !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var e = l.callbackNode;
    if (zi() && l.callbackNode !== e)
      return null;
    var a = nl;
    return a = vn(
      l,
      l === Tl ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (Xd(l, a, t), lm(l, yt()), l.callbackNode != null && l.callbackNode === e ? tm.bind(null, l) : null);
  }
  function em(l, t) {
    if (zi()) return null;
    Xd(l, t, !0);
  }
  function fh() {
    ph(function() {
      (dl & 6) !== 0 ? wi(
        Ms,
        ch
      ) : Pd();
    });
  }
  function Kf() {
    if (Ze === 0) {
      var l = ia;
      l === 0 && (l = rn, rn <<= 1, (rn & 261888) === 0 && (rn = 256)), Ze = l;
    }
    return Ze;
  }
  function am(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : Sn(l);
  }
  function sh(l, t, e, a, u) {
    if (t === "submit" && e && e.stateNode === u) {
      var n = am(
        (u[ft] || null).action
      ), i = a.submitter;
      i && (t = (t = i[ft] || null) ? am(t.formAction) : i.getAttribute("formAction"), t !== null && (n = t, i = null));
      var c = new En(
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
                  var s = new FormData(u, i);
                  Pc(
                    e,
                    {
                      pending: !0,
                      data: s,
                      method: u.method,
                      action: n
                    },
                    null,
                    s
                  );
                }
              } else
                typeof n == "function" && (c.preventDefault(), s = new FormData(u, i), Pc(
                  e,
                  {
                    pending: !0,
                    data: s,
                    method: u.method,
                    action: n
                  },
                  n,
                  s
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var Jf = 0; Jf < gc.length; Jf++) {
    var kf = gc[Jf], oh = kf.toLowerCase(), rh = kf[0].toUpperCase() + kf.slice(1);
    Bt(
      oh,
      "on" + rh
    );
  }
  Bt(jo, "onAnimationEnd"), Bt(Co, "onAnimationIteration"), Bt(Do, "onAnimationStart"), Bt("dblclick", "onDoubleClick"), Bt("focusin", "onFocus"), Bt("focusout", "onBlur"), Bt(T0, "onTransitionRun"), Bt(p0, "onTransitionStart"), Bt(z0, "onTransitionCancel"), Bt(Mo, "onTransitionEnd"), Ea("onMouseEnter", ["mouseout", "mouseover"]), Ea("onMouseLeave", ["mouseout", "mouseover"]), Ea("onPointerEnter", ["pointerout", "pointerover"]), Ea("onPointerLeave", ["pointerout", "pointerover"]), $e(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), $e(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), $e("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), $e(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), $e(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), $e(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Ju = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), dh = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ju)
  );
  function um(l, t) {
    t = (t & 4) !== 0;
    for (var e = 0; e < l.length; e++) {
      var a = l[e], u = a.event;
      a = a.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var i = a.length - 1; 0 <= i; i--) {
            var c = a[i], s = c.instance, y = c.currentTarget;
            if (c = c.listener, s !== n && u.isPropagationStopped())
              break l;
            n = c, u.currentTarget = y;
            try {
              n(u);
            } catch (S) {
              xn(S);
            }
            u.currentTarget = null, n = s;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (c = a[i], s = c.instance, y = c.currentTarget, c = c.listener, s !== n && u.isPropagationStopped())
              break l;
            n = c, u.currentTarget = y;
            try {
              n(u);
            } catch (S) {
              xn(S);
            }
            u.currentTarget = null, n = s;
          }
      }
    }
  }
  function ul(l, t) {
    var e = t[Zs];
    e === void 0 && (e = t[Zs] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    e.has(a) || (nm(t, l, 2, !1), e.add(a));
  }
  function Ff(l, t, e) {
    var a = 0;
    t && (a |= 4), nm(
      e,
      l,
      a,
      t
    );
  }
  var _i = "_reactListening" + Math.random().toString(36).slice(2);
  function Wf(l) {
    if (!l[_i]) {
      l[_i] = !0, ws.forEach(function(e) {
        e !== "selectionchange" && (dh.has(e) || Ff(e, !1, l), Ff(e, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[_i] || (t[_i] = !0, Ff("selectionchange", !1, t));
    }
  }
  function nm(l, t, e, a) {
    switch (km(t)) {
      case 2:
        var u = uy;
        break;
      case 8:
        u = ny;
        break;
      default:
        u = ys;
    }
    e = u.bind(
      null,
      t,
      e,
      l
    ), u = void 0, !ac || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), a ? u !== void 0 ? l.addEventListener(t, e, {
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
              var s = i.tag;
              if ((s === 3 || s === 4) && i.stateNode.containerInfo === u)
                return;
              i = i.return;
            }
          for (; c !== null; ) {
            if (i = We(c), i === null) return;
            if (s = i.tag, s === 5 || s === 6 || s === 26 || s === 27) {
              a = n = i;
              continue l;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    uo(function() {
      var y = n, S = tc(e), z = [];
      l: {
        var v = Uo.get(l);
        if (v !== void 0) {
          var b = En, C = l;
          switch (l) {
            case "keypress":
              if (pn(e) === 0) break l;
            case "keydown":
            case "keyup":
              b = Wv;
              break;
            case "focusin":
              C = "focus", b = cc;
              break;
            case "focusout":
              C = "blur", b = cc;
              break;
            case "beforeblur":
            case "afterblur":
              b = cc;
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
              b = co;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              b = Bv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              b = t0;
              break;
            case jo:
            case Co:
            case Do:
              b = Qv;
              break;
            case Mo:
              b = a0;
              break;
            case "scroll":
            case "scrollend":
              b = qv;
              break;
            case "wheel":
              b = n0;
              break;
            case "copy":
            case "cut":
            case "paste":
              b = Vv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              b = so;
              break;
            case "submit":
              b = Pv;
              break;
            case "toggle":
            case "beforetoggle":
              b = c0;
          }
          var H = (t & 4) !== 0, ll = !H && (l === "scroll" || l === "scrollend"), h = H ? v !== null ? v + "Capture" : null : v;
          H = [];
          for (var d = y, g; d !== null; ) {
            var p = d;
            if (g = p.stateNode, p = p.tag, p !== 5 && p !== 26 && p !== 27 || g === null || h === null || (p = hu(d, h), p != null && H.push(
              ku(d, p, g)
            )), ll) break;
            d = d.return;
          }
          0 < H.length && (v = new b(
            v,
            C,
            null,
            e,
            S
          ), z.push({ event: v, listeners: H }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (b = l === "mouseover" || l === "pointerover", v = l === "mouseout" || l === "pointerout", b && e !== lc && (C = e.relatedTarget || e.fromElement) && (We(C) || C[Ta]))
            break l;
          (v || b) && (C = S.window === S ? S : (b = S.ownerDocument) ? b.defaultView || b.parentWindow : window, v ? (b = e.relatedTarget || e.toElement, v = y, b = b ? We(b) : null, b !== null && (ll = q(b), H = b.tag, b !== ll || H !== 5 && H !== 27 && H !== 6) && (b = null)) : (v = null, b = y), v !== b && (H = co, p = "onMouseLeave", h = "onMouseEnter", d = "mouse", (l === "pointerout" || l === "pointerover") && (H = so, p = "onPointerLeave", h = "onPointerEnter", d = "pointer"), ll = v == null ? C : vu(v), g = b == null ? C : vu(b), C = new H(
            p,
            d + "leave",
            v,
            e,
            S
          ), C.target = ll, C.relatedTarget = g, p = null, We(S) === y && (H = new H(
            h,
            d + "enter",
            b,
            e,
            S
          ), H.target = g, H.relatedTarget = ll, p = H), ll = p, H = v && b ? Ml(
            v,
            b,
            mh
          ) : null, v !== null && im(
            z,
            C,
            v,
            H,
            !1
          ), b !== null && ll !== null && im(
            z,
            ll,
            b,
            H,
            !0
          )));
        }
        l: {
          if (v = y ? vu(y) : window, b = v.nodeName && v.nodeName.toLowerCase(), b === "select" || b === "input" && v.type === "file")
            var U = bo;
          else if (yo(v))
            if (So)
              U = g0;
            else {
              U = h0;
              var il = v0;
            }
          else
            b = v.nodeName, !b || b.toLowerCase() !== "input" || v.type !== "checkbox" && v.type !== "radio" ? y && Pi(y.elementType) && (U = bo) : U = y0;
          if (U && (U = U(l, y))) {
            go(
              z,
              U,
              e,
              S
            );
            break l;
          }
          il && il(l, v, y);
        }
        switch (il = y ? vu(y) : window, l) {
          case "focusin":
            (yo(il) || il.contentEditable === "true") && (ja = il, vc = y, Eu = null);
            break;
          case "focusout":
            Eu = vc = ja = null;
            break;
          case "mousedown":
            hc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            hc = !1, Oo(z, e, S);
            break;
          case "selectionchange":
            if (S0) break;
          case "keydown":
          case "keyup":
            Oo(z, e, S);
        }
        var Q;
        if (sc)
          l: {
            switch (l) {
              case "compositionstart":
                var J = "onCompositionStart";
                break l;
              case "compositionend":
                J = "onCompositionEnd";
                break l;
              case "compositionupdate":
                J = "onCompositionUpdate";
                break l;
            }
            J = void 0;
          }
        else
          Aa ? vo(l, e) && (J = "onCompositionEnd") : l === "keydown" && e.keyCode === 229 && (J = "onCompositionStart");
        J && (oo && e.locale !== "ko" && (Aa || J !== "onCompositionStart" ? J === "onCompositionEnd" && Aa && (Q = no()) : (Ee = S, uc = "value" in Ee ? Ee.value : Ee.textContent, Aa = !0)), il = Ni(y, J), 0 < il.length && (J = new fo(
          J,
          l,
          null,
          e,
          S
        ), z.push({ event: J, listeners: il }), Q ? J.data = Q : (Q = ho(e), Q !== null && (J.data = Q)))), (Q = s0 ? o0(l, e) : r0(l, e)) && (J = Ni(y, "onBeforeInput"), 0 < J.length && (il = new fo(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          S
        ), z.push({
          event: il,
          listeners: J
        }), il.data = Q)), sh(
          z,
          l,
          y,
          e,
          S
        );
      }
      um(z, t);
    });
  }
  function ku(l, t, e) {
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
        ku(l, u, n)
      ), u = hu(l, t), u != null && a.push(
        ku(l, u, n)
      )), l.tag === 3) return a;
      l = l.return;
    }
    return [];
  }
  function mh(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function im(l, t, e, a, u) {
    for (var n = t._reactName, i = []; e !== null && e !== a; ) {
      var c = e, s = c.alternate, y = c.stateNode;
      if (c = c.tag, s !== null && s === a) break;
      c !== 5 && c !== 26 && c !== 27 || y === null || (s = y, u ? (y = hu(e, n), y != null && i.unshift(
        ku(e, y, s)
      )) : u || (y = hu(e, n), y != null && i.push(
        ku(e, y, s)
      ))), e = e.return;
    }
    i.length !== 0 && l.push({ event: t, listeners: i });
  }
  var vh = /\r\n?/g, hh = /\u0000|\uFFFD/g;
  function cm(l) {
    return (typeof l == "string" ? l : "" + l).replace(vh, `
`).replace(hh, "");
  }
  function fm(l, t) {
    return t = cm(t), cm(l) === t;
  }
  function gl(l, t, e, a, u, n) {
    switch (e) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Na(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Na(l, "" + a);
        else return;
        break;
      case "className":
        bn(l, "class", a);
        break;
      case "tabIndex":
        bn(l, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        bn(l, e, a);
        break;
      case "style":
        eo(l, a, n);
        return;
      case "data":
        if (t !== "object") {
          bn(l, "data", a);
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
          typeof n == "function" && (e === "formAction" ? (t !== "input" && gl(l, t, "name", u.name, u, null), gl(
            l,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), gl(
            l,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), gl(
            l,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (gl(l, t, "encType", u.encType, u, null), gl(l, t, "method", u.method, u, null), gl(l, t, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = Sn(a), l.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (l.onclick = Kt);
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
        ul("beforetoggle", l), ul("toggle", l), gn(l, "popover", a);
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
        gn(l, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = Rv.get(e) || e, gn(l, e, a);
        else return;
    }
    ol = !0;
  }
  function If(l, t, e, a, u, n) {
    switch (e) {
      case "style":
        eo(l, a, n);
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
        if (typeof a == "string") Na(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Na(l, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && ul("scroll", l);
        return;
      case "onScrollEnd":
        a != null && ul("scrollend", l);
        return;
      case "onClick":
        a != null && (l.onclick = Kt);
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
            ol = !0, e in l ? l[e] = a : a === !0 ? l.setAttribute(e, "") : gn(l, e, a);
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
                  gl(l, t, n, i, e, null);
              }
          }
        u && gl(l, t, "srcSet", e.srcSet, e, null), a && gl(l, t, "src", e.src, e, null);
        return;
      case "input":
        ul("invalid", l);
        var c = n = i = u = null, s = null, y = null;
        for (a in e)
          if (e.hasOwnProperty(a)) {
            var S = e[a];
            if (S != null)
              switch (a) {
                case "name":
                  u = S;
                  break;
                case "type":
                  i = S;
                  break;
                case "checked":
                  s = S;
                  break;
                case "defaultChecked":
                  y = S;
                  break;
                case "value":
                  n = S;
                  break;
                case "defaultValue":
                  c = S;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (S != null)
                    throw Error(o(137, t));
                  break;
                default:
                  gl(l, t, a, S, e, null);
              }
          }
        Is(
          l,
          n,
          c,
          s,
          y,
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
                gl(l, t, u, c, e, null);
            }
        t = n, e = i, l.multiple = !!a, t != null ? _a(l, !!a, t, !1) : e != null && _a(l, !!a, e, !0);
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
                gl(l, t, i, c, e, null);
            }
        lo(l, a, u, n);
        return;
      case "option":
        for (s in e)
          e.hasOwnProperty(s) && (a = e[s], a != null) && (s === "selected" ? l.selected = a && typeof a != "function" && typeof a != "symbol" : gl(l, t, s, a, e, null));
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
        for (y in e)
          if (e.hasOwnProperty(y) && (a = e[y], a != null))
            switch (y) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                gl(l, t, y, a, e, null);
            }
        return;
      default:
        if (Pi(t)) {
          for (S in e)
            e.hasOwnProperty(S) && (a = e[S], a !== void 0 && If(
              l,
              t,
              S,
              a,
              e,
              void 0
            ));
          return;
        }
    }
    for (c in e)
      e.hasOwnProperty(c) && (a = e[c], a != null && gl(l, t, c, a, e, null));
  }
  var yh = {};
  function gh(l, t, e, a) {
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
        var u = null, n = null, i = null, c = null, s = null, y = null, S = null;
        for (b in e) {
          var z = e[b];
          if (e.hasOwnProperty(b) && z != null)
            switch (b) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                s = z;
              default:
                a.hasOwnProperty(b) || gl(l, t, b, null, a, z);
            }
        }
        for (var v in a) {
          var b = a[v];
          if (z = e[v], a.hasOwnProperty(v) && (b != null || z != null))
            switch (v) {
              case "type":
                b !== z && (ol = !0), n = b;
                break;
              case "name":
                b !== z && (ol = !0), u = b;
                break;
              case "checked":
                b !== z && (ol = !0), y = b;
                break;
              case "defaultChecked":
                b !== z && (ol = !0), S = b;
                break;
              case "value":
                b !== z && (ol = !0), i = b;
                break;
              case "defaultValue":
                b !== z && (ol = !0), c = b;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (b != null)
                  throw Error(o(137, t));
                break;
              default:
                b !== z && gl(
                  l,
                  t,
                  v,
                  b,
                  a,
                  z
                );
            }
        }
        $i(
          l,
          i,
          c,
          s,
          y,
          S,
          n,
          u
        );
        return;
      case "select":
        b = i = c = v = null;
        for (n in e)
          if (s = e[n], e.hasOwnProperty(n) && s != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                b = s;
              default:
                a.hasOwnProperty(n) || gl(
                  l,
                  t,
                  n,
                  null,
                  a,
                  s
                );
            }
        for (u in a)
          if (n = a[u], s = e[u], a.hasOwnProperty(u) && (n != null || s != null))
            switch (u) {
              case "value":
                n !== s && (ol = !0), v = n;
                break;
              case "defaultValue":
                n !== s && (ol = !0), c = n;
                break;
              case "multiple":
                n !== s && (ol = !0), i = n;
              default:
                n !== s && gl(
                  l,
                  t,
                  u,
                  n,
                  a,
                  s
                );
            }
        t = c, e = i, a = b, v != null ? _a(l, !!e, v, !1) : !!a != !!e && (t != null ? _a(l, !!e, t, !0) : _a(l, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        b = v = null;
        for (c in e)
          if (u = e[c], e.hasOwnProperty(c) && u != null && !a.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                gl(l, t, c, null, a, u);
            }
        for (i in a)
          if (u = a[i], n = e[i], a.hasOwnProperty(i) && (u != null || n != null))
            switch (i) {
              case "value":
                u !== n && (ol = !0), v = u;
                break;
              case "defaultValue":
                u !== n && (ol = !0), b = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(o(91));
                break;
              default:
                u !== n && gl(l, t, i, u, a, n);
            }
        Ps(l, v, b);
        return;
      case "option":
        for (var C in e)
          v = e[C], e.hasOwnProperty(C) && v != null && !a.hasOwnProperty(C) && (C === "selected" ? l.selected = !1 : gl(
            l,
            t,
            C,
            null,
            a,
            v
          ));
        for (s in a)
          v = a[s], b = e[s], a.hasOwnProperty(s) && v !== b && (v != null || b != null) && (s === "selected" ? (v !== b && (ol = !0), l.selected = v && typeof v != "function" && typeof v != "symbol") : gl(
            l,
            t,
            s,
            v,
            a,
            b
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
        for (var H in e)
          v = e[H], e.hasOwnProperty(H) && v != null && !a.hasOwnProperty(H) && gl(l, t, H, null, a, v);
        for (y in a)
          if (v = a[y], b = e[y], a.hasOwnProperty(y) && v !== b && (v != null || b != null))
            switch (y) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (v != null)
                  throw Error(o(137, t));
                break;
              default:
                gl(
                  l,
                  t,
                  y,
                  v,
                  a,
                  b
                );
            }
        return;
      default:
        if (Pi(t)) {
          for (var ll in e)
            v = e[ll], e.hasOwnProperty(ll) && v !== void 0 && !a.hasOwnProperty(ll) && If(
              l,
              t,
              ll,
              void 0,
              a,
              v
            );
          for (S in a)
            v = a[S], b = e[S], !a.hasOwnProperty(S) || v === b || v === void 0 && b === void 0 || If(
              l,
              t,
              S,
              v,
              a,
              b
            );
          return;
        }
    }
    for (var h in e)
      v = e[h], e.hasOwnProperty(h) && v != null && !a.hasOwnProperty(h) && gl(l, t, h, null, a, v);
    for (z in a)
      v = a[z], b = e[z], !a.hasOwnProperty(z) || v === b || v == null && b == null || gl(l, t, z, v, a, b);
  }
  function sm(l) {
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
  function bh() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
        var u = e[a], n = u.transferSize, i = u.initiatorType, c = u.duration;
        if (n && c && sm(i)) {
          for (i = 0, c = u.responseEnd, a += 1; a < e.length; a++) {
            var s = e[a], y = s.startTime;
            if (y > c) break;
            var S = s.transferSize, z = s.initiatorType;
            S && sm(z) && (s = s.responseEnd, i += S * (s < c ? 1 : (c - y) / (s - y)));
          }
          if (--a, t += 8 * (n + i) / (u.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var Pf = null, ls = null;
  function Fu(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function om(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function rm(l, t) {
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
  function dm(l, t, e, a) {
    return e = Fu(
      e
    ).createElement(l), e[kl] = a, e[ft] = t, Pl(e, l, t), Vl(e), e;
  }
  function ts(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var es = null;
  function Sh() {
    var l = window.event;
    return l && l.type === "popstate" ? l === es ? !1 : (es = l, !0) : (es = null, !1);
  }
  var as = typeof setTimeout == "function" ? setTimeout : void 0, Th = typeof clearTimeout == "function" ? clearTimeout : void 0, mm = typeof Promise == "function" ? Promise : void 0, vm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : as, ph = typeof queueMicrotask == "function" ? queueMicrotask : typeof mm < "u" ? function(l) {
    return mm.resolve(null).then(l).catch(zh);
  } : as;
  function zh(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Ve(l) {
    return l === "head";
  }
  function hm(l, t) {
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
          rs(
            l.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = l.ownerDocument.head, rs(e);
          for (var n = e.firstChild; n; ) {
            var i = n.nextSibling, c = n.nodeName;
            n[mu] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = i;
          }
        } else
          e === "body" && rs(l.ownerDocument.body);
      e = u;
    } while (e);
    fu(t);
  }
  function ym(l, t) {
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
  function gm(l, t, e) {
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
  function bm(l, t) {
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
  function us(l) {
    var t = l.getBoundingClientRect(), e = getComputedStyle(l);
    return Eh(t, e, l);
  }
  function _h(l) {
    return l.documentElement.clientHeight;
  }
  function Nh(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function xh(l, t, e, a, u, n, i, c, s) {
    var y = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var S = y.startViewTransition({
        update: function() {
          var v = y.defaultView, b = v.navigation && v.navigation.transition, C = y.fonts.status;
          a();
          var H = [];
          if (C === "loaded" && (_h(y), y.fonts.status === "loading" && H.push(y.fonts.ready)), C = H.length, l !== null)
            for (var ll = l.suspenseyImages, h = 0, d = 0; d < ll.length; d++) {
              var g = ll[d];
              if (!g.complete) {
                var p = g.getBoundingClientRect();
                if (0 < p.bottom && 0 < p.right && p.top < v.innerHeight && p.left < v.innerWidth) {
                  if (h += Gm(g), h > Ai) {
                    H.length = C;
                    break;
                  }
                  g = new Promise(
                    Nh.bind(g)
                  ), H.push(g);
                }
              }
            }
          if (0 < H.length)
            return v = Promise.race([
              Promise.all(H),
              new Promise(function(U) {
                return setTimeout(U, 500);
              })
            ]).then(u, u), (b ? Promise.allSettled([b.finished, v]) : v).then(n, n);
          if (u(), b)
            return b.finished.then(
              n,
              n
            );
          n();
        },
        types: e
      });
      y.__reactViewTransition = S;
      var z = [];
      return S.ready.then(
        function() {
          for (var v = y.documentElement.getAnimations({
            subtree: !0
          }), b = 0; b < v.length; b++) {
            var C = v[b], H = C.effect, ll = H.pseudoElement;
            if (ll != null && ll.startsWith("::view-transition")) {
              z.push(C), C = H.getKeyframes();
              for (var h = ll = void 0, d = !0, g = 0; g < C.length; g++) {
                var p = C[g], U = p.width;
                if (ll === void 0) ll = U;
                else if (ll !== U) {
                  d = !1;
                  break;
                }
                if (U = p.height, h === void 0) h = U;
                else if (h !== U) {
                  d = !1;
                  break;
                }
                delete p.width, delete p.height, p.transform === "none" && delete p.transform;
              }
              d && ll !== void 0 && h !== void 0 && (H.setKeyframes(C), d = getComputedStyle(
                H.target,
                H.pseudoElement
              ), d.width !== ll || d.height !== h) && (d = C[0], d.width = ll, d.height = h, d = C[C.length - 1], d.width = ll, d.height = h, H.setKeyframes(C));
            }
          }
          i();
        },
        function(v) {
          y.__reactViewTransition === S && (y.__reactViewTransition = null);
          try {
            typeof v == "object" && v !== null && v.name === "InvalidStateError" && (v.message === "View transition was skipped because document visibility state is hidden." || v.message === "Skipping view transition because document visibility state has become hidden." || v.message === "Skipping view transition because viewport size changed." || v.message === "Transition was aborted because of invalid state") && (v = null), v !== null && s(v);
          } finally {
            a(), u(), i();
          }
        }
      ), S.finished.finally(function() {
        for (var v = 0; v < z.length; v++)
          z[v].cancel();
        y.__reactViewTransition === S && (y.__reactViewTransition = null), c();
      }), S;
    } catch {
      return a(), u(), i(), null;
    }
  }
  function ga(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  ga.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : $({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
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
  function xt(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  xt.prototype.addEventListener = function(l, t, e) {
    var a = null, u = null;
    if (!(e != null && typeof e != "boolean" && (a = e.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (pm(n, l, t, e) === -1) {
        var i = this, c = t;
        e != null && typeof e != "boolean" && e.once === !0 && (c = function(s) {
          i.removeEventListener(
            l,
            t,
            e
          ), typeof t == "function" ? t.call(this, s) : t.handleEvent(s);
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
    return X(l).addEventListener(
      t,
      e,
      a
    ), !1;
  }
  xt.prototype.removeEventListener = function(l, t, e) {
    var a = this._eventListeners;
    if (a !== null && (t = pm(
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
    return X(l).removeEventListener(
      t,
      e,
      a
    ), !1;
  }
  function eu(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function Tm(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function pm(l, t, e, a) {
    if (l.length === 0) return -1;
    a = Tm(a);
    for (var u = 0; u < l.length; u++) {
      var n = l[u];
      if (n.type === t && n.listener === e && Tm(n.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  xt.prototype.dispatchEvent = function(l) {
    var t = A(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = X(t);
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
  }, xt.prototype.focus = function(l) {
    T(
      this._fragmentFiber.child,
      !0,
      zm,
      l,
      void 0,
      void 0
    );
  };
  function zm(l, t) {
    return l.tag === 6 ? !1 : (l = X(l), Xh(l, t));
  }
  xt.prototype.focusLast = function(l) {
    var t = [];
    T(
      this._fragmentFiber.child,
      !0,
      ns,
      t,
      void 0,
      void 0
    );
    for (var e = t.length - 1; 0 <= e && !zm(t[e], l); e--) ;
  };
  function ns(l, t) {
    return t.push(l), !1;
  }
  xt.prototype.blur = function() {
    var l = A(
      this._fragmentFiber
    );
    l !== null && (l = X(l), l = Fu(l).activeElement, l !== null && T(
      this._fragmentFiber.child,
      !1,
      jh,
      l,
      void 0,
      void 0
    ));
  };
  function jh(l, t) {
    return l.tag === 6 ? !1 : (l = X(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  xt.prototype.observeUsing = function(l) {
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
    return l.tag === 6 || (l = X(l), t.observe(l)), !1;
  }
  xt.prototype.unobserveUsing = function(l) {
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
    return l.tag === 6 || (l = X(l), t.unobserve(l)), !1;
  }
  var Vt = [], is = !1;
  function Mh(l, t, e) {
    Vt.push({
      fragmentInstance: l,
      observer: t,
      instance: e
    }), is || (is = !0, Qh(function() {
      is = !1;
      var a = Vt;
      Vt = [];
      for (var u = 0; u < a.length; u++) {
        var n = a[u];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  xt.prototype.getClientRects = function() {
    var l = [];
    return T(
      this._fragmentFiber.child,
      !1,
      Uh,
      l,
      void 0,
      void 0
    ), l;
  };
  function Uh(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var e = l.ownerDocument.createRange();
      e.selectNodeContents(l), t.push.apply(t, e.getClientRects());
    } else
      l = X(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  xt.prototype.getRootNode = function(l) {
    var t = A(
      this._fragmentFiber
    );
    return t === null ? this : X(t).getRootNode(l);
  }, xt.prototype.compareDocumentPosition = function(l) {
    var t = A(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    T(
      this._fragmentFiber.child,
      !1,
      ns,
      e,
      void 0,
      void 0
    );
    var a = X(t);
    if (e.length === 0) {
      if (e = a, Y(this._fragmentFiber)) {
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
      return e === l ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = ml(t)[1], e === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (l = X(e).compareDocumentPosition(
        l
      ), u = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = X(e[0]), u = X(e[e.length - 1]);
    var n = Y(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = t.compareDocumentPosition(l), c = u.compareDocumentPosition(l), s = i & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return c = a && n && i & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && u === l || s || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && u === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Rh(
      t,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Rh(l, t, e, a, u) {
    var n = We(u);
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
        for (n = t, t = A(t); n !== null; ) {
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
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === e) && (t = Ml(
      e,
      n,
      Rl
    ), t === null ? t = !1 : (T(
      t,
      !0,
      vt,
      n,
      e
    ), n = Al, Al = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = Ml(
      a,
      n,
      Rl
    ), t === null ? t = !1 : (T(
      t,
      !0,
      jl,
      n,
      a
    ), n = Al, bl = Al = null, t = n !== null)), t) : !1;
  }
  function Em(l, t) {
    var e = l.ownerDocument.createRange();
    e.selectNodeContents(l), l = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  xt.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(o(566));
    var t = [];
    T(
      this._fragmentFiber.child,
      !1,
      ns,
      t,
      void 0,
      void 0
    );
    var e = l !== !1;
    if (t.length === 0) {
      var a = ml(
        this._fragmentFiber
      );
      if (a = e ? a[1] || a[0] || A(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = X(a), Em(l, e);
        return;
      }
      if (a = X(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          e = "host" in a ? a.host : null, e !== null && e.scrollIntoView(l);
          return;
        }
        a.scrollIntoView(l);
      }
    }
    for (a = e ? t.length - 1 : 0; a !== (e ? -1 : t.length); ) {
      var u = t[a];
      u.tag === 6 ? (u = X(u), Em(u, e)) : X(u).scrollIntoView(l), a += e ? -1 : 1;
    }
  };
  function Hh(l, t) {
    return l = X(l), _m(l, t), !1;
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
        var s = Vt[c];
        (s.fragmentInstance !== t || s.observer !== n || s.instance !== l) && (Vt[i++] = s);
      }
      Vt.length = i, n.observe(l);
    }), _m(l, t));
  }
  function qh(l, t) {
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
  function cs(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var e = t;
      switch (t = t.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          cs(e), yn(e);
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
  function Yh(l, t, e, a) {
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
  function Bh(l, t, e) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !e || (l = qt(l.nextSibling), l === null)) return null;
    return l;
  }
  function xm(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = qt(l.nextSibling), l === null)) return null;
    return l;
  }
  function fs(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function ss(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function Gh(l, t) {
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
  var os = null;
  function Om(l) {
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
  function Am(l) {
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
  function Xh(l, t) {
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
  function Qh(l) {
    vm(function() {
      vm(function(t) {
        return l(t);
      });
    });
  }
  function jm(l, t, e) {
    switch (t = Fu(e), l) {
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
  function Cm(l, t, e) {
    for (var a in e) {
      var u = e[a];
      e.hasOwnProperty(a) && u != null && gl(l, t, a, null, yh, u);
    }
    e.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Kt && (l.onclick = null), yn(l);
  }
  function rs(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    yn(l);
  }
  var Yt = /* @__PURE__ */ new Map(), Dm = /* @__PURE__ */ new Set();
  function Wu(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var Se = F.d;
  F.d = {
    f: Zh,
    r: Vh,
    D: Lh,
    C: wh,
    L: Kh,
    m: Jh,
    X: Fh,
    S: kh,
    M: Wh
  };
  function Zh() {
    var l = Se.f(), t = Si();
    return l || t;
  }
  function Vh(l) {
    var t = pa(l);
    t !== null && t.tag === 5 && t.type === "form" ? Ur(t) : Se.r(l);
  }
  var au = typeof document > "u" ? null : document;
  function Mm(l, t, e) {
    var a = au;
    if (a && typeof t == "string" && t) {
      var u = jt(t);
      u = 'link[rel="' + l + '"][href="' + u + '"]', typeof e == "string" && (u += '[crossorigin="' + e + '"]'), Dm.has(u) || (Dm.add(u), l = { rel: l, crossOrigin: e, href: t }, a.querySelector(u) === null && (t = a.createElement("link"), Pl(t, "link", l), Vl(t), a.head.appendChild(t)));
    }
  }
  function Lh(l) {
    Se.D(l), Mm("dns-prefetch", l, null);
  }
  function wh(l, t) {
    Se.C(l, t), Mm("preconnect", l, t);
  }
  function Kh(l, t, e) {
    Se.L(l, t, e);
    var a = au;
    if (a && l && t) {
      var u = 'link[rel="preload"][as="' + jt(t) + '"]';
      t === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + jt(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (u += '[imagesizes="' + jt(
        e.imageSizes
      ) + '"]')) : u += '[href="' + jt(l) + '"]';
      var n = u;
      switch (t) {
        case "style":
          n = uu(l);
          break;
        case "script":
          n = nu(l);
      }
      if (!(Yt.has(n) || (l = $(
        {
          rel: "preload",
          href: t === "image" && e && e.imageSrcSet ? void 0 : l,
          as: t
        },
        e
      ), Yt.set(n, l), a.querySelector(u) !== null || t === "style" && a.querySelector($u(n)) || t === "script" && a.querySelector(Iu(n))))) {
        var i = a.createElement("link");
        Pl(i, "link", l), t === "style" && (i[hn] = !0, i.onload = i.onerror = function() {
          Ls(i);
        }), Vl(i), a.head.appendChild(i);
      }
    }
  }
  function Jh(l, t) {
    Se.m(l, t);
    var e = au;
    if (e && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + jt(a) + '"][href="' + jt(l) + '"]', n = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = nu(l);
      }
      if (!Yt.has(n) && (l = $({ rel: "modulepreload", href: l }, t), Yt.set(n, l), e.querySelector(u) === null)) {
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
  function kh(l, t, e) {
    Se.S(l, t, e);
    var a = au;
    if (a && l) {
      var u = za(a).hoistableStyles, n = uu(l);
      t = t || "default";
      var i = u.get(n);
      if (!i) {
        var c = { loading: 0, preload: null };
        if (i = a.querySelector(
          $u(n)
        ))
          c.loading = 5;
        else {
          l = $(
            { rel: "stylesheet", href: l, "data-precedence": t },
            e
          ), (e = Yt.get(n)) && ds(l, e);
          var s = i = a.createElement("link");
          Vl(s), Pl(s, "link", l), s._p = new Promise(function(y, S) {
            s.onload = y, s.onerror = S;
          }), s.addEventListener("load", function() {
            c.loading |= 1;
          }), s.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, xi(i, t, a);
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
  function Fh(l, t) {
    Se.X(l, t);
    var e = au;
    if (e && l) {
      var a = za(e).hoistableScripts, u = nu(l), n = a.get(u);
      n || (n = e.querySelector(Iu(u)), n || (l = $({ src: l, async: !0 }, t), (t = Yt.get(u)) && ms(l, t), n = e.createElement("script"), Vl(n), Pl(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Wh(l, t) {
    Se.M(l, t);
    var e = au;
    if (e && l) {
      var a = za(e).hoistableScripts, u = nu(l), n = a.get(u);
      n || (n = e.querySelector(Iu(u)), n || (l = $({ src: l, async: !0, type: "module" }, t), (t = Yt.get(u)) && ms(l, t), n = e.createElement("script"), Vl(n), Pl(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Um(l, t, e, a) {
    var u = (u = Te.current) ? Wu(u) : null;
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
            $u(l)
          )) ? n._p || (i.instance = n, i.state.loading = 5) : (n = Yt.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, Yt.set(l, n)), $h(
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
    return 'href="' + jt(l) + '"';
  }
  function $u(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function Rm(l) {
    return $({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function $h(l, t, e, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[hn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[hn] = !0, t.onload = t.onerror = Ls.bind(null, t), Pl(t, "link", e), Vl(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function nu(l) {
    return '[src="' + jt(l) + '"]';
  }
  function Iu(l) {
    return "script[async]" + l;
  }
  function Hm(l, t, e) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + jt(e.href) + '"]'
          );
          if (a)
            return t.instance = a, Vl(a), a;
          var u = $({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), Vl(a), Pl(a, "style", u), xi(a, e.precedence, l), t.instance = a;
        case "stylesheet":
          u = uu(e.href);
          var n = l.querySelector(
            $u(u)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Vl(n), n;
          a = Rm(e), (u = Yt.get(u)) && ds(a, u), n = (l.ownerDocument || l).createElement("link"), Vl(n);
          var i = n;
          return i._p = new Promise(function(c, s) {
            i.onload = c, i.onerror = s;
          }), Pl(n, "link", a), t.state.loading |= 4, xi(n, e.precedence, l), t.instance = n;
        case "script":
          return n = nu(e.src), (u = l.querySelector(
            Iu(n)
          )) ? (t.instance = u, Vl(u), u) : (a = e, (u = Yt.get(n)) && (a = $({}, e), ms(a, u)), l = l.ownerDocument || l, u = l.createElement("script"), Vl(u), Pl(u, "link", a), l.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, xi(a, e.precedence, l));
    return t.instance;
  }
  function xi(l, t, e) {
    for (var a = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, n = u, i = 0; i < a.length; i++) {
      var c = a[i];
      if (c.dataset.precedence === t) n = c;
      else if (n !== u) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = e.nodeType === 9 ? e.head : e, t.insertBefore(l, t.firstChild));
  }
  function ds(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function ms(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Oi = null;
  function qm(l, t, e) {
    if (Oi === null) {
      var a = /* @__PURE__ */ new Map(), u = Oi = /* @__PURE__ */ new Map();
      u.set(e, a);
    } else
      u = Oi, a = u.get(e), a || (a = /* @__PURE__ */ new Map(), u.set(e, a));
    if (a.has(l)) return a;
    for (a.set(l, null), e = e.getElementsByTagName(l), u = 0; u < e.length; u++) {
      var n = e[u];
      if (!(n[mu] || n[kl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = n.getAttribute(t) || "";
        i = l + i;
        var c = a.get(i);
        c ? c.push(n) : a.set(i, [n]);
      }
    }
    return a;
  }
  function vs(l, t, e) {
    l = l.ownerDocument || l, l.head.insertBefore(
      e,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function Ih(l, t, e) {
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
  function Ym(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Bm(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function Gm(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Xm(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += Gm(t), l.suspenseyImages.push(t)), l = ty.bind(l), t.decode().then(l, l));
  }
  function Ph(l, t, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var u = uu(a.href), n = t.querySelector(
          $u(u)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = Pu.bind(l), t.then(l, l)), e.state.loading |= 4, e.instance = n, Vl(n);
          return;
        }
        n = t.ownerDocument || t, a = Rm(a), (u = Yt.get(u)) && ds(a, u), n = n.createElement("link"), Vl(n);
        var i = n;
        i._p = new Promise(function(c, s) {
          i.onload = c, i.onerror = s;
        }), Pl(n, "link", a), e.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(e, t), (t = e.state.preload) && (e.state.loading & 3) === 0 && (l.count++, e = Pu.bind(l), t.addEventListener("load", e), t.addEventListener("error", e));
    }
  }
  var Ai = 0;
  function ly(l, t) {
    return l.stylesheets && l.count === 0 && Ci(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (l.stylesheets && Ci(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Ai === 0 && (Ai = 62500 * bh());
      var u = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Ci(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > Ai ? 50 : 800) + t
      );
      return l.unsuspend = e, function() {
        l.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function Qm(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Ci(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function Pu() {
    this.count--, Qm(this);
  }
  function ty() {
    this.imgCount--, Qm(this);
  }
  var ji = null;
  function Ci(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, ji = /* @__PURE__ */ new Map(), t.forEach(ey, l), ji = null, Pu.call(l));
  }
  function ey(l, t) {
    if (!(t.state.loading & 4)) {
      var e = ji.get(l);
      if (e) var a = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), ji.set(l, e);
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
  function ay(l, t, e, a, u, n, i, c, s) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ji(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ji(0), this.hiddenUpdates = Ji(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = s, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Zm(l, t, e, a, u, n, i, c, s, y, S, z) {
    return l = new ay(
      l,
      t,
      e,
      i,
      s,
      y,
      S,
      z,
      c
    ), t = 1, n === !0 && (t |= 24), n = st(3, null, null, t), l.current = n, n.stateNode = l, t = Ac(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: t
    }, Mc(n), l;
  }
  function Vm(l) {
    return l ? (l = Ma, l) : Ma;
  }
  function Lm(l, t, e, a, u, n) {
    u = Vm(u), a.context === null ? a.context = u : a.pendingContext = u, a = De(t), a.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (a.callback = n), e = Me(l, a, t), e !== null && (mt(e, l, t), Cu(e, l, t));
  }
  function wm(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var e = l.retryLane;
      l.retryLane = e !== 0 && e < t ? e : t;
    }
  }
  function hs(l, t) {
    wm(l, t), (l = l.alternate) && wm(l, t);
  }
  function Km(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = la(l, 67108864);
      t !== null && mt(t, l, 67108864), hs(l, 67108864);
    }
  }
  function Jm(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = Nt();
      t = ki(t);
      var e = la(l, t);
      e !== null && mt(e, l, t), hs(l, t);
    }
  }
  var cu = !0;
  function uy(l, t, e, a) {
    var u = G.T;
    G.T = null;
    var n = F.p;
    try {
      F.p = 2, ys(l, t, e, a);
    } finally {
      F.p = n, G.T = u;
    }
  }
  function ny(l, t, e, a) {
    var u = G.T;
    G.T = null;
    var n = F.p;
    try {
      F.p = 8, ys(l, t, e, a);
    } finally {
      F.p = n, G.T = u;
    }
  }
  function ys(l, t, e, a) {
    if (cu) {
      var u = gs(a);
      if (u === null)
        $f(
          l,
          t,
          a,
          Di,
          e
        ), Fm(l, a);
      else if (cy(
        u,
        l,
        t,
        e,
        a
      ))
        a.stopPropagation();
      else if (Fm(l, a), t & 4 && -1 < iy.indexOf(l)) {
        for (; u !== null; ) {
          var n = pa(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var i = Fe(n.pendingLanes);
                  if (i !== 0) {
                    var c = n;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                      var s = 1 << 31 - bt(i);
                      c.entanglements[1] |= s, i &= ~s;
                    }
                    ee(n), (dl & 6) === 0 && (yi = yt() + 500, Ku(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = la(n, 2), c !== null && mt(c, n, 2), Si(), hs(n, 2);
            }
          if (n = gs(a), n === null && $f(
            l,
            t,
            a,
            Di,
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
  function gs(l) {
    return l = tc(l), bs(l);
  }
  var Di = null;
  function bs(l) {
    if (Di = null, l = We(l), l !== null) {
      var t = q(l);
      if (t === null) l = null;
      else {
        var e = t.tag;
        if (e === 13) {
          if (l = B(t), l !== null) return l;
          l = null;
        } else if (e === 31) {
          if (l = R(t), l !== null) return l;
          l = null;
        } else if (e === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return Di = l, null;
  }
  function km(l) {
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
        switch (bv()) {
          case Ms:
            return 2;
          case Us:
            return 8;
          case on:
          case Sv:
            return 32;
          case Rs:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Ss = !1, Le = null, we = null, Ke = null, ln = /* @__PURE__ */ new Map(), tn = /* @__PURE__ */ new Map(), Je = [], iy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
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
        we = null;
        break;
      case "mouseover":
      case "mouseout":
        Ke = null;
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
    }, t !== null && (t = pa(t), t !== null && Km(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), l);
  }
  function cy(l, t, e, a, u) {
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
        return we = en(
          we,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "mouseover":
        return Ke = en(
          Ke,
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
    var t = We(l.target);
    if (t !== null) {
      var e = q(t);
      if (e !== null) {
        if (t = e.tag, t === 13) {
          if (t = B(e), t !== null) {
            l.blockedOn = t, Qs(l.priority, function() {
              Jm(e);
            });
            return;
          }
        } else if (t === 31) {
          if (t = R(e), t !== null) {
            l.blockedOn = t, Qs(l.priority, function() {
              Jm(e);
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
  function Mi(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var e = gs(l.nativeEvent);
      if (e === null) {
        e = l.nativeEvent;
        var a = new e.constructor(
          e.type,
          e
        );
        lc = a, e.target.dispatchEvent(a), lc = null;
      } else
        return t = pa(e), t !== null && Km(t), l.blockedOn = e, !1;
      t.shift();
    }
    return !0;
  }
  function $m(l, t, e) {
    Mi(l) && e.delete(t);
  }
  function fy() {
    Ss = !1, Le !== null && Mi(Le) && (Le = null), we !== null && Mi(we) && (we = null), Ke !== null && Mi(Ke) && (Ke = null), ln.forEach($m), tn.forEach($m);
  }
  function Ui(l, t) {
    l.blockedOn === t && (l.blockedOn = null, Ss || (Ss = !0, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      fy
    )));
  }
  var Ri = null;
  function Im(l) {
    Ri !== l && (Ri = l, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      function() {
        Ri === l && (Ri = null);
        for (var t = 0; t < l.length; t += 3) {
          var e = l[t], a = l[t + 1], u = l[t + 2];
          if (typeof a != "function") {
            if (bs(a || e) === null)
              continue;
            break;
          }
          var n = pa(e);
          n !== null && (l.splice(t, 3), t -= 3, Pc(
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
    function t(s) {
      return Ui(s, l);
    }
    Le !== null && Ui(Le, l), we !== null && Ui(we, l), Ke !== null && Ui(Ke, l), ln.forEach(t), tn.forEach(t);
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
          i || Im(e);
        else if (i) {
          var c = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, i = n[ft] || null)
              c = i.formAction;
            else if (bs(u) !== null) continue;
          } else c = i.action;
          typeof c == "function" ? e[a + 1] = c : (e.splice(a, 3), a -= 3), Im(e);
        }
      }
  }
  function Pm() {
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
  function Ts(l) {
    this._internalRoot = l;
  }
  Hi.prototype.render = Ts.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    var e = t.current, a = Nt();
    Lm(e, a, l, t, null, null);
  }, Hi.prototype.unmount = Ts.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      Lm(l.current, 2, null, l, null, null), Si(), t[Ta] = null;
    }
  };
  function Hi(l) {
    this._internalRoot = l;
  }
  Hi.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = Xs();
      l = { blockedOn: null, target: l, priority: t };
      for (var e = 0; e < Je.length && t !== 0 && t < Je[e].priority; e++) ;
      Je.splice(e, 0, l), e === 0 && Wm(l);
    }
  };
  var lv = N.version;
  if (lv !== "19.3.1")
    throw Error(
      o(
        527,
        lv,
        "19.3.1"
      )
    );
  F.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(o(188)) : (l = Object.keys(l).join(","), Error(o(268, l)));
    return l = w(t), l = l !== null ? M(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var sy = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: G,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var qi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!qi.isDisabled && qi.supportsFiber)
      try {
        ou = qi.inject(
          sy
        ), gt = qi;
      } catch {
      }
  }
  return un.createRoot = function(l, t) {
    if (!j(l)) throw Error(o(299));
    var e = !1, a = "", u = Vr, n = Lr, i = wr;
    return t != null && (t.unstable_strictMode === !0 && (e = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = Zm(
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
      Pm
    ), l[Ta] = t.current, Wf(l), new Ts(t);
  }, un.hydrateRoot = function(l, t, e) {
    if (!j(l)) throw Error(o(299));
    var a = !1, u = "", n = Vr, i = Lr, c = wr, s = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (c = e.onRecoverableError), e.formState !== void 0 && (s = e.formState)), t = Zm(
      l,
      1,
      !0,
      t,
      e ?? null,
      a,
      u,
      s,
      n,
      i,
      c,
      Pm
    ), t.context = Vm(null), e = t.current, a = Nt(), a = ki(a), u = De(a), u.callback = null, Me(e, u, a), e = a, t.current.lanes = e, du(t, e), ee(t), l[Ta] = t.current, Wf(l), new Hi(t);
  }, un.version = "19.3.1", un;
}
var ov;
function Sy() {
  if (ov) return Es.exports;
  ov = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (N) {
        console.error(N);
      }
  }
  return r(), Es.exports = by(), Es.exports;
}
var dv = Sy();
const Ty = {
  work: "Work",
  supplies: "Supplies",
  hotel: "Hotel",
  food: "Food",
  gas: "Gas",
  place: "Other place"
}, mv = {
  home: "Home",
  hotel: "Hotel",
  place: "Other place",
  work: "Workplace",
  supplies: "Supplies",
  food: "Food",
  gas: "Gas"
}, Yi = (r = !1) => ({
  ...r ? { kind: "place" } : {},
  id: "",
  name: "",
  color: r ? "#547fdb" : "#159d91",
  contact: "",
  notes: "",
  timelineCategory: r ? "place" : "work",
  timelineContext: r ? "personal" : "work",
  timelineAliases: [],
  timelineLocations: [],
  businessProfiles: []
});
function Bi(r) {
  const N = Math.round(r / 60);
  return N >= 60 ? Math.floor(N / 60) + "h " + N % 60 + "m" : N + "m";
}
const As = (r) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(r), js = (r, ...N) => N.join(" ").toLowerCase().includes(r.trim().toLowerCase()), vv = (r) => !r || window.confirm("Discard your unsaved changes?");
function py(r) {
  return r.customer ? "record:" + r.customer : r.via === "home" ? "zone:home" : r.via === "place" ? "saved:" + r.name.toLowerCase() : r.street ? "street:" + r.street.toLowerCase() : r.business && r.address !== r.business ? "address:" + r.address.toLowerCase() : "fix:" + r.address.toLowerCase() + "|" + (r.coords?.map((N) => N.toFixed(4)).join(",") ?? r.name);
}
function zy(r) {
  const N = new Map(r.customers.map((o) => [o.id, o])), _ = /* @__PURE__ */ new Map();
  for (const o of r.visits) {
    if (o.side !== "end") continue;
    const j = N.get(o.customer || ""), q = py(o), B = _.get(q) ?? {
      key: q,
      visit: o,
      count: 0,
      total: 0,
      longest: 0,
      known: 0,
      category: j?.timelineCategory || (o.via === "home" ? "home" : o.via === "place" ? "place" : "unlinked"),
      place: j?.kind === "place" || o.via === "home" || o.via === "place",
      variants: /* @__PURE__ */ new Map(),
      search: j?.timelineAliases.join(" ") ?? ""
    };
    B.count++, B.total += o.seconds || 0, B.longest = Math.max(B.longest, o.seconds || 0), o.seconds !== null && B.known++, Date.parse(o.time) > Date.parse(B.visit.time) && (B.visit = o);
    const O = o.street || o.address || "" || o.coords?.join(",") || o.name, w = B.variants.get(O);
    w ? (w.count++, !w.visit.coords && o.coords && (w.visit = o)) : B.variants.set(O, { visit: o, count: 1 }), B.search += " " + [o.street, o.address, o.business, o.coords?.join(" ")].join(" "), _.set(q, B);
  }
  return Array.from(_.values());
}
const Ey = (r) => r.flatMap(
  (N) => Array.from(N.variants.values(), ({ visit: _ }) => ({
    coords: _.coords,
    street: _.street,
    address: _.address,
    name: _.via ? _.name : _.business,
    via: _.via
  }))
);
function _y({ visits: r, host: N }) {
  const [_, o] = Nl.useState(""), [j, q] = Nl.useState("newest"), B = new Intl.DateTimeFormat(void 0, {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: N.timeZone
  }), R = r.filter((O) => js(_, O.day, O.address, O.name)).sort(
    (O, w) => j === "longest" ? (w.seconds || 0) - (O.seconds || 0) : (j === "oldest" ? 1 : -1) * (Date.parse(O.time) - Date.parse(w.time))
  );
  return /* @__PURE__ */ f.jsxs("section", { className: "box", children: [
    /* @__PURE__ */ f.jsx("h3", { children: "Trip history" }),
    /* @__PURE__ */ f.jsxs("p", { children: [
      r.filter((O) => O.side === "end").length,
      " arrivals ·",
      " ",
      Bi(r.reduce((O, w) => O + (w.seconds || 0), 0)),
      " estimated on site"
    ] }),
    /* @__PURE__ */ f.jsxs("div", { className: "controls", children: [
      /* @__PURE__ */ f.jsx(
        "input",
        {
          "aria-label": "Search history",
          type: "search",
          placeholder: "Address or date",
          value: _,
          onChange: (O) => o(O.target.value)
        }
      ),
      /* @__PURE__ */ f.jsxs(
        "select",
        {
          "aria-label": "Sort history",
          value: j,
          onChange: (O) => q(O.target.value),
          children: [
            /* @__PURE__ */ f.jsx("option", { value: "newest", children: "Newest" }),
            /* @__PURE__ */ f.jsx("option", { value: "oldest", children: "Oldest" }),
            /* @__PURE__ */ f.jsx("option", { value: "longest", children: "Longest" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ f.jsxs("div", { className: "history", children: [
      R.map((O, w) => /* @__PURE__ */ f.jsxs(
        "button",
        {
          type: "button",
          className: "visit",
          onClick: () => N.navigate("timeline", { day: O.day }),
          children: [
            /* @__PURE__ */ f.jsx("strong", { children: B.format(new Date(O.time)) }),
            /* @__PURE__ */ f.jsxs("span", { children: [
              O.side === "end" ? "Arrival" : "Departure",
              " ·",
              " ",
              O.via === "gps" ? "GPS" : O.via === "address" ? "Address" : O.via === "home" ? "Home" : O.via === "place" ? "Saved place" : "Name",
              O.seconds !== null ? " · " + Bi(O.seconds) : ""
            ] }),
            /* @__PURE__ */ f.jsx("small", { children: O.address || O.coords?.join(", ") })
          ]
        },
        O.time + w
      )),
      !R.length && /* @__PURE__ */ f.jsx("p", { children: "No matching trips." })
    ] }),
    /* @__PURE__ */ f.jsx("small", { children: "Times use nearby arrivals and departures up to 24 hours apart. Select an entry to open the day." })
  ] });
}
function rv({ groups: r, host: N }) {
  const _ = Ey(r);
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsx("button", { onClick: () => N.navigate("places", { points: _ }), children: "Link known place" }),
    !r.some((o) => o.place) && /* @__PURE__ */ f.jsx("button", { onClick: () => N.navigate("customers", { points: _ }), children: "Link customer" })
  ] });
}
function Ny({ data: r, host: N }) {
  const [_, o] = Nl.useState(""), [j, q] = Nl.useState("visits"), [B, R] = Nl.useState("0"), [O, w] = Nl.useState("all"), M = Nl.useMemo(() => zy(r), [r]), [T, A] = Nl.useState([]), Y = M.filter((Z) => T.includes(Z.key)), ml = M.filter(
    (Z) => js(_, Z.visit.name, Z.search) && (O === "all" || O === Z.category || O === "known" && Z.place || O === "customer" && Z.visit.customer && !Z.place) && Z.longest >= Number(B) * 60
  ).sort(
    (Z, X) => j === "recent" ? Date.parse(X.visit.time) - Date.parse(Z.visit.time) : j === "name" ? Z.visit.name.localeCompare(X.visit.name) : j === "longest" ? X.longest - Z.longest : j === "total" ? X.total - Z.total : X.count - Z.count
  );
  return /* @__PURE__ */ f.jsxs("section", { className: "box", children: [
    /* @__PURE__ */ f.jsx("h2", { children: "Locations" }),
    /* @__PURE__ */ f.jsxs("p", { children: [
      ml.length,
      " ",
      ml.length === 1 ? "destination" : "destinations",
      " · Select stops to save them under one name. Time on site is estimated from consecutive trips."
    ] }),
    /* @__PURE__ */ f.jsxs("div", { className: "controls", children: [
      /* @__PURE__ */ f.jsx(
        "input",
        {
          type: "search",
          "aria-label": "Search locations",
          placeholder: "Find a customer or address",
          value: _,
          onChange: (Z) => o(Z.target.value)
        }
      ),
      /* @__PURE__ */ f.jsxs(
        "select",
        {
          value: O,
          "aria-label": "Category",
          onChange: (Z) => w(Z.target.value),
          children: [
            /* @__PURE__ */ f.jsx("option", { value: "all", children: "All categories" }),
            /* @__PURE__ */ f.jsx("option", { value: "unlinked", children: "Unlinked" }),
            /* @__PURE__ */ f.jsx("option", { value: "known", children: "Known places" }),
            /* @__PURE__ */ f.jsx("option", { value: "customer", children: "Customers" }),
            Object.entries(mv).map(([Z, X]) => /* @__PURE__ */ f.jsx("option", { value: Z, children: X }, Z))
          ]
        }
      ),
      /* @__PURE__ */ f.jsx(
        "select",
        {
          value: j,
          "aria-label": "Sort locations",
          onChange: (Z) => q(Z.target.value),
          children: Object.entries({
            visits: "Most visits",
            longest: "Longest stay",
            total: "Total time",
            recent: "Most recent",
            name: "Name"
          }).map(([Z, X]) => /* @__PURE__ */ f.jsx("option", { value: Z, children: X }, Z))
        }
      ),
      /* @__PURE__ */ f.jsxs("label", { className: "inline", children: [
        "Min stay (min)",
        /* @__PURE__ */ f.jsx(
          "input",
          {
            "aria-label": "Minimum stay in minutes",
            type: "number",
            min: "0",
            value: B,
            onChange: (Z) => R(Z.target.value)
          }
        )
      ] })
    ] }),
    !!Y.length && /* @__PURE__ */ f.jsxs("div", { className: "controls picked", children: [
      /* @__PURE__ */ f.jsxs("strong", { "aria-live": "polite", children: [
        Y.length,
        " selected"
      ] }),
      /* @__PURE__ */ f.jsx(rv, { host: N, groups: Y }),
      /* @__PURE__ */ f.jsx("button", { onClick: () => A([]), children: "Clear selection" })
    ] }),
    ml.map((Z) => {
      const { visit: X, key: Al, count: bl, total: vt, longest: jl, known: Rl, variants: Ml } = Z, $ = !X.customer && !!(X.coords || X.street || X.business);
      return /* @__PURE__ */ f.jsxs("article", { className: "destination", children: [
        /* @__PURE__ */ f.jsxs("div", { children: [
          /* @__PURE__ */ f.jsxs("label", { className: "inline", children: [
            $ && /* @__PURE__ */ f.jsx(
              "input",
              {
                type: "checkbox",
                "aria-label": "Select " + X.name + " " + (X.street || X.address || X.coords?.join(", ")),
                checked: T.includes(Al),
                onChange: () => A(
                  (tl) => tl.includes(Al) ? tl.filter((_l) => _l !== Al) : [...tl, Al]
                )
              }
            ),
            /* @__PURE__ */ f.jsx("strong", { children: X.name })
          ] }),
          Ml.size > 1 ? /* @__PURE__ */ f.jsxs("details", { children: [
            /* @__PURE__ */ f.jsxs("summary", { children: [
              Ml.size,
              " linked addresses or points"
            ] }),
            Array.from(Ml, ([tl, _l]) => /* @__PURE__ */ f.jsxs("small", { children: [
              tl,
              " · ",
              _l.count
            ] }, tl))
          ] }) : /* @__PURE__ */ f.jsx("small", { children: X.address || X.coords?.join(", ") }),
          X.coords && /* @__PURE__ */ f.jsx(
            "a",
            {
              href: As(X.coords.join(",")),
              target: "_blank",
              rel: "noreferrer",
              children: "Map ↗"
            }
          )
        ] }),
        /* @__PURE__ */ f.jsxs("div", { children: [
          bl,
          " ",
          bl === 1 ? "arrival" : "arrivals",
          /* @__PURE__ */ f.jsx("small", { children: Rl ? Bi(vt) + " total · " + Bi(jl) + " longest" : "Duration unknown" })
        ] }),
        /* @__PURE__ */ f.jsx("button", { onClick: () => N.navigate("timeline", { day: X.day }), children: X.day }),
        /* @__PURE__ */ f.jsx("div", { className: "links", children: X.customer ? /* @__PURE__ */ f.jsx(
          "button",
          {
            onClick: () => N.navigate(Z.place ? "places" : "customers", {
              id: X.customer
            }),
            children: Z.place ? "View place" : "View customer"
          }
        ) : $ && !Y.length ? /* @__PURE__ */ f.jsx(rv, { groups: [Z], host: N }) : null })
      ] }, Al);
    }),
    !ml.length && /* @__PURE__ */ f.jsx("p", { children: "No destinations match these filters." })
  ] });
}
function xy({ p: r }) {
  const N = (_) => /^https?:\/\//i.test(_);
  return /* @__PURE__ */ f.jsxs("article", { children: [
    /* @__PURE__ */ f.jsx("strong", { children: r.name }),
    /* @__PURE__ */ f.jsx("small", { children: r.category }),
    /* @__PURE__ */ f.jsxs(
      "a",
      {
        href: N(r.mapsUrl) ? r.mapsUrl : As(r.address || r.name),
        rel: "noreferrer",
        target: "_blank",
        children: [
          r.address || "View in Maps",
          " ↗"
        ]
      }
    ),
    r.phone && /* @__PURE__ */ f.jsx("a", { href: "tel:" + r.phone.replace(/[^0-9+]/g, ""), children: r.phone }),
    N(r.website) && /* @__PURE__ */ f.jsx("a", { href: r.website, rel: "noreferrer", target: "_blank", children: "Website ↗" }),
    r.currentHours && /* @__PURE__ */ f.jsxs("small", { children: [
      "Saved hours · ",
      r.currentHours
    ] })
  ] });
}
function Oy({ pins: r, set: N }) {
  return /* @__PURE__ */ f.jsxs("section", { className: "rules", children: [
    /* @__PURE__ */ f.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ f.jsx("h3", { children: "GPS pins" }),
      /* @__PURE__ */ f.jsx(
        "button",
        {
          type: "button",
          onClick: () => N([...r, { latitude: NaN, longitude: NaN, radiusMeters: 150 }]),
          children: "+ Add pin"
        }
      )
    ] }),
    /* @__PURE__ */ f.jsx("p", { children: "Use one pin per building or lot. Smaller circles help separate neighboring sites." }),
    r.map((_, o) => /* @__PURE__ */ f.jsxs("div", { className: "pin", children: [
      ["latitude", "longitude", "radiusMeters"].map((j, q) => /* @__PURE__ */ f.jsxs("label", { children: [
        ["Latitude", "Longitude", "Radius (m)"][q],
        /* @__PURE__ */ f.jsx(
          "input",
          {
            required: !0,
            type: "number",
            step: "any",
            min: [-90, -180, 1][q],
            max: [90, 180, 5e3][q],
            value: Number.isFinite(_[j]) ? _[j] : "",
            onChange: (B) => N(
              r.map(
                (R, O) => O === o ? { ...R, [j]: B.target.valueAsNumber } : R
              )
            )
          }
        )
      ] }, j)),
      /* @__PURE__ */ f.jsxs("div", { className: "row", children: [
        Number.isFinite(_.latitude) && Number.isFinite(_.longitude) && /* @__PURE__ */ f.jsx(
          "a",
          {
            target: "_blank",
            rel: "noreferrer",
            href: As(_.latitude + "," + _.longitude),
            children: "Map ↗"
          }
        ),
        /* @__PURE__ */ f.jsx(
          "button",
          {
            type: "button",
            "aria-label": "Remove pin " + (o + 1),
            onClick: () => N(r.filter((j, q) => q !== o)),
            children: "Remove"
          }
        )
      ] })
    ] }, o))
  ] });
}
function Ay({
  record: r,
  change: N,
  save: _,
  remove: o,
  busy: j,
  dirty: q,
  cancel: B
}) {
  const R = (A) => N({ ...r, ...A }), O = r.kind === "place", w = O ? "place" : "customer", [M, T] = Nl.useState(!1);
  return /* @__PURE__ */ f.jsx(
    "form",
    {
      className: "box record",
      onSubmit: (A) => {
        A.preventDefault(), !j && !M && _();
      },
      children: /* @__PURE__ */ f.jsxs("fieldset", { disabled: j, children: [
        /* @__PURE__ */ f.jsxs("div", { className: "row", children: [
          /* @__PURE__ */ f.jsx("span", { className: "eyebrow", children: O ? r.id ? "Known place" : "New known place" : r.id ? "Customer record" : "New customer" }),
          q && /* @__PURE__ */ f.jsx("small", { children: "Unsaved changes" })
        ] }),
        /* @__PURE__ */ f.jsx("h2", { children: r.name || "Add " + w }),
        /* @__PURE__ */ f.jsxs("div", { className: "identity", children: [
          /* @__PURE__ */ f.jsxs("label", { children: [
            "Color",
            /* @__PURE__ */ f.jsx(
              "input",
              {
                type: "color",
                value: r.color,
                onChange: (A) => R({ color: A.target.value })
              }
            )
          ] }),
          /* @__PURE__ */ f.jsxs("label", { children: [
            O ? "Place name" : "Customer name",
            /* @__PURE__ */ f.jsx(
              "input",
              {
                required: !0,
                maxLength: 200,
                value: r.name,
                onChange: (A) => R({ name: A.target.value })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ f.jsxs("label", { children: [
          "Contact",
          /* @__PURE__ */ f.jsx(
            "input",
            {
              value: r.contact,
              placeholder: "Phone or email",
              maxLength: 500,
              onChange: (A) => R({ contact: A.target.value })
            }
          )
        ] }),
        /* @__PURE__ */ f.jsxs("div", { className: "pair", children: [
          /* @__PURE__ */ f.jsxs("label", { children: [
            "Category",
            /* @__PURE__ */ f.jsx(
              "select",
              {
                value: r.timelineCategory,
                onChange: (A) => R({
                  timelineCategory: A.target.value,
                  ...A.target.value === "home" ? { timelineContext: "personal", name: r.name || "Home" } : {}
                }),
                children: Object.entries(O ? mv : Ty).map(
                  ([A, Y]) => /* @__PURE__ */ f.jsx("option", { value: A, children: Y }, A)
                )
              }
            )
          ] }),
          /* @__PURE__ */ f.jsxs("label", { children: [
            "Lane",
            /* @__PURE__ */ f.jsxs(
              "select",
              {
                disabled: r.timelineCategory === "home",
                value: r.timelineContext,
                onChange: (A) => R({ timelineContext: A.target.value }),
                children: [
                  /* @__PURE__ */ f.jsx("option", { value: "work", children: "Work" }),
                  /* @__PURE__ */ f.jsx("option", { value: "personal", children: "Personal" })
                ]
              }
            )
          ] })
        ] }),
        r.timelineCategory === "home" && /* @__PURE__ */ f.jsx("small", { children: "Includes Home Assistant’s home zone and trips labeled Home. Add any other addresses and pins below." }),
        /* @__PURE__ */ f.jsx(
          Oy,
          {
            pins: r.timelineLocations,
            set: (A) => R({ timelineLocations: A })
          }
        ),
        /* @__PURE__ */ f.jsxs("label", { children: [
          "Names and street addresses",
          /* @__PURE__ */ f.jsx(
            "textarea",
            {
              rows: 3,
              placeholder: "One name or street address per line",
              value: r.timelineAliases.join(`
`),
              onChange: (A) => R({ timelineAliases: A.target.value.split(`
`) })
            }
          )
        ] }),
        /* @__PURE__ */ f.jsx("small", { children: "Include the city for addresses shared across towns. Keep one name or address per line. Nearby businesses keep their names unless a saved rule matches them." }),
        /* @__PURE__ */ f.jsxs("label", { children: [
          "Notes",
          /* @__PURE__ */ f.jsx(
            "textarea",
            {
              rows: 3,
              maxLength: 1e4,
              value: r.notes,
              onChange: (A) => R({ notes: A.target.value })
            }
          )
        ] }),
        r.businessProfiles.length > 0 && /* @__PURE__ */ f.jsxs("details", { children: [
          /* @__PURE__ */ f.jsxs("summary", { children: [
            "Saved business details (",
            r.businessProfiles.length,
            ")"
          ] }),
          r.businessProfiles.map((A, Y) => /* @__PURE__ */ f.jsx(xy, { p: A }, Y))
        ] }),
        M ? /* @__PURE__ */ f.jsxs("section", { className: "confirm", role: "alert", children: [
          /* @__PURE__ */ f.jsxs("strong", { children: [
            "Delete ",
            r.name,
            "?"
          ] }),
          /* @__PURE__ */ f.jsxs("p", { children: [
            "This removes the ",
            w,
            " and matching rules. Archived trips and addresses will be kept."
          ] }),
          /* @__PURE__ */ f.jsxs("div", { className: "controls", children: [
            /* @__PURE__ */ f.jsxs("button", { type: "button", onClick: () => T(!1), children: [
              "Keep ",
              w
            ] }),
            /* @__PURE__ */ f.jsx("button", { type: "button", className: "danger", onClick: o, children: "Confirm deletion" })
          ] })
        ] }) : /* @__PURE__ */ f.jsxs("div", { className: "controls", children: [
          /* @__PURE__ */ f.jsx(
            "button",
            {
              className: "primary",
              disabled: !q || !r.name.trim(),
              type: "submit",
              children: r.id ? "Save changes" : "Add " + w
            }
          ),
          q && /* @__PURE__ */ f.jsx("button", { type: "button", onClick: B, children: "Discard" }),
          r.id && /* @__PURE__ */ f.jsxs(
            "button",
            {
              type: "button",
              className: "danger",
              onClick: () => T(!0),
              children: [
                "Delete ",
                w
              ]
            }
          )
        ] })
      ] })
    }
  );
}
function jy(r, N) {
  const _ = r.timelineLocations.slice(), o = new Set(r.timelineAliases);
  for (const j of N) {
    if (j.coords) {
      const [B, R] = j.coords;
      _.some(
        (O) => O.latitude === B && O.longitude === R
      ) || _.push({
        latitude: B,
        longitude: R,
        radiusMeters: r.kind === "place" ? 30 : 100
      });
    }
    const q = j.street || (j.via ? "" : j.name);
    q && q !== r.name && o.add(q), j.via === "place" && j.name && j.name !== r.name && o.add(j.name);
  }
  return { ...r, timelineLocations: _, timelineAliases: [...o] };
}
function Cy({
  points: r,
  place: N,
  records: _,
  review: o,
  cancel: j,
  suggestedId: q
}) {
  const B = _.find(
    (Y) => Y.timelineCategory === "home" || Y.name.toLowerCase() === "home"
  ), R = N && r.some((Y) => Y.via === "home"), O = N && r.find((Y) => Y.via === "place"), [w, M] = Nl.useState(
    R ? B?.id || ":home" : _.find((Y) => Y.id === q)?.id ?? (O && _.find((Y) => Y.name === O.name)?.id || "")
  ), T = N ? "known place" : "customer";
  function A() {
    const Y = _.find((Z) => Z.id === w), ml = Yi(N);
    w === ":home" ? (ml.name = "Home", ml.timelineCategory = "home") : w === ":hotel" && (ml.timelineCategory = "hotel"), ml.name || (ml.name = O ? O.name || "" : r[0].name || ""), o(jy(Y || ml, r));
  }
  return /* @__PURE__ */ f.jsxs("section", { className: "box linking", children: [
    /* @__PURE__ */ f.jsx("h3", { children: r.length === 1 ? "Link this stop" : "Link " + r.length + " stops" }),
    /* @__PURE__ */ f.jsx("div", { className: "points", children: r.map((Y, ml) => /* @__PURE__ */ f.jsxs("div", { children: [
      /* @__PURE__ */ f.jsx("strong", { children: Y.street || Y.address || Y.name || "GPS point" }),
      Y.coords && /* @__PURE__ */ f.jsx("small", { children: Y.coords.join(", ") })
    ] }, ml)) }),
    /* @__PURE__ */ f.jsxs("div", { className: "controls", children: [
      /* @__PURE__ */ f.jsxs(
        "select",
        {
          "aria-label": "Link to " + T,
          value: w,
          onChange: (Y) => M(Y.target.value),
          children: [
            !R && /* @__PURE__ */ f.jsxs("option", { value: "", children: [
              "New ",
              T
            ] }),
            N && !B && /* @__PURE__ */ f.jsx("option", { value: ":home", children: "Home" }),
            N && !R && /* @__PURE__ */ f.jsx("option", { value: ":hotel", children: "New hotel" }),
            _.filter((Y) => !R || Y === B).map((Y) => /* @__PURE__ */ f.jsx("option", { value: Y.id, children: Y.name }, Y.id))
          ]
        }
      ),
      /* @__PURE__ */ f.jsx("button", { className: "primary", onClick: A, children: "Review matching rules" }),
      /* @__PURE__ */ f.jsx("button", { onClick: j, children: "Cancel" })
    ] }),
    /* @__PURE__ */ f.jsx("small", { children: "Check the suggested pins and addresses before saving. The same rules apply to past and future trips." })
  ] });
}
const Dy = ".sunrise{--ink: var(--primary-text-color, #152e3b);--muted: var(--secondary-text-color, #465b67);--surface: var(--tl-card, #fff);--accent: var(--tl-accent, #086965);--line: var(--tl-line, #ccd9da);--wash: color-mix(in srgb, var(--accent) 8%, var(--surface));font-size:14px;line-height:1.45;color:var(--ink);container-type:inline-size}.sunrise *{box-sizing:border-box;min-width:0}.sunrise h2,.sunrise h3,.sunrise p{margin:0}.sunrise h2{letter-spacing:-.035em;font-size:1.4rem;line-height:1.22;overflow-wrap:anywhere}.sunrise h3{font-size:1rem;font-weight:650}.sunrise small,.sunrise p{display:block;color:var(--muted);overflow-wrap:anywhere}.sunrise small{font-size:.79rem}.sunrise [role=alert]{color:var(--error-color, #b43b33)}.sunrise .feedback{position:sticky;top:.25rem;background:var(--surface);padding:1rem;z-index:1;border-left:4px solid currentColor;margin-bottom:.75rem}.sunrise .workspace{display:grid;gap:1rem;align-items:start;grid-template-columns:minmax(16rem,.92fr) minmax(23rem,1.46fr) minmax(15rem,1fr)}.sunrise .box{display:grid;gap:.8rem;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:clamp(.85rem,1.5cqw,1.25rem);margin:0 0 .9rem}.sunrise .record{background:linear-gradient(160deg,var(--wash),transparent 12rem),var(--surface)}.sunrise .eyebrow{font-size:.72rem;font-weight:700;letter-spacing:.11em;text-transform:uppercase;color:var(--muted)}.sunrise .controls,.sunrise .row,.sunrise .inline{display:flex;align-items:center;flex-wrap:wrap;gap:.5rem}.sunrise .row{justify-content:space-between}.sunrise .controls>input{flex:1 1 9rem}.sunrise .inline input{width:5.5rem}.sunrise .inline input[type=checkbox]{width:1rem;height:1rem;min-height:1rem;accent-color:var(--accent);margin:0}.sunrise label{display:grid;gap:.3rem;font-size:.85rem;font-weight:550}.sunrise fieldset{padding:0;margin:0;border:0;display:grid;gap:.85rem}.sunrise input,.sunrise textarea,.sunrise button,.sunrise select{font:inherit;font-weight:400;color:inherit;max-width:100%;border-radius:9px;background-color:var(--surface);border:1px solid var(--line);min-height:40px;padding:.5rem .62rem}.sunrise textarea{resize:vertical}.sunrise input[type=file]{width:100%}.sunrise input[type=color]{padding:.18rem;width:3rem}.sunrise button{cursor:pointer;font-weight:550;justify-content:center}.sunrise button:disabled{opacity:.6;cursor:default}.sunrise button:hover:not(:disabled),.sunrise button[aria-pressed=true]{background:var(--wash);border-color:var(--accent)}.sunrise button.primary:not(:disabled){background:var(--accent);color:var(--text-primary-color, #fff);border-color:transparent}.sunrise button.primary:hover:not(:disabled){filter:brightness(1.1)}.sunrise button.danger{color:var(--error-color, #af2828)}.sunrise :focus-visible{outline:2px solid var(--accent);outline-offset:2px}.sunrise a,.sunrise summary{color:var(--accent);text-decoration:underline;text-underline-offset:3px;display:block;overflow-wrap:anywhere}.sunrise summary{cursor:pointer;display:list-item}.sunrise .list,.sunrise .history{display:grid;grid-auto-rows:max-content;align-content:start;gap:.3rem;max-height:57vh;overflow-y:auto;padding:.25rem;scrollbar-width:thin}.sunrise .person{display:grid;grid-template-columns:.45rem 1fr auto;align-items:center;text-align:left;gap:.65rem;border-color:transparent;padding:.7rem .45rem}.sunrise .person i{border-radius:4px;width:.35rem;height:1.9rem}.sunrise .person b{font-variant-numeric:tabular-nums;border-radius:7px;background:var(--wash);font-weight:600;padding:.12rem .4rem}.sunrise strong{font-weight:630;overflow-wrap:anywhere}.sunrise .identity,.sunrise .pair,.sunrise .pin{display:grid;grid-template-columns:auto 1fr;gap:.65rem;align-items:end}.sunrise .pair{grid-template-columns:1fr 1fr}.sunrise .pin{grid-template-columns:1fr 1fr .75fr;border-top:1px solid var(--line);margin-top:.7rem;padding-top:.65rem;font-variant-numeric:tabular-nums}.sunrise .pin .row{grid-column:1/-1}.sunrise .pin input{padding:.4rem;font-size:.8rem;width:100%}.sunrise .rules,.sunrise .confirm{background:var(--wash);border-radius:12px;padding:.9rem;display:grid;gap:.4rem}.sunrise .visit{display:grid;text-align:left;justify-content:stretch;gap:.2rem;padding:.75rem;border-color:transparent;border-bottom-color:var(--line)}.sunrise .visit span{font-size:.8rem}.sunrise article{border-top:1px solid var(--line);padding:.8rem 0;display:grid;gap:.4rem}.sunrise .destination{grid-template-columns:1.7fr 1fr 8rem 10rem;gap:1rem;align-items:center}.sunrise .points,.sunrise .links{display:grid;gap:.45rem}.sunrise .points{max-height:15rem;overflow:auto}.sunrise .picked{position:sticky;top:.4rem;z-index:1;background:var(--surface);border:1px solid var(--accent);padding:.65rem;border-radius:12px}.sunrise .destination:has(input:checked){background:var(--wash)}.sunrise .destination .inline{font-size:1rem}@container (max-width: 990px){.sunrise .workspace{grid-template-columns:minmax(15rem,.8fr) minmax(22rem,1.2fr)}.sunrise .workspace>.box:last-child:not(.directory){grid-column:2}}@container (max-width: 680px){.sunrise .workspace{display:block}.sunrise .list{max-height:15rem}.sunrise .destination,.sunrise .pin{grid-template-columns:1fr 1fr}.sunrise .pin .row{grid-column:2}.sunrise .box{padding:.8rem}}", My = '.timeline{container-type:inline-size;--rail: 2.25rem;--edge: color-mix(in srgb, var(--tl-line) 74%, var(--primary-text-color));font-variant-numeric:tabular-nums}.timeline .visit-day+.visit-day{margin-top:1rem}.timeline .day-heading button{background:var(--tl-card);font-size:1rem}.timeline .visit-list{list-style:none;margin:0;padding:0}.timeline .item{position:relative;display:grid;grid-template-columns:var(--rail) minmax(0,1fr);align-items:start;gap:.7rem;padding:.32rem 0}.timeline .item:before{content:"";position:absolute;left:calc(var(--rail) / 2);transform:translate(-50%);top:0;bottom:0;width:2px;background:var(--edge)}.timeline .item:first-child:before{top:1.5rem}.timeline .item:last-child:before{bottom:calc(100% - 1.5rem)}.timeline .dot{box-sizing:border-box;display:grid;place-items:center;justify-self:center;position:relative;background:var(--tl-card);width:var(--rail);height:var(--rail);border:2px solid var(--site);color:var(--site);border-radius:50%;--mdc-icon-size: 1.2rem}.timeline .trip .dot{width:1.7rem;height:1.7rem;border:1px solid var(--edge);color:var(--tl-muted);--mdc-icon-size: 1rem;margin-top:.28rem}.timeline .visit-card,.timeline .drive-card{min-width:0;overflow-wrap:anywhere;background:var(--tl-card);border:1px solid var(--tl-line);border-radius:var(--tl-radius)}.timeline .visit-card{padding:.9rem 1rem;border-inline-start:4px solid var(--site);background:linear-gradient(110deg,color-mix(in srgb,var(--site) 7%,transparent),transparent 65%),var(--tl-card)}.timeline .visit-head{display:flex;align-items:center;gap:.35rem}.timeline .visit-head>div{flex:1;min-width:0}.timeline .visit-head h3,.timeline .choose-stop h2{margin:.14rem 0 0;font-weight:650;font-size:1.16rem;letter-spacing:-.02em}.timeline .visit-link{display:block;color:inherit;font:inherit;letter-spacing:inherit;text-align:start;min-height:0;border:none;padding:0;background:none;overflow-wrap:anywhere;max-width:100%}.timeline .visit-link:hover{text-decoration:underline}.timeline .kind{font-size:.68rem;text-transform:uppercase;letter-spacing:.11em;font-weight:650;color:var(--tl-muted)}.timeline .address{color:var(--tl-muted);font-size:.83rem;margin-top:.22rem}.timeline .visit-times,.timeline .visit-hours{display:flex;flex-wrap:wrap;gap:.6rem .8rem;font-size:.88rem;margin-top:.8rem}.timeline .visit-times>div{flex:1 1 8.6rem}.timeline .visit-hours{border-top:1px solid var(--tl-line);padding-top:.68rem}.timeline .visit-hours>div{flex:1 1 auto}.timeline .visit-times small,.timeline .visit-hours small{display:block;color:var(--tl-muted);font-size:.76rem;margin-bottom:.18rem}.timeline .visit-hours b{font-size:.95rem;font-weight:600}.timeline .visit-hours .decimal{text-align:end}.timeline .add-stop{display:grid;place-items:center;padding:0;flex:none;width:44px;height:44px;border-radius:50%;color:var(--primary-text-color);border-color:color-mix(in srgb,var(--site) 65%,var(--tl-line));background:color-mix(in srgb,var(--site) 14%,var(--tl-card))}.timeline .add-stop:hover{background:color-mix(in srgb,var(--site) 30%,var(--tl-card))}.timeline .drive-card{padding:.3rem .8rem .55rem;font-size:.84rem;color:var(--tl-muted);border-radius:10px}.timeline .drive-route{background:none;border:none;padding:0;display:flex;justify-content:space-between;flex-wrap:wrap;gap:.25rem .6rem;width:100%;text-align:start}.timeline .drive-route .title{flex:1 1 10rem;min-width:0}.timeline .drive-route:hover .title{text-decoration:underline}.timeline .drive-route span:last-child{font-weight:600;white-space:nowrap}.timeline .trip.selected .drive-card{border-color:var(--edge)}.timeline .drive-card summary{padding-block:.4rem;font-variant-numeric:tabular-nums}.timeline .drive-card dl{grid-template-columns:auto minmax(0,1fr)}.timeline details{margin:0}.timeline summary{font-size:.8rem;color:var(--primary-text-color);overflow-wrap:anywhere}.timeline .parked{background:var(--tl-card);margin:.2rem 0 .4rem calc(var(--rail) + .7rem);padding:.52rem .8rem;border-radius:9px;color:var(--tl-muted);font-size:.8rem}.timeline .parked summary{color:var(--tl-muted)}.timeline .parked div{padding-top:.3rem}.timeline .choose-stop{color:var(--primary-text-color);background:var(--tl-card);border-radius:var(--tl-radius);border:1px solid var(--tl-line);padding:1.3rem;max-width:min(24rem,80vw);width:100%;box-sizing:border-box}.timeline .choose-stop::backdrop{background:#080d1699}.timeline .choose-types{display:flex;gap:.55rem;margin:1rem 0 .6rem;flex-wrap:wrap}.timeline .choose-types button{justify-content:center;min-height:3.5rem;flex:1 1 8rem;font-weight:600}.timeline .choose-types ha-icon{color:var(--tl-accent)}@container (max-width:29rem){.timeline .visit-hours{display:grid;grid-template-columns:1fr 1fr}.timeline .visit-hours .decimal{text-align:start}.timeline .visit-card{padding:.8rem}.timeline .item{gap:.45rem}.timeline .visit-times{gap:.55rem}.timeline .drive-route{padding-block:.32rem}}@media(max-width:500px){.timeline{--rail: 1.85rem}}', nn = (r) => Nl.createElement("ha-icon", { icon: "mdi:" + r, "aria-hidden": !0 });
function Uy({ visit: r, host: N }) {
  const _ = Nl.useRef(null), { t: o } = N, j = r.points.map((R) => ({
    coords: R.coords,
    street: R.street,
    address: R.location,
    name: R.match?.name || R.business,
    via: R.match?.via
  })).filter((R) => R.coords || R.street || R.name);
  if (!j.length) return null;
  const q = j.some((R) => R.via === "home" || R.via === "place");
  function B(R) {
    _.current?.close(), N.navigate(R, { points: j, id: r.match.id });
  }
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsx(
      "button",
      {
        type: "button",
        className: "add-stop",
        title: o("Link this stop", "Stopp zuordnen"),
        "aria-label": o("Link stop", "Stopp zuordnen") + " · " + r.name,
        "aria-haspopup": "dialog",
        onClick: () => _.current?.showModal(),
        children: /* @__PURE__ */ f.jsx("svg", { width: "22", height: "22", viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ f.jsx(
          "path",
          {
            d: "M5 12h14M12 5v14",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round"
          }
        ) })
      }
    ),
    /* @__PURE__ */ f.jsxs(
      "dialog",
      {
        className: "choose-stop",
        ref: _,
        "aria-label": o("Link this stop", "Stopp zuordnen"),
        children: [
          /* @__PURE__ */ f.jsx("h2", { children: o("Link this stop", "Stopp zuordnen") }),
          /* @__PURE__ */ f.jsx("p", { children: r.name }),
          r.address !== r.name && /* @__PURE__ */ f.jsx("small", { children: r.address }),
          /* @__PURE__ */ f.jsxs("div", { className: "choose-types", children: [
            !q && /* @__PURE__ */ f.jsxs("button", { onClick: () => B("customers"), children: [
              nn("account-outline"),
              o("Customer", "Kunde")
            ] }),
            /* @__PURE__ */ f.jsxs("button", { onClick: () => B("places"), children: [
              nn("map-marker-outline"),
              o("Known place", "Bekannter Ort")
            ] })
          ] }),
          /* @__PURE__ */ f.jsx("button", { className: "ghost", onClick: () => _.current?.close(), children: o("Cancel", "Abbrechen") })
        ]
      }
    )
  ] });
}
function Ry({ visit: r, host: N }) {
  const _ = Nl.useRef(null), { t: o } = N, { match: j, details: q } = r, B = j.category === "home" || j.via === "home", R = j.kind === "place" || j.via === "place", O = B ? o("Home", "Zuhause") : R ? o("Known place", "Bekannter Ort") : j.id ? o("Customer", "Kunde") : o("Stop", "Stopp"), w = j.color || (B ? "#28a88b" : R ? "#6989dd" : "var(--tl-accent)"), M = [
    q?.title,
    q?.category,
    N.money(q?.cost_total, q?.currency),
    q?.note
  ].filter(Boolean).join(" · ");
  return /* @__PURE__ */ f.jsxs("li", { className: "item stop", style: { "--site": w }, children: [
    /* @__PURE__ */ f.jsx("span", { className: "dot", children: nn(
      B ? "home-outline" : j.kind === "customer" ? "domain" : "map-marker-outline"
    ) }),
    /* @__PURE__ */ f.jsxs("article", { className: "visit-card", children: [
      /* @__PURE__ */ f.jsxs("div", { className: "visit-head", children: [
        /* @__PURE__ */ f.jsxs("div", { children: [
          /* @__PURE__ */ f.jsxs("div", { className: "kind", children: [
            O,
            r.continuation && o(" · Continued", " · Fortsetzung")
          ] }),
          /* @__PURE__ */ f.jsx("h3", { children: j.id ? /* @__PURE__ */ f.jsx(
            "button",
            {
              className: "visit-link",
              onClick: () => N.navigate(R ? "places" : "customers", { id: j.id }),
              children: r.name
            }
          ) : r.name })
        ] }),
        r.pause_id && /* @__PURE__ */ f.jsx(
          "button",
          {
            className: "icon ghost",
            "aria-label": o("Edit stop", "Halt bearbeiten"),
            onClick: () => _.current && N.edit(r, _.current),
            children: nn("pencil-outline")
          }
        ),
        /* @__PURE__ */ f.jsx(Uy, { visit: r, host: N })
      ] }),
      r.address && r.address !== r.name && /* @__PURE__ */ f.jsx("div", { className: "address", children: r.address }),
      /* @__PURE__ */ f.jsxs("div", { className: "visit-times", children: [
        /* @__PURE__ */ f.jsxs("div", { children: [
          /* @__PURE__ */ f.jsx("small", { children: o("Arrived", "Ankunft") }),
          r.arrival ? N.stamp(r.arrival) : o("Unknown", "Unbekannt")
        ] }),
        /* @__PURE__ */ f.jsxs("div", { children: [
          /* @__PURE__ */ f.jsx("small", { children: o("Departed", "Abfahrt") }),
          r.departure ? N.stamp(r.departure) : o("Not recorded", "Nicht erfasst")
        ] })
      ] }),
      r.duration_seconds !== null ? /* @__PURE__ */ f.jsxs("div", { className: "visit-hours", children: [
        /* @__PURE__ */ f.jsxs("div", { children: [
          /* @__PURE__ */ f.jsx("small", { children: o("Total visit", "Gesamt") }),
          /* @__PURE__ */ f.jsx("b", { children: N.duration(r.duration_seconds) })
        ] }),
        !B && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
          /* @__PURE__ */ f.jsxs("div", { children: [
            /* @__PURE__ */ f.jsx("small", { children: o("Normal", "Regulär") }),
            /* @__PURE__ */ f.jsx("b", { children: N.duration(r.normal_seconds) })
          ] }),
          /* @__PURE__ */ f.jsxs("div", { children: [
            /* @__PURE__ */ f.jsx("small", { children: o("Off hours", "Außerhalb") }),
            /* @__PURE__ */ f.jsx("b", { children: N.duration(r.off_seconds) })
          ] })
        ] }),
        /* @__PURE__ */ f.jsxs("div", { className: "decimal", children: [
          /* @__PURE__ */ f.jsx("small", { children: o("Decimal hours", "Stunden") }),
          /* @__PURE__ */ f.jsx("b", { children: (r.duration_seconds / 3600).toFixed(2) })
        ] })
      ] }) : /* @__PURE__ */ f.jsx("p", { className: "address", children: o(
        "Incomplete visit · Hours excluded",
        "Unvollständig · Keine Stunden"
      ) }),
      M && /* @__PURE__ */ f.jsx("p", { children: M }),
      /* @__PURE__ */ f.jsx("div", { ref: _ })
    ] })
  ] });
}
function Hy({ drive: r, host: N }) {
  const { t: _ } = N, o = N.name(r, "start"), j = N.name(r, "end"), q = o + " → " + j;
  return /* @__PURE__ */ f.jsxs("li", { className: "item trip", "data-trip-id": r.trip_id, children: [
    /* @__PURE__ */ f.jsx("span", { className: "dot", children: nn("car-outline") }),
    /* @__PURE__ */ f.jsxs("div", { className: "drive-card", children: [
      /* @__PURE__ */ f.jsxs(
        "button",
        {
          className: "drive-route",
          "aria-label": _("Show route", "Route anzeigen") + " · " + q,
          onClick: () => N.route(r, q),
          children: [
            /* @__PURE__ */ f.jsx("span", { className: "title", children: q }),
            /* @__PURE__ */ f.jsx("span", { children: N.measure(r.distance_km) })
          ]
        }
      ),
      /* @__PURE__ */ f.jsxs("details", { children: [
        /* @__PURE__ */ f.jsxs("summary", { children: [
          r.duration_seconds != null && /* @__PURE__ */ f.jsxs("strong", { children: [
            N.duration(r.duration_seconds),
            " · "
          ] }),
          r.review ? _("Review nearby drive", "Kurze Fahrt prüfen") : _("Details", "Details")
        ] }),
        /* @__PURE__ */ f.jsxs("dl", { children: [
          /* @__PURE__ */ f.jsx("dt", { children: _("From", "Start") }),
          /* @__PURE__ */ f.jsx("dd", { children: r.start_location || o }),
          /* @__PURE__ */ f.jsx("dt", { children: _("To", "Ziel") }),
          /* @__PURE__ */ f.jsx("dd", { children: r.end_location || j }),
          /* @__PURE__ */ f.jsx("dt", { children: _("Departed", "Abfahrt") }),
          /* @__PURE__ */ f.jsx("dd", { children: N.stamp(r.start_time) }),
          /* @__PURE__ */ f.jsx("dt", { children: _("Arrived", "Ankunft") }),
          /* @__PURE__ */ f.jsx("dd", { children: r.end_time ? N.stamp(r.end_time) : "—" }),
          r.duration_seconds != null && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
            /* @__PURE__ */ f.jsx("dt", { children: _("Drive time", "Fahrzeit") }),
            /* @__PURE__ */ f.jsxs("dd", { children: [
              N.duration(r.duration_seconds),
              " ·",
              " ",
              (r.duration_seconds / 3600).toFixed(2),
              " ",
              _("hr", "Std.")
            ] })
          ] }),
          r.average_speed_kmh != null && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
            /* @__PURE__ */ f.jsx("dt", { children: _("Speed", "Tempo") }),
            /* @__PURE__ */ f.jsx("dd", { children: N.measure(r.average_speed_kmh, !0) })
          ] })
        ] })
      ] })
    ] })
  ] });
}
function qy({ rows: r, days: N, ignored: _, host: o }) {
  const { t: j } = o, q = new Intl.DateTimeFormat(j("en-US", "de"), {
    weekday: "long",
    month: "short",
    day: "numeric"
  });
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsx("style", { children: My }),
    N.map((B) => {
      const R = r.filter((T) => T.day === B), O = _.filter((T) => T.day === B), w = R.filter((T) => T.type === "trip"), M = R.length - w.length;
      return /* @__PURE__ */ f.jsxs("section", { className: "visit-day", children: [
        N.length > 1 && /* @__PURE__ */ f.jsx("h2", { className: "day-heading", children: /* @__PURE__ */ f.jsxs("button", { onClick: () => o.day(B), children: [
          q.format(/* @__PURE__ */ new Date(B + "T12:00")),
          /* @__PURE__ */ f.jsxs("small", { children: [
            M,
            " ",
            M === 1 ? j("stop", "Stopp") : j("stops", "Stopps"),
            " ·",
            " ",
            w.length ? o.measure(
              w.reduce((T, A) => T + (A.distance_km || 0), 0)
            ) : j("No drives", "Keine Fahrten")
          ] })
        ] }) }),
        R.length > 0 ? /* @__PURE__ */ f.jsx("ol", { className: "visit-list", children: R.map(
          (T) => T.type === "stop" ? /* @__PURE__ */ f.jsx(Ry, { visit: T, host: o }, T.visit_id) : /* @__PURE__ */ f.jsx(Hy, { drive: T, host: o }, T.trip_id)
        ) }) : N.length === 1 && /* @__PURE__ */ f.jsx("div", { className: "empty", children: j(
          "No confirmed visits or drives.",
          "Keine Aufenthalte oder Fahrten."
        ) }),
        !!O.length && /* @__PURE__ */ f.jsxs("details", { className: "parked", children: [
          /* @__PURE__ */ f.jsxs("summary", { children: [
            O.length,
            " ",
            j("stationary records excluded", "Standzeiten ausgeblendet")
          ] }),
          O.map((T) => /* @__PURE__ */ f.jsxs("div", { children: [
            o.stamp(T.start_time),
            " – ",
            o.stamp(T.end_time)
          ] }, T.start_time))
        ] })
      ] }, B);
    })
  ] });
}
function By(r, N) {
  const _ = dv.createRoot(r);
  return _.render(/* @__PURE__ */ f.jsx(qy, { ...N })), () => _.unmount();
}
function Yy({ host: r, guard: N }) {
  const [_, o] = Nl.useState(), [j, q] = Nl.useState(""), [B, R] = Nl.useState(!1), [O, w] = Nl.useState(), [M, T] = Nl.useState(!1), [A, Y] = Nl.useState(""), [ml, Z] = Nl.useState(""), [X, Al] = Nl.useState(r.target?.points), bl = r.section === "places", vt = bl ? "place" : "customer", jl = bl ? "places" : "customers", Rl = (E) => (E?.customers ?? []).filter((k) => k.kind === "place" === bl), [Ml, $] = Nl.useState(), tl = Nl.useRef(null), _l = Rl(_), Ql = _l.find((E) => E.id === O?.id), Zl = !!O && JSON.stringify(O) !== JSON.stringify(Ql || Yi(bl));
  N.dirty = Zl;
  const et = Nl.useMemo(() => {
    const E = /* @__PURE__ */ new Map();
    for (const k of _?.visits || [])
      k.customer && k.side === "end" && E.set(k.customer, (E.get(k.customer) || 0) + 1);
    return E;
  }, [_]);
  function Ot(E) {
    M || !vv(Zl) || (w(E), Al(void 0), Y(""), Z(""), $(void 0), E && requestAnimationFrame(
      () => tl.current?.scrollIntoView({ block: "nearest" })
    ));
  }
  async function ht(E = "list", k) {
    if (!N.busy) {
      T(!0), N.busy = !0, Y(""), Z("");
      try {
        const I = await r.command({
          action: E,
          ..._ ? { revision: _.revision, payload: k } : {}
        });
        if (o(I), E === "list")
          w(
            X ? void 0 : Rl(I).find((at) => at.id === r.target?.id) ?? Rl(I)[0]
          );
        else {
          const at = E === "save" ? Rl(I).find(
            (ae) => ae.id === (O?.id || Rl(I).at(-1)?.id)
          ) : Rl(I)[0];
          w(at), $(void 0), q(""), R(!1), Al(void 0);
          const At = Rl(I).length - _l.length;
          Z(
            E === "save" ? "Saved. Timeline names updated." : E === "delete" ? (bl ? "Place" : "Customer") + " deleted. Trips preserved." : At + " " + (At === 1 ? vt : jl) + " added. Existing records kept."
          );
        }
      } catch (I) {
        Y(I.message || "Unable to load the customer directory.");
      } finally {
        N.busy = !1, T(!1);
      }
    }
  }
  Nl.useEffect(() => {
    ht();
    const E = (k) => {
      (N.dirty || N.busy) && (k.preventDefault(), k.returnValue = !0);
    };
    return window.addEventListener("beforeunload", E), () => window.removeEventListener("beforeunload", E);
  }, []);
  async function Hl(E) {
    if (E)
      try {
        if (E.size > 4e6) throw Error();
        const k = JSON.parse(await E.text())[jl];
        if (!Array.isArray(k) || !k.length || !k.every(
          (I) => typeof I?.name == "string" && I.kind === "place" === bl
        ))
          throw Error();
        $(k), Y("");
      } catch {
        Y("Choose a " + vt + " JSON export up to 4 MB.");
      }
  }
  function D() {
    const E = document.createElement("a");
    E.download = "Sunrise-" + jl + ".json", E.href = URL.createObjectURL(
      new Blob([JSON.stringify({ [jl]: _l }, null, 2)], {
        type: "application/json"
      })
    ), E.click(), setTimeout(() => URL.revokeObjectURL(E.href), 3e3);
  }
  if (!_)
    return A ? /* @__PURE__ */ f.jsxs("p", { role: "alert", children: [
      A,
      " ",
      /* @__PURE__ */ f.jsx("button", { onClick: () => ht(), children: "Retry" })
    ] }) : /* @__PURE__ */ f.jsx("p", { role: "status", children: "Reading trip history…" });
  if (r.section === "locations")
    return /* @__PURE__ */ f.jsx(Ny, { data: _, host: r });
  const K = _l.filter((E) => !B || E.timelineLocations.length === 0).filter((E) => js(j, E.name, E.contact, E.notes, ...E.timelineAliases)).sort((E, k) => E.name.localeCompare(k.name));
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    A && /* @__PURE__ */ f.jsx("p", { className: "feedback", role: "alert", children: A }),
    ml && /* @__PURE__ */ f.jsx("p", { className: "feedback", role: "status", children: ml }),
    X && /* @__PURE__ */ f.jsx(
      Cy,
      {
        suggestedId: r.target?.id,
        points: X,
        place: bl,
        records: _l,
        review: Ot,
        cancel: () => Al(void 0)
      }
    ),
    /* @__PURE__ */ f.jsxs("div", { className: "workspace", children: [
      /* @__PURE__ */ f.jsxs("section", { className: "box directory", children: [
        /* @__PURE__ */ f.jsxs("div", { className: "row", children: [
          /* @__PURE__ */ f.jsx("h2", { children: bl ? "Known places" : "Customers" }),
          /* @__PURE__ */ f.jsx(
            "button",
            {
              disabled: M,
              className: "primary",
              onClick: () => Ot(Yi(bl)),
              children: "+ New"
            }
          )
        ] }),
        /* @__PURE__ */ f.jsxs("p", { children: [
          _l.length,
          " ",
          _l.length === 1 ? "record" : "records",
          " ·",
          " ",
          _l.filter((E) => !E.timelineLocations.length).length,
          " ",
          "without GPS pins"
        ] }),
        /* @__PURE__ */ f.jsxs("label", { className: "inline", children: [
          /* @__PURE__ */ f.jsx(
            "input",
            {
              type: "checkbox",
              checked: B,
              onChange: (E) => R(E.target.checked)
            }
          ),
          "Only ",
          jl,
          " without GPS pins"
        ] }),
        /* @__PURE__ */ f.jsx(
          "input",
          {
            "aria-label": "Search " + jl,
            type: "search",
            placeholder: "Name, address or alias",
            value: j,
            onChange: (E) => q(E.target.value)
          }
        ),
        /* @__PURE__ */ f.jsxs("div", { className: "list", children: [
          K.map((E) => /* @__PURE__ */ f.jsxs(
            "button",
            {
              disabled: M,
              className: "person",
              "aria-pressed": O?.id === E.id,
              onClick: () => Ot(E),
              children: [
                /* @__PURE__ */ f.jsx("i", { style: { backgroundColor: E.color } }),
                /* @__PURE__ */ f.jsxs("span", { children: [
                  /* @__PURE__ */ f.jsx("strong", { children: E.name }),
                  /* @__PURE__ */ f.jsx("small", { children: E.timelineLocations.length ? E.timelineLocations.length + " GPS · " + E.timelineAliases.length + (E.timelineAliases.length === 1 ? " alias" : " aliases") : "No GPS pin" })
                ] }),
                /* @__PURE__ */ f.jsx("b", { title: "Arrivals", children: et.get(E.id) || 0 })
              ]
            },
            E.id
          )),
          !K.length && /* @__PURE__ */ f.jsx("p", { children: _l.length ? "No " + jl + " match." : bl ? "Add your home, a hotel or a regular stop." : "Import your directory or create your first customer." })
        ] }),
        /* @__PURE__ */ f.jsxs("div", { className: "controls", children: [
          /* @__PURE__ */ f.jsxs("label", { children: [
            "Import ",
            jl,
            /* @__PURE__ */ f.jsx(
              "input",
              {
                disabled: Zl || M,
                type: "file",
                accept: ".json,application/json",
                onChange: (E) => {
                  Hl(E.target.files?.[0]), E.target.value = "";
                }
              }
            )
          ] }),
          Ml && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
            /* @__PURE__ */ f.jsxs("p", { children: [
              "Import ",
              Ml.length,
              " records? Existing names and IDs will be skipped."
            ] }),
            /* @__PURE__ */ f.jsx(
              "button",
              {
                disabled: Zl || M,
                onClick: () => ht("import", Ml),
                children: "Confirm import"
              }
            ),
            /* @__PURE__ */ f.jsx("button", { onClick: () => $(void 0), children: "Cancel" })
          ] }),
          !!_l.length && /* @__PURE__ */ f.jsxs("button", { disabled: M, onClick: D, children: [
            "Export saved ",
            jl
          ] })
        ] })
      ] }),
      /* @__PURE__ */ f.jsx("div", { className: "editor", ref: tl, children: O ? /* @__PURE__ */ f.jsx(
        Ay,
        {
          record: O,
          change: w,
          busy: M,
          dirty: Zl,
          cancel: () => w(Ql ?? Yi(bl)),
          save: () => ht("save", O),
          remove: () => ht("delete", O.id)
        },
        O.id
      ) : /* @__PURE__ */ f.jsxs("p", { children: [
        "Select a ",
        vt,
        " or add one to connect stops across your timeline."
      ] }) }),
      Ql && /* @__PURE__ */ f.jsx(
        _y,
        {
          host: r,
          visits: _.visits.filter((E) => E.customer === Ql.id)
        },
        Ql.id
      )
    ] })
  ] });
}
function Gy(r, N) {
  const _ = dv.createRoot(r), o = { dirty: !1, busy: !1 };
  return _.render(
    /* @__PURE__ */ f.jsxs("div", { className: "sunrise", children: [
      /* @__PURE__ */ f.jsx("style", { children: Dy }),
      /* @__PURE__ */ f.jsx(Yy, { host: N, guard: o })
    ] })
  ), {
    destroy: () => _.unmount(),
    canLeave: () => !o.busy && vv(o.dirty)
  };
}
export {
  Gy as mount,
  By as mountTimeline
};
