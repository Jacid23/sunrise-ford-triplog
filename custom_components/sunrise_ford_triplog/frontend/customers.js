var zs = { exports: {} }, nu = {};
var tv;
function dy() {
  if (tv) return nu;
  tv = 1;
  var r = /* @__PURE__ */ Symbol.for("react.transitional.element"), x = /* @__PURE__ */ Symbol.for("react.fragment");
  function E(o, O, Y) {
    var G = null;
    if (Y !== void 0 && (G = "" + Y), O.key !== void 0 && (G = "" + O.key), "key" in O) {
      Y = {};
      for (var V in O)
        V !== "key" && (Y[V] = O[V]);
    } else Y = O;
    return O = Y.ref, {
      $$typeof: r,
      type: o,
      key: G,
      ref: O !== void 0 ? O : null,
      props: Y
    };
  }
  return nu.Fragment = x, nu.jsx = E, nu.jsxs = E, nu;
}
var ev;
function my() {
  return ev || (ev = 1, zs.exports = dy()), zs.exports;
}
var f = my(), Es = { exports: {} }, I = {};
var av;
function vy() {
  if (av) return I;
  av = 1;
  var r = /* @__PURE__ */ Symbol.for("react.transitional.element"), x = /* @__PURE__ */ Symbol.for("react.portal"), E = /* @__PURE__ */ Symbol.for("react.fragment"), o = /* @__PURE__ */ Symbol.for("react.strict_mode"), O = /* @__PURE__ */ Symbol.for("react.profiler"), Y = /* @__PURE__ */ Symbol.for("react.consumer"), G = /* @__PURE__ */ Symbol.for("react.context"), V = /* @__PURE__ */ Symbol.for("react.forward_ref"), _ = /* @__PURE__ */ Symbol.for("react.suspense"), w = /* @__PURE__ */ Symbol.for("react.memo"), j = /* @__PURE__ */ Symbol.for("react.lazy"), p = /* @__PURE__ */ Symbol.for("react.activity"), R = /* @__PURE__ */ Symbol.for("react.view_transition"), q = Symbol.iterator;
  function yl(m) {
    return m === null || typeof m != "object" ? null : (m = q && m[q] || m["@@iterator"], typeof m == "function" ? m : null);
  }
  var B = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, M = Object.assign, xl = {};
  function ol(m, N, X) {
    this.props = m, this.context = N, this.refs = xl, this.updater = X || B;
  }
  ol.prototype.isReactComponent = {}, ol.prototype.setState = function(m, N) {
    if (typeof m != "object" && typeof m != "function" && m != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, m, N, "setState");
  }, ol.prototype.forceUpdate = function(m) {
    this.updater.enqueueForceUpdate(this, m, "forceUpdate");
  };
  function K() {
  }
  K.prototype = ol.prototype;
  function el(m, N, X) {
    this.props = m, this.context = N, this.refs = xl, this.updater = X || B;
  }
  var Ml = el.prototype = new K();
  Ml.constructor = el, M(Ml, ol.prototype), Ml.isPureReactComponent = !0;
  var Ul = Array.isArray;
  function W() {
  }
  var P = { H: null, A: null, T: null, S: null }, Wl = Object.prototype.hasOwnProperty;
  function Rl(m, N, X) {
    var Z = X.ref;
    return {
      $$typeof: r,
      type: m,
      key: N,
      ref: Z !== void 0 ? Z : null,
      props: X
    };
  }
  function wl(m, N) {
    return Rl(m.type, N, m.props);
  }
  function Vl(m) {
    return typeof m == "object" && m !== null && m.$$typeof === r;
  }
  function Lt(m) {
    var N = { "=": "=0", ":": "=2" };
    return "$" + m.replace(/[=:]/g, function(X) {
      return N[X];
    });
  }
  var Yt = /\/+/g;
  function Cl(m, N) {
    return typeof m == "object" && m !== null && m.key != null ? Lt("" + m.key) : N.toString(36);
  }
  function C(m) {
    switch (m.status) {
      case "fulfilled":
        return m.value;
      case "rejected":
        throw m.reason;
      default:
        switch (typeof m.status == "string" ? m.then(W, W) : (m.status = "pending", m.then(
          function(N) {
            m.status === "pending" && (m.status = "fulfilled", m.value = N);
          },
          function(N) {
            m.status === "pending" && (m.status = "rejected", m.reason = N);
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
  function J(m, N, X, Z, sl) {
    var dl = typeof m;
    (dl === "undefined" || dl === "boolean") && (m = null);
    var vl = !1;
    if (m === null) vl = !0;
    else
      switch (dl) {
        case "bigint":
        case "string":
        case "number":
          vl = !0;
          break;
        case "object":
          switch (m.$$typeof) {
            case r:
            case x:
              vl = !0;
              break;
            case j:
              return vl = m._init, J(
                vl(m._payload),
                N,
                X,
                Z,
                sl
              );
          }
      }
    if (vl)
      return sl = sl(m), vl = Z === "" ? "." + Cl(m, 0) : Z, Ul(sl) ? (X = "", vl != null && (X = vl.replace(Yt, "$&/") + "/"), J(sl, N, X, "", function(ne) {
        return ne;
      })) : sl != null && (Vl(sl) && (sl = wl(
        sl,
        X + (sl.key == null || m && m.key === sl.key ? "" : ("" + sl.key).replace(
          Yt,
          "$&/"
        ) + "/") + vl
      )), N.push(sl)), 1;
    vl = 0;
    var Q = Z === "" ? "." : Z + ":";
    if (Ul(m))
      for (var $ = 0; $ < m.length; $++)
        Z = m[$], dl = Q + Cl(Z, $), vl += J(
          Z,
          N,
          X,
          dl,
          sl
        );
    else if ($ = yl(m), typeof $ == "function")
      for (m = $.call(m), $ = 0; !(Z = m.next()).done; )
        Z = Z.value, dl = Q + Cl(Z, $++), vl += J(
          Z,
          N,
          X,
          dl,
          sl
        );
    else if (dl === "object") {
      if (typeof m.then == "function")
        return J(
          C(m),
          N,
          X,
          Z,
          sl
        );
      throw N = String(m), Error(
        "Objects are not valid as a React child (found: " + (N === "[object Object]" ? "object with keys {" + Object.keys(m).join(", ") + "}" : N) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return vl;
  }
  function k(m, N, X) {
    if (m == null) return m;
    var Z = [], sl = 0;
    return J(m, Z, "", "", function(dl) {
      return N.call(X, dl, sl++);
    }), Z;
  }
  function gl(m) {
    if (m._status === -1) {
      var N = m._result, X = N();
      X.then(
        function(Z) {
          (m._status === 0 || m._status === -1) && (m._status = 1, m._result = Z, X.status === void 0 && (X.status = "fulfilled", X.value = Z));
        },
        function(Z) {
          (m._status === 0 || m._status === -1) && (m._status = 2, m._result = Z, X.status === void 0 && (X.status = "rejected", X.reason = Z));
        }
      ), m._status === -1 && (m._status = 0, m._result = X);
    }
    if (m._status === 1) return m._result.default;
    throw m._result;
  }
  var fl = typeof reportError == "function" ? reportError : function(m) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var N = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof m == "object" && m !== null && typeof m.message == "string" ? String(m.message) : String(m),
        error: m
      });
      if (!window.dispatchEvent(N)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", m);
      return;
    }
    console.error(m);
  };
  function rt(m) {
    var N = P.T, X = {};
    X.types = N !== null ? N.types : null, P.T = X;
    try {
      var Z = m(), sl = P.S;
      sl !== null && sl(X, Z), typeof Z == "object" && Z !== null && typeof Z.then == "function" && Z.then(W, fl);
    } catch (dl) {
      fl(dl);
    } finally {
      N !== null && X.types !== null && (N.types = X.types), P.T = N;
    }
  }
  function D(m) {
    var N = P.T;
    if (N !== null) {
      var X = N.types;
      X === null ? N.types = [m] : X.indexOf(m) === -1 && X.push(m);
    } else rt(D.bind(null, m));
  }
  var Nl = {
    map: k,
    forEach: function(m, N, X) {
      k(
        m,
        function() {
          N.apply(this, arguments);
        },
        X
      );
    },
    count: function(m) {
      var N = 0;
      return k(m, function() {
        N++;
      }), N;
    },
    toArray: function(m) {
      return k(m, function(N) {
        return N;
      }) || [];
    },
    only: function(m) {
      if (!Vl(m))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return m;
    }
  };
  return I.Activity = p, I.Children = Nl, I.Component = ol, I.Fragment = E, I.Profiler = O, I.PureComponent = el, I.StrictMode = o, I.Suspense = _, I.ViewTransition = R, I.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = P, I.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(m) {
      return P.H.useMemoCache(m);
    }
  }, I.addTransitionType = D, I.cache = function(m) {
    return function() {
      return m.apply(null, arguments);
    };
  }, I.cacheSignal = function() {
    return null;
  }, I.cloneElement = function(m, N, X) {
    if (m == null)
      throw Error(
        "The argument must be a React element, but you passed " + m + "."
      );
    var Z = M({}, m.props), sl = m.key;
    if (N != null)
      for (dl in N.key !== void 0 && (sl = "" + N.key), N)
        !Wl.call(N, dl) || dl === "key" || dl === "__self" || dl === "__source" || dl === "ref" && N.ref === void 0 || (Z[dl] = N[dl]);
    var dl = arguments.length - 2;
    if (dl === 1) Z.children = X;
    else if (1 < dl) {
      for (var vl = Array(dl), Q = 0; Q < dl; Q++)
        vl[Q] = arguments[Q + 2];
      Z.children = vl;
    }
    return Rl(m.type, sl, Z);
  }, I.createContext = function(m) {
    return m = {
      $$typeof: G,
      _currentValue: m,
      _currentValue2: m,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, m.Provider = m, m.Consumer = {
      $$typeof: Y,
      _context: m
    }, m;
  }, I.createElement = function(m, N, X) {
    var Z, sl = {}, dl = null;
    if (N != null)
      for (Z in N.key !== void 0 && (dl = "" + N.key), N)
        Wl.call(N, Z) && Z !== "key" && Z !== "__self" && Z !== "__source" && (sl[Z] = N[Z]);
    var vl = arguments.length - 2;
    if (vl === 1) sl.children = X;
    else if (1 < vl) {
      for (var Q = Array(vl), $ = 0; $ < vl; $++)
        Q[$] = arguments[$ + 2];
      sl.children = Q;
    }
    if (m && m.defaultProps)
      for (Z in vl = m.defaultProps, vl)
        sl[Z] === void 0 && (sl[Z] = vl[Z]);
    return Rl(m, dl, sl);
  }, I.createRef = function() {
    return { current: null };
  }, I.forwardRef = function(m) {
    return { $$typeof: V, render: m };
  }, I.isValidElement = Vl, I.lazy = function(m) {
    return {
      $$typeof: j,
      _payload: { _status: -1, _result: m },
      _init: gl
    };
  }, I.memo = function(m, N) {
    return {
      $$typeof: w,
      type: m,
      compare: N === void 0 ? null : N
    };
  }, I.startTransition = rt, I.unstable_useCacheRefresh = function() {
    return P.H.useCacheRefresh();
  }, I.use = function(m) {
    return P.H.use(m);
  }, I.useActionState = function(m, N, X) {
    return P.H.useActionState(m, N, X);
  }, I.useCallback = function(m, N) {
    return P.H.useCallback(m, N);
  }, I.useContext = function(m) {
    return P.H.useContext(m);
  }, I.useDebugValue = function() {
  }, I.useDeferredValue = function(m, N) {
    return P.H.useDeferredValue(m, N);
  }, I.useEffect = function(m, N) {
    return P.H.useEffect(m, N);
  }, I.useEffectEvent = function(m) {
    return P.H.useEffectEvent(m);
  }, I.useId = function() {
    return P.H.useId();
  }, I.useImperativeHandle = function(m, N, X) {
    return P.H.useImperativeHandle(m, N, X);
  }, I.useInsertionEffect = function(m, N) {
    return P.H.useInsertionEffect(m, N);
  }, I.useLayoutEffect = function(m, N) {
    return P.H.useLayoutEffect(m, N);
  }, I.useMemo = function(m, N) {
    return P.H.useMemo(m, N);
  }, I.useOptimistic = function(m, N) {
    return P.H.useOptimistic(m, N);
  }, I.useReducer = function(m, N, X) {
    return P.H.useReducer(m, N, X);
  }, I.useRef = function(m) {
    return P.H.useRef(m);
  }, I.useState = function(m) {
    return P.H.useState(m);
  }, I.useSyncExternalStore = function(m, N, X) {
    return P.H.useSyncExternalStore(
      m,
      N,
      X
    );
  }, I.useTransition = function() {
    return P.H.useTransition();
  }, I.version = "19.3.1", I;
}
var nv;
function As() {
  return nv || (nv = 1, Es.exports = vy()), Es.exports;
}
var jl = As(), xs = { exports: {} }, uu = {}, Ns = { exports: {} }, _s = {};
var uv;
function hy() {
  return uv || (uv = 1, (function(r) {
    function x(C, J) {
      var k = C.length;
      C.push(J);
      l: for (; 0 < k; ) {
        var gl = k - 1 >>> 1, fl = C[gl];
        if (0 < O(fl, J))
          C[gl] = J, C[k] = fl, k = gl;
        else break l;
      }
    }
    function E(C) {
      return C.length === 0 ? null : C[0];
    }
    function o(C) {
      if (C.length === 0) return null;
      var J = C[0], k = C.pop();
      if (k !== J) {
        C[0] = k;
        l: for (var gl = 0, fl = C.length, rt = fl >>> 1; gl < rt; ) {
          var D = 2 * (gl + 1) - 1, Nl = C[D], m = D + 1, N = C[m];
          if (0 > O(Nl, k))
            m < fl && 0 > O(N, Nl) ? (C[gl] = N, C[m] = k, gl = m) : (C[gl] = Nl, C[D] = k, gl = D);
          else if (m < fl && 0 > O(N, k))
            C[gl] = N, C[m] = k, gl = m;
          else break l;
        }
      }
      return J;
    }
    function O(C, J) {
      var k = C.sortIndex - J.sortIndex;
      return k !== 0 ? k : C.id - J.id;
    }
    if (r.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var Y = performance;
      r.unstable_now = function() {
        return Y.now();
      };
    } else {
      var G = Date, V = G.now();
      r.unstable_now = function() {
        return G.now() - V;
      };
    }
    var _ = [], w = [], j = 1, p = null, R = 3, q = !1, yl = !1, B = !1, M = !1, xl = typeof setTimeout == "function" ? setTimeout : null, ol = typeof clearTimeout == "function" ? clearTimeout : null, K = typeof setImmediate < "u" ? setImmediate : null;
    function el(C) {
      for (var J = E(w); J !== null; ) {
        if (J.callback === null) o(w);
        else if (J.startTime <= C)
          o(w), J.sortIndex = J.expirationTime, x(_, J);
        else break;
        J = E(w);
      }
    }
    function Ml(C) {
      if (B = !1, el(C), !yl)
        if (E(_) !== null)
          yl = !0, Ul || (Ul = !0, Vl());
        else {
          var J = E(w);
          J !== null && Cl(Ml, J.startTime - C);
        }
    }
    var Ul = !1, W = -1, P = 5, Wl = -1;
    function Rl() {
      return M ? !0 : !(r.unstable_now() - Wl < P);
    }
    function wl() {
      if (M = !1, Ul) {
        var C = r.unstable_now();
        Wl = C;
        var J = !0;
        try {
          l: {
            yl = !1, B && (B = !1, ol(W), W = -1), q = !0;
            var k = R;
            try {
              t: {
                for (el(C), p = E(_); p !== null && !(p.expirationTime > C && Rl()); ) {
                  var gl = p.callback;
                  if (typeof gl == "function") {
                    p.callback = null, R = p.priorityLevel;
                    var fl = gl(
                      p.expirationTime <= C
                    );
                    if (C = r.unstable_now(), typeof fl == "function") {
                      p.callback = fl, el(C), J = !0;
                      break t;
                    }
                    p === E(_) && o(_), el(C);
                  } else o(_);
                  p = E(_);
                }
                if (p !== null) J = !0;
                else {
                  var rt = E(w);
                  rt !== null && Cl(
                    Ml,
                    rt.startTime - C
                  ), J = !1;
                }
              }
              break l;
            } finally {
              p = null, R = k, q = !1;
            }
            J = void 0;
          }
        } finally {
          J ? Vl() : Ul = !1;
        }
      }
    }
    var Vl;
    if (typeof K == "function")
      Vl = function() {
        K(wl);
      };
    else if (typeof MessageChannel < "u") {
      var Lt = new MessageChannel(), Yt = Lt.port2;
      Lt.port1.onmessage = wl, Vl = function() {
        Yt.postMessage(null);
      };
    } else
      Vl = function() {
        xl(wl, 0);
      };
    function Cl(C, J) {
      W = xl(function() {
        C(r.unstable_now());
      }, J);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(C) {
      C.callback = null;
    }, r.unstable_forceFrameRate = function(C) {
      0 > C || 125 < C ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : P = 0 < C ? Math.floor(1e3 / C) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return R;
    }, r.unstable_next = function(C) {
      switch (R) {
        case 1:
        case 2:
        case 3:
          var J = 3;
          break;
        default:
          J = R;
      }
      var k = R;
      R = J;
      try {
        return C();
      } finally {
        R = k;
      }
    }, r.unstable_requestPaint = function() {
      M = !0;
    }, r.unstable_runWithPriority = function(C, J) {
      switch (C) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          C = 3;
      }
      var k = R;
      R = C;
      try {
        return J();
      } finally {
        R = k;
      }
    }, r.unstable_scheduleCallback = function(C, J, k) {
      var gl = r.unstable_now();
      switch (typeof k == "object" && k !== null ? (k = k.delay, k = typeof k == "number" && 0 < k ? gl + k : gl) : k = gl, C) {
        case 1:
          var fl = -1;
          break;
        case 2:
          fl = 250;
          break;
        case 5:
          fl = 1073741823;
          break;
        case 4:
          fl = 1e4;
          break;
        default:
          fl = 5e3;
      }
      return fl = k + fl, C = {
        id: j++,
        callback: J,
        priorityLevel: C,
        startTime: k,
        expirationTime: fl,
        sortIndex: -1
      }, k > gl ? (C.sortIndex = k, x(w, C), E(_) === null && C === E(w) && (B ? (ol(W), W = -1) : B = !0, Cl(Ml, k - gl))) : (C.sortIndex = fl, x(_, C), yl || q || (yl = !0, Ul || (Ul = !0, Vl()))), C;
    }, r.unstable_shouldYield = Rl, r.unstable_wrapCallback = function(C) {
      var J = R;
      return function() {
        var k = R;
        R = J;
        try {
          return C.apply(this, arguments);
        } finally {
          R = k;
        }
      };
    };
  })(_s)), _s;
}
var iv;
function yy() {
  return iv || (iv = 1, Ns.exports = hy()), Ns.exports;
}
var Os = { exports: {} }, nt = {};
var cv;
function gy() {
  if (cv) return nt;
  cv = 1;
  var r = As();
  function x(j) {
    var p = "https://react.dev/errors/" + j;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var R = 2; R < arguments.length; R++)
        p += "&args[]=" + encodeURIComponent(arguments[R]);
    }
    return "Minified React error #" + j + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function E() {
  }
  var o = {
    d: {
      f: E,
      r: function() {
        throw Error(x(522));
      },
      D: E,
      C: E,
      L: E,
      m: E,
      X: E,
      S: E,
      M: E
    },
    p: 0,
    findDOMNode: null
  }, O = /* @__PURE__ */ Symbol.for("react.portal"), Y = /* @__PURE__ */ Symbol.for("react.recoverable"), G = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function V(j, p, R) {
    var q = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: O,
      key: q == null ? null : q === G ? G : "" + q,
      children: j,
      containerInfo: p,
      implementation: R
    };
  }
  var _ = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function w(j, p) {
    if (j === "font") return "";
    if (typeof p == "string")
      return p === "use-credentials" ? p : "";
  }
  return nt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, nt.browser = function(j) {
    return { $$typeof: Y, _reason: j };
  }, nt.createPortal = function(j, p) {
    var R = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
      throw Error(x(299));
    return V(j, p, null, R);
  }, nt.flushSync = function(j) {
    var p = _.T, R = o.p;
    try {
      if (_.T = null, o.p = 2, j) return j();
    } finally {
      _.T = p, o.p = R, o.d.f();
    }
  }, nt.preconnect = function(j, p) {
    typeof j == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, o.d.C(j, p));
  }, nt.prefetchDNS = function(j) {
    typeof j == "string" && o.d.D(j);
  }, nt.preinit = function(j, p) {
    if (typeof j == "string" && p && typeof p.as == "string") {
      var R = p.as, q = w(R, p.crossOrigin), yl = typeof p.integrity == "string" ? p.integrity : void 0, B = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
      R === "style" ? o.d.S(
        j,
        typeof p.precedence == "string" ? p.precedence : void 0,
        {
          crossOrigin: q,
          integrity: yl,
          fetchPriority: B
        }
      ) : R === "script" && o.d.X(j, {
        crossOrigin: q,
        integrity: yl,
        fetchPriority: B,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0
      });
    }
  }, nt.preinitModule = function(j, p) {
    if (typeof j == "string")
      if (typeof p == "object" && p !== null) {
        if (p.as == null || p.as === "script") {
          var R = w(
            p.as,
            p.crossOrigin
          );
          o.d.M(j, {
            crossOrigin: R,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
            nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
          });
        }
      } else p == null && o.d.M(j);
  }, nt.preload = function(j, p) {
    if (typeof j == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
      var R = p.as, q = w(R, p.crossOrigin);
      o.d.L(j, R, {
        crossOrigin: q,
        integrity: typeof p.integrity == "string" ? p.integrity : void 0,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0,
        type: typeof p.type == "string" ? p.type : void 0,
        fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
        referrerPolicy: typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
        imageSrcSet: typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
        imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
        media: typeof p.media == "string" ? p.media : void 0
      });
    }
  }, nt.preloadModule = function(j, p) {
    if (typeof j == "string")
      if (p) {
        var R = w(p.as, p.crossOrigin);
        o.d.m(j, {
          as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
          crossOrigin: R,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          nonce: typeof p.nonce == "string" ? p.nonce : void 0,
          fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
        });
      } else o.d.m(j);
  }, nt.requestFormReset = function(j) {
    o.d.r(j);
  }, nt.unstable_batchedUpdates = function(j, p) {
    return j(p);
  }, nt.useFormState = function(j, p, R) {
    return _.H.useFormState(j, p, R);
  }, nt.useFormStatus = function() {
    return _.H.useHostTransitionStatus();
  }, nt.version = "19.3.1", nt;
}
var fv;
function by() {
  if (fv) return Os.exports;
  fv = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (x) {
        console.error(x);
      }
  }
  return r(), Os.exports = gy(), Os.exports;
}
var sv;
function Sy() {
  if (sv) return uu;
  sv = 1;
  var r = yy(), x = As(), E = by();
  function o(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        t += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function O(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function Y(l) {
    for (var t = l, e = t; e && !e.alternate; )
      t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function G(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function V(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function _(l) {
    if (Y(l) !== l)
      throw Error(o(188));
  }
  function w(l) {
    var t = l.alternate;
    if (!t) {
      if (t = Y(l), t === null) throw Error(o(188));
      return t !== l ? null : l;
    }
    for (var e = l, a = t; ; ) {
      var n = e.return;
      if (n === null) break;
      var u = n.alternate;
      if (u === null) {
        if (a = n.return, a !== null) {
          e = a;
          continue;
        }
        break;
      }
      if (n.child === u.child) {
        for (u = n.child; u; ) {
          if (u === e) return _(n), l;
          if (u === a) return _(n), t;
          u = u.sibling;
        }
        throw Error(o(188));
      }
      if (e.return !== a.return) e = n, a = u;
      else {
        for (var i = !1, c = n.child; c; ) {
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
        if (!i) {
          for (c = u.child; c; ) {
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
          if (!i) throw Error(o(189));
        }
      }
      if (e.alternate !== a) throw Error(o(190));
    }
    if (e.tag !== 3) throw Error(o(188));
    return e.stateNode.current === e ? l : t;
  }
  function j(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = j(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  function p(l, t, e, a, n, u) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && e(l, a, n, u) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && p(
        l.child,
        t,
        e,
        a,
        n,
        u
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function R(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function q(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function yl(l) {
    var t = [null, null], e = R(l);
    return e === null || B(
      t,
      l,
      e.child,
      { foundSelf: !1 }
    ), t;
  }
  function B(l, t, e, a) {
    for (; e !== null; ) {
      if (e === t) a.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (a.foundSelf) return l[1] = e, !0;
        l[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && B(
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
  function M(l) {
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
  var xl = null, ol = null;
  function K(l, t, e) {
    return l === e ? !0 : l === t ? (xl = l, !0) : !1;
  }
  function el(l, t, e) {
    return l === e ? (ol = l, !1) : l === t ? (ol !== null && (xl = l), !0) : !1;
  }
  function Ml(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function Ul(l, t, e) {
    for (var a = 0, n = l; n; n = e(n)) a++;
    n = 0;
    for (var u = t; u; u = e(u)) n++;
    for (; 0 < a - n; ) l = e(l), a--;
    for (; 0 < n - a; ) t = e(t), n--;
    for (; a--; ) {
      if (l === t || t !== null && l === t.alternate)
        return l;
      l = e(l), t = e(t);
    }
    return null;
  }
  var W = Object.assign, P = /* @__PURE__ */ Symbol.for("react.element"), Wl = /* @__PURE__ */ Symbol.for("react.transitional.element"), Rl = /* @__PURE__ */ Symbol.for("react.portal"), wl = /* @__PURE__ */ Symbol.for("react.fragment"), Vl = /* @__PURE__ */ Symbol.for("react.strict_mode"), Lt = /* @__PURE__ */ Symbol.for("react.profiler"), Yt = /* @__PURE__ */ Symbol.for("react.consumer"), Cl = /* @__PURE__ */ Symbol.for("react.context"), C = /* @__PURE__ */ Symbol.for("react.forward_ref"), J = /* @__PURE__ */ Symbol.for("react.suspense"), k = /* @__PURE__ */ Symbol.for("react.suspense_list"), gl = /* @__PURE__ */ Symbol.for("react.memo"), fl = /* @__PURE__ */ Symbol.for("react.lazy"), rt = /* @__PURE__ */ Symbol.for("react.activity"), D = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Nl = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), m = /* @__PURE__ */ Symbol.for("react.view_transition"), N = /* @__PURE__ */ Symbol.for("react.recoverable"), X = Symbol.iterator;
  function Z(l) {
    return l === null || typeof l != "object" ? null : (l = X && l[X] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var sl = /* @__PURE__ */ Symbol.for("react.client.reference");
  function dl(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === sl ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case wl:
        return "Fragment";
      case Lt:
        return "Profiler";
      case Vl:
        return "StrictMode";
      case J:
        return "Suspense";
      case k:
        return "SuspenseList";
      case rt:
        return "Activity";
      case m:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case Rl:
          return "Portal";
        case Cl:
          return l.displayName || "Context";
        case Yt:
          return (l._context.displayName || "Context") + ".Consumer";
        case C:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case gl:
          return t = l.displayName || null, t !== null ? t : dl(l.type) || "Memo";
        case fl:
          t = l._payload, l = l._init;
          try {
            return dl(l(t));
          } catch {
          }
      }
    return null;
  }
  var vl = Array.isArray, Q = x.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, $ = E.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ne = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Qi = [], ba = -1;
  function wt(l) {
    return { current: l };
  }
  function $l(l) {
    0 > ba || (l.current = Qi[ba], Qi[ba] = null, ba--);
  }
  function _l(l, t) {
    ba++, Qi[ba] = l.current, l.current = t;
  }
  var Kt = wt(null), rn = wt(null), pe = wt(null), cu = wt(null);
  function fu(l, t) {
    switch (_l(pe, t), _l(rn, l), _l(Kt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? rm(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = rm(t), l = om(t, l);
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
    $l(Kt), _l(Kt, l);
  }
  function Sa() {
    $l(Kt), $l(rn), $l(pe);
  }
  function Xi(l) {
    var t = l.memoizedState;
    t !== null && (cn._currentValue = t.memoizedState, _l(cu, l)), t = Kt.current;
    var e = om(t, l.type);
    t !== e && (_l(rn, l), _l(Kt, e));
  }
  function su(l) {
    rn.current === l && ($l(Kt), $l(rn)), cu.current === l && ($l(cu), cn._currentValue = ne);
  }
  var Zi, Cs;
  function Te(l) {
    if (Zi === void 0)
      try {
        throw Error();
      } catch (e) {
        var t = e.stack.trim().match(/\n( *(at )?)/);
        Zi = t && t[1] || "", Cs = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Zi + l + Cs;
  }
  var Vi = !1;
  function Li(l, t) {
    if (!l || Vi) return "";
    Vi = !0;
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
                } catch (A) {
                  var v = A;
                }
                Reflect.construct(l, [], z);
              } else {
                try {
                  z.call();
                } catch (A) {
                  v = A;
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
              } catch (A) {
                v = A;
              }
              (z = l()) && typeof z.catch == "function" && z.catch(function() {
              });
            }
          } catch (A) {
            if (A && v && typeof A.stack == "string")
              return [A.stack, v.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      n && n.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = a.DetermineComponentFrameRoot(), i = u[0], c = u[1];
      if (i && c) {
        var s = i.split(`
`), y = c.split(`
`);
        for (n = a = 0; a < s.length && !s[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < y.length && !y[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === s.length || n === y.length)
          for (a = s.length - 1, n = y.length - 1; 1 <= a && 0 <= n && s[a] !== y[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (s[a] !== y[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || s[a] !== y[n]) {
                  var S = `
` + s[a].replace(" at new ", " at ");
                  return l.displayName && S.includes("<anonymous>") && (S = S.replace("<anonymous>", l.displayName)), S;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      Vi = !1, Error.prepareStackTrace = e;
    }
    return (e = l ? l.displayName || l.name : "") ? Te(e) : "";
  }
  function yv(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return Te(l.type);
      case 16:
        return Te("Lazy");
      case 13:
        return l.child !== t && t !== null ? Te("Suspense Fallback") : Te("Suspense");
      case 19:
        return Te("SuspenseList");
      case 0:
      case 15:
        return Li(l.type, !1);
      case 11:
        return Li(l.type.render, !1);
      case 1:
        return Li(l.type, !0);
      case 31:
        return Te("Activity");
      case 30:
        return Te("ViewTransition");
      default:
        return "";
    }
  }
  function Ds(l) {
    try {
      var t = "", e = null;
      do
        t += yv(l, e), e = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var wi = Object.prototype.hasOwnProperty, Ki = r.unstable_scheduleCallback, Ji = r.unstable_cancelCallback, gv = r.unstable_shouldYield, bv = r.unstable_requestPaint, gt = r.unstable_now, Sv = r.unstable_getCurrentPriorityLevel, Ms = r.unstable_ImmediatePriority, Us = r.unstable_UserBlockingPriority, ru = r.unstable_NormalPriority, pv = r.unstable_LowPriority, Rs = r.unstable_IdlePriority, Tv = r.log, zv = r.unstable_setDisableYieldValue, on = null, bt = null;
  function ze(l) {
    if (typeof Tv == "function" && zv(l), bt && typeof bt.setStrictMode == "function")
      try {
        bt.setStrictMode(on, l);
      } catch {
      }
  }
  var St = Math.clz32 ? Math.clz32 : Nv, Ev = Math.log, xv = Math.LN2;
  function Nv(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (Ev(l) / xv | 0) | 0;
  }
  var ou = 256, du = 262144, mu = 4194304;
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
  function vu(l, t, e) {
    var a = l.pendingLanes;
    if (a === 0) return 0;
    var n = 0, u = l.suspendedLanes, i = l.pingedLanes;
    l = l.warmLanes;
    var c = a & 134217727;
    return c !== 0 ? (a = c & ~u, a !== 0 ? n = Fe(a) : (i &= c, i !== 0 ? n = Fe(i) : e || (e = c & ~l, e !== 0 && (n = Fe(e))))) : (c = a & ~u, c !== 0 ? n = Fe(c) : i !== 0 ? n = Fe(i) : e || (e = a & ~l, e !== 0 && (n = Fe(e)))), n === 0 ? 0 : t !== 0 && t !== n && (t & u) === 0 && (u = n & -n, e = t & -t, u >= e || u === 32 && (e & 4194048) !== 0) ? t : n;
  }
  function dn(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function Hs(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var e = l.entangledLanes;
    if (e !== 0)
      for (l = l.entanglements, e &= t; 0 < e; ) {
        var a = 31 - St(e), n = 1 << a;
        t |= l[a], e &= ~n;
      }
    return t;
  }
  function _v(l, t) {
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
    var l = mu;
    return mu <<= 1, (mu & 62914560) === 0 && (mu = 4194304), l;
  }
  function ki(l) {
    for (var t = [], e = 0; 31 > e; e++) t.push(l);
    return t;
  }
  function mn(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function Ov(l, t, e, a, n, u) {
    var i = l.pendingLanes;
    l.pendingLanes = e, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= e, l.entangledLanes &= e, l.errorRecoveryDisabledLanes &= e, l.shellSuspendCounter = 0;
    var c = l.entanglements, s = l.expirationTimes, y = l.hiddenUpdates;
    for (e = i & ~e; 0 < e; ) {
      var S = 31 - St(e), z = 1 << S;
      c[S] = 0, s[S] = -1;
      var v = y[S];
      if (v !== null)
        for (y[S] = null, S = 0; S < v.length; S++) {
          var b = v[S];
          b !== null && (b.lane &= -536870913);
        }
      e &= ~z;
    }
    a !== 0 && Ys(l, a, 0), u !== 0 && n === 0 && l.tag !== 0 && (l.suspendedLanes |= u & ~(i & ~t));
  }
  function Ys(l, t, e) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - St(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | e & 261930;
  }
  function Bs(l, t) {
    var e = l.entangledLanes |= t;
    for (l = l.entanglements; e; ) {
      var a = 31 - St(e), n = 1 << a;
      n & t | l[a] & t && (l[a] |= t), e &= ~n;
    }
  }
  function Gs(l, t) {
    var e = t & -t;
    return e = (e & 42) !== 0 ? 1 : Fi(e), (e & (l.suspendedLanes | t)) !== 0 ? 0 : e;
  }
  function Fi(l) {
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
  function Wi(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Qs() {
    var l = $.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : km(l.type));
  }
  function Xs(l, t) {
    var e = $.p;
    try {
      return $.p = l, t();
    } finally {
      $.p = e;
    }
  }
  var ue = Math.random().toString(36).slice(2), Il = "__reactFiber$" + ue, ot = "__reactProps$" + ue, pa = "__reactContainer$" + ue, Zs = "__reactEvents$" + ue, Av = "__reactListeners$" + ue, jv = "__reactHandles$" + ue, Vs = "__reactResources$" + ue, vn = "__reactMarker$" + ue, hu = "__reactLoad$" + ue;
  function yu(l) {
    delete l[Il], delete l[ot], delete l[Av], delete l[jv];
  }
  function We(l) {
    var t;
    if (t = l[Il]) return t;
    for (var e = l.parentNode; e; ) {
      if (t = e[pa] || e[Il]) {
        if (e = t.alternate, t.child !== null || e !== null && e.child !== null)
          for (l = Am(l); l !== null; ) {
            if (e = l[Il]) return e;
            l = Am(l);
          }
        return t;
      }
      l = e, e = l.parentNode;
    }
    return null;
  }
  function Ta(l) {
    if (l = l[Il] || l[pa]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function hn(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(o(33));
  }
  function za(l) {
    var t = l[Vs];
    return t || (t = l[Vs] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Kl(l) {
    l[vn] = !0;
  }
  function Ls(l) {
    l[hu] = void 0;
  }
  var ws = /* @__PURE__ */ new Set(), Ks = {};
  function $e(l, t) {
    Ea(l, t), Ea(l + "Capture", t);
  }
  function Ea(l, t) {
    for (Ks[l] = t, l = 0; l < t.length; l++)
      ws.add(t[l]);
  }
  var Cv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Js = {}, ks = {};
  function Dv(l) {
    return wi.call(ks, l) ? !0 : wi.call(Js, l) ? !1 : Cv.test(l) ? ks[l] = !0 : (Js[l] = !0, !1);
  }
  var ml = !1;
  function Fs() {
    var l = ml;
    return ml = !1, l;
  }
  function gu(l, t, e) {
    if (Dv(t))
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
  function bu(l, t, e) {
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
  function pt(l) {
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
  function Mv(l, t, e) {
    var a = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      t
    );
    if (!l.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var n = a.get, u = a.set;
      return Object.defineProperty(l, t, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(i) {
          e = "" + i, u.call(this, i);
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
  function $i(l) {
    if (!l._valueTracker) {
      var t = Ws(l) ? "checked" : "value";
      l._valueTracker = Mv(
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
  var Uv = /[\n"\\]/g;
  function At(l) {
    return l.replace(
      Uv,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Ii(l, t, e, a, n, u, i, c) {
    l.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.type = i : l.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + pt(t)) : l.value !== "" + pt(t) && (l.value = "" + pt(t)) : i !== "submit" && i !== "reset" || l.removeAttribute("value"), t != null ? i === "number" && l.value == t ? Pi(l, pt(l.value)) : Pi(l, pt(t)) : e != null ? Pi(l, pt(e)) : a != null && l.removeAttribute("value"), n == null && u != null && (l.defaultChecked = !!u), n != null && (l.checked = n && typeof n != "function" && typeof n != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.name = "" + pt(c) : l.removeAttribute("name");
  }
  function Is(l, t, e, a, n, u, i, c) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (l.type = u), t != null || e != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        $i(l);
        return;
      }
      e = e != null ? "" + pt(e) : "", t = t != null ? "" + pt(t) : e, c || t === l.value || (l.value = t), l.defaultValue = t;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = c ? l.checked : !!a, l.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (l.name = i), $i(l);
  }
  function Pi(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function xa(l, t, e, a) {
    if (l = l.options, t) {
      t = {};
      for (var n = 0; n < e.length; n++)
        t["$" + e[n]] = !0;
      for (e = 0; e < l.length; e++)
        n = t.hasOwnProperty("$" + l[e].value), l[e].selected !== n && (l[e].selected = n), n && a && (l[e].defaultSelected = !0);
    } else {
      for (e = "" + pt(e), t = null, n = 0; n < l.length; n++) {
        if (l[n].value === e) {
          l[n].selected = !0, a && (l[n].defaultSelected = !0);
          return;
        }
        t !== null || l[n].disabled || (t = l[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Ps(l, t, e) {
    if (t != null && (t = "" + pt(t), t !== l.value && (l.value = t), e == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = e != null ? "" + pt(e) : "";
  }
  function lr(l, t, e, a) {
    if (t == null) {
      if (a != null) {
        if (e != null) throw Error(o(92));
        if (vl(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        e = a;
      }
      e == null && (e = ""), t = e;
    }
    e = pt(t), l.defaultValue = e, a = l.textContent, a === e && a !== "" && a !== null && (l.value = a), $i(l);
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
  var Rv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function tr(l, t, e) {
    var a = t.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, e) : typeof e != "number" || e === 0 || Rv.has(t) ? t === "float" ? l.cssFloat = e : l[t] = ("" + e).trim() : l[t] = e + "px";
  }
  function er(l, t, e) {
    if (t != null && typeof t != "object")
      throw Error(o(62));
    if (l = l.style, e != null) {
      for (var a in e)
        !e.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", ml = !0);
      for (var n in t)
        a = t[n], t.hasOwnProperty(n) && e[n] !== a && (tr(l, n, a), ml = !0);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && tr(l, u, t[u]);
  }
  function lc(l) {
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
  var Hv = /* @__PURE__ */ new Map([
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
  ]), qv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Su(l) {
    return qv.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Jt() {
  }
  var tc = null;
  function ec(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var _a = null, Oa = null;
  function ar(l) {
    var t = Ta(l);
    if (t && (l = t.stateNode)) {
      var e = l[ot] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (Ii(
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
              'input[name="' + At(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < e.length; t++) {
              var a = e[t];
              if (a !== l && a.form === l.form) {
                var n = a[ot] || null;
                if (!n) throw Error(o(90));
                Ii(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name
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
          t = e.value, t != null && xa(l, !!e.multiple, t, !1);
      }
    }
  }
  var ac = !1;
  function nr(l, t, e) {
    if (ac) return l(t, e);
    ac = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (ac = !1, (_a !== null || Oa !== null) && (Si(), _a && (t = _a, l = Oa, Oa = _a = null, ar(t), l)))
        for (t = 0; t < l.length; t++) ar(l[t]);
    }
  }
  function yn(l, t) {
    var e = l.stateNode;
    if (e === null) return null;
    var a = e[ot] || null;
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
  var ce = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), nc = !1;
  if (ce)
    try {
      var gn = {};
      Object.defineProperty(gn, "passive", {
        get: function() {
          nc = !0;
        }
      }), window.addEventListener("test", gn, gn), window.removeEventListener("test", gn, gn);
    } catch {
      nc = !1;
    }
  var Ee = null, uc = null, pu = null;
  function ur() {
    if (pu) return pu;
    var l, t = uc, e = t.length, a, n = "value" in Ee ? Ee.value : Ee.textContent, u = n.length;
    for (l = 0; l < e && t[l] === n[l]; l++) ;
    var i = e - l;
    for (a = 1; a <= i && t[e - a] === n[u - a]; a++) ;
    return pu = n.slice(l, 1 < a ? 1 - a : void 0);
  }
  function Tu(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function zu() {
    return !0;
  }
  function ir() {
    return !1;
  }
  function it(l) {
    function t(e, a, n, u, i) {
      this._reactName = e, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = i, this.currentTarget = null;
      for (var c in l)
        l.hasOwnProperty(c) && (e = l[c], this[c] = e ? e(u) : u[c]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? zu : ir, this.isPropagationStopped = ir, this;
    }
    return W(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = zu);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = zu);
      },
      persist: function() {
      },
      isPersistent: zu
    }), t;
  }
  var xe = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Eu = it(xe), bn = W({}, xe, { view: 0, detail: 0 }), Yv = it(bn), ic, cc, Sn, xu = W({}, bn, {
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
    getModifierState: sc,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== Sn && (Sn && l.type === "mousemove" ? (ic = l.screenX - Sn.screenX, cc = l.screenY - Sn.screenY) : cc = ic = 0, Sn = l), ic);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : cc;
    }
  }), cr = it(xu), Bv = W({}, xu, { dataTransfer: 0 }), Gv = it(Bv), Qv = W({}, bn, { relatedTarget: 0 }), fc = it(Qv), Xv = W({}, xe, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Zv = it(Xv), Vv = W({}, xe, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), Lv = it(Vv), wv = W({}, xe, { data: 0 }), fr = it(wv), Kv = {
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
  }, Jv = {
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
  }, kv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Fv(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = kv[l]) ? !!t[l] : !1;
  }
  function sc() {
    return Fv;
  }
  var Wv = W({}, bn, {
    key: function(l) {
      if (l.key) {
        var t = Kv[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = Tu(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? Jv[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: sc,
    charCode: function(l) {
      return l.type === "keypress" ? Tu(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? Tu(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), $v = it(Wv), Iv = W({}, xu, {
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
  }), sr = it(Iv), Pv = W({}, xe, { submitter: 0 }), l0 = it(Pv), t0 = W({}, bn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: sc
  }), e0 = it(t0), a0 = W({}, xe, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), n0 = it(a0), u0 = W({}, xu, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), i0 = it(u0), c0 = W({}, xe, {
    newState: 0,
    oldState: 0,
    source: 0
  }), f0 = it(c0), s0 = [9, 13, 27, 32], rc = ce && "CompositionEvent" in window, pn = null;
  ce && "documentMode" in document && (pn = document.documentMode);
  var r0 = ce && "TextEvent" in window && !pn, rr = ce && (!rc || pn && 8 < pn && 11 >= pn), or = " ", dr = !1;
  function mr(l, t) {
    switch (l) {
      case "keyup":
        return s0.indexOf(t.keyCode) !== -1;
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
  function vr(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var Aa = !1;
  function o0(l, t) {
    switch (l) {
      case "compositionend":
        return vr(t);
      case "keypress":
        return t.which !== 32 ? null : (dr = !0, or);
      case "textInput":
        return l = t.data, l === or && dr ? null : l;
      default:
        return null;
    }
  }
  function d0(l, t) {
    if (Aa)
      return l === "compositionend" || !rc && mr(l, t) ? (l = ur(), pu = uc = Ee = null, Aa = !1, l) : null;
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
        return rr && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var m0 = {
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
  function hr(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!m0[l.type] : t === "textarea";
  }
  function yr(l, t, e, a) {
    _a ? Oa ? Oa.push(a) : Oa = [a] : _a = a, t = Ni(t, "onChange"), 0 < t.length && (e = new Eu(
      "onChange",
      "change",
      null,
      e,
      a
    ), l.push({ event: e, listeners: t }));
  }
  var Tn = null, zn = null;
  function v0(l) {
    nm(l, 0);
  }
  function Nu(l) {
    var t = hn(l);
    if ($s(t)) return l;
  }
  function gr(l, t) {
    if (l === "change") return t;
  }
  var br = !1;
  if (ce) {
    var oc;
    if (ce) {
      var dc = "oninput" in document;
      if (!dc) {
        var Sr = document.createElement("div");
        Sr.setAttribute("oninput", "return;"), dc = typeof Sr.oninput == "function";
      }
      oc = dc;
    } else oc = !1;
    br = oc && (!document.documentMode || 9 < document.documentMode);
  }
  function pr() {
    Tn && (Tn.detachEvent("onpropertychange", Tr), zn = Tn = null);
  }
  function Tr(l) {
    if (l.propertyName === "value" && Nu(zn)) {
      var t = [];
      yr(
        t,
        zn,
        l,
        ec(l)
      ), nr(v0, t);
    }
  }
  function h0(l, t, e) {
    l === "focusin" ? (pr(), Tn = t, zn = e, Tn.attachEvent("onpropertychange", Tr)) : l === "focusout" && pr();
  }
  function y0(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return Nu(zn);
  }
  function g0(l, t) {
    if (l === "click") return Nu(t);
  }
  function b0(l, t) {
    if (l === "input" || l === "change")
      return Nu(t);
  }
  function S0(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var Tt = typeof Object.is == "function" ? Object.is : S0;
  function En(l, t) {
    if (Tt(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var e = Object.keys(l), a = Object.keys(t);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var n = e[a];
      if (!wi.call(t, n) || !Tt(l[n], t[n]))
        return !1;
    }
    return !0;
  }
  function mc(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function zr(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function Er(l, t) {
    var e = zr(l);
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
      e = zr(e);
    }
  }
  function xr(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? xr(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Nr(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = mc(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var e = typeof t.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) l = t.contentWindow;
      else break;
      t = mc(l.document);
    }
    return t;
  }
  function vc(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var p0 = ce && "documentMode" in document && 11 >= document.documentMode, ja = null, hc = null, xn = null, yc = !1;
  function _r(l, t, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    yc || ja == null || ja !== mc(a) || (a = ja, "selectionStart" in a && vc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), xn && En(xn, a) || (xn = a, a = Ni(hc, "onSelect"), 0 < a.length && (t = new Eu(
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
  }, gc = {}, Or = {};
  ce && (Or = document.createElement("div").style, "AnimationEvent" in window || (delete Ca.animationend.animation, delete Ca.animationiteration.animation, delete Ca.animationstart.animation), "TransitionEvent" in window || delete Ca.transitionend.transition);
  function Pe(l) {
    if (gc[l]) return gc[l];
    if (!Ca[l]) return l;
    var t = Ca[l], e;
    for (e in t)
      if (t.hasOwnProperty(e) && e in Or)
        return gc[l] = t[e];
    return l;
  }
  var Ar = Pe("animationend"), jr = Pe("animationiteration"), Cr = Pe("animationstart"), T0 = Pe("transitionrun"), z0 = Pe("transitionstart"), E0 = Pe("transitioncancel"), Dr = Pe("transitionend"), Mr = /* @__PURE__ */ new Map(), bc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  bc.push("scrollEnd");
  function Bt(l, t) {
    Mr.set(l, t), $e(t, [l]);
  }
  var x0 = 0;
  function fe(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Zt.identifierPrefix;
    var e = x0++;
    return l = "_" + l + "t_" + e.toString(32) + "_", t.autoName = l;
  }
  function Ur(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, e = Wa;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var n = l[e[a]];
        if (n != null) {
          if (n === "none") return "none";
          t = t == null ? n : t + (" " + n);
        }
      }
    return t ?? l.default;
  }
  function se(l, t) {
    return l = Ur(l), t = Ur(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var _u = typeof reportError == "function" ? reportError : function(l) {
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
  }, jt = [], Da = 0, Sc = 0;
  function Ou() {
    for (var l = Da, t = Sc = Da = 0; t < l; ) {
      var e = jt[t];
      jt[t++] = null;
      var a = jt[t];
      jt[t++] = null;
      var n = jt[t];
      jt[t++] = null;
      var u = jt[t];
      if (jt[t++] = null, a !== null && n !== null) {
        var i = a.pending;
        i === null ? n.next = n : (n.next = i.next, i.next = n), a.pending = n;
      }
      u !== 0 && Rr(e, n, u);
    }
  }
  function Au(l, t, e, a) {
    jt[Da++] = l, jt[Da++] = t, jt[Da++] = e, jt[Da++] = a, Sc |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function pc(l, t, e, a) {
    return Au(l, t, e, a), ju(l);
  }
  function la(l, t) {
    return Au(l, null, null, t), ju(l);
  }
  function Rr(l, t, e) {
    l.lanes |= e;
    var a = l.alternate;
    a !== null && (a.lanes |= e);
    for (var n = !1, u = l.return; u !== null; )
      u.childLanes |= e, a = u.alternate, a !== null && (a.childLanes |= e), u.tag === 22 && (l = u.stateNode, l === null || l._visibility & 1 || (n = !0)), l = u, u = u.return;
    return l.tag === 3 ? (u = l.stateNode, n && t !== null && (n = 31 - St(e), l = u.hiddenUpdates, a = l[n], a === null ? l[n] = [t] : a.push(t), t.lane = e | 536870912), u) : null;
  }
  function ju(l) {
    if (50 < Kn)
      throw Kn = 0, bi = null, Error(o(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Ma = {};
  function N0(l, t, e, a) {
    this.tag = l, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function dt(l, t, e, a) {
    return new N0(l, t, e, a);
  }
  function Tc(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function re(l, t) {
    var e = l.alternate;
    return e === null ? (e = dt(
      l.tag,
      t,
      l.key,
      l.mode
    ), e.elementType = l.elementType, e.type = l.type, e.stateNode = l.stateNode, e.alternate = l, l.alternate = e) : (e.pendingProps = t, e.type = l.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = l.flags & 1206910976, e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, t = l.dependencies, e.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, e.sibling = l.sibling, e.index = l.index, e.ref = l.ref, e.refCleanup = l.refCleanup, e;
  }
  function Hr(l, t) {
    l.flags &= 1206910978;
    var e = l.alternate;
    return e === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, l.type = e.type, t = e.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Cu(l, t, e, a, n, u) {
    var i = 0;
    if (a = l, typeof a == "function") Tc(a) && (i = 1);
    else if (typeof a == "string")
      i = Ph(
        l,
        e,
        Kt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (a) {
        case rt:
          return l = dt(31, e, t, n), l.elementType = rt, l.lanes = u, l;
        case wl:
          return ta(e.children, n, u, t);
        case Vl:
          i = 8, n |= 24;
          break;
        case Lt:
          return l = dt(12, e, t, n | 2), l.elementType = Lt, l.lanes = u, l;
        case J:
          return l = dt(13, e, t, n), l.elementType = J, l.lanes = u, l;
        case k:
          return l = dt(19, e, t, n), l.elementType = k, l.lanes = u, l;
        case D:
        case m:
          return l = n | 32, l = dt(30, e, t, l), l.elementType = m, l.lanes = u, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Cl:
                i = 10;
                break l;
              case Yt:
                i = 9;
                break l;
              case C:
                i = 11;
                break l;
              case gl:
                i = 14;
                break l;
              case fl:
                i = 16, a = null;
                break l;
            }
          i = 29, e = Error(
            o(130, l === null ? "null" : typeof l, "")
          ), a = null;
      }
    return t = dt(i, e, t, n), t.elementType = l, t.type = a, t.lanes = u, t;
  }
  function ta(l, t, e, a) {
    return l = dt(7, l, a, t), l.lanes = e, l;
  }
  function zc(l, t, e) {
    return l = dt(6, l, null, t), l.lanes = e, l;
  }
  function qr(l) {
    var t = dt(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function Ec(l, t, e) {
    return t = dt(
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
  var Yr = /* @__PURE__ */ new WeakMap();
  function Ct(l, t) {
    if (typeof l == "object" && l !== null) {
      var e = Yr.get(l);
      return e !== void 0 ? e : (t = {
        value: l,
        source: t,
        stack: Ds(t)
      }, Yr.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: Ds(t)
    };
  }
  var Ua = [], Ra = 0, Du = null, Nn = 0, Dt = [], Mt = 0, Ne = null, kt = 1, Ft = "";
  function oe(l, t) {
    Ua[Ra++] = Nn, Ua[Ra++] = Du, Du = l, Nn = t;
  }
  function Br(l, t, e) {
    Dt[Mt++] = kt, Dt[Mt++] = Ft, Dt[Mt++] = Ne, Ne = l;
    var a = kt;
    l = Ft;
    var n = 32 - St(a) - 1;
    a &= ~(1 << n), e += 1;
    var u = 32 - St(t) + n;
    if (30 < u) {
      var i = n - n % 5;
      u = (a & (1 << i) - 1).toString(32), a >>= i, n -= i, kt = 1 << 32 - St(t) + n | e << n | a, Ft = u + l;
    } else
      kt = 1 << u | e << n | a, Ft = l;
  }
  function Mu(l) {
    l.return !== null && (oe(l, 1), Br(l, 1, 0));
  }
  function xc(l) {
    for (; l === Du; )
      Du = Ua[--Ra], Ua[Ra] = null, Nn = Ua[--Ra], Ua[Ra] = null;
    for (; l === Ne; )
      Ne = Dt[--Mt], Dt[Mt] = null, Ft = Dt[--Mt], Dt[Mt] = null, kt = Dt[--Mt], Dt[Mt] = null;
  }
  function Gr(l, t) {
    Dt[Mt++] = kt, Dt[Mt++] = Ft, Dt[Mt++] = Ne, kt = t.id, Ft = t.overflow, Ne = l;
  }
  var Jl = null, Ol = null, al = !1, _e = null, Ut = !1, Nc = Error(o(519));
  function Oe(l) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw _n(Ct(t, l)), Nc;
  }
  function Qr(l) {
    var t = l.stateNode, e = l.type, a = l.memoizedProps;
    switch (t[Il] = l, t[ot] = a, e) {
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
        for (e = 0; e < kn.length; e++)
          ul(kn[e], t);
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
        ul("invalid", t), lr(t, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || t.textContent === "" + e || a.suppressHydrationWarning === !0 || fm(t.textContent, e) ? (a.popover != null && (ul("beforetoggle", t), ul("toggle", t)), a.onScroll != null && ul("scroll", t), a.onScrollEnd != null && ul("scrollend", t), a.onClick != null && (t.onclick = Jt), t = !0) : t = !1, t || Oe(l, !0);
  }
  function Uu(l) {
    for (Jl = l.return; Jl; )
      switch (Jl.tag) {
        case 5:
        case 31:
        case 13:
          Ut = !1;
          return;
        case 27:
        case 3:
          Ut = !0;
          return;
        default:
          Jl = Jl.return;
      }
  }
  function Ha(l) {
    if (l !== Jl) return !1;
    if (!al) return Uu(l), al = !0, !1;
    var t = l.tag, e;
    if ((e = t !== 3 && t !== 27) && ((e = t === 5) && (e = l.type, e = !(e !== "form" && e !== "button") || es(l.type, l.memoizedProps)), e = !e), e && Ol && Oe(l), Uu(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(o(317));
      Ol = Om(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(o(317));
      Ol = Om(l);
    } else
      t === 27 ? (t = Ol, Ve(l.type) ? (l = os, os = null, Ol = l) : Ol = t) : Ol = Jl ? Ht(l.stateNode.nextSibling) : null;
    return !0;
  }
  function ea() {
    Ol = Jl = null, al = !1;
  }
  function _c() {
    var l = _e;
    return l !== null && (ht === null ? ht = l : ht.push.apply(
      ht,
      l
    ), _e = null), l;
  }
  function _n(l) {
    _e === null ? _e = [l] : _e.push(l);
  }
  var Oc = wt(null), aa = null, de = null;
  function Ae(l, t, e) {
    _l(Oc, t._currentValue), t._currentValue = e;
  }
  function me(l) {
    l._currentValue = Oc.current, $l(Oc);
  }
  function Ru(l, t, e) {
    for (; l !== null; ) {
      var a = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === e) break;
      l = l.return;
    }
  }
  function Ac(l, t, e, a) {
    var n = l.child;
    for (n !== null && (n.return = l); n !== null; ) {
      var u = n.dependencies;
      if (u !== null) {
        var i = n.child;
        u = u.firstContext;
        l: for (; u !== null; ) {
          var c = u;
          u = n;
          for (var s = 0; s < t.length; s++)
            if (c.context === t[s]) {
              u.lanes |= e, c = u.alternate, c !== null && (c.lanes |= e), Ru(
                u.return,
                e,
                l
              ), a || (i = null);
              break l;
            }
          u = c.next;
        }
      } else if (n.tag === 18) {
        if (i = n.return, i === null) throw Error(o(341));
        i.lanes |= e, u = i.alternate, u !== null && (u.lanes |= e), Ru(i, e, l), i = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= e, i = n.alternate, i !== null && (i.lanes |= e), Ru(
          n.return,
          e,
          l
        ), i = n.child, i = i !== null ? i.sibling : null) : i = n.child;
      if (i !== null) i.return = n;
      else
        for (i = n; i !== null; ) {
          if (i === l) {
            i = null;
            break;
          }
          if (n = i.sibling, n !== null) {
            n.return = i.return, i = n;
            break;
          }
          i = i.return;
        }
      n = i;
    }
  }
  function na(l, t, e, a) {
    l = null;
    for (var n = t, u = !1; n !== null; ) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var i = n.alternate;
        if (i === null) throw Error(o(387));
        if (i = i.memoizedProps, i !== null) {
          var c = n.type;
          Tt(n.pendingProps.value, i.value) || (l !== null ? l.push(c) : l = [c]);
        }
      } else if (n === cu.current) {
        if (i = n.alternate, i === null) throw Error(o(387));
        i.memoizedState.memoizedState !== n.memoizedState.memoizedState && (l !== null ? l.push(cn) : l = [cn]);
      }
      n = n.return;
    }
    return l !== null && Ac(
      t,
      l,
      e,
      a
    ), t.flags |= 262144, l !== null;
  }
  function Hu(l) {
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
  function ua(l) {
    aa = l, de = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function Pl(l) {
    return Xr(aa, l);
  }
  function qu(l, t) {
    return aa === null && ua(l), Xr(l, t);
  }
  function Xr(l, t) {
    var e = t._currentValue;
    if (t = { context: t, memoizedValue: e, next: null }, de === null) {
      if (l === null) throw Error(o(308));
      de = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else de = de.next = t;
    return e;
  }
  var _0 = typeof AbortController < "u" ? AbortController : function() {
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
  }, O0 = r.unstable_scheduleCallback, A0 = r.unstable_NormalPriority, Gl = {
    $$typeof: Cl,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function jc() {
    return {
      controller: new _0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function On(l) {
    l.refCount--, l.refCount === 0 && O0(A0, function() {
      l.controller.abort();
    });
  }
  function Zr(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var e = l.transitionTypes;
      for (e === null && (e = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var a = t[l];
        e.indexOf(a) === -1 && e.push(a);
      }
    }
  }
  var An = null;
  function j0(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var jn = null, Cc = 0, ia = 0, qa = null;
  function C0(l, t) {
    if (jn === null) {
      var e = jn = [];
      Cc = 0, ia = Jf(), qa = {
        status: "pending",
        value: void 0,
        then: function(a) {
          e.push(a);
        }
      };
    }
    return Cc++, t.then(Vr, Vr), t;
  }
  function Vr() {
    if (--Cc === 0 && (An = null, jn !== null)) {
      qa !== null && (qa.status = "fulfilled");
      var l = jn;
      jn = null, ia = 0, qa = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function D0(l, t) {
    var e = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        e.push(n);
      }
    };
    return l.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var n = 0; n < e.length; n++) (0, e[n])(t);
      },
      function(n) {
        for (a.status = "rejected", a.reason = n, n = 0; n < e.length; n++)
          (0, e[n])(void 0);
      }
    ), a;
  }
  var Lr = Q.S;
  Q.S = function(l, t) {
    if (Yd = gt(), typeof t == "object" && t !== null && typeof t.then == "function" && C0(l, t), An !== null)
      for (var e = ln; e !== null; )
        Zr(e, An), e = e.next;
    if (e = l.types, e !== null) {
      for (var a = ln; a !== null; )
        Zr(a, e), a = a.next;
      if (ia !== 0) {
        a = An, a === null && (a = An = []);
        for (var n = 0; n < e.length; n++) {
          var u = e[n];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    Lr !== null && Lr(l, t);
  };
  var ca = wt(null);
  function Dc() {
    var l = ca.current;
    return l !== null ? l : El.pooledCache;
  }
  function Yu(l, t) {
    t === null ? _l(ca, ca.current) : _l(ca, t.pool);
  }
  function wr() {
    var l = Dc();
    return l === null ? null : { parent: Gl._currentValue, pool: l };
  }
  var Ya = Error(o(460)), Mc = Error(o(474)), Bu = Error(o(542)), Gu = { then: function() {
  } };
  function Kr(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function Jr(l, t, e) {
    switch (e = l[e], e === void 0 ? l.push(t) : e !== t && (t.then(Jt, Jt), t = e), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, Fr(l), l === void 0 && !("reason" in t) ? Error(o(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Jt, Jt);
        else {
          if (l = El, l !== null && 100 < l.shellSuspendCounter)
            throw Error(o(482));
          l = t, l.status = "pending", l.then(
            function(a) {
              if (t.status === "pending") {
                var n = t;
                n.status = "fulfilled", n.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var n = t;
                n.status = "rejected", n.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw l = t.reason, Fr(l), l;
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
  function kr() {
    if (sa === null) throw Error(o(459));
    var l = sa;
    return sa = null, l;
  }
  function Fr(l) {
    if (l === Ya || l === Bu)
      throw Error(o(483));
  }
  var Ba = null, Cn = 0;
  function Qu(l) {
    var t = Cn;
    return Cn += 1, Ba === null && (Ba = []), Jr(Ba, l, t);
  }
  function je(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Xu(l, t) {
    throw t.$$typeof === P ? Error(o(525)) : (l = Object.prototype.toString.call(t), Error(
      o(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function Wr(l) {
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
    function n(h, d) {
      return h = re(h, d), h.index = 0, h.sibling = null, h;
    }
    function u(h, d, g) {
      return h.index = g, l ? (g = h.alternate, g !== null ? (g = g.index, g < d ? (h.flags |= 2, d) : g) : (h.flags |= 134217730, d)) : (h.flags |= 1048576, d);
    }
    function i(h) {
      return l && h.alternate === null && (h.flags |= 134217730), h;
    }
    function c(h, d, g, T) {
      return d === null || d.tag !== 6 ? (d = zc(g, h.mode, T), d.return = h, d) : (d = n(d, g), d.return = h, d);
    }
    function s(h, d, g, T) {
      var U = g.type;
      return U === wl ? (h = S(
        h,
        d,
        g.props.children,
        T,
        g.key
      ), je(h, g), h) : d !== null && (d.elementType === U || typeof U == "object" && U !== null && U.$$typeof === fl && fa(U) === d.type) ? (d = n(d, g.props), je(d, g), d.return = h, d) : (d = Cu(
        g.type,
        g.key,
        g.props,
        null,
        h.mode,
        T
      ), je(d, g), d.return = h, d);
    }
    function y(h, d, g, T) {
      return d === null || d.tag !== 4 || d.stateNode.containerInfo !== g.containerInfo || d.stateNode.implementation !== g.implementation ? (d = Ec(g, h.mode, T), d.return = h, d) : (d = n(d, g.children || []), d.return = h, d);
    }
    function S(h, d, g, T, U) {
      return d === null || d.tag !== 7 ? (d = ta(
        g,
        h.mode,
        T,
        U
      ), d.return = h, d) : (d = n(d, g), d.return = h, d);
    }
    function z(h, d, g) {
      if (typeof d == "string" && d !== "" || typeof d == "number" || typeof d == "bigint")
        return d = zc(
          "" + d,
          h.mode,
          g
        ), d.return = h, d;
      if (typeof d == "object" && d !== null) {
        switch (d.$$typeof) {
          case Wl:
            return g = Cu(
              d.type,
              d.key,
              d.props,
              null,
              h.mode,
              g
            ), je(g, d), g.return = h, g;
          case Rl:
            return d = Ec(
              d,
              h.mode,
              g
            ), d.return = h, d;
          case fl:
            return d = fa(d), z(h, d, g);
        }
        if (vl(d) || Z(d))
          return d = ta(
            d,
            h.mode,
            g,
            null
          ), d.return = h, d;
        if (typeof d.then == "function")
          return z(h, Qu(d), g);
        if (d.$$typeof === Cl)
          return z(
            h,
            qu(h, d),
            g
          );
        Xu(h, d);
      }
      return null;
    }
    function v(h, d, g, T) {
      var U = d !== null ? d.key : null;
      if (typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint")
        return U !== null ? null : c(h, d, "" + g, T);
      if (typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case Wl:
            return g.key === U ? s(h, d, g, T) : null;
          case Rl:
            return g.key === U ? y(h, d, g, T) : null;
          case fl:
            return g = fa(g), v(h, d, g, T);
        }
        if (vl(g) || Z(g))
          return U !== null ? null : S(h, d, g, T, null);
        if (typeof g.then == "function")
          return v(
            h,
            d,
            Qu(g),
            T
          );
        if (g.$$typeof === Cl)
          return v(
            h,
            d,
            qu(h, g),
            T
          );
        Xu(h, g);
      }
      return null;
    }
    function b(h, d, g, T, U) {
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return h = h.get(g) || null, c(d, h, "" + T, U);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case Wl:
            return h = h.get(
              T.key === null ? g : T.key
            ) || null, s(d, h, T, U);
          case Rl:
            return h = h.get(
              T.key === null ? g : T.key
            ) || null, y(d, h, T, U);
          case fl:
            return T = fa(T), b(
              h,
              d,
              g,
              T,
              U
            );
        }
        if (vl(T) || Z(T))
          return h = h.get(g) || null, S(d, h, T, U, null);
        if (typeof T.then == "function")
          return b(
            h,
            d,
            g,
            Qu(T),
            U
          );
        if (T.$$typeof === Cl)
          return b(
            h,
            d,
            g,
            qu(d, T),
            U
          );
        Xu(d, T);
      }
      return null;
    }
    function A(h, d, g, T) {
      for (var U = null, cl = null, L = d, F = d = 0, Zl = null; L !== null && F < g.length; F++) {
        L.index > F ? (Zl = L, L = null) : Zl = L.sibling;
        var rl = v(
          h,
          L,
          g[F],
          T
        );
        if (rl === null) {
          L === null && (L = Zl);
          break;
        }
        l && L && rl.alternate === null && t(h, L), d = u(rl, d, F), cl === null ? U = rl : cl.sibling = rl, cl = rl, L = Zl;
      }
      if (F === g.length)
        return e(h, L), al && oe(h, F), U;
      if (L === null) {
        for (; F < g.length; F++)
          L = z(h, g[F], T), L !== null && (d = u(
            L,
            d,
            F
          ), cl === null ? U = L : cl.sibling = L, cl = L);
        return al && oe(h, F), U;
      }
      for (L = a(L); F < g.length; F++)
        Zl = b(
          L,
          h,
          F,
          g[F],
          T
        ), Zl !== null && (l && (rl = Zl.alternate, rl !== null && L.delete(rl.key === null ? F : rl.key)), d = u(
          Zl,
          d,
          F
        ), cl === null ? U = Zl : cl.sibling = Zl, cl = Zl);
      return l && L.forEach(function(ke) {
        return t(h, ke);
      }), al && oe(h, F), U;
    }
    function H(h, d, g, T) {
      if (g == null) throw Error(o(151));
      for (var U = null, cl = null, L = d, F = d = 0, Zl = null, rl = g.next(); L !== null && !rl.done; F++, rl = g.next()) {
        L.index > F ? (Zl = L, L = null) : Zl = L.sibling;
        var ke = v(h, L, rl.value, T);
        if (ke === null) {
          L === null && (L = Zl);
          break;
        }
        l && L && ke.alternate === null && t(h, L), d = u(ke, d, F), cl === null ? U = ke : cl.sibling = ke, cl = ke, L = Zl;
      }
      if (rl.done)
        return e(h, L), al && oe(h, F), U;
      if (L === null) {
        for (; !rl.done; F++, rl = g.next())
          rl = z(h, rl.value, T), rl !== null && (d = u(rl, d, F), cl === null ? U = rl : cl.sibling = rl, cl = rl);
        return al && oe(h, F), U;
      }
      for (L = a(L); !rl.done; F++, rl = g.next())
        rl = b(L, h, F, rl.value, T), rl !== null && (l && (Zl = rl.alternate, Zl !== null && L.delete(
          Zl.key === null ? F : Zl.key
        )), d = u(rl, d, F), cl === null ? U = rl : cl.sibling = rl, cl = rl);
      return l && L.forEach(function(oy) {
        return t(h, oy);
      }), al && oe(h, F), U;
    }
    function tl(h, d, g, T) {
      if (typeof g == "object" && g !== null && g.type === wl && g.key === null && g.props.ref === void 0 && (g = g.props.children), typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case Wl:
            l: {
              for (var U = g.key; d !== null; ) {
                if (d.key === U) {
                  if (U = g.type, U === wl) {
                    if (d.tag === 7) {
                      e(
                        h,
                        d.sibling
                      ), T = n(
                        d,
                        g.props.children
                      ), je(T, g), T.return = h, h = T;
                      break l;
                    }
                  } else if (d.elementType === U || typeof U == "object" && U !== null && U.$$typeof === fl && fa(U) === d.type) {
                    e(
                      h,
                      d.sibling
                    ), T = n(d, g.props), je(T, g), T.return = h, h = T;
                    break l;
                  }
                  e(h, d);
                  break;
                } else t(h, d);
                d = d.sibling;
              }
              g.type === wl ? (T = ta(
                g.props.children,
                h.mode,
                T,
                g.key
              ), je(T, g), T.return = h, h = T) : (T = Cu(
                g.type,
                g.key,
                g.props,
                null,
                h.mode,
                T
              ), je(T, g), T.return = h, h = T);
            }
            return i(h);
          case Rl:
            l: {
              for (U = g.key; d !== null; ) {
                if (d.key === U)
                  if (d.tag === 4 && d.stateNode.containerInfo === g.containerInfo && d.stateNode.implementation === g.implementation) {
                    e(
                      h,
                      d.sibling
                    ), T = n(d, g.children || []), T.return = h, h = T;
                    break l;
                  } else {
                    e(h, d);
                    break;
                  }
                else t(h, d);
                d = d.sibling;
              }
              T = Ec(g, h.mode, T), T.return = h, h = T;
            }
            return i(h);
          case fl:
            return g = fa(g), tl(
              h,
              d,
              g,
              T
            );
        }
        if (vl(g))
          return A(
            h,
            d,
            g,
            T
          );
        if (Z(g)) {
          if (U = Z(g), typeof U != "function") throw Error(o(150));
          return g = U.call(g), H(
            h,
            d,
            g,
            T
          );
        }
        if (typeof g.then == "function")
          return tl(
            h,
            d,
            Qu(g),
            T
          );
        if (g.$$typeof === Cl)
          return tl(
            h,
            d,
            qu(h, g),
            T
          );
        Xu(h, g);
      }
      return typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint" ? (g = "" + g, d !== null && d.tag === 6 ? (e(h, d.sibling), T = n(d, g), T.return = h, h = T) : (e(h, d), T = zc(g, h.mode, T), T.return = h, h = T), i(h)) : e(h, d);
    }
    return function(h, d, g, T) {
      try {
        Cn = 0;
        var U = tl(
          h,
          d,
          g,
          T
        );
        return Ba = null, U;
      } catch (L) {
        if (L === Ya || L === Bu) throw L;
        var cl = dt(29, L, null, h.mode);
        return cl.lanes = T, cl.return = h, cl;
      }
    };
  }
  var ra = Wr(!0), $r = Wr(!1), Ce = !1;
  function Uc(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Rc(l, t) {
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
    if (a = a.shared, (hl & 2) !== 0) {
      var n = a.pending;
      return n === null ? t.next = t : (t.next = n.next, n.next = t), a.pending = t, t = ju(l), Rr(l, null, e), t;
    }
    return Au(l, a, t, e), ju(l);
  }
  function Dn(l, t, e) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (e & 4194048) !== 0)) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Bs(l, e);
    }
  }
  function Hc(l, t) {
    var e = l.updateQueue, a = l.alternate;
    if (a !== null && (a = a.updateQueue, e === a)) {
      var n = null, u = null;
      if (e = e.firstBaseUpdate, e !== null) {
        do {
          var i = {
            lane: e.lane,
            tag: e.tag,
            payload: e.payload,
            callback: null,
            next: null
          };
          u === null ? n = u = i : u = u.next = i, e = e.next;
        } while (e !== null);
        u === null ? n = u = t : u = u.next = t;
      } else n = u = t;
      e = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks
      }, l.updateQueue = e;
      return;
    }
    l = e.lastBaseUpdate, l === null ? e.firstBaseUpdate = t : l.next = t, e.lastBaseUpdate = t;
  }
  var qc = !1;
  function Mn() {
    if (qc) {
      var l = qa;
      if (l !== null) throw l;
    }
  }
  function Un(l, t, e, a) {
    qc = !1;
    var n = l.updateQueue;
    Ce = !1;
    var u = n.firstBaseUpdate, i = n.lastBaseUpdate, c = n.shared.pending;
    if (c !== null) {
      n.shared.pending = null;
      var s = c, y = s.next;
      s.next = null, i === null ? u = y : i.next = y, i = s;
      var S = l.alternate;
      S !== null && (S = S.updateQueue, c = S.lastBaseUpdate, c !== i && (c === null ? S.firstBaseUpdate = y : c.next = y, S.lastBaseUpdate = s));
    }
    if (u !== null) {
      var z = n.baseState;
      i = 0, S = y = s = null, c = u;
      do {
        var v = c.lane & -536870913, b = v !== c.lane;
        if (b ? (il & v) === v : (a & v) === v) {
          v !== 0 && v === ia && (qc = !0), S !== null && (S = S.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          l: {
            var A = l, H = c;
            v = t;
            var tl = e;
            switch (H.tag) {
              case 1:
                if (A = H.payload, typeof A == "function") {
                  z = A.call(tl, z, v);
                  break l;
                }
                z = A;
                break l;
              case 3:
                A.flags = A.flags & -65537 | 128;
              case 0:
                if (A = H.payload, v = typeof A == "function" ? A.call(tl, z, v) : A, v == null) break l;
                z = W({}, z, v);
                break l;
              case 2:
                Ce = !0;
            }
          }
          v = c.callback, v !== null && (l.flags |= 64, b && (l.flags |= 8192), b = n.callbacks, b === null ? n.callbacks = [v] : b.push(v));
        } else
          b = {
            lane: v,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, S === null ? (y = S = b, s = z) : S = S.next = b, i |= v;
        if (c = c.next, c === null) {
          if (c = n.shared.pending, c === null)
            break;
          b = c, c = b.next, b.next = null, n.lastBaseUpdate = b, n.shared.pending = null;
        }
      } while (!0);
      S === null && (s = z), n.baseState = s, n.firstBaseUpdate = y, n.lastBaseUpdate = S, u === null && (n.shared.lanes = 0), Ge |= i, l.lanes = i, l.memoizedState = z;
    }
  }
  function Ir(l, t) {
    if (typeof l != "function")
      throw Error(o(191, l));
    l.call(t);
  }
  function Pr(l, t) {
    var e = l.callbacks;
    if (e !== null)
      for (l.callbacks = null, l = 0; l < e.length; l++)
        Ir(e[l], t);
  }
  var Ue = wt(null), Zu = wt(0);
  function lo(l, t) {
    l = be, _l(Zu, l), _l(Ue, t), be = l | t.baseLanes;
  }
  function Yc() {
    _l(Zu, be), _l(Ue, Ue.current);
  }
  function Bc() {
    be = Zu.current, $l(Ue), $l(Zu);
  }
  var lt = wt(null), ut = null;
  function Re(l) {
    var t = l.alternate;
    _l(tt, tt.current & 1), _l(lt, l), ut === null && (t === null || Ue.current !== null || t.memoizedState !== null) && (ut = l);
  }
  function Gc(l) {
    _l(tt, tt.current), _l(lt, l), ut === null && (ut = l);
  }
  function to(l) {
    l.tag === 22 ? (_l(tt, tt.current), _l(lt, l), ut === null && (ut = l)) : He();
  }
  function He() {
    _l(tt, tt.current), _l(lt, lt.current);
  }
  function zt(l) {
    $l(lt), ut === l && (ut = null), $l(tt);
  }
  var tt = wt(0);
  function Rn(l, t) {
    _l(lt, lt.current), _l(tt, t);
  }
  function Qc(l) {
    $l(tt), $l(lt), ut === l && (ut = null);
  }
  function Vu(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || ss(e) || rs(e)))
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
  var ve = 0, ll = null, zl = null, Ql = null, Lu = !1, Ga = !1, oa = !1, wu = 0, Hn = 0, Qa = null, M0 = 0;
  function ql() {
    throw Error(o(321));
  }
  function Xc(l, t) {
    if (t === null) return !1;
    for (var e = 0; e < t.length && e < l.length; e++)
      if (!Tt(l[e], t[e])) return !1;
    return !0;
  }
  function Zc(l, t, e, a, n, u) {
    return ve = u, ll = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Q.H = l === null || l.memoizedState === null ? Go : Qo, oa = !1, u = e(a, n), oa = !1, Ga && (u = ao(
      t,
      e,
      a,
      n
    )), eo(l), u;
  }
  function eo(l) {
    Q.H = Iu;
    var t = zl !== null && zl.next !== null;
    if (ve = 0, Ql = zl = ll = null, Lu = !1, Hn = 0, Qa = null, t) throw Error(o(300));
    l === null || Xl || (l = l.dependencies, l !== null && Hu(l) && (Xl = !0));
  }
  function ao(l, t, e, a) {
    ll = l;
    var n = 0;
    do {
      if (Ga && (Qa = null), Hn = 0, Ga = !1, 25 <= n) throw Error(o(301));
      if (n += 1, Ql = zl = null, l.updateQueue != null) {
        var u = l.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      Q.H = Q0, u = t(e, a);
    } while (Ga);
    return u;
  }
  function U0() {
    var l = Q.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? qn(t) : t, l = l.useState()[0], (zl !== null ? zl.memoizedState : null) !== l && (ll.flags |= 1024), t;
  }
  function Vc() {
    var l = wu !== 0;
    return wu = 0, l;
  }
  function Lc(l, t, e) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~e;
  }
  function wc(l) {
    if (Lu) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      Lu = !1;
    }
    ve = 0, Ql = zl = ll = null, Ga = !1, Hn = wu = 0, Qa = null;
  }
  function ct() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ql === null ? ll.memoizedState = Ql = l : Ql = Ql.next = l, Ql;
  }
  function Bl() {
    if (zl === null) {
      var l = ll.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = zl.next;
    var t = Ql === null ? ll.memoizedState : Ql.next;
    if (t !== null)
      Ql = t, zl = l;
    else {
      if (l === null)
        throw ll.alternate === null ? Error(o(467)) : Error(o(310));
      zl = l, l = {
        memoizedState: zl.memoizedState,
        baseState: zl.baseState,
        baseQueue: zl.baseQueue,
        queue: zl.queue,
        next: null
      }, Ql === null ? ll.memoizedState = Ql = l : Ql = Ql.next = l;
    }
    return Ql;
  }
  function Ku() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function qn(l) {
    var t = Hn;
    return Hn += 1, Qa === null && (Qa = []), l = Jr(Qa, l, t), t = ll, (Ql === null ? t.memoizedState : Ql.next) === null && (t = t.alternate, Q.H = t === null || t.memoizedState === null ? Go : Qo), l;
  }
  function Ju(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return qn(l);
      if (l.$$typeof === N) return;
      if (l.$$typeof === Cl) return Pl(l);
    }
    throw Error(o(438, String(l)));
  }
  function Kc(l) {
    var t = null, e = ll.updateQueue;
    if (e !== null && (t = e.memoCache), t == null) {
      var a = ll.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), e === null && (e = Ku(), ll.updateQueue = e), e.memoCache = t, e = t.data[t.index], e === void 0)
      for (e = t.data[t.index] = Array(l), a = 0; a < l; a++)
        e[a] = Nl;
    return t.index++, e;
  }
  function he(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function ku(l) {
    var t = Bl();
    return Jc(t, zl, l);
  }
  function Jc(l, t, e) {
    var a = l.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = e;
    var n = l.baseQueue, u = a.pending;
    if (u !== null) {
      if (n !== null) {
        var i = n.next;
        n.next = u.next, u.next = i;
      }
      t.baseQueue = n = u, a.pending = null;
    }
    if (u = l.baseState, n === null) l.memoizedState = u;
    else {
      t = n.next;
      var c = i = null, s = null, y = t, S = !1;
      do {
        var z = y.lane & -536870913;
        if (z !== y.lane ? (il & z) === z : (ve & z) === z) {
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
            }, s === null ? (c = s = z, i = u) : s = s.next = z, ll.lanes |= v, Ge |= v;
          z = y.action, oa && e(u, z), u = y.hasEagerState ? y.eagerState : e(u, z);
        } else
          v = {
            lane: z,
            revertLane: y.revertLane,
            gesture: y.gesture,
            action: y.action,
            hasEagerState: y.hasEagerState,
            eagerState: y.eagerState,
            next: null
          }, s === null ? (c = s = v, i = u) : s = s.next = v, ll.lanes |= z, Ge |= z;
        y = y.next;
      } while (y !== null && y !== t);
      if (s === null ? i = u : s.next = c, !Tt(u, l.memoizedState) && (Xl = !0, S && (e = qa, e !== null)))
        throw e;
      l.memoizedState = u, l.baseState = i, l.baseQueue = s, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function kc(l) {
    var t = Bl(), e = t.queue;
    if (e === null) throw Error(o(311));
    e.lastRenderedReducer = l;
    var a = e.dispatch, n = e.pending, u = t.memoizedState;
    if (n !== null) {
      e.pending = null;
      var i = n = n.next;
      do
        u = l(u, i.action), i = i.next;
      while (i !== n);
      Tt(u, t.memoizedState) || (Xl = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), e.lastRenderedState = u;
    }
    return [u, a];
  }
  function no(l, t, e) {
    var a = ll, n = Bl(), u = al;
    if (u) {
      if (e === void 0) throw Error(o(407));
      e = e();
    } else e = t();
    var i = !Tt(
      (zl || n).memoizedState,
      e
    );
    if (i && (n.memoizedState = e, Xl = !0), n = n.queue, $c(co.bind(null, a, n, l), [
      l
    ]), l = n.getSnapshot !== t || i || Ql !== null && (Ql.memoizedState.tag & 1) !== 0, Xa(
      l ? 9 : 8,
      { destroy: void 0 },
      io.bind(null, a, n, e, t),
      null
    ), l) {
      if (a.flags |= 2048, El === null) throw Error(o(349));
      u || (ve & 127) !== 0 || uo(a, t, e);
    }
    return e;
  }
  function uo(l, t, e) {
    l.flags |= 16384, l = { getSnapshot: t, value: e }, t = ll.updateQueue, t === null ? (t = Ku(), ll.updateQueue = t, t.stores = [l]) : (e = t.stores, e === null ? t.stores = [l] : e.push(l));
  }
  function io(l, t, e, a) {
    t.value = e, t.getSnapshot = a, fo(t) && so(l);
  }
  function co(l, t, e) {
    return e(function() {
      fo(t) && so(l);
    });
  }
  function fo(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var e = t();
      return !Tt(l, e);
    } catch {
      return !0;
    }
  }
  function so(l) {
    var t = la(l, 2);
    t !== null && yt(t, l, 2);
  }
  function Fc(l) {
    var t = ct();
    if (typeof l == "function") {
      var e = l;
      if (l = e(), oa) {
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
  function ro(l, t, e, a) {
    return l.baseState = e, Jc(
      l,
      zl,
      typeof a == "function" ? a : he
    );
  }
  function R0(l, t, e, a, n) {
    if ($u(l)) throw Error(o(485));
    if (l = t.action, l !== null) {
      var u = {
        payload: n,
        action: l,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(i) {
          u.listeners.push(i);
        }
      };
      Q.T !== null ? e(!0) : u.isTransition = !1, a(u), e = t.pending, e === null ? (u.next = t.pending = u, oo(t, u)) : (u.next = e.next, t.pending = e.next = u);
    }
  }
  function oo(l, t) {
    var e = t.action, a = t.payload, n = l.state;
    if (t.isTransition) {
      var u = Q.T, i = {};
      i.types = u !== null ? u.types : null, Q.T = i;
      try {
        var c = e(n, a), s = Q.S;
        s !== null && s(i, c), mo(l, t, c);
      } catch (y) {
        Wc(l, t, y);
      } finally {
        u !== null && i.types !== null && (u.types = i.types), Q.T = u;
      }
    } else
      try {
        u = e(n, a), mo(l, t, u);
      } catch (y) {
        Wc(l, t, y);
      }
  }
  function mo(l, t, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(a) {
        vo(l, t, a);
      },
      function(a) {
        return Wc(l, t, a);
      }
    ) : vo(l, t, e);
  }
  function vo(l, t, e) {
    t.status = "fulfilled", t.value = e, ho(t), l.state = e, t = l.pending, t !== null && (e = t.next, e === t ? l.pending = null : (e = e.next, t.next = e, oo(l, e)));
  }
  function Wc(l, t, e) {
    var a = l.pending;
    if (l.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = e, ho(t), t = t.next;
      while (t !== a);
    }
    l.action = null;
  }
  function ho(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function yo(l, t) {
    return t;
  }
  function go(l, t) {
    if (al) {
      var e = El.formState;
      if (e !== null) {
        l: {
          var a = ll;
          if (al) {
            if (Ol) {
              t: {
                for (var n = Ol, u = Ut; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break t;
                  }
                  if (n = Ht(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break t;
                  }
                }
                u = n.data, n = u === "F!" || u === "F" ? n : null;
              }
              if (n) {
                Ol = Ht(
                  n.nextSibling
                ), a = n.data === "F!";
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
    return e = ct(), e.memoizedState = e.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: yo,
      lastRenderedState: t
    }, e.queue = a, e = qo.bind(
      null,
      ll,
      a
    ), a.dispatch = e, a = Fc(!1), u = ef.bind(
      null,
      ll,
      !1,
      a.queue
    ), a = ct(), n = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = n, e = R0.bind(
      null,
      ll,
      n,
      u,
      e
    ), n.dispatch = e, a.memoizedState = l, [t, e, !1];
  }
  function bo(l) {
    var t = Bl();
    return So(t, zl, l);
  }
  function So(l, t, e) {
    if (t = Jc(
      l,
      t,
      yo
    )[0], l = ku(he)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = qn(t);
      } catch (i) {
        throw i === Ya ? Bu : i;
      }
    else a = t;
    t = Bl();
    var n = t.queue, u = n.dispatch;
    return e !== t.memoizedState && (ll.flags |= 2048, Xa(
      9,
      { destroy: void 0 },
      H0.bind(null, n, e),
      null
    )), [a, u, l];
  }
  function H0(l, t) {
    l.action = t;
  }
  function po(l) {
    var t = Bl(), e = zl;
    if (e !== null)
      return So(t, e, l);
    Bl(), t = t.memoizedState, e = Bl();
    var a = e.queue.dispatch;
    return e.memoizedState = l, [t, a, !1];
  }
  function Xa(l, t, e, a) {
    return l = { tag: l, create: e, deps: a, inst: t, next: null }, t = ll.updateQueue, t === null && (t = Ku(), ll.updateQueue = t), e = t.lastEffect, e === null ? t.lastEffect = l.next = l : (a = e.next, e.next = l, l.next = a, t.lastEffect = l), l;
  }
  function To() {
    return Bl().memoizedState;
  }
  function Fu(l, t, e, a) {
    var n = ct();
    ll.flags |= l, n.memoizedState = Xa(
      1 | t,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function Wu(l, t, e, a) {
    var n = Bl();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    zl !== null && a !== null && Xc(a, zl.memoizedState.deps) ? n.memoizedState = Xa(t, u, e, a) : (ll.flags |= l, n.memoizedState = Xa(
      1 | t,
      u,
      e,
      a
    ));
  }
  function zo(l, t) {
    Fu(8390656, 8, l, t);
  }
  function $c(l, t) {
    Wu(2048, 8, l, t);
  }
  function q0(l) {
    ll.flags |= 4;
    var t = ll.updateQueue;
    if (t === null)
      t = Ku(), ll.updateQueue = t, t.events = [l];
    else {
      var e = t.events;
      e === null ? t.events = [l] : e.push(l);
    }
  }
  function Eo(l) {
    var t = Bl().memoizedState;
    return q0({ ref: t, nextImpl: l }), function() {
      if ((hl & 2) !== 0) throw Error(o(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function xo(l, t) {
    return Wu(4, 2, l, t);
  }
  function No(l, t) {
    return Wu(4, 4, l, t);
  }
  function _o(l, t) {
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
  function Oo(l, t, e) {
    e = e != null ? e.concat([l]) : null, Wu(4, 4, _o.bind(null, t, l), e);
  }
  function Ic() {
  }
  function Ao(l, t) {
    var e = Bl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    return t !== null && Xc(t, a[1]) ? a[0] : (e.memoizedState = [l, t], l);
  }
  function jo(l, t) {
    var e = Bl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    if (t !== null && Xc(t, a[1]))
      return a[0];
    if (a = l(), oa) {
      ze(!0);
      try {
        l();
      } finally {
        ze(!1);
      }
    }
    return e.memoizedState = [a, t], a;
  }
  function Pc(l, t, e) {
    return e === void 0 || (ve & 1073741824) !== 0 && (il & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = e, l = Gd(), ll.lanes |= l, Ge |= l, e);
  }
  function Co(l, t, e, a) {
    return Tt(e, t) ? e : Ue.current !== null ? (l = Pc(l, e, a), Tt(l, t) || (Xl = !0), l) : (ve & 106) === 0 || (ve & 1073741824) !== 0 && (il & 261930) === 0 ? (Xl = !0, l.memoizedState = e) : (l = Gd(), ll.lanes |= l, Ge |= l, t);
  }
  function Do(l, t, e, a, n) {
    var u = $.p;
    $.p = u !== 0 && 8 > u ? u : 8;
    var i = Q.T, c = {};
    c.types = i !== null ? i.types : null, Q.T = c, ef(l, !1, t, e);
    try {
      var s = n(), y = Q.S;
      if (y !== null && y(c, s), s !== null && typeof s == "object" && typeof s.then == "function") {
        var S = D0(
          s,
          a
        );
        Yn(
          l,
          t,
          S,
          _t(l)
        );
      } else
        Yn(
          l,
          t,
          a,
          _t(l)
        );
    } catch (z) {
      Yn(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: z },
        _t()
      );
    } finally {
      $.p = u, i !== null && c.types !== null && (i.types = c.types), Q.T = i;
    }
  }
  function Y0() {
  }
  function lf(l, t, e, a) {
    if (l.tag !== 5) throw Error(o(476));
    var n = Mo(l).queue;
    Do(
      l,
      n,
      t,
      ne,
      e === null ? Y0 : function() {
        return Uo(l), e(a);
      }
    );
  }
  function Mo(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ne,
      baseState: ne,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: he,
        lastRenderedState: ne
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
  function Uo(l) {
    var t = Mo(l);
    t.next === null && (t = l.alternate.memoizedState), Yn(
      l,
      t.next.queue,
      {},
      _t()
    );
  }
  function tf() {
    return Pl(cn);
  }
  function Ro() {
    return Bl().memoizedState;
  }
  function Ho() {
    return Bl().memoizedState;
  }
  function B0(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var e = _t();
          l = De(e);
          var a = Me(t, l, e);
          a !== null && (yt(a, t, e), Dn(a, t, e)), t = { cache: jc() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function G0(l, t, e) {
    var a = _t();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, $u(l) ? Yo(t, e) : (e = pc(l, t, e, a), e !== null && (yt(e, l, a), Bo(e, t, a)));
  }
  function qo(l, t, e) {
    var a = _t();
    Yn(l, t, e, a);
  }
  function Yn(l, t, e, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if ($u(l)) Yo(t, n);
    else {
      var u = l.alternate;
      if (l.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var i = t.lastRenderedState, c = u(i, e);
          if (n.hasEagerState = !0, n.eagerState = c, Tt(c, i))
            return Au(l, t, n, 0), El === null && Ou(), !1;
        } catch {
        }
      if (e = pc(l, t, n, a), e !== null)
        return yt(e, l, a), Bo(e, t, a), !0;
    }
    return !1;
  }
  function ef(l, t, e, a) {
    if (a = {
      lane: 2,
      revertLane: Jf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, $u(l)) {
      if (t) throw Error(o(479));
    } else
      t = pc(
        l,
        e,
        a,
        2
      ), t !== null && yt(t, l, 2);
  }
  function $u(l) {
    var t = l.alternate;
    return l === ll || t !== null && t === ll;
  }
  function Yo(l, t) {
    Ga = Lu = !0;
    var e = l.pending;
    e === null ? t.next = t : (t.next = e.next, e.next = t), l.pending = t;
  }
  function Bo(l, t, e) {
    if ((e & 4194048) !== 0) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Bs(l, e);
    }
  }
  var Iu = {
    readContext: Pl,
    use: Ju,
    useCallback: ql,
    useContext: ql,
    useEffect: ql,
    useImperativeHandle: ql,
    useLayoutEffect: ql,
    useInsertionEffect: ql,
    useMemo: ql,
    useReducer: ql,
    useRef: ql,
    useState: ql,
    useDebugValue: ql,
    useDeferredValue: ql,
    useTransition: ql,
    useSyncExternalStore: ql,
    useId: ql,
    useHostTransitionStatus: ql,
    useFormState: ql,
    useActionState: ql,
    useOptimistic: ql,
    useMemoCache: ql,
    useCacheRefresh: ql,
    useEffectEvent: ql
  }, Go = {
    readContext: Pl,
    use: Ju,
    useCallback: function(l, t) {
      return ct().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: Pl,
    useEffect: zo,
    useImperativeHandle: function(l, t, e) {
      e = e != null ? e.concat([l]) : null, Fu(
        4194308,
        4,
        _o.bind(null, t, l),
        e
      );
    },
    useLayoutEffect: function(l, t) {
      return Fu(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      Fu(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var e = ct();
      t = t === void 0 ? null : t;
      var a = l();
      if (oa) {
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
      var a = ct();
      if (e !== void 0) {
        var n = e(t);
        if (oa) {
          ze(!0);
          try {
            e(t);
          } finally {
            ze(!1);
          }
        }
      } else n = t;
      return a.memoizedState = a.baseState = n, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: n
      }, a.queue = l, l = l.dispatch = G0.bind(
        null,
        ll,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = ct();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = Fc(l);
      var t = l.queue, e = qo.bind(null, ll, t);
      return t.dispatch = e, [l.memoizedState, e];
    },
    useDebugValue: Ic,
    useDeferredValue: function(l, t) {
      var e = ct();
      return Pc(e, l, t);
    },
    useTransition: function() {
      var l = Fc(!1);
      return l = Do.bind(
        null,
        ll,
        l.queue,
        !0,
        !1
      ), ct().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, e) {
      var a = ll, n = ct();
      if (al) {
        if (e === void 0)
          throw Error(o(407));
        e = e();
      } else {
        if (e = t(), El === null)
          throw Error(o(349));
        (il & 127) !== 0 || uo(a, t, e);
      }
      n.memoizedState = e;
      var u = { value: e, getSnapshot: t };
      return n.queue = u, zo(co.bind(null, a, u, l), [
        l
      ]), a.flags |= 2048, Xa(
        9,
        { destroy: void 0 },
        io.bind(
          null,
          a,
          u,
          e,
          t
        ),
        null
      ), e;
    },
    useId: function() {
      var l = ct(), t = El.identifierPrefix;
      if (al) {
        var e = Ft, a = kt;
        e = (a & ~(1 << 32 - St(a) - 1)).toString(32) + e, t = "_" + t + "R_" + e, e = wu++, 0 < e && (t += "H" + e.toString(32)), t += "_";
      } else
        e = M0++, t = "_" + t + "r_" + e.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: tf,
    useFormState: go,
    useActionState: go,
    useOptimistic: function(l) {
      var t = ct();
      t.memoizedState = t.baseState = l;
      var e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = e, t = ef.bind(
        null,
        ll,
        !0,
        e
      ), e.dispatch = t, [l, t];
    },
    useMemoCache: Kc,
    useCacheRefresh: function() {
      return ct().memoizedState = B0.bind(
        null,
        ll
      );
    },
    useEffectEvent: function(l) {
      var t = ct(), e = { impl: l };
      return t.memoizedState = e, function() {
        if ((hl & 2) !== 0)
          throw Error(o(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, Qo = {
    readContext: Pl,
    use: Ju,
    useCallback: Ao,
    useContext: Pl,
    useEffect: $c,
    useImperativeHandle: Oo,
    useInsertionEffect: xo,
    useLayoutEffect: No,
    useMemo: jo,
    useReducer: ku,
    useRef: To,
    useState: function() {
      return ku(he);
    },
    useDebugValue: Ic,
    useDeferredValue: function(l, t) {
      var e = Bl();
      return Co(
        e,
        zl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = ku(he)[0], t = Bl().memoizedState;
      return [
        typeof l == "boolean" ? l : qn(l),
        t
      ];
    },
    useSyncExternalStore: no,
    useId: Ro,
    useHostTransitionStatus: tf,
    useFormState: bo,
    useActionState: bo,
    useOptimistic: function(l, t) {
      var e = Bl();
      return ro(e, zl, l, t);
    },
    useMemoCache: Kc,
    useCacheRefresh: Ho,
    useEffectEvent: Eo
  }, Q0 = {
    readContext: Pl,
    use: Ju,
    useCallback: Ao,
    useContext: Pl,
    useEffect: $c,
    useImperativeHandle: Oo,
    useInsertionEffect: xo,
    useLayoutEffect: No,
    useMemo: jo,
    useReducer: kc,
    useRef: To,
    useState: function() {
      return kc(he);
    },
    useDebugValue: Ic,
    useDeferredValue: function(l, t) {
      var e = Bl();
      return zl === null ? Pc(e, l, t) : Co(
        e,
        zl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = kc(he)[0], t = Bl().memoizedState;
      return [
        typeof l == "boolean" ? l : qn(l),
        t
      ];
    },
    useSyncExternalStore: no,
    useId: Ro,
    useHostTransitionStatus: tf,
    useFormState: po,
    useActionState: po,
    useOptimistic: function(l, t) {
      var e = Bl();
      return zl !== null ? ro(e, zl, l, t) : (e.baseState = l, [l, e.queue.dispatch]);
    },
    useMemoCache: Kc,
    useCacheRefresh: Ho,
    useEffectEvent: Eo
  };
  function af(l, t, e, a) {
    t = l.memoizedState, e = e(a, t), e = e == null ? t : W({}, t, e), l.memoizedState = e, l.lanes === 0 && (l.updateQueue.baseState = e);
  }
  var nf = {
    enqueueSetState: function(l, t, e) {
      l = l._reactInternals;
      var a = _t(), n = De(a);
      n.payload = t, e != null && (n.callback = e), t = Me(l, n, a), t !== null && (yt(t, l, a), Dn(t, l, a));
    },
    enqueueReplaceState: function(l, t, e) {
      l = l._reactInternals;
      var a = _t(), n = De(a);
      n.tag = 1, n.payload = t, e != null && (n.callback = e), t = Me(l, n, a), t !== null && (yt(t, l, a), Dn(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var e = _t(), a = De(e);
      a.tag = 2, t != null && (a.callback = t), t = Me(l, a, e), t !== null && (yt(t, l, e), Dn(t, l, e));
    }
  };
  function Xo(l, t, e, a, n, u, i) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, u, i) : t.prototype && t.prototype.isPureReactComponent ? !En(e, a) || !En(n, u) : !0;
  }
  function Zo(l, t, e, a) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(e, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(e, a), t.state !== l && nf.enqueueReplaceState(t, t.state, null);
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
      for (var n in l)
        e[n] === void 0 && (e[n] = l[n]);
    }
    return e;
  }
  function Vo(l) {
    _u(l);
  }
  function Lo(l) {
    console.error(l);
  }
  function wo(l) {
    _u(l);
  }
  function Pu(l, t) {
    try {
      var e = l.onUncaughtError;
      e(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Ko(l, t, e) {
    try {
      var a = l.onCaughtError;
      a(e.value, {
        componentStack: e.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function uf(l, t, e) {
    return e = De(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      Pu(l, t);
    }, e;
  }
  function Jo(l) {
    return l = De(l), l.tag = 3, l;
  }
  function ko(l, t, e, a) {
    var n = e.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      l.payload = function() {
        return n(u);
      }, l.callback = function() {
        Ko(t, e, a);
      };
    }
    var i = e.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (l.callback = function() {
      Ko(t, e, a), typeof n != "function" && (Qe === null ? Qe = /* @__PURE__ */ new Set([this]) : Qe.add(this));
      var c = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function X0(l, t, e, a, n) {
    if (e.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = e.alternate, t !== null && na(
        t,
        e,
        n,
        !0
      ), e = lt.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return ut === null ? pi() : e.alternate === null && Yl === 0 && (Yl = 3), e.flags &= -257, e.flags |= 65536, e.lanes = n, a === Gu ? e.flags |= 16384 : (t = e.updateQueue, t === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Lf(l, a, n)), !1;
          case 22:
            return e.flags |= 65536, a === Gu ? e.flags |= 16384 : (t = e.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = t) : (e = t.retryQueue, e === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), Lf(l, a, n)), !1;
        }
        throw Error(o(435, e.tag));
      }
      return Lf(l, a, n), pi(), !1;
    }
    if (al)
      return t = lt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, a !== Nc && (l = Error(o(422), { cause: a }), _n(Ct(l, e)))) : (a !== Nc && (t = Error(o(423), {
        cause: a
      }), _n(
        Ct(t, e)
      )), l = l.current.alternate, l.flags |= 65536, n &= -n, l.lanes |= n, a = Ct(a, e), n = uf(
        l.stateNode,
        a,
        n
      ), Hc(l, n), Yl !== 4 && (Yl = 2)), !1;
    var u = Error(o(520), { cause: a });
    if (u = Ct(u, e), wn === null ? wn = [u] : wn.push(u), Yl !== 4 && (Yl = 2), t === null) return !0;
    a = Ct(a, e), e = t;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, l = n & -n, e.lanes |= l, l = uf(e.stateNode, a, l), Hc(e, l), !1;
        case 1:
          if (t = e.type, u = e.stateNode, (e.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Qe === null || !Qe.has(u))))
            return e.flags |= 65536, n &= -n, e.lanes |= n, n = Jo(n), ko(
              n,
              l,
              e,
              a
            ), Hc(e, n), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var cf = Error(o(461)), Xl = !1;
  function Ll(l, t, e, a) {
    t.child = l === null ? $r(t, null, e, a) : ra(
      t,
      l.child,
      e,
      a
    );
  }
  function Fo(l, t, e, a, n) {
    e = e.render;
    var u = t.ref;
    if ("ref" in a) {
      var i = {};
      for (var c in a)
        c !== "ref" && (i[c] = a[c]);
    } else i = a;
    return ua(t), a = Zc(
      l,
      t,
      e,
      i,
      u,
      n
    ), c = Vc(), l !== null && !Xl ? (Lc(l, t, n), ye(l, t, n)) : (al && c && Mu(t), t.flags |= 1, Ll(l, t, a, n), t.child);
  }
  function Wo(l, t, e, a, n) {
    if (l === null) {
      var u = e.type;
      return typeof u == "function" && !Tc(u) && u.defaultProps === void 0 && e.compare === null ? (t.tag = 15, t.type = u, $o(
        l,
        t,
        u,
        a,
        n
      )) : (l = Cu(
        e.type,
        null,
        a,
        t,
        t.mode,
        n
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (u = l.child, !hf(l, n)) {
      var i = u.memoizedProps;
      if (e = e.compare, e = e !== null ? e : En, e(i, a) && l.ref === t.ref)
        return ye(l, t, n);
    }
    return t.flags |= 1, l = re(u, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function $o(l, t, e, a, n) {
    if (l !== null) {
      var u = l.memoizedProps;
      if (En(u, a) && l.ref === t.ref)
        if (Xl = !1, t.pendingProps = a = u, hf(l, n))
          (l.flags & 131072) !== 0 && (Xl = !0);
        else
          return t.lanes = l.lanes, ye(l, t, n);
    }
    return ff(
      l,
      t,
      e,
      a,
      n
    );
  }
  function Io(l, t, e, a) {
    var n = a.children, u = l !== null ? l.memoizedState : null;
    if (l === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | e : e, l !== null) {
          for (a = t.child = l.child, n = 0; a !== null; )
            n = n | a.lanes | a.childLanes, a = a.sibling;
          a = n & ~u;
        } else a = 0, t.child = null;
        return Po(
          l,
          t,
          u,
          e,
          a
        );
      }
      if ((e & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && Yu(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? lo(t, u) : Yc(), to(t);
      else
        return a = t.lanes = 536870912, Po(
          l,
          t,
          u !== null ? u.baseLanes | e : e,
          e,
          a
        );
    } else
      u !== null ? (Yu(t, u.cachePool), lo(t, u), He(), t.memoizedState = null) : (l !== null && Yu(t, null), Yc(), He());
    return Ll(l, t, n, e), t.child;
  }
  function Bn(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Po(l, t, e, a, n) {
    var u = Dc();
    return u = u === null ? null : { parent: Gl._currentValue, pool: u }, t.memoizedState = {
      baseLanes: e,
      cachePool: u
    }, l !== null && Yu(t, null), Yc(), to(t), l !== null && na(l, t, a, !0), t.childLanes = n, null;
  }
  function li(l, t) {
    return t = ti(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function ld(l, t, e) {
    return ra(t, l.child, null, e), l = li(t, t.pendingProps), l.flags |= 2, zt(t), t.memoizedState = null, l;
  }
  function Z0(l, t, e) {
    var a = t.pendingProps, n = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (al) {
        if (a.mode === "hidden")
          return l = li(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Bn(null, l);
        if (Gc(t), (l = Ol) ? (l = _m(
          l,
          Ut
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Ne !== null ? { id: kt, overflow: Ft } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = qr(l), e.return = t, t.child = e, Jl = t, Ol = null)) : l = null, l === null) throw Oe(t);
        return t.lanes = 536870912, null;
      }
      return li(t, a);
    }
    var u = l.memoizedState;
    if (u !== null) {
      var i = u.dehydrated;
      if (Gc(t), n)
        if (t.flags & 256)
          t.flags &= -257, t = ld(
            l,
            t,
            e
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(o(558));
      else if (Xl || na(l, t, e, !1), n = (e & l.childLanes) !== 0, Xl || n) {
        if (Ue.current === null) {
          if (a = El, a !== null && (i = Gs(a, e), i !== 0 && i !== u.retryLane))
            throw u.retryLane = i, la(l, i), yt(a, l, i), cf;
          pi();
        }
        t = ld(
          l,
          t,
          e
        );
      } else
        l = u.treeContext, Ol = Ht(i.nextSibling), Jl = t, al = !0, _e = null, Ut = !1, l !== null && Gr(t, l), t = li(t, a), t.flags |= 134221824;
      return t;
    }
    return l = re(l.child, {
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
  function ff(l, t, e, a, n) {
    return ua(t), e = Zc(
      l,
      t,
      e,
      a,
      void 0,
      n
    ), a = Vc(), l !== null && !Xl ? (Lc(l, t, n), ye(l, t, n)) : (al && a && Mu(t), t.flags |= 1, Ll(l, t, e, n), t.child);
  }
  function td(l, t, e, a, n, u) {
    return ua(t), t.updateQueue = null, e = ao(
      t,
      a,
      e,
      n
    ), eo(l), a = Vc(), l !== null && !Xl ? (Lc(l, t, u), ye(l, t, u)) : (al && a && Mu(t), t.flags |= 1, Ll(l, t, e, u), t.child);
  }
  function ed(l, t, e, a, n) {
    if (ua(t), t.stateNode === null) {
      var u = Ma, i = e.contextType;
      typeof i == "object" && i !== null && (u = Pl(i)), u = new e(a, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = nf, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = a, u.state = t.memoizedState, u.refs = {}, Uc(t), i = e.contextType, u.context = typeof i == "object" && i !== null ? Pl(i) : Ma, u.state = t.memoizedState, i = e.getDerivedStateFromProps, typeof i == "function" && (af(
        t,
        e,
        i,
        a
      ), u.state = t.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), i !== u.state && nf.enqueueReplaceState(u, u.state, null), Un(t, a, u, n), Mn(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      u = t.stateNode;
      var c = t.memoizedProps, s = da(e, c);
      u.props = s;
      var y = u.context, S = e.contextType;
      i = Ma, typeof S == "object" && S !== null && (i = Pl(S));
      var z = e.getDerivedStateFromProps;
      S = typeof z == "function" || typeof u.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, S || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c || y !== i) && Zo(
        t,
        u,
        a,
        i
      ), Ce = !1;
      var v = t.memoizedState;
      u.state = v, Un(t, a, u, n), Mn(), y = t.memoizedState, c || v !== y || Ce ? (typeof z == "function" && (af(
        t,
        e,
        z,
        a
      ), y = t.memoizedState), (s = Ce || Xo(
        t,
        e,
        s,
        a,
        v,
        y,
        i
      )) ? (S || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = y), u.props = a, u.state = y, u.context = i, a = s) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      u = t.stateNode, Rc(l, t), i = t.memoizedProps, S = da(e, i), u.props = S, z = t.pendingProps, v = u.context, y = e.contextType, s = Ma, typeof y == "object" && y !== null && (s = Pl(y)), c = e.getDerivedStateFromProps, (y = typeof c == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== z || v !== s) && Zo(
        t,
        u,
        a,
        s
      ), Ce = !1, v = t.memoizedState, u.state = v, Un(t, a, u, n), Mn();
      var b = t.memoizedState;
      i !== z || v !== b || Ce || l !== null && l.dependencies !== null && Hu(l.dependencies) ? (typeof c == "function" && (af(
        t,
        e,
        c,
        a
      ), b = t.memoizedState), (S = Ce || Xo(
        t,
        e,
        S,
        a,
        v,
        b,
        s
      ) || l !== null && l.dependencies !== null && Hu(l.dependencies)) ? (y || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, b, s), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        b,
        s
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === l.memoizedProps && v === l.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && v === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = b), u.props = a, u.state = b, u.context = s, a = S) : (typeof u.componentDidUpdate != "function" || i === l.memoizedProps && v === l.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && v === l.memoizedState || (t.flags |= 1024), a = !1);
    }
    return u = a, Za(l, t), a = (t.flags & 128) !== 0, u || a ? (u = t.stateNode, e = a && typeof e.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, l !== null && a ? (t.child = ra(
      t,
      l.child,
      null,
      n
    ), t.child = ra(
      t,
      null,
      e,
      n
    )) : Ll(l, t, e, n), t.memoizedState = u.state, l = t.child) : l = ye(
      l,
      t,
      n
    ), l;
  }
  function ad(l, t, e, a) {
    return ea(), t.flags |= 256, Ll(l, t, e, a), t.child;
  }
  var sf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function rf(l) {
    return { baseLanes: l, cachePool: wr() };
  }
  function of(l, t, e) {
    return l = l !== null ? l.childLanes & ~e : 0, t && (l |= Nt), l;
  }
  function nd(l, t, e) {
    var a = t.pendingProps, n = !1, u = (t.flags & 128) !== 0, i;
    if ((i = u) || (i = l !== null && l.memoizedState === null ? !1 : (tt.current & 2) !== 0), i && (n = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (al) {
        if (n ? Re(t) : He(), (l = Ol) ? (l = _m(
          l,
          Ut
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Ne !== null ? { id: kt, overflow: Ft } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = qr(l), e.return = t, t.child = e, Jl = t, Ol = null)) : l = null, l === null) throw Oe(t);
        return rs(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, n ? (He(), n = t.mode, u = ti(
        { mode: "hidden", children: u },
        n
      ), a = ta(
        a,
        n,
        e,
        null
      ), u.return = t, a.return = t, u.sibling = a, t.child = u, a = t.child, a.memoizedState = rf(e), a.childLanes = of(
        l,
        i,
        e
      ), t.memoizedState = sf, Bn(null, a)) : (Re(t), df(t, u));
    }
    var c = l.memoizedState;
    if (c !== null) {
      var s = c.dehydrated;
      if (s !== null)
        return V0(
          l,
          t,
          u,
          i,
          a,
          s,
          c,
          e
        );
    }
    return n ? (He(), n = a.fallback, u = t.mode, c = l.child, s = c.sibling, a = re(c, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = c.subtreeFlags & 1206910976, s !== null ? n = re(s, n) : (n = ta(
      n,
      u,
      e,
      null
    ), n.flags |= 2), n.return = t, a.return = t, a.sibling = n, t.child = a, Bn(null, a), a = t.child, n = l.child.memoizedState, n === null ? n = rf(e) : (u = n.cachePool, u !== null ? (c = Gl._currentValue, u = u.parent !== c ? { parent: c, pool: c } : u) : u = wr(), n = {
      baseLanes: n.baseLanes | e,
      cachePool: u
    }), a.memoizedState = n, a.childLanes = of(
      l,
      i,
      e
    ), t.memoizedState = sf, Bn(l.child, a)) : (Re(t), e = l.child, l = e.sibling, e = re(e, {
      mode: "visible",
      children: a.children
    }), e.return = t, e.sibling = null, l !== null && (i = t.deletions, i === null ? (t.deletions = [l], t.flags |= 16) : i.push(l)), t.child = e, t.memoizedState = null, e);
  }
  function df(l, t) {
    return t = ti(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function ti(l, t) {
    return l = dt(22, l, null, t), l.lanes = 0, l;
  }
  function ei(l, t, e) {
    return ra(t, l.child, null, e), l = df(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function V0(l, t, e, a, n, u, i, c) {
    if (e)
      return t.flags & 256 ? (Re(t), t.flags &= -257, ei(
        l,
        t,
        c
      )) : t.memoizedState !== null ? (He(), t.child = l.child, t.flags |= 128, null) : (He(), u = n.fallback, i = t.mode, n = ti(
        { mode: "visible", children: n.children },
        i
      ), u = ta(
        u,
        i,
        c,
        null
      ), u.flags |= 2, n.return = t, u.return = t, n.sibling = u, t.child = n, ra(t, l.child, null, c), n = t.child, n.memoizedState = rf(c), n.childLanes = of(
        l,
        a,
        c
      ), t.memoizedState = sf, Bn(null, n));
    if (Re(t), rs(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var s = a.dgst;
      return a = s, a !== "" && (n = Error(o(419)), n.stack = "", n.digest = a, _n({ value: n, source: null, stack: null })), ei(
        l,
        t,
        c
      );
    }
    if (Xl || na(l, t, c, !1), a = (c & l.childLanes) !== 0, Xl || a) {
      if (Ue.current !== null)
        return ei(
          l,
          t,
          c
        );
      if (a = El, a !== null && (n = Gs(
        a,
        c
      ), n !== 0 && n !== i.retryLane))
        throw i.retryLane = n, la(l, n), yt(a, l, n), cf;
      return ss(u) || pi(), ei(
        l,
        t,
        c
      );
    }
    return ss(u) ? (t.flags |= 192, t.child = l.child, null) : (l = i.treeContext, Ol = Ht(u.nextSibling), Jl = t, al = !0, _e = null, Ut = !1, l !== null && Gr(t, l), t = df(
      t,
      n.children
    ), t.flags |= 134221824, t);
  }
  function ud(l, t, e) {
    l.lanes |= t;
    var a = l.alternate;
    a !== null && (a.lanes |= t), Ru(l.return, t, e);
  }
  function id(l) {
    for (var t = null; l !== null; ) {
      var e = l.alternate;
      e !== null && Vu(e) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function ai(l, t, e, a, n, u) {
    var i = l.memoizedState;
    i === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: e,
      tailMode: n,
      treeForkCount: u
    } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = a, i.tail = e, i.tailMode = n, i.treeForkCount = u);
  }
  function mf(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var e = t.sibling;
      t.sibling = l.child, l.child = t, t = e;
    }
  }
  function vf(l, t, e) {
    var a = t.pendingProps, n = a.revealOrder, u = a.tail;
    a = a.children;
    var i = tt.current;
    if (t.flags & 128)
      return Rn(t, i), null;
    var c = (i & 2) !== 0;
    if (c ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, Rn(t, i), n === "backwards" && l !== null ? (mf(l), Ll(l, t, a, e), mf(l)) : Ll(l, t, a, e), a = al ? Nn : 0, !c && l !== null && (l.flags & 128) !== 0)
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
    switch (n) {
      case "backwards":
        e = id(t.child), e === null ? (n = t.child, t.child = null) : (n = e.sibling, e.sibling = null, mf(t)), ai(
          t,
          !0,
          n,
          null,
          u,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (e = null, n = t.child, t.child = null; n !== null; ) {
          if (l = n.alternate, l !== null && Vu(l) === null) {
            t.child = n;
            break;
          }
          l = n.sibling, n.sibling = e, e = n, n = l;
        }
        ai(
          t,
          !0,
          e,
          null,
          u,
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
        e = id(t.child), e === null ? (n = t.child, t.child = null) : (n = e.sibling, e.sibling = null), ai(
          t,
          !1,
          n,
          e,
          u,
          a
        );
    }
    return t.child;
  }
  function cd(l, t, e) {
    var a = t.pendingProps;
    return Ae(t, t.type, a.value), Ll(l, t, a.children, e), t.child;
  }
  function ye(l, t, e) {
    if (l !== null && (t.dependencies = l.dependencies), Ge |= t.lanes, (e & t.childLanes) === 0)
      if (l !== null) {
        if (na(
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
      for (l = t.child, e = re(l, l.pendingProps), t.child = e, e.return = t; l.sibling !== null; )
        l = l.sibling, e = e.sibling = re(l, l.pendingProps), e.return = t;
      e.sibling = null;
    }
    return t.child;
  }
  function hf(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && Hu(l)));
  }
  function L0(l, t, e) {
    switch (t.tag) {
      case 3:
        fu(t, t.stateNode.containerInfo), Ae(t, Gl, l.memoizedState.cache), ea();
        break;
      case 27:
      case 5:
        Xi(t);
        break;
      case 4:
        fu(t, t.stateNode.containerInfo);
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
          return t.flags |= 128, Gc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Re(t), t.flags |= 128, null;
          a = na(
            l,
            t,
            e,
            !1
          );
          var n = t.child.childLanes;
          return a || (e & n) !== 0 ? nd(l, t, e) : (Re(t), l = ye(
            l,
            t,
            e
          ), l !== null ? l.sibling : null);
        }
        Re(t);
        break;
      case 19:
        if (t.flags & 128)
          return vf(
            l,
            t,
            e
          );
        if (n = (l.flags & 128) !== 0, a = (e & t.childLanes) !== 0, a || (na(
          l,
          t,
          e,
          !1
        ), a = (e & t.childLanes) !== 0), n) {
          if (a)
            return vf(
              l,
              t,
              e
            );
          t.flags |= 128;
        }
        if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Rn(t, tt.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Io(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        Ae(t, Gl, l.memoizedState.cache);
    }
    return ye(l, t, e);
  }
  function fd(l, t, e) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Xl = !0;
      else {
        if (!hf(l, e) && (t.flags & 128) === 0)
          return Xl = !1, L0(
            l,
            t,
            e
          );
        Xl = (l.flags & 131072) !== 0;
      }
    else
      Xl = !1, al && (t.flags & 1048576) !== 0 && Br(t, Nn, t.index);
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
            )) : (t.tag = 0, t = ff(
              null,
              t,
              l,
              a,
              e
            ));
          else {
            if (l != null) {
              var n = l.$$typeof;
              if (n === C) {
                t.tag = 11, t = Fo(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (n === gl) {
                t.tag = 14, t = Wo(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (n === Cl) {
                t.tag = 10, t.type = l, t = cd(
                  null,
                  t,
                  e
                );
                break l;
              }
            }
            throw t = dl(l) || l, Error(o(306, t, ""));
          }
        }
        return t;
      case 0:
        return ff(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 1:
        return a = t.type, n = da(
          a,
          t.pendingProps
        ), ed(
          l,
          t,
          a,
          n,
          e
        );
      case 3:
        l: {
          if (fu(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(o(387));
          a = t.pendingProps;
          var u = t.memoizedState;
          n = u.element, Rc(l, t), Un(t, a, null, e);
          var i = t.memoizedState;
          if (a = i.cache, Ae(t, Gl, a), a !== u.cache && Ac(
            t,
            [Gl],
            e,
            !0
          ), Mn(), a = i.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = ad(
                l,
                t,
                a,
                e
              );
              break l;
            } else if (a !== n) {
              n = Ct(
                Error(o(424)),
                t
              ), _n(n), t = ad(
                l,
                t,
                a,
                e
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, Ol = Ht(l.firstChild), Jl = t, al = !0, _e = null, Ut = !0, e = $r(
                t,
                null,
                a,
                e
              ), t.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
          else {
            if (ea(), a === n) {
              t = ye(
                l,
                t,
                e
              );
              break l;
            }
            Ll(l, t, a, e);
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
        )) ? t.memoizedState = e : al || (t.stateNode = dm(
          t.type,
          t.pendingProps,
          pe.current,
          t
        )) : t.memoizedState = Um(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Xi(t), l === null && al && (a = t.stateNode = jm(
          t.type,
          t.pendingProps,
          pe.current
        ), Jl = t, Ut = !0, n = Ol, Ve(t.type) ? (os = n, Ol = Ht(a.firstChild)) : Ol = n), Ll(
          l,
          t,
          t.pendingProps.children,
          e
        ), Za(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && al && ((n = a = Ol) && (a = Bh(
          a,
          t.type,
          t.pendingProps,
          Ut
        ), a !== null ? (t.stateNode = a, Jl = t, Ol = Ht(a.firstChild), Ut = !1, n = !0) : n = !1), n || Oe(t)), Xi(t), n = t.type, u = t.pendingProps, i = l !== null ? l.memoizedProps : null, a = u.children, es(n, u) ? a = null : i !== null && es(n, i) && (t.flags |= 32), t.memoizedState !== null && (n = Zc(
          l,
          t,
          U0,
          null,
          null,
          e
        ), cn._currentValue = n), Za(l, t), Ll(l, t, a, e), t.child;
      case 6:
        return l === null && al && ((l = e = Ol) && (e = Gh(
          e,
          t.pendingProps,
          Ut
        ), e !== null ? (t.stateNode = e, Jl = t, Ol = null, l = !0) : l = !1), l || Oe(t)), null;
      case 13:
        return nd(l, t, e);
      case 4:
        return fu(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, l === null ? t.child = ra(
          t,
          null,
          a,
          e
        ) : Ll(l, t, a, e), t.child;
      case 11:
        return Fo(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 7:
        return a = t.pendingProps, Za(l, t), Ll(l, t, a, e), t.child;
      case 8:
        return Ll(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 12:
        return Ll(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 10:
        return cd(l, t, e);
      case 9:
        return n = t.type._context, a = t.pendingProps.children, ua(t), n = Pl(n), a = a(n), t.flags |= 1, Ll(l, t, a, e), t.child;
      case 14:
        return Wo(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 15:
        return $o(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 19:
        return vf(l, t, e);
      case 31:
        return Z0(l, t, e);
      case 22:
        return Io(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        return ua(t), a = Pl(Gl), l === null ? (n = Dc(), n === null && (n = El, u = jc(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= e), n = u), t.memoizedState = { parent: a, cache: n }, Uc(t), Ae(t, Gl, n)) : ((l.lanes & e) !== 0 && (Rc(l, t), Un(t, null, null, e), Mn()), n = l.memoizedState, u = t.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), Ae(t, Gl, a)) : (a = u.cache, Ae(t, Gl, a), a !== n.cache && Ac(
          t,
          [Gl],
          e,
          !0
        ))), Ll(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : al && Mu(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : Za(l, t), Ll(l, t, a.children, e), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function ge(l) {
    l.flags |= 4;
  }
  function yf(l, t, e, a, n) {
    var u;
    if ((u = (l.mode & 32) !== 0) && (u = e === null ? Ym(t, a) : Ym(t, a) && (a.src !== e.src || a.srcSet !== e.srcSet)), u) {
      if (l.flags |= 16777216, (n & 335544128) === n)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (Vd()) l.flags |= 8192;
        else
          throw sa = Gu, Mc;
    } else l.flags &= -16777217;
  }
  function sd(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Bm(t))
      if (Vd()) l.flags |= 8192;
      else
        throw sa = Gu, Mc;
  }
  function ni(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? qs() : 536870912, l.lanes |= t, Ja |= t);
  }
  function Gn(l, t) {
    if (!al)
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
  function Al(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, e = 0, a = 0;
    if (t)
      for (var n = l.child; n !== null; )
        e |= n.lanes | n.childLanes, a |= n.subtreeFlags & 1206910976, a |= n.flags & 1206910976, n.return = l, n = n.sibling;
    else
      for (n = l.child; n !== null; )
        e |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = l, n = n.sibling;
    return l.subtreeFlags |= a, l.childLanes = e, t;
  }
  function w0(l, t, e) {
    var a = t.pendingProps;
    switch (xc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Al(t), null;
      case 1:
        return Al(t), null;
      case 3:
        return e = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), me(Gl), Sa(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (l === null || l.child === null) && (Ha(t) ? ge(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, _c())), Al(t), null;
      case 26:
        var n = t.type, u = t.memoizedState;
        return l === null ? (ge(t), u !== null ? (Al(t), sd(t, u)) : (Al(t), yf(
          t,
          n,
          null,
          a,
          e
        ))) : u ? u !== l.memoizedState ? (ge(t), Al(t), sd(t, u)) : (Al(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && ge(t), Al(t), yf(
          t,
          n,
          l,
          a,
          e
        )), null;
      case 27:
        if (su(t), e = pe.current, n = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && ge(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Al(t), t.subtreeFlags &= -33554433, null;
          }
          l = Kt.current, Ha(t) ? Qr(t) : (l = jm(n, a, e), t.stateNode = l, ge(t));
        }
        return Al(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (su(t), n = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && ge(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Al(t), t.subtreeFlags &= -33554433, null;
          }
          if (u = Kt.current, Ha(t))
            Qr(t);
          else {
            var i = Wn(
              pe.current
            );
            switch (u) {
              case 1:
                u = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                u = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    u = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    u = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    u = i.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof a.is == "string" ? i.createElement("select", {
                      is: a.is
                    }) : i.createElement("select"), a.multiple ? u.multiple = !0 : a.size && (u.size = a.size);
                    break;
                  default:
                    u = typeof a.is == "string" ? i.createElement(n, { is: a.is }) : i.createElement(n);
                }
            }
            u[Il] = t, u[ot] = a;
            l: for (i = t.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                u.appendChild(i.stateNode);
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
            t.stateNode = u;
            l: switch (at(u, n, a), n) {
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
        return Al(t), t.subtreeFlags &= -33554433, yf(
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
          if (l = pe.current, Ha(t)) {
            if (l = t.stateNode, e = t.memoizedProps, a = null, n = Jl, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            l[Il] = t, l = !!(l.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || fm(l.nodeValue, e)), l || Oe(t, !0);
          } else
            l = Wn(l).createTextNode(
              a
            ), l[Il] = t, t.stateNode = l;
        }
        return Al(t), null;
      case 31:
        if (e = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = Ha(t), e !== null) {
            if (l === null) {
              if (!a) throw Error(o(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(o(557));
              l[Il] = t;
            } else
              ea(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Al(t), l = !1;
          } else
            e = _c(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), l = !0;
          if (!l)
            return t.flags & 256 ? (zt(t), t) : (zt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Al(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (n = Ha(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!n) throw Error(o(318));
              if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(o(317));
              n[Il] = t;
            } else
              ea(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Al(t), n = !1;
          } else
            n = _c(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return t.flags & 256 ? (zt(t), t) : (zt(t), null);
        }
        return zt(t), (t.flags & 128) !== 0 ? (t.lanes = e, t) : (e = a !== null, l = l !== null && l.memoizedState !== null, e && (a = t.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), e !== l && e && (t.child.flags |= 8192), ni(t, t.updateQueue), Al(t), null);
      case 4:
        return Sa(), l === null && $f(t.stateNode.containerInfo), t.flags |= 67108864, Al(t), null;
      case 10:
        return me(t.type), Al(t), null;
      case 19:
        if (Qc(t), a = t.memoizedState, a === null) return Al(t), null;
        if (n = (t.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) Gn(a, !1);
          else {
            if (Yl !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (u = Vu(l), u !== null) {
                  for (t.flags |= 128, Gn(a, !1), l = u.updateQueue, t.updateQueue = l, ni(t, l), t.subtreeFlags = 0, l = e, e = t.child; e !== null; )
                    Hr(e, l), e = e.sibling;
                  return Rn(
                    t,
                    tt.current & 1 | 2
                  ), al && oe(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && gt() > yi && (t.flags |= 128, n = !0, Gn(a, !1), t.lanes = 4194304);
          }
        else {
          if (!n)
            if (l = Vu(u), l !== null) {
              if (t.flags |= 128, n = !0, l = l.updateQueue, t.updateQueue = l, ni(t, l), Gn(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !al)
                return Al(t), null;
            } else
              2 * gt() - a.renderingStartTime > yi && e !== 536870912 && (t.flags |= 128, n = !0, Gn(a, !1), t.lanes = 4194304);
          a.isBackwards ? (u.sibling = t.child, t.child = u) : (l = a.last, l !== null ? l.sibling = u : t.child = u, a.last = u);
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
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = gt(), l.sibling = null, u = tt.current, u = n ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !e || al ? Rn(t, u) : (e = u, _l(lt, t), _l(tt, e), ut === null && (ut = t)), al && oe(t, a.treeForkCount), l;
        }
        return Al(t), null;
      case 22:
      case 23:
        return zt(t), Bc(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (e & 536870912) !== 0 && (t.flags & 128) === 0 && (Al(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Al(t), e = t.updateQueue, e !== null && ni(t, e.retryQueue), e = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== e && (t.flags |= 2048), l !== null && $l(ca), null;
      case 24:
        return e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), me(Gl), Al(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Al(t), null;
    }
    throw Error(o(156, t.tag));
  }
  function K0(l, t) {
    switch (xc(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return me(Gl), Sa(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return su(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (zt(t), t.alternate === null)
            throw Error(o(340));
          ea();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (zt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(o(340));
          ea();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Qc(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Sa(), null;
      case 10:
        return me(t.type), null;
      case 22:
      case 23:
        return zt(t), Bc(), l !== null && $l(ca), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return me(Gl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function rd(l, t) {
    switch (xc(t), t.tag) {
      case 3:
        me(Gl), Sa();
        break;
      case 26:
      case 27:
      case 5:
        su(t);
        break;
      case 4:
        Sa();
        break;
      case 31:
        t.memoizedState !== null && zt(t);
        break;
      case 13:
        zt(t);
        break;
      case 19:
        Qc(t);
        break;
      case 10:
        me(t.type);
        break;
      case 22:
      case 23:
        zt(t), Bc(), l !== null && $l(ca);
        break;
      case 24:
        me(Gl);
    }
  }
  function Qn(l, t) {
    try {
      var e = t.updateQueue, a = e !== null ? e.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        e = n;
        do {
          if ((e.tag & l) === l) {
            a = void 0;
            var u = e.create, i = e.inst;
            a = u(), i.destroy = a;
          }
          e = e.next;
        } while (e !== n);
      }
    } catch (c) {
      pl(t, t.return, c);
    }
  }
  function qe(l, t, e) {
    try {
      var a = t.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & l) === l) {
            var i = a.inst, c = i.destroy;
            if (c !== void 0) {
              i.destroy = void 0, n = t;
              var s = e, y = c;
              try {
                y();
              } catch (S) {
                pl(
                  n,
                  s,
                  S
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (S) {
      pl(t, t.return, S);
    }
  }
  function od(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var e = l.stateNode;
      try {
        Pr(t, e);
      } catch (a) {
        pl(l, l.return, a);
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
      pl(l, t, a);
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
            var n = l.stateNode, u = fe(l.memoizedProps, n);
            (n.ref === null || n.ref.name !== u) && (n.ref = Sm(u)), a = n.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var i = new Ot(l);
              p(
                l.child,
                !1,
                qh,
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
      pl(l, t, c);
    }
  }
  function et(l, t) {
    var e = l.ref, a = l.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          pl(l, t, n);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (n) {
          pl(l, t, n);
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
  function md(l) {
    for (var t = l.return; t !== null && (bf(t) && Nm(l.stateNode, t.stateNode), !gf(t)); )
      t = t.return;
  }
  function Xn(l) {
    for (var t = l.return; t !== null && (bf(t) && Yh(l.stateNode, t.stateNode), !gf(t)); )
      t = t.return;
  }
  function gf(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function bf(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function Sf(l) {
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
    } catch (n) {
      pl(l, l.return, n);
    }
  }
  function pf(l, t, e) {
    try {
      var a = l.stateNode;
      bh(a, l.type, e, t), a[ot] = t;
    } catch (n) {
      pl(l, l.return, n);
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
  function zf(l, t, e, a) {
    var n = l.tag;
    if (n === 5 || n === 6)
      n = l.stateNode, t ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(n, t) : (t = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, t.appendChild(n), e = e._reactRootContainer, e != null || t.onclick !== null || (t.onclick = Jt)), ui(l, a), ml = !0;
    else if (n !== 4 && (n === 27 && (ui(l, a), a = null, Ve(l.type) && (e = l.stateNode, t = null)), l = l.child, l !== null))
      for (zf(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        zf(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function ii(l, t, e, a) {
    var n = l.tag;
    if (n === 5 || n === 6)
      n = l.stateNode, t ? e.insertBefore(n, t) : e.appendChild(n), ui(l, a), ml = !0;
    else if (n !== 4 && (n === 27 && (ui(l, a), a = null, Ve(l.type) && (e = l.stateNode)), l = l.child, l !== null))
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
      for (var a = l.type, n = t.attributes; n.length; )
        t.removeAttributeNode(n[0]);
      at(t, a, e), t[Il] = l, t[ot] = e;
    } catch (u) {
      pl(l, l.return, u);
    }
  }
  var ci = !1, Et = null;
  function yd(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (ci = !0);
  }
  var $t = null;
  function gd() {
    var l = $t;
    return $t = null, l;
  }
  var mt = 0;
  function Va(l, t, e, a, n) {
    return mt = 0, bd(
      l.child,
      t,
      e,
      a,
      n
    );
  }
  function bd(l, t, e, a, n) {
    for (var u = !1; l !== null; ) {
      if (l.tag === 5) {
        var i = l.stateNode;
        if (a !== null) {
          var c = us(i);
          a.push(c), c.view && (u = !0);
        } else
          u || us(i).view && (u = !0);
        ci = !0, gm(
          i,
          mt === 0 ? t : t + "_" + mt,
          e
        ), mt++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && n || bd(
        l.child,
        t,
        e,
        a,
        n
      ) && (u = !0));
      l = l.sibling;
    }
    return u;
  }
  function It(l, t) {
    for (; l !== null; )
      l.tag === 5 ? bm(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || It(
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
          ) || It(l.child, !1));
        }
        l = l.sibling;
      }
  }
  function Ef(l, t) {
    if (l.tag === 30) {
      var e = l.stateNode, a = l.memoizedProps, n = fe(a, e), u = se(
        a.default,
        e.paired ? a.share : a.enter
      );
      u !== "none" ? Va(l, n, u, null, !1) ? (fi(l), e.paired || t || $a(l, a.onEnter)) : It(l.child, !1) : fi(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Ef(l, t), l = l.sibling;
    else fi(l);
  }
  function xf(l) {
    if (Et !== null && Et.size !== 0) {
      var t = Et;
      if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var e = l.memoizedProps, a = e.name;
              if (a != null && a !== "auto") {
                var n = t.get(a);
                if (n !== void 0) {
                  var u = se(
                    e.default,
                    e.share
                  );
                  if (u !== "none" && (Va(
                    l,
                    a,
                    u,
                    null,
                    !1
                  ) ? (u = l.stateNode, n.paired = u, u.paired = n, $a(l, e.onShare)) : It(l.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            xf(l);
          }
          l = l.sibling;
        }
    }
  }
  function Nf(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, e = fe(t, l.stateNode), a = Et !== null ? Et.get(e) : void 0, n = se(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      n !== "none" && (Va(l, e, n, null, !1) ? a !== void 0 ? (n = l.stateNode, a.paired = n, n.paired = a, Et.delete(e), $a(l, t.onShare)) : $a(l, t.onExit) : It(l.child, !1)), Et !== null && xf(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Nf(l), l = l.sibling;
    else
      Et !== null && xf(l);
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
  function _f(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, It(l.child, !1));
          }
          _f(l);
        }
        l = l.sibling;
      }
  }
  function si(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, It(l.child, !1), _f(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        si(l), l = l.sibling;
    else _f(l);
  }
  function pd(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? It(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && pd(l), l = l.sibling;
  }
  function Of(l, t, e, a, n, u, i) {
    for (var c = !1; t !== null; ) {
      if (t.tag === 5) {
        var s = t.stateNode;
        if (u !== null && mt < u.length) {
          var y = u[mt], S = us(s);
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
          mt === 0 ? e : e + "_" + mt,
          n
        ), c && (l.flags & 4) !== 0 || ($t === null && ($t = []), $t.push(
          s,
          mt === 0 ? a : a + "_" + mt,
          t.memoizedProps
        )), mt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && i ? l.flags |= t.flags & 32 : Of(
        l,
        t.child,
        e,
        a,
        n,
        u,
        i
      ) && (c = !0));
      t = t.sibling;
    }
    return c;
  }
  function Td(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var e = l.memoizedProps, a = l.stateNode, n = fe(e, a), u = se(e.default, e.update), i;
        i = l.memoizedState, l.memoizedState = null, a = l;
        var c = l.child;
        mt = 0, n = Of(
          a,
          c,
          n,
          n,
          u,
          i,
          !1
        ), (l.flags & 4) !== 0 && n && $a(l, e.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && Td(l);
      l = l.sibling;
    }
  }
  var kl = !1, bl = !1, Pt = !1, Af = !1, zd = typeof WeakSet == "function" ? WeakSet : Set, Fl = null, le = !1, Zn = !1, ri = !1, jf = !1;
  function J0(l, t, e) {
    if (l = l.containerInfo, ls = fn, l = Nr(l), vc(l)) {
      if ("selectionStart" in l)
        var a = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        l: {
          a = (a = l.ownerDocument) && a.defaultView || window;
          var n = a.getSelection && a.getSelection();
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode;
            var u = n.anchorOffset, i = n.focusNode;
            n = n.focusOffset;
            try {
              a.nodeType, i.nodeType;
            } catch {
              a = null;
              break l;
            }
            var c = 0, s = -1, y = -1, S = 0, z = 0, v = l, b = null;
            t: for (; ; ) {
              for (var A; v !== a || u !== 0 && v.nodeType !== 3 || (s = c + u), v !== i || n !== 0 && v.nodeType !== 3 || (y = c + n), v.nodeType === 3 && (c += v.nodeValue.length), (A = v.firstChild) !== null; )
                b = v, v = A;
              for (; ; ) {
                if (v === l) break t;
                if (b === a && ++S === u && (s = c), b === i && ++z === n && (y = c), (A = v.nextSibling) !== null) break;
                v = b, b = v.parentNode;
              }
              v = A;
            }
            a = s === -1 || y === -1 ? null : { start: s, end: y };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (ts = { focusedElem: l, selectionRange: a }, fn = !1, e = (e & 335544064) === e, Fl = t, t = e ? 9270 : 1024; Fl !== null; ) {
      if (l = Fl, e && (a = l.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          e && Nf(a[u]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        e && yd(l), oi(e);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && e && Nf(a), oi(e);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            e && yd(l), oi(e);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, Fl = a) : (e && Sd(l), oi(e));
      }
    }
    Et = null;
  }
  function oi(l) {
    for (; Fl !== null; ) {
      var t = Fl, e = l, a = t.alternate, n = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && a !== null) {
            e = void 0, n = a.memoizedProps, a = a.memoizedState;
            var u = t.stateNode;
            try {
              var i = da(
                t.type,
                n
              );
              e = u.getSnapshotBeforeUpdate(
                i,
                a
              ), u.__reactInternalSnapshotBeforeUpdate = e;
            } catch (c) {
              pl(t, t.return, c);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, e = a.nodeType, e === 9)
              fs(a);
            else if (e === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  fs(a);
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
          ), n = t.memoizedProps, n = se(n.default, n.update), n !== "none" && Va(
            a,
            e,
            n,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(o(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, Fl = a;
        break;
      }
      Fl = t.return;
    }
  }
  function Ed(l, t, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        te(l, e), a & 4 && Qn(5, e);
        break;
      case 1:
        if (te(l, e), a & 4)
          if (l = e.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (i) {
              pl(e, e.return, i);
            }
          else {
            var n = da(
              e.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              l.componentDidUpdate(
                n,
                t,
                l.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              pl(
                e,
                e.return,
                i
              );
            }
          }
        a & 64 && od(e), a & 512 && Wt(e, e.return);
        break;
      case 3:
        if (te(l, e), a & 64 && (l = e.updateQueue, l !== null)) {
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
            Pr(l, t);
          } catch (i) {
            pl(e, e.return, i);
          }
        }
        break;
      case 27:
        t === null && a & 4 && hd(e);
      case 26:
      case 5:
        te(l, e), t === null && a & 4 && Sf(e), a & 512 && Wt(e, e.return);
        break;
      case 12:
        te(l, e);
        break;
      case 31:
        te(l, e), a & 4 && Od(l, e);
        break;
      case 13:
        te(l, e), a & 4 && Ad(l, e), a & 64 && (l = e.memoizedState, l !== null && (l = l.dehydrated, l !== null && (e = uh.bind(
          null,
          e
        ), Qh(l, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || kl, !a) {
          var u = t !== null && t.memoizedState !== null || bl;
          t = kl, n = bl, kl = a, (bl = u) && !n ? (a = 2, (e.subtreeFlags & 8772) !== 0 && (a |= 1), Xt(
            l,
            e,
            a
          )) : te(l, e), kl = t, bl = n;
        }
        break;
      case 30:
        te(l, e), a & 512 && Wt(e, e.return);
        break;
      case 7:
        a & 512 && Wt(e, e.return);
      default:
        te(l, e);
    }
  }
  function Cf(l, t) {
    for (l = l.child; l !== null; )
      xd(l, t), l = l.sibling;
  }
  function xd(l, t) {
    switch (l.tag) {
      case 5:
      case 26:
        try {
          var e = l.stateNode;
          if (t) {
            var a = e.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var n = l.stateNode, u = l.memoizedProps.style, i = u != null && u.hasOwnProperty("display") ? u.display : null;
            n.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (s) {
          pl(l, l.return, s);
        }
        Df(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, ml = !0;
        } catch (s) {
          pl(l, l.return, s);
        }
        break;
      case 18:
        try {
          var c = l.stateNode;
          t ? ym(c, !0) : ym(l.stateNode, !1);
        } catch (s) {
          pl(l, l.return, s);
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
              xd(e, a);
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
    t !== null && (l.alternate = null, Nd(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && yu(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var Dl = null, vt = !1;
  function Gt(l, t, e) {
    for (e = e.child; e !== null; )
      _d(l, t, e), e = e.sibling;
  }
  function _d(l, t, e) {
    if (bt && typeof bt.onCommitFiberUnmount == "function")
      try {
        bt.onCommitFiberUnmount(on, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        bl || et(e, t), Gt(
          l,
          t,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !bl && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        bl || et(e, t), Xn(e);
        var a = Dl, n = vt;
        Ve(e.type) && (Dl = e.stateNode, vt = !1), Gt(
          l,
          t,
          e
        ), Cm(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), Dl = a, vt = n;
        break;
      case 5:
        bl || et(e, t), Xn(e);
      case 6:
        if (e.tag === 6 && Xn(e), a = Dl, n = vt, Dl = null, Gt(
          l,
          t,
          e
        ), Dl = a, vt = n, Dl !== null)
          if (vt)
            try {
              (Dl.nodeType === 9 ? Dl.body : Dl.nodeName === "HTML" ? Dl.ownerDocument.body : Dl).removeChild(e.stateNode), ml = !0;
            } catch (u) {
              pl(
                e,
                t,
                u
              );
            }
          else
            try {
              Dl.removeChild(e.stateNode), ml = !0;
            } catch (u) {
              pl(
                e,
                t,
                u
              );
            }
        break;
      case 18:
        Dl !== null && (vt ? (l = Dl, hm(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          e.stateNode
        ), sn(l)) : hm(Dl, e.stateNode));
        break;
      case 4:
        a = Dl, n = vt, Dl = e.stateNode.containerInfo, vt = !0, Gt(
          l,
          t,
          e
        ), Dl = a, vt = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        qe(2, e, t), bl || qe(4, e, t), Gt(
          l,
          t,
          e
        );
        break;
      case 1:
        bl || (et(e, t), a = e.stateNode, typeof a.componentWillUnmount == "function" && dd(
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
        bl = (a = bl) || e.memoizedState !== null, Gt(
          l,
          t,
          e
        ), bl = a;
        break;
      case 30:
        et(e, t), Gt(
          l,
          t,
          e
        );
        break;
      case 7:
        bl || et(e, t), Gt(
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
        sn(l);
      } catch (e) {
        pl(t, t.return, e);
      }
    }
  }
  function Ad(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        sn(l);
      } catch (e) {
        pl(t, t.return, e);
      }
  }
  function k0(l) {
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
    var e = k0(l);
    t.forEach(function(a) {
      if (!e.has(a)) {
        e.add(a);
        var n = ih.bind(null, l, a);
        a.then(n, n);
      }
    });
  }
  function ft(l, t, e) {
    var a = t.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var u = a[n], i = l, c = t, s = c;
        l: for (; s !== null; ) {
          switch (s.tag) {
            case 27:
              if (Ve(s.type)) {
                Dl = s.stateNode, vt = !1;
                break l;
              }
              break;
            case 5:
              Dl = s.stateNode, vt = !1;
              break l;
            case 3:
            case 4:
              Dl = s.stateNode.containerInfo, vt = !0;
              break l;
          }
          s = s.return;
        }
        if (Dl === null) throw Error(o(160));
        _d(i, c, u), Dl = null, vt = !1, i = u.alternate, i !== null && (i.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        jd(t, l, e), t = t.sibling;
  }
  var Qt = null;
  function jd(l, t, e) {
    var a = l.alternate, n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (a = l.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var u = 0; u < a.length; u++) {
            var i = a[u];
            i.ref.impl = i.nextImpl;
          }
        ft(t, l, e), st(l), n & 4 && (qe(3, l, l.return), Qn(3, l), qe(5, l, l.return));
        break;
      case 1:
        ft(t, l, e), st(l), n & 512 && (bl || a === null || et(a, a.return)), n & 64 && kl && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (e = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = e === null ? t : e.concat(t))));
        break;
      case 26:
        if (u = Qt, ft(t, l, e), st(l), n & 512 && (bl || a === null || et(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, e = l.memoizedState, a === null)
            if (e === null)
              if (l.stateNode === null)
                if (kl)
                  l.stateNode = dm(
                    l.type,
                    l.memoizedProps,
                    t.containerInfo,
                    l
                  );
                else {
                  l: {
                    t = l.type, e = l.memoizedProps, n = u.ownerDocument || u;
                    t: switch (t) {
                      case "title":
                        a = n.getElementsByTagName("title")[0], (!a || a[vn] || a[Il] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(t), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), at(a, t, e), a[Il] = l, Kl(a), t = a;
                        break l;
                      case "link":
                        if (u = qm(
                          "link",
                          "href",
                          n
                        ).get(t + (e.href || ""))) {
                          for (i = 0; i < u.length; i++)
                            if (a = u[i], a.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && a.getAttribute("rel") === (e.rel == null ? null : e.rel) && a.getAttribute("title") === (e.title == null ? null : e.title) && a.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                              u.splice(i, 1);
                              break t;
                            }
                        }
                        a = n.createElement(t), at(a, t, e), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (u = qm(
                          "meta",
                          "content",
                          n
                        ).get(t + (e.content || ""))) {
                          for (i = 0; i < u.length; i++)
                            if (a = u[i], a.getAttribute("content") === (e.content == null ? null : "" + e.content) && a.getAttribute("name") === (e.name == null ? null : e.name) && a.getAttribute("property") === (e.property == null ? null : e.property) && a.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && a.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                              u.splice(i, 1);
                              break t;
                            }
                        }
                        a = n.createElement(t), at(a, t, e), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(o(468, t));
                    }
                    a[Il] = l, Kl(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                kl || hs(u, l.type, l.stateNode);
            else
              l.stateNode = Hm(
                u,
                e,
                l.memoizedProps
              );
          else
            n !== e ? (n === null ? (t = a.stateNode, t === null || bl || t.parentNode.removeChild(t)) : n.count--, e === null ? kl || hs(u, l.type, l.stateNode) : Hm(u, e, l.memoizedProps)) : e === null && l.stateNode !== null && pf(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        ft(t, l, e), st(l), n & 512 && (bl || a === null || et(a, a.return)), a !== null && n & 4 && pf(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = Pt, Pt = !1, ft(t, l, e), Pt = u, st(l), n & 512 && (bl || a === null || et(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Na(t, ""), ml = !0;
          } catch (S) {
            pl(l, l.return, S);
          }
        }
        n & 4 && l.stateNode != null && (t = l.memoizedProps, pf(
          l,
          t,
          a !== null ? a.memoizedProps : t
        )), n & 1024 && (Af = !0);
        break;
      case 6:
        if (ft(t, l, e), st(l), n & 4) {
          if (l.stateNode === null)
            throw Error(o(162));
          t = l.memoizedProps, e = l.stateNode;
          try {
            e.nodeValue = t, ml = !0;
          } catch (S) {
            pl(l, l.return, S);
          }
        }
        break;
      case 3:
        if (ml = !1, Oi = null, u = Qt, Qt = $n(t.containerInfo), ft(t, l, e), Qt = u, st(l), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            sn(t.containerInfo);
          } catch (S) {
            pl(l, l.return, S);
          }
        Af && (Af = !1, Cd(l)), ml = !1;
        break;
      case 4:
        n = Pt, Pt = kl, a = Fs(), u = Qt, Qt = $n(
          l.stateNode.containerInfo
        ), ft(t, l, e), st(l), Qt = u, ml && Zn && (ri = !0), ml = a, Pt = n;
        break;
      case 12:
        ft(t, l, e), st(l);
        break;
      case 31:
        ft(t, l, e), st(l), n & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, di(l, t)));
        break;
      case 13:
        ft(t, l, e), st(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (hi = gt()), n & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, di(l, t)));
        break;
      case 22:
        u = l.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var c = kl, s = bl, y = Pt;
        kl = c || u, Pt = y || u, bl = s || i, ft(t, l, e), bl = s, Pt = y, kl = c, st(l), n & 8192 && (t = l.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, !u || a === null || i || kl || bl || (t = i || bl, e = kl, a = bl, kl = u || kl, bl = t, Ye(l, 2), kl = e, bl = a), !u && Pt || Cf(l, u)), n & 4 && (t = l.updateQueue, t !== null && (e = t.retryQueue, e !== null && (t.retryQueue = null, di(l, e))));
        break;
      case 19:
        ft(t, l, e), st(l), n & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, di(l, t)));
        break;
      case 30:
        n & 512 && (bl || a === null || et(a, a.return)), n = Fs(), u = Zn, i = (e & 335544064) === e, c = l.memoizedProps, Zn = i && se(
          c.default,
          c.update
        ) !== "none", ft(t, l, e), st(l), i && a !== null && ml && (l.flags |= 4), Zn = u, ml = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (bl || a === null || et(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
      default:
        ft(t, l, e), st(l);
    }
  }
  function st(l) {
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
        for (var n = l.return; n !== null; ) {
          if (bf(n)) {
            var u = n.stateNode;
            a === null ? a = [u] : a.push(u);
          }
          if (gf(n)) break;
          n = n.return;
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
            zf(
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
        pl(l, l.return, b);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function Cd(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        Cd(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, fn = !0, t.reset(), fn = !1), l = l.sibling;
      }
  }
  function La(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Dd(t, l), t = t.sibling;
    else Td(t);
  }
  function Dd(l, t) {
    var e = l.alternate;
    if (e === null) Ef(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (jf = le = !1, gd(), La(t, l), !le && !ri) {
            if (l = $t, l !== null)
              for (var a = 0; a < l.length; a += 3) {
                e = l[a];
                var n = l[a + 1];
                bm(e, l[a + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + n + ")"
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
            )), jf = !0;
          }
          $t = null;
          break;
        case 5:
          La(t, l);
          break;
        case 4:
          a = le, le = !1, La(t, l), le && (ri = !0), le = a;
          break;
        case 22:
          l.memoizedState === null && (e.memoizedState !== null ? Ef(l, !1) : La(t, l));
          break;
        case 30:
          a = le, n = gd(), le = !1, La(t, l), le && (l.flags |= 4);
          var u = l.memoizedProps, i = l.stateNode;
          t = fe(u, i), i = fe(e.memoizedProps, i);
          var c = se(u.default, u.update);
          c === "none" ? t = !1 : (u = e.memoizedState, e.memoizedState = null, e = l.child, mt = 0, t = Of(
            l,
            e,
            t,
            i,
            c,
            u,
            !0
          ), mt !== (u === null ? 0 : u.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? ($a(
            l,
            l.memoizedProps.onUpdate
          ), $t = n) : n !== null && (n.push.apply(n, $t), $t = n), le = (l.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          La(t, l);
      }
  }
  function te(l, t) {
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
          et(e, e.return);
          var n = e.stateNode;
          typeof n.componentWillUnmount == "function" && dd(
            e,
            e.return,
            n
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
          et(e, e.return), e.tag !== 5 && e.tag !== 27 || Xn(e), Ye(
            e,
            a
          );
          break;
        case 6:
          Xn(e);
          break;
        case 26:
          et(e, e.return), n = e.stateNode, e.memoizedState !== null || n === null || bl || n.parentNode.removeChild(n), Ye(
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
          et(e, e.return), Ye(
            e,
            a
          );
          break;
        case 7:
          et(e, e.return);
        default:
          Ye(
            e,
            a
          );
      }
      l = l.sibling;
    }
  }
  function Xt(l, t, e) {
    for (e = (t.subtreeFlags & 8772) !== 0 ? e : e & -2, t = t.child; t !== null; ) {
      var a = t.alternate, n = l, u = t, i = u.flags, c = (e & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Xt(
            n,
            u,
            e
          ), Qn(4, u);
          break;
        case 1:
          if (Xt(
            n,
            u,
            e
          ), a = u, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (S) {
              pl(a, a.return, S);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var s = a.stateNode;
            try {
              var y = n.shared.hiddenCallbacks;
              if (y !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < y.length; n++)
                  Ir(y[n], s);
            } catch (S) {
              pl(a, a.return, S);
            }
          }
          c && i & 64 && od(u), Wt(u, u.return);
          break;
        case 27:
          (e & 2) !== 0 && hd(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || md(u), Xt(
            n,
            u,
            e
          ), c && a === null && i & 4 && Sf(u), Wt(u, u.return);
          break;
        case 6:
          md(u);
          break;
        case 26:
          s = u.stateNode, u.memoizedState !== null || s === null || kl || hs(
            $n(s.ownerDocument),
            u.type,
            s
          ), Xt(
            n,
            u,
            e
          ), c && a === null && i & 4 && Sf(u), Wt(u, u.return);
          break;
        case 12:
          Xt(
            n,
            u,
            e
          );
          break;
        case 31:
          Xt(
            n,
            u,
            e
          ), c && i & 4 && Od(n, u);
          break;
        case 13:
          Xt(
            n,
            u,
            e
          ), c && i & 4 && Ad(n, u);
          break;
        case 22:
          u.memoizedState === null && Xt(
            n,
            u,
            e
          ), Wt(u, u.return);
          break;
        case 30:
          Xt(
            n,
            u,
            e
          ), Wt(u, u.return);
          break;
        case 7:
          Wt(u, u.return);
        default:
          Xt(
            n,
            u,
            e
          );
      }
      t = t.sibling;
    }
  }
  function Mf(l, t) {
    var e = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== e && (l != null && l.refCount++, e != null && On(e));
  }
  function Uf(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && On(l));
  }
  function Rt(l, t, e, a) {
    var n = (e & 335544064) === e;
    if (t.subtreeFlags & (n ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Md(
          l,
          t,
          e,
          a
        ), t = t.sibling;
    else n && pd(t);
  }
  function Md(l, t, e, a) {
    var n = (e & 335544064) === e;
    n && t.alternate === null && t.return !== null && t.return.alternate !== null && si(t);
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Rt(
          l,
          t,
          e,
          a
        ), u & 2048 && Qn(9, t);
        break;
      case 1:
        Rt(
          l,
          t,
          e,
          a
        );
        break;
      case 3:
        Rt(
          l,
          t,
          e,
          a
        ), n && jf && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), u & 2048 && (u = null, t.alternate !== null && (u = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== u && (t.refCount++, u != null && On(u)));
        break;
      case 12:
        if (u & 2048) {
          Rt(
            l,
            t,
            e,
            a
          ), u = t.stateNode;
          try {
            var i = t.memoizedProps, c = i.id, s = i.onPostCommit;
            typeof s == "function" && s(
              c,
              t.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (y) {
            pl(t, t.return, y);
          }
        } else
          Rt(
            l,
            t,
            e,
            a
          );
        break;
      case 31:
        Rt(
          l,
          t,
          e,
          a
        );
        break;
      case 13:
        Rt(
          l,
          t,
          e,
          a
        );
        break;
      case 23:
        break;
      case 22:
        i = t.stateNode, c = t.alternate, t.memoizedState !== null ? (n && c !== null && c.memoizedState === null && si(c), i._visibility & 2 ? Rt(
          l,
          t,
          e,
          a
        ) : Vn(
          l,
          t
        )) : (n && c !== null && c.memoizedState !== null && si(t), i._visibility & 2 ? Rt(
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
        ))), u & 2048 && Mf(c, t);
        break;
      case 24:
        Rt(
          l,
          t,
          e,
          a
        ), u & 2048 && Uf(t.alternate, t);
        break;
      case 30:
        n && (u = t.alternate, u !== null && (It(u.child, !0), It(t.child, !0))), Rt(
          l,
          t,
          e,
          a
        );
        break;
      default:
        Rt(
          l,
          t,
          e,
          a
        );
    }
  }
  function wa(l, t, e, a, n) {
    for (n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = l, i = t, c = e, s = a, y = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          wa(
            u,
            i,
            c,
            s,
            n
          ), Qn(8, i);
          break;
        case 23:
          break;
        case 22:
          var S = i.stateNode;
          i.memoizedState !== null ? S._visibility & 2 ? wa(
            u,
            i,
            c,
            s,
            n
          ) : Vn(
            u,
            i
          ) : (S._visibility |= 2, wa(
            u,
            i,
            c,
            s,
            n
          )), n && y & 2048 && Mf(
            i.alternate,
            i
          );
          break;
        case 24:
          wa(
            u,
            i,
            c,
            s,
            n
          ), n && y & 2048 && Uf(i.alternate, i);
          break;
        default:
          wa(
            u,
            i,
            c,
            s,
            n
          );
      }
      t = t.sibling;
    }
  }
  function Vn(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var e = l, a = t, n = a.flags;
        switch (a.tag) {
          case 22:
            Vn(e, a), n & 2048 && Mf(
              a.alternate,
              a
            );
            break;
          case 24:
            Vn(e, a), n & 2048 && Uf(a.alternate, a);
            break;
          default:
            Vn(e, a);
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
        ), l.flags & ma && (l.memoizedState !== null ? ly(
          e,
          Qt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && Qm(e, l)));
        break;
      case 5:
        va(
          l,
          t,
          e
        ), l.flags & ma && (l = l.stateNode, (t & 335544128) === t && Qm(e, l));
        break;
      case 3:
      case 4:
        var a = Qt;
        Qt = $n(l.stateNode.containerInfo), va(
          l,
          t,
          e
        ), Qt = a;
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
          var n = l.stateNode;
          n.paired = null, Et === null && (Et = /* @__PURE__ */ new Map()), Et.set(a, n);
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
  function Ln(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Fl = a, qd(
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
        Ln(l), l.flags & 2048 && qe(9, l, l.return);
        break;
      case 3:
        Ln(l);
        break;
      case 12:
        Ln(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, mi(l)) : Ln(l);
        break;
      default:
        Ln(l);
    }
  }
  function mi(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Fl = a, qd(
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
    for (; Fl !== null; ) {
      var e = Fl;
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
          On(e.memoizedState.cache);
      }
      if (a = e.child, a !== null) a.return = e, Fl = a;
      else
        l: for (e = l; Fl !== null; ) {
          a = Fl;
          var n = a.sibling, u = a.return;
          if (Nd(a), a === e) {
            Fl = null;
            break l;
          }
          if (n !== null) {
            n.return = u, Fl = n;
            break l;
          }
          Fl = u;
        }
    }
  }
  var F0 = {
    getCacheForType: function(l) {
      var t = Pl(Gl), e = t.data.get(l);
      return e === void 0 && (e = l(), t.data.set(l, e)), e;
    },
    cacheSignal: function() {
      return Pl(Gl).controller.signal;
    }
  }, W0 = typeof WeakMap == "function" ? WeakMap : Map, hl = 0, El = null, nl = null, il = 0, Sl = 0, xt = null, Be = !1, Ka = !1, Rf = !1, be = 0, Yl = 0, Ge = 0, ha = 0, vi = 0, Nt = 0, Ja = 0, wn = null, ht = null, Hf = !1, hi = 0, Yd = 0, yi = 1 / 0, gi = null, Qe = null, Hl = 0, Zt = null, ya = null, ee = 0, qf = 0, Yf = null, Bd = null, ka = null, Fa = null, Wa = null, Kn = 0, bi = null;
  function _t() {
    return (hl & 2) !== 0 && il !== 0 ? il & -il : Q.T !== null ? Jf() : Qs();
  }
  function Gd() {
    if (Nt === 0)
      if ((il & 536870912) === 0 || al) {
        var l = du;
        du <<= 1, (du & 3932160) === 0 && (du = 262144), Nt = l;
      } else Nt = 536870912;
    return l = lt.current, l !== null && (l.flags |= 32), Nt;
  }
  function $a(l, t) {
    if (t != null) {
      var e = l.stateNode, a = e.ref;
      a === null && (a = e.ref = Sm(
        fe(l.memoizedProps, e)
      )), Fa === null && (Fa = []), Fa.push(t.bind(null, a));
    }
  }
  function yt(l, t, e) {
    (l === El && (Sl === 2 || Sl === 9) || l.cancelPendingCommit !== null) && (Ia(l, 0), Xe(
      l,
      il,
      Nt,
      !1
    )), mn(l, e), ((hl & 2) === 0 || l !== El) && (l === El && ((hl & 2) === 0 && (ha |= e), Yl === 4 && Xe(
      l,
      il,
      Nt,
      !1
    )), ae(l));
  }
  function Qd(l, t, e) {
    if ((hl & 6) !== 0) throw Error(o(327));
    var a = !e && (t & 127) === 0 && (t & l.expiredLanes) === 0 || dn(l, t), n = a ? P0(l, t) : Gf(l, t, !0), u = a;
    do {
      if (n === 0) {
        Ka && !a && Xe(l, t, 0, !1);
        break;
      } else {
        if (e = l.current.alternate, u && !$0(e)) {
          n = Gf(l, t, !1), u = !1;
          continue;
        }
        if (n === 2) {
          if (u = t, l.errorRecoveryDisabledLanes & u)
            var i = 0;
          else
            i = l.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            t = i;
            l: {
              var c = l;
              n = wn;
              var s = c.current.memoizedState.isDehydrated;
              if (s && (Ia(c, i).flags |= 256), i = Gf(
                c,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (Rf && !s) {
                  c.errorRecoveryDisabledLanes |= u, ha |= u, n = 4;
                  break l;
                }
                u = ht, ht = n, u !== null && (ht === null ? ht = u : ht.push.apply(
                  ht,
                  u
                ));
              }
              n = i;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          Ia(l, 0), Xe(l, t, 0, !0);
          break;
        }
        l: {
          switch (a = l, u = n, u) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Xe(
                a,
                t,
                Nt,
                !Be
              );
              break l;
            case 2:
              ht = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && (n = hi + 300 - gt(), 10 < n)) {
            if (Xe(
              a,
              t,
              Nt,
              !Be
            ), vu(a, 0, !0) !== 0) break l;
            ee = t, a.timeoutHandle = ns(
              Xd.bind(
                null,
                a,
                e,
                ht,
                gi,
                Hf,
                t,
                Nt,
                ha,
                Ja,
                Be,
                u,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break l;
          }
          Xd(
            a,
            e,
            ht,
            gi,
            Hf,
            t,
            Nt,
            ha,
            Ja,
            Be,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    ae(l);
  }
  function Xd(l, t, e, a, n, u, i, c, s, y, S, z, v, b) {
    l.timeoutHandle = -1;
    var A = t.subtreeFlags, H = (u & 335544064) === u;
    if (z = null, (H || A & 8192 || (A & 16785408) === 16785408) && (z = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Jt
    }, Et = null, Ud(
      t,
      u,
      z
    ), H && (A = z, H = l.containerInfo, H = (H.nodeType === 9 ? H : H.ownerDocument).__reactViewTransition, H != null && (A.count++, A.waitingForViewTransition = !0, A = lu.bind(A), H.finished.then(A, A))), A = (u & 62914560) === u ? hi - gt() : (u & 4194048) === u ? Yd - gt() : 0, A = ty(
      z,
      A
    ), A !== null)) {
      ee = u, l.cancelPendingCommit = A(
        Fd.bind(
          null,
          l,
          t,
          u,
          e,
          a,
          n,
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
      ), Xe(l, u, i, !y);
      return;
    }
    Fd(
      l,
      t,
      u,
      e,
      a,
      n,
      i,
      c,
      s,
      y,
      S,
      z
    );
  }
  function $0(l) {
    for (var t = l; ; ) {
      var e = t.tag;
      if ((e === 0 || e === 11 || e === 15) && t.flags & 16384 && (e = t.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var a = 0; a < e.length; a++) {
          var n = e[a], u = n.getSnapshot;
          n = n.value;
          try {
            if (!Tt(u(), n)) return !1;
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
  function Xe(l, t, e, a) {
    t = Hs(l, t), t &= ~vi, t &= ~ha, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var n = t; 0 < n; ) {
      var u = 31 - St(n), i = 1 << u;
      a[u] = -1, n &= ~i;
    }
    e !== 0 && Ys(l, e, t);
  }
  function Si() {
    return (hl & 6) === 0 ? (Jn(0), !1) : !0;
  }
  function Bf() {
    if (nl !== null) {
      if (Sl === 0)
        var l = nl.return;
      else
        l = nl, de = aa = null, wc(l), Ba = null, Cn = 0, l = nl;
      for (; l !== null; )
        rd(l.alternate, l), l = l.return;
      nl = null;
    }
  }
  function Ia(l, t) {
    var e = l.timeoutHandle;
    return e !== -1 && (l.timeoutHandle = -1, Th(e)), e = l.cancelPendingCommit, e !== null && (l.cancelPendingCommit = null, e()), ee = 0, Bf(), El = l, nl = e = re(l.current, null), il = t, Sl = 0, xt = null, Be = !1, Ka = dn(l, t), Rf = !1, Ja = Nt = vi = ha = Ge = Yl = 0, ht = wn = null, Hf = !1, be = Hs(l, t), Ou(), e;
  }
  function Zd(l, t) {
    ll = null, Q.H = Iu, t === Ya || t === Bu ? (t = kr(), Sl = 3) : t === Mc ? (t = kr(), Sl = 4) : Sl = t === cf ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, xt = t, nl === null && (Yl = 1, Pu(
      l,
      Ct(t, l.current)
    ));
  }
  function Vd() {
    var l = lt.current;
    return l === null ? !0 : (il & 4194048) === il ? ut === null : (il & 62914560) === il || (il & 536870912) !== 0 ? l === ut : !1;
  }
  function Ld() {
    var l = Q.H;
    return Q.H = Iu, l === null ? Iu : l;
  }
  function wd() {
    var l = Q.A;
    return Q.A = F0, l;
  }
  function pi() {
    Yl = 4, Be || (il & 4194048) !== il && lt.current !== null || (Ka = !0), (Ge & 134217727) === 0 && (ha & 134217727) === 0 || El === null || Xe(
      El,
      il,
      Nt,
      !1
    );
  }
  function Gf(l, t, e) {
    var a = hl;
    hl |= 2;
    var n = Ld(), u = wd();
    (El !== l || il !== t) && (gi = null, Ia(l, t)), t = !1;
    var i = Yl;
    l: do
      try {
        if (Sl !== 0 && nl !== null) {
          var c = nl, s = xt;
          switch (Sl) {
            case 8:
              Bf(), i = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              lt.current === null && (t = !0);
              var y = Sl;
              if (Sl = 0, xt = null, Pa(l, c, s, y), e && Ka) {
                i = 0;
                break l;
              }
              break;
            default:
              y = Sl, Sl = 0, xt = null, Pa(l, c, s, y);
          }
        }
        I0(), i = Yl;
        break;
      } catch (S) {
        Zd(l, S);
      }
    while (!0);
    return t && l.shellSuspendCounter++, de = aa = null, hl = a, Q.H = n, Q.A = u, nl === null && (El = null, il = 0, Ou()), i;
  }
  function I0() {
    for (; nl !== null; ) Kd(nl);
  }
  function P0(l, t) {
    var e = hl;
    hl |= 2;
    var a = Ld(), n = wd();
    El !== l || il !== t ? (gi = null, yi = gt() + 500, Ia(l, t)) : Ka = dn(
      l,
      t
    );
    l: do
      try {
        if (Sl !== 0 && nl !== null) {
          t = nl;
          var u = xt;
          t: switch (Sl) {
            case 1:
              Sl = 0, xt = null, Pa(l, t, u, 1);
              break;
            case 2:
            case 9:
              if (Kr(u)) {
                Sl = 0, xt = null, Jd(t);
                break;
              }
              t = function() {
                Sl !== 2 && Sl !== 9 || El !== l || (Sl = 7), ae(l);
              }, u.then(t, t);
              break l;
            case 3:
              Sl = 7;
              break l;
            case 4:
              Sl = 5;
              break l;
            case 7:
              Kr(u) ? (Sl = 0, xt = null, Jd(t)) : (Sl = 0, xt = null, Pa(l, t, u, 7));
              break;
            case 5:
              var i = null;
              switch (nl.tag) {
                case 26:
                  i = nl.memoizedState;
                case 5:
                case 27:
                  var c = nl;
                  if (i ? Bm(i) : c.stateNode.complete) {
                    Sl = 0, xt = null;
                    var s = c.sibling;
                    if (s !== null) nl = s;
                    else {
                      var y = c.return;
                      y !== null ? (nl = y, Ti(y)) : nl = null;
                    }
                    break t;
                  }
              }
              Sl = 0, xt = null, Pa(l, t, u, 5);
              break;
            case 6:
              Sl = 0, xt = null, Pa(l, t, u, 6);
              break;
            case 8:
              Bf(), Yl = 6;
              break l;
            default:
              throw Error(o(462));
          }
        }
        lh();
        break;
      } catch (S) {
        Zd(l, S);
      }
    while (!0);
    return de = aa = null, Q.H = a, Q.A = n, hl = e, nl !== null ? 0 : (El = null, il = 0, Ou(), Yl);
  }
  function lh() {
    for (; nl !== null && !gv(); )
      Kd(nl);
  }
  function Kd(l) {
    var t = fd(l.alternate, l, be);
    l.memoizedProps = l.pendingProps, t === null ? Ti(l) : nl = t;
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
          il
        );
        break;
      case 11:
        t = td(
          e,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          il
        );
        break;
      case 5:
        wc(t);
        var a = t;
        a === Jl && (al ? (Uu(a), a.tag === 5 && a.stateNode != null && (Ol = a.stateNode)) : (Uu(a), al = !0));
      default:
        rd(e, t), t = nl = Hr(t, be), t = fd(e, t, be);
    }
    l.memoizedProps = l.pendingProps, t === null ? Ti(l) : nl = t;
  }
  function Pa(l, t, e, a) {
    de = aa = null, wc(t), Ba = null, Cn = 0;
    var n = t.return;
    try {
      if (X0(
        l,
        n,
        t,
        e,
        il
      )) {
        Yl = 1, Pu(
          l,
          Ct(e, l.current)
        ), nl = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw nl = n, u;
      Yl = 1, Pu(
        l,
        Ct(e, l.current)
      ), nl = null;
      return;
    }
    t.flags & 32768 ? (al || a === 1 ? l = !0 : Ka || (il & 536870912) !== 0 ? l = !1 : (Be = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = lt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), kd(t, l)) : Ti(t);
  }
  function Ti(l) {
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
      var e = w0(
        t.alternate,
        t,
        be
      );
      if (e !== null) {
        nl = e;
        return;
      }
      if (t = t.sibling, t !== null) {
        nl = t;
        return;
      }
      nl = t = l;
    } while (t !== null);
    Yl === 0 && (Yl = 5);
  }
  function kd(l, t) {
    do {
      var e = K0(l.alternate, l);
      if (e !== null) {
        e.flags &= 32767, nl = e;
        return;
      }
      if (e = l.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !t && (l = l.sibling, l !== null)) {
        nl = l;
        return;
      }
      nl = l = e;
    } while (l !== null);
    Yl = 6, nl = null;
  }
  function Fd(l, t, e, a, n, u, i, c, s, y, S, z) {
    l.cancelPendingCommit = null;
    do
      zi();
    while (Hl !== 0);
    if ((hl & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === l.current) throw Error(o(177));
      l === El && (nl = El = null, il = 0), ya = t, Zt = l, ee = e, Yf = n, Bd = a, th(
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
  function th(l, t, e, a, n, u, i) {
    var c = t.lanes | t.childLanes;
    if (qf = c, c |= Sc, Ov(
      l,
      e,
      c,
      a,
      n,
      u
    ), Fa = null, (e & 335544064) === e ? (Wa = j0(l), a = 10262) : (Wa = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, ch(ru, function() {
      return Vf(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), ci = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = Q.T, Q.T = null, n = $.p, $.p = 2, u = hl, hl |= 4;
      try {
        J0(l, t, e);
      } finally {
        hl = u, $.p = n, Q.T = a;
      }
    }
    Hl = 1, ci ? ka = Oh(
      i,
      l.containerInfo,
      Wa,
      Qf,
      Xf,
      ah,
      Zf,
      Vf,
      eh
    ) : (Qf(), Xf(), Zf());
  }
  function eh(l) {
    if (Hl !== 0) {
      var t = Zt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function ah() {
    Hl === 3 && (Hl = 0, Dd(ya, Zt), Hl = 4);
  }
  function Qf() {
    if (Hl === 1) {
      Hl = 0;
      var l = Zt, t = ya, e = ee, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = Q.T, Q.T = null;
        var n = $.p;
        $.p = 2;
        var u = hl;
        hl |= 4;
        try {
          Zn = ri = !1, jd(t, l, e), e = ts;
          var i = Nr(l.containerInfo), c = e.focusedElem, s = e.selectionRange;
          if (i !== c && c && c.ownerDocument && xr(
            c.ownerDocument.documentElement,
            c
          )) {
            if (s !== null && vc(c)) {
              var y = s.start, S = s.end;
              if (S === void 0 && (S = y), "selectionStart" in c)
                c.selectionStart = y, c.selectionEnd = Math.min(
                  S,
                  c.value.length
                );
              else {
                var z = c.ownerDocument || document, v = z && z.defaultView || window;
                if (v.getSelection) {
                  var b = v.getSelection(), A = c.textContent.length, H = Math.min(s.start, A), tl = s.end === void 0 ? H : Math.min(s.end, A);
                  !b.extend && H > tl && (i = tl, tl = H, H = i);
                  var h = Er(
                    c,
                    H
                  ), d = Er(
                    c,
                    tl
                  );
                  if (h && d && (b.rangeCount !== 1 || b.anchorNode !== h.node || b.anchorOffset !== h.offset || b.focusNode !== d.node || b.focusOffset !== d.offset)) {
                    var g = z.createRange();
                    g.setStart(h.node, h.offset), b.removeAllRanges(), H > tl ? (b.addRange(g), b.extend(d.node, d.offset)) : (g.setEnd(d.node, d.offset), b.addRange(g));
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
              var T = z[c];
              T.element.scrollLeft = T.left, T.element.scrollTop = T.top;
            }
          }
          fn = !!ls, ts = ls = null;
        } finally {
          hl = u, $.p = n, Q.T = a;
        }
      }
      l.current = t, Hl = 2;
    }
  }
  function Xf() {
    if (Hl === 2) {
      Hl = 0;
      var l = Zt, t = ya, e = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || e) {
        e = Q.T, Q.T = null;
        var a = $.p;
        $.p = 2;
        var n = hl;
        hl |= 4;
        try {
          Ed(l, t.alternate, t);
        } finally {
          hl = n, $.p = a, Q.T = e;
        }
      }
      Hl = 3;
    }
  }
  function Zf() {
    if (Hl === 4 || Hl === 3) {
      Hl = 0;
      var l = ka;
      ka = null, bv();
      var t = Zt, e = ya, a = ee, n = Bd, u = (a & 335544064) === a ? 10262 : 10256;
      if ((e.subtreeFlags & u) !== 0 || (e.flags & u) !== 0 ? Hl = 5 : (Hl = 0, ya = Zt = null, Wd(t, t.pendingLanes)), u = t.pendingLanes, u === 0 && (Qe = null), Wi(a), e = e.stateNode, bt && typeof bt.onCommitFiberRoot == "function")
        try {
          bt.onCommitFiberRoot(
            on,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        e = Q.T, u = $.p, $.p = 2, Q.T = null;
        try {
          for (var i = t.onRecoverableError, c = 0; c < n.length; c++) {
            var s = n[c];
            i(s.value, {
              componentStack: s.stack
            });
          }
        } finally {
          Q.T = e, $.p = u;
        }
      }
      if (n = Fa, i = Wa, Wa = null, n !== null && (Fa = null, i === null && (i = []), l !== null))
        for (s = 0; s < n.length; s++)
          e = (0, n[s])(
            i
          ), e !== void 0 && l.finished.finally(e);
      (ee & 3) !== 0 && zi(), ae(t), u = t.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? t === bi ? Kn++ : (Kn = 0, bi = t) : (Kn = 0, bi = null), Jn(0);
    }
  }
  function Wd(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, On(t)));
  }
  function zi() {
    return ka !== null && (ka.skipTransition(), ka = null), Qf(), Xf(), Zf(), Vf();
  }
  function Vf() {
    if (Hl !== 5) return !1;
    var l = Zt, t = qf;
    qf = 0;
    var e = Wi(ee), a = Q.T, n = $.p;
    try {
      $.p = 32 > e ? 32 : e, Q.T = null, e = Yf, Yf = null;
      var u = Zt, i = ee;
      if (Hl = 0, ya = Zt = null, ee = 0, (hl & 6) !== 0) throw Error(o(331));
      var c = hl;
      if (hl |= 4, Hd(u.current), Md(
        u,
        u.current,
        i,
        e
      ), hl = c, Jn(0, !1), bt && typeof bt.onPostCommitFiberRoot == "function")
        try {
          bt.onPostCommitFiberRoot(on, u);
        } catch {
        }
      return !0;
    } finally {
      $.p = n, Q.T = a, Wd(l, t);
    }
  }
  function $d(l, t, e) {
    t = Ct(e, t), t = uf(l.stateNode, t, 2), l = Me(l, t, 2), l !== null && (mn(l, 2), ae(l));
  }
  function pl(l, t, e) {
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
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Qe === null || !Qe.has(a))) {
            l = Ct(e, l), e = Jo(2), a = Me(t, e, 2), a !== null && (ko(
              e,
              a,
              t,
              l
            ), mn(a, 2), ae(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Lf(l, t, e) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new W0();
      var n = /* @__PURE__ */ new Set();
      a.set(t, n);
    } else
      n = a.get(t), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(t, n));
    n.has(e) || (Rf = !0, n.add(e), l = nh.bind(null, l, t, e), t.then(l, l));
  }
  function nh(l, t, e) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & e, l.warmLanes &= ~e, El === l && (il & e) === e && ((Yl === 4 || Yl === 3 && (il & 62914560) === il && 300 > gt() - hi) && (hl & 2) === 0 ? Ia(l, 0) : vi |= e, Ja === il && (Ja = 0)), ae(l);
  }
  function Id(l, t) {
    t === 0 && (t = qs()), l = la(l, t), l !== null && (mn(l, t), ae(l));
  }
  function uh(l) {
    var t = l.memoizedState, e = 0;
    t !== null && (e = t.retryLane), Id(l, e);
  }
  function ih(l, t) {
    var e = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var a = l.stateNode, n = l.memoizedState;
        n !== null && (e = n.retryLane);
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
  function ch(l, t) {
    return Ki(l, t);
  }
  var ln = null, tn = null, wf = !1, Ei = !1, Kf = !1, Ze = 0;
  function ae(l) {
    l !== tn && l.next === null && (tn === null ? ln = tn = l : tn = tn.next = l), Ei = !0, wf || (wf = !0, sh());
  }
  function Jn(l, t) {
    if (!Kf && Ei) {
      Kf = !0;
      do
        for (var e = !1, a = ln; a !== null; ) {
          if (l !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var i = a.suspendedLanes, c = a.pingedLanes;
              u = (1 << 31 - St(42 | l) + 1) - 1, u &= n & ~(i & ~c), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (e = !0, em(a, u));
          } else
            u = il, u = vu(
              a,
              a === El ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || dn(a, u) || (e = !0, em(a, u));
          a = a.next;
        }
      while (e);
      Kf = !1;
    }
  }
  function fh() {
    Pd();
  }
  function Pd() {
    Ei = wf = !1;
    var l = 0;
    Ze !== 0 && ph() && (l = Ze);
    for (var t = gt(), e = null, a = ln; a !== null; ) {
      var n = a.next, u = lm(a, t);
      u === 0 ? (a.next = null, e === null ? ln = n : e.next = n, n === null && (tn = e)) : (e = a, (l !== 0 || (u & 3) !== 0) && (Ei = !0)), a = n;
    }
    Hl !== 0 && Hl !== 5 || Jn(l), Ze !== 0 && (Ze = 0);
  }
  function lm(l, t) {
    for (var e = l.suspendedLanes, a = l.pingedLanes, n = l.expirationTimes, u = l.pendingLanes & -62914561; 0 < u; ) {
      var i = 31 - St(u), c = 1 << i, s = n[i];
      s === -1 ? ((c & e) === 0 || (c & a) !== 0) && (n[i] = _v(c, t)) : s <= t && (l.expiredLanes |= c), u &= ~c;
    }
    if (t = El, e = il, e = vu(
      l,
      l === t ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, e === 0 || l === t && (Sl === 2 || Sl === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && Ji(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((e & 3) === 0 || dn(l, e)) {
      if (t = e & -e, t === l.callbackPriority) return t;
      switch (a !== null && Ji(a), Wi(e)) {
        case 2:
        case 8:
          e = Us;
          break;
        case 32:
          e = ru;
          break;
        case 268435456:
          e = Rs;
          break;
        default:
          e = ru;
      }
      return a = tm.bind(null, l), e = Ki(e, a), l.callbackPriority = t, l.callbackNode = e, t;
    }
    return a !== null && a !== null && Ji(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function tm(l, t) {
    if (Hl !== 0 && Hl !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var e = l.callbackNode;
    if (zi() && l.callbackNode !== e)
      return null;
    var a = il;
    return a = vu(
      l,
      l === El ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (Qd(l, a, t), lm(l, gt()), l.callbackNode != null && l.callbackNode === e ? tm.bind(null, l) : null);
  }
  function em(l, t) {
    if (zi()) return null;
    Qd(l, t, !0);
  }
  function sh() {
    zh(function() {
      (hl & 6) !== 0 ? Ki(
        Ms,
        fh
      ) : Pd();
    });
  }
  function Jf() {
    if (Ze === 0) {
      var l = ia;
      l === 0 && (l = ou, ou <<= 1, (ou & 261888) === 0 && (ou = 256)), Ze = l;
    }
    return Ze;
  }
  function am(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : Su(l);
  }
  function rh(l, t, e, a, n) {
    if (t === "submit" && e && e.stateNode === n) {
      var u = am(
        (n[ot] || null).action
      ), i = a.submitter;
      i && (t = (t = i[ot] || null) ? am(t.formAction) : i.getAttribute("formAction"), t !== null && (u = t, i = null));
      var c = new Eu(
        "action",
        "action",
        null,
        a,
        n
      );
      l.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Ze !== 0) {
                  var s = new FormData(n, i);
                  lf(
                    e,
                    {
                      pending: !0,
                      data: s,
                      method: n.method,
                      action: u
                    },
                    null,
                    s
                  );
                }
              } else
                typeof u == "function" && (c.preventDefault(), s = new FormData(n, i), lf(
                  e,
                  {
                    pending: !0,
                    data: s,
                    method: n.method,
                    action: u
                  },
                  u,
                  s
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var kf = 0; kf < bc.length; kf++) {
    var Ff = bc[kf], oh = Ff.toLowerCase(), dh = Ff[0].toUpperCase() + Ff.slice(1);
    Bt(
      oh,
      "on" + dh
    );
  }
  Bt(Ar, "onAnimationEnd"), Bt(jr, "onAnimationIteration"), Bt(Cr, "onAnimationStart"), Bt("dblclick", "onDoubleClick"), Bt("focusin", "onFocus"), Bt("focusout", "onBlur"), Bt(T0, "onTransitionRun"), Bt(z0, "onTransitionStart"), Bt(E0, "onTransitionCancel"), Bt(Dr, "onTransitionEnd"), Ea("onMouseEnter", ["mouseout", "mouseover"]), Ea("onMouseLeave", ["mouseout", "mouseover"]), Ea("onPointerEnter", ["pointerout", "pointerover"]), Ea("onPointerLeave", ["pointerout", "pointerover"]), $e(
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
  var kn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), mh = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(kn)
  );
  function nm(l, t) {
    t = (t & 4) !== 0;
    for (var e = 0; e < l.length; e++) {
      var a = l[e], n = a.event;
      a = a.listeners;
      l: {
        var u = void 0;
        if (t)
          for (var i = a.length - 1; 0 <= i; i--) {
            var c = a[i], s = c.instance, y = c.currentTarget;
            if (c = c.listener, s !== u && n.isPropagationStopped())
              break l;
            u = c, n.currentTarget = y;
            try {
              u(n);
            } catch (S) {
              _u(S);
            }
            n.currentTarget = null, u = s;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (c = a[i], s = c.instance, y = c.currentTarget, c = c.listener, s !== u && n.isPropagationStopped())
              break l;
            u = c, n.currentTarget = y;
            try {
              u(n);
            } catch (S) {
              _u(S);
            }
            n.currentTarget = null, u = s;
          }
      }
    }
  }
  function ul(l, t) {
    var e = t[Zs];
    e === void 0 && (e = t[Zs] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    e.has(a) || (um(t, l, 2, !1), e.add(a));
  }
  function Wf(l, t, e) {
    var a = 0;
    t && (a |= 4), um(
      e,
      l,
      a,
      t
    );
  }
  var xi = "_reactListening" + Math.random().toString(36).slice(2);
  function $f(l) {
    if (!l[xi]) {
      l[xi] = !0, ws.forEach(function(e) {
        e !== "selectionchange" && (mh.has(e) || Wf(e, !1, l), Wf(e, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[xi] || (t[xi] = !0, Wf("selectionchange", !1, t));
    }
  }
  function um(l, t, e, a) {
    switch (km(t)) {
      case 2:
        var n = uy;
        break;
      case 8:
        n = iy;
        break;
      default:
        n = gs;
    }
    e = n.bind(
      null,
      t,
      e,
      l
    ), n = void 0, !nc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (n = !0), a ? n !== void 0 ? l.addEventListener(t, e, {
      capture: !0,
      passive: n
    }) : l.addEventListener(t, e, !0) : n !== void 0 ? l.addEventListener(t, e, {
      passive: n
    }) : l.addEventListener(t, e, !1);
  }
  function If(l, t, e, a, n) {
    var u = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      l: for (; ; ) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var c = a.stateNode.containerInfo;
          if (c === n) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var s = i.tag;
              if ((s === 3 || s === 4) && i.stateNode.containerInfo === n)
                return;
              i = i.return;
            }
          for (; c !== null; ) {
            if (i = We(c), i === null) return;
            if (s = i.tag, s === 5 || s === 6 || s === 26 || s === 27) {
              a = u = i;
              continue l;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    nr(function() {
      var y = u, S = ec(e), z = [];
      l: {
        var v = Mr.get(l);
        if (v !== void 0) {
          var b = Eu, A = l;
          switch (l) {
            case "keypress":
              if (Tu(e) === 0) break l;
            case "keydown":
            case "keyup":
              b = $v;
              break;
            case "focusin":
              A = "focus", b = fc;
              break;
            case "focusout":
              A = "blur", b = fc;
              break;
            case "beforeblur":
            case "afterblur":
              b = fc;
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
              b = cr;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              b = Gv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              b = e0;
              break;
            case Ar:
            case jr:
            case Cr:
              b = Zv;
              break;
            case Dr:
              b = n0;
              break;
            case "scroll":
            case "scrollend":
              b = Yv;
              break;
            case "wheel":
              b = i0;
              break;
            case "copy":
            case "cut":
            case "paste":
              b = Lv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              b = sr;
              break;
            case "submit":
              b = l0;
              break;
            case "toggle":
            case "beforetoggle":
              b = f0;
          }
          var H = (t & 4) !== 0, tl = !H && (l === "scroll" || l === "scrollend"), h = H ? v !== null ? v + "Capture" : null : v;
          H = [];
          for (var d = y, g; d !== null; ) {
            var T = d;
            if (g = T.stateNode, T = T.tag, T !== 5 && T !== 26 && T !== 27 || g === null || h === null || (T = yn(d, h), T != null && H.push(
              Fn(d, T, g)
            )), tl) break;
            d = d.return;
          }
          0 < H.length && (v = new b(
            v,
            A,
            null,
            e,
            S
          ), z.push({ event: v, listeners: H }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (b = l === "mouseover" || l === "pointerover", v = l === "mouseout" || l === "pointerout", b && e !== tc && (A = e.relatedTarget || e.fromElement) && (We(A) || A[pa]))
            break l;
          (v || b) && (A = S.window === S ? S : (b = S.ownerDocument) ? b.defaultView || b.parentWindow : window, v ? (b = e.relatedTarget || e.toElement, v = y, b = b ? We(b) : null, b !== null && (tl = Y(b), H = b.tag, b !== tl || H !== 5 && H !== 27 && H !== 6) && (b = null)) : (v = null, b = y), v !== b && (H = cr, T = "onMouseLeave", h = "onMouseEnter", d = "mouse", (l === "pointerout" || l === "pointerover") && (H = sr, T = "onPointerLeave", h = "onPointerEnter", d = "pointer"), tl = v == null ? A : hn(v), g = b == null ? A : hn(b), A = new H(
            T,
            d + "leave",
            v,
            e,
            S
          ), A.target = tl, A.relatedTarget = g, T = null, We(S) === y && (H = new H(
            h,
            d + "enter",
            b,
            e,
            S
          ), H.target = g, H.relatedTarget = tl, T = H), tl = T, H = v && b ? Ul(
            v,
            b,
            vh
          ) : null, v !== null && im(
            z,
            A,
            v,
            H,
            !1
          ), b !== null && tl !== null && im(
            z,
            tl,
            b,
            H,
            !0
          )));
        }
        l: {
          if (v = y ? hn(y) : window, b = v.nodeName && v.nodeName.toLowerCase(), b === "select" || b === "input" && v.type === "file")
            var U = gr;
          else if (hr(v))
            if (br)
              U = b0;
            else {
              U = y0;
              var cl = h0;
            }
          else
            b = v.nodeName, !b || b.toLowerCase() !== "input" || v.type !== "checkbox" && v.type !== "radio" ? y && lc(y.elementType) && (U = gr) : U = g0;
          if (U && (U = U(l, y))) {
            yr(
              z,
              U,
              e,
              S
            );
            break l;
          }
          cl && cl(l, v, y);
        }
        switch (cl = y ? hn(y) : window, l) {
          case "focusin":
            (hr(cl) || cl.contentEditable === "true") && (ja = cl, hc = y, xn = null);
            break;
          case "focusout":
            xn = hc = ja = null;
            break;
          case "mousedown":
            yc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            yc = !1, _r(z, e, S);
            break;
          case "selectionchange":
            if (p0) break;
          case "keydown":
          case "keyup":
            _r(z, e, S);
        }
        var L;
        if (rc)
          l: {
            switch (l) {
              case "compositionstart":
                var F = "onCompositionStart";
                break l;
              case "compositionend":
                F = "onCompositionEnd";
                break l;
              case "compositionupdate":
                F = "onCompositionUpdate";
                break l;
            }
            F = void 0;
          }
        else
          Aa ? mr(l, e) && (F = "onCompositionEnd") : l === "keydown" && e.keyCode === 229 && (F = "onCompositionStart");
        F && (rr && e.locale !== "ko" && (Aa || F !== "onCompositionStart" ? F === "onCompositionEnd" && Aa && (L = ur()) : (Ee = S, uc = "value" in Ee ? Ee.value : Ee.textContent, Aa = !0)), cl = Ni(y, F), 0 < cl.length && (F = new fr(
          F,
          l,
          null,
          e,
          S
        ), z.push({ event: F, listeners: cl }), L ? F.data = L : (L = vr(e), L !== null && (F.data = L)))), (L = r0 ? o0(l, e) : d0(l, e)) && (F = Ni(y, "onBeforeInput"), 0 < F.length && (cl = new fr(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          S
        ), z.push({
          event: cl,
          listeners: F
        }), cl.data = L)), rh(
          z,
          l,
          y,
          e,
          S
        );
      }
      nm(z, t);
    });
  }
  function Fn(l, t, e) {
    return {
      instance: l,
      listener: t,
      currentTarget: e
    };
  }
  function Ni(l, t) {
    for (var e = t + "Capture", a = []; l !== null; ) {
      var n = l, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = yn(l, e), n != null && a.unshift(
        Fn(l, n, u)
      ), n = yn(l, t), n != null && a.push(
        Fn(l, n, u)
      )), l.tag === 3) return a;
      l = l.return;
    }
    return [];
  }
  function vh(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function im(l, t, e, a, n) {
    for (var u = t._reactName, i = []; e !== null && e !== a; ) {
      var c = e, s = c.alternate, y = c.stateNode;
      if (c = c.tag, s !== null && s === a) break;
      c !== 5 && c !== 26 && c !== 27 || y === null || (s = y, n ? (y = yn(e, u), y != null && i.unshift(
        Fn(e, y, s)
      )) : n || (y = yn(e, u), y != null && i.push(
        Fn(e, y, s)
      ))), e = e.return;
    }
    i.length !== 0 && l.push({ event: t, listeners: i });
  }
  var hh = /\r\n?/g, yh = /\u0000|\uFFFD/g;
  function cm(l) {
    return (typeof l == "string" ? l : "" + l).replace(hh, `
`).replace(yh, "");
  }
  function fm(l, t) {
    return t = cm(t), cm(l) === t;
  }
  function Tl(l, t, e, a, n, u) {
    switch (e) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Na(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Na(l, "" + a);
        else return;
        break;
      case "className":
        bu(l, "class", a);
        break;
      case "tabIndex":
        bu(l, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        bu(l, e, a);
        break;
      case "style":
        er(l, a, u);
        return;
      case "data":
        if (t !== "object") {
          bu(l, "data", a);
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
        a = Su(a), l.setAttribute(e, a);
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
          typeof u == "function" && (e === "formAction" ? (t !== "input" && Tl(l, t, "name", n.name, n, null), Tl(
            l,
            t,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Tl(
            l,
            t,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Tl(
            l,
            t,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Tl(l, t, "encType", n.encType, n, null), Tl(l, t, "method", n.method, n, null), Tl(l, t, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = Su(a), l.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (l.onclick = Jt);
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
            if (n.children != null) throw Error(o(60));
            u?.__html !== e && (l.innerHTML = e);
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
        e = Su(a), l.setAttributeNS(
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
        ul("beforetoggle", l), ul("toggle", l), gu(l, "popover", a);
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
        gu(l, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = Hv.get(e) || e, gu(l, e, a);
        else return;
    }
    ml = !0;
  }
  function Pf(l, t, e, a, n, u) {
    switch (e) {
      case "style":
        er(l, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (e = a.__html, e != null) {
            if (n.children != null) throw Error(o(60));
            u?.__html !== e && (l.innerHTML = e);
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
        a != null && (l.onclick = Jt);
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
            if (e[0] === "o" && e[1] === "n" && (n = e.endsWith("Capture"), u = e.slice(2, n ? e.length - 7 : void 0), t = l[ot] || null, t = t != null ? t[e] : null, typeof t == "function" && l.removeEventListener(u, t, n), typeof a == "function")) {
              typeof t != "function" && t !== null && (e in l ? l[e] = null : l.hasAttribute(e) && l.removeAttribute(e)), l.addEventListener(u, a, n);
              break l;
            }
            ml = !0, e in l ? l[e] = a : a === !0 ? l.setAttribute(e, "") : gu(l, e, a);
          }
        return;
    }
    ml = !0;
  }
  function at(l, t, e) {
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
        var a = !1, n = !1, u;
        for (u in e)
          if (e.hasOwnProperty(u)) {
            var i = e[u];
            if (i != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, t));
                default:
                  Tl(l, t, u, i, e, null);
              }
          }
        n && Tl(l, t, "srcSet", e.srcSet, e, null), a && Tl(l, t, "src", e.src, e, null);
        return;
      case "input":
        ul("invalid", l);
        var c = u = i = n = null, s = null, y = null;
        for (a in e)
          if (e.hasOwnProperty(a)) {
            var S = e[a];
            if (S != null)
              switch (a) {
                case "name":
                  n = S;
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
                  u = S;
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
                  Tl(l, t, a, S, e, null);
              }
          }
        Is(
          l,
          u,
          c,
          s,
          y,
          i,
          n,
          !1
        );
        return;
      case "select":
        ul("invalid", l), a = i = u = null;
        for (n in e)
          if (e.hasOwnProperty(n) && (c = e[n], c != null))
            switch (n) {
              case "value":
                u = c;
                break;
              case "defaultValue":
                i = c;
                break;
              case "multiple":
                a = c;
              default:
                Tl(l, t, n, c, e, null);
            }
        t = u, e = i, l.multiple = !!a, t != null ? xa(l, !!a, t, !1) : e != null && xa(l, !!a, e, !0);
        return;
      case "textarea":
        ul("invalid", l), u = n = a = null;
        for (i in e)
          if (e.hasOwnProperty(i) && (c = e[i], c != null))
            switch (i) {
              case "value":
                a = c;
                break;
              case "defaultValue":
                n = c;
                break;
              case "children":
                u = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(o(91));
                break;
              default:
                Tl(l, t, i, c, e, null);
            }
        lr(l, a, n, u);
        return;
      case "option":
        for (s in e)
          e.hasOwnProperty(s) && (a = e[s], a != null) && (s === "selected" ? l.selected = a && typeof a != "function" && typeof a != "symbol" : Tl(l, t, s, a, e, null));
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
        for (a = 0; a < kn.length; a++)
          ul(kn[a], l);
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
                Tl(l, t, y, a, e, null);
            }
        return;
      default:
        if (lc(t)) {
          for (S in e)
            e.hasOwnProperty(S) && (a = e[S], a !== void 0 && Pf(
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
      e.hasOwnProperty(c) && (a = e[c], a != null && Tl(l, t, c, a, e, null));
  }
  var gh = {};
  function bh(l, t, e, a) {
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
        var n = null, u = null, i = null, c = null, s = null, y = null, S = null;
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
                a.hasOwnProperty(b) || Tl(l, t, b, null, a, z);
            }
        }
        for (var v in a) {
          var b = a[v];
          if (z = e[v], a.hasOwnProperty(v) && (b != null || z != null))
            switch (v) {
              case "type":
                b !== z && (ml = !0), u = b;
                break;
              case "name":
                b !== z && (ml = !0), n = b;
                break;
              case "checked":
                b !== z && (ml = !0), y = b;
                break;
              case "defaultChecked":
                b !== z && (ml = !0), S = b;
                break;
              case "value":
                b !== z && (ml = !0), i = b;
                break;
              case "defaultValue":
                b !== z && (ml = !0), c = b;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (b != null)
                  throw Error(o(137, t));
                break;
              default:
                b !== z && Tl(
                  l,
                  t,
                  v,
                  b,
                  a,
                  z
                );
            }
        }
        Ii(
          l,
          i,
          c,
          s,
          y,
          S,
          u,
          n
        );
        return;
      case "select":
        b = i = c = v = null;
        for (u in e)
          if (s = e[u], e.hasOwnProperty(u) && s != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                b = s;
              default:
                a.hasOwnProperty(u) || Tl(
                  l,
                  t,
                  u,
                  null,
                  a,
                  s
                );
            }
        for (n in a)
          if (u = a[n], s = e[n], a.hasOwnProperty(n) && (u != null || s != null))
            switch (n) {
              case "value":
                u !== s && (ml = !0), v = u;
                break;
              case "defaultValue":
                u !== s && (ml = !0), c = u;
                break;
              case "multiple":
                u !== s && (ml = !0), i = u;
              default:
                u !== s && Tl(
                  l,
                  t,
                  n,
                  u,
                  a,
                  s
                );
            }
        t = c, e = i, a = b, v != null ? xa(l, !!e, v, !1) : !!a != !!e && (t != null ? xa(l, !!e, t, !0) : xa(l, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        b = v = null;
        for (c in e)
          if (n = e[c], e.hasOwnProperty(c) && n != null && !a.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                Tl(l, t, c, null, a, n);
            }
        for (i in a)
          if (n = a[i], u = e[i], a.hasOwnProperty(i) && (n != null || u != null))
            switch (i) {
              case "value":
                n !== u && (ml = !0), v = n;
                break;
              case "defaultValue":
                n !== u && (ml = !0), b = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(o(91));
                break;
              default:
                n !== u && Tl(l, t, i, n, a, u);
            }
        Ps(l, v, b);
        return;
      case "option":
        for (var A in e)
          v = e[A], e.hasOwnProperty(A) && v != null && !a.hasOwnProperty(A) && (A === "selected" ? l.selected = !1 : Tl(
            l,
            t,
            A,
            null,
            a,
            v
          ));
        for (s in a)
          v = a[s], b = e[s], a.hasOwnProperty(s) && v !== b && (v != null || b != null) && (s === "selected" ? (v !== b && (ml = !0), l.selected = v && typeof v != "function" && typeof v != "symbol") : Tl(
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
          v = e[H], e.hasOwnProperty(H) && v != null && !a.hasOwnProperty(H) && Tl(l, t, H, null, a, v);
        for (y in a)
          if (v = a[y], b = e[y], a.hasOwnProperty(y) && v !== b && (v != null || b != null))
            switch (y) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (v != null)
                  throw Error(o(137, t));
                break;
              default:
                Tl(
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
        if (lc(t)) {
          for (var tl in e)
            v = e[tl], e.hasOwnProperty(tl) && v !== void 0 && !a.hasOwnProperty(tl) && Pf(
              l,
              t,
              tl,
              void 0,
              a,
              v
            );
          for (S in a)
            v = a[S], b = e[S], !a.hasOwnProperty(S) || v === b || v === void 0 && b === void 0 || Pf(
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
      v = e[h], e.hasOwnProperty(h) && v != null && !a.hasOwnProperty(h) && Tl(l, t, h, null, a, v);
    for (z in a)
      v = a[z], b = e[z], !a.hasOwnProperty(z) || v === b || v == null && b == null || Tl(l, t, z, v, a, b);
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
  function Sh() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
        var n = e[a], u = n.transferSize, i = n.initiatorType, c = n.duration;
        if (u && c && sm(i)) {
          for (i = 0, c = n.responseEnd, a += 1; a < e.length; a++) {
            var s = e[a], y = s.startTime;
            if (y > c) break;
            var S = s.transferSize, z = s.initiatorType;
            S && sm(z) && (s = s.responseEnd, i += S * (s < c ? 1 : (c - y) / (s - y)));
          }
          if (--a, t += 8 * (u + i) / (n.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var ls = null, ts = null;
  function Wn(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function rm(l) {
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
  function dm(l, t, e, a) {
    return e = Wn(
      e
    ).createElement(l), e[Il] = a, e[ot] = t, at(e, l, t), Kl(e), e;
  }
  function es(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var as = null;
  function ph() {
    var l = window.event;
    return l && l.type === "popstate" ? l === as ? !1 : (as = l, !0) : (as = null, !1);
  }
  var ns = typeof setTimeout == "function" ? setTimeout : void 0, Th = typeof clearTimeout == "function" ? clearTimeout : void 0, mm = typeof Promise == "function" ? Promise : void 0, vm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : ns, zh = typeof queueMicrotask == "function" ? queueMicrotask : typeof mm < "u" ? function(l) {
    return mm.resolve(null).then(l).catch(Eh);
  } : ns;
  function Eh(l) {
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
      var n = e.nextSibling;
      if (l.removeChild(e), n && n.nodeType === 8)
        if (e = n.data, e === "/$" || e === "/&") {
          if (a === 0) {
            l.removeChild(n), sn(t);
            return;
          }
          a--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
          a++;
        else if (e === "html")
          ds(
            l.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = l.ownerDocument.head, ds(e);
          for (var u = e.firstChild; u; ) {
            var i = u.nextSibling, c = u.nodeName;
            u[vn] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && u.rel.toLowerCase() === "stylesheet" || e.removeChild(u), u = i;
          }
        } else
          e === "body" && ds(l.ownerDocument.body);
      e = n;
    } while (e);
    sn(t);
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
        for (var n = a = 0; n < t.length; n++) {
          var u = t[n];
          0 < u.width && 0 < u.height && a++;
        }
      a === 1 && (l = l.style, l.display = t.length === 1 ? "inline-block" : "block", l.marginTop = "-" + e.paddingTop, l.marginBottom = "-" + e.paddingBottom);
    }
  }
  function bm(l, t) {
    l = l.style, t = t.style;
    var e = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (e = t.display, l.display = e == null || typeof e == "boolean" ? "" : e, e = t.margin, e != null ? l.margin = e : (e = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = e == null || typeof e == "boolean" ? "" : e, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function xh(l, t, e) {
    return e = e.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= e.innerHeight && l.left <= e.innerWidth
    };
  }
  function us(l) {
    var t = l.getBoundingClientRect(), e = getComputedStyle(l);
    return xh(t, e, l);
  }
  function Nh(l) {
    return l.documentElement.clientHeight;
  }
  function _h(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function Oh(l, t, e, a, n, u, i, c, s) {
    var y = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var S = y.startViewTransition({
        update: function() {
          var v = y.defaultView, b = v.navigation && v.navigation.transition, A = y.fonts.status;
          a();
          var H = [];
          if (A === "loaded" && (Nh(y), y.fonts.status === "loading" && H.push(y.fonts.ready)), A = H.length, l !== null)
            for (var tl = l.suspenseyImages, h = 0, d = 0; d < tl.length; d++) {
              var g = tl[d];
              if (!g.complete) {
                var T = g.getBoundingClientRect();
                if (0 < T.bottom && 0 < T.right && T.top < v.innerHeight && T.left < v.innerWidth) {
                  if (h += Gm(g), h > Ai) {
                    H.length = A;
                    break;
                  }
                  g = new Promise(
                    _h.bind(g)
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
            ]).then(n, n), (b ? Promise.allSettled([b.finished, v]) : v).then(u, u);
          if (n(), b)
            return b.finished.then(
              u,
              u
            );
          u();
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
            var A = v[b], H = A.effect, tl = H.pseudoElement;
            if (tl != null && tl.startsWith("::view-transition")) {
              z.push(A), A = H.getKeyframes();
              for (var h = tl = void 0, d = !0, g = 0; g < A.length; g++) {
                var T = A[g], U = T.width;
                if (tl === void 0) tl = U;
                else if (tl !== U) {
                  d = !1;
                  break;
                }
                if (U = T.height, h === void 0) h = U;
                else if (h !== U) {
                  d = !1;
                  break;
                }
                delete T.width, delete T.height, T.transform === "none" && delete T.transform;
              }
              d && tl !== void 0 && h !== void 0 && (H.setKeyframes(A), d = getComputedStyle(
                H.target,
                H.pseudoElement
              ), d.width !== tl || d.height !== h) && (d = A[0], d.width = tl, d.height = h, d = A[A.length - 1], d.width = tl, d.height = h, H.setKeyframes(A));
            }
          }
          i();
        },
        function(v) {
          y.__reactViewTransition === S && (y.__reactViewTransition = null);
          try {
            typeof v == "object" && v !== null && v.name === "InvalidStateError" && (v.message === "View transition was skipped because document visibility state is hidden." || v.message === "Skipping view transition because document visibility state has become hidden." || v.message === "Skipping view transition because viewport size changed." || v.message === "Transition was aborted because of invalid state") && (v = null), v !== null && s(v);
          } finally {
            a(), n(), i();
          }
        }
      ), S.finished.finally(function() {
        for (var v = 0; v < z.length; v++)
          z[v].cancel();
        y.__reactViewTransition === S && (y.__reactViewTransition = null), c();
      }), S;
    } catch {
      return a(), n(), i(), null;
    }
  }
  function ga(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  ga.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : W({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, ga.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, e = l.getAnimations({ subtree: !0 }), a = [], n = 0; n < e.length; n++) {
      var u = e[n].effect;
      u !== null && u.target === l && u.pseudoElement === t && a.push(e[n]);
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
  function Ot(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  Ot.prototype.addEventListener = function(l, t, e) {
    var a = null, n = null;
    if (!(e != null && typeof e != "boolean" && (a = e.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (Tm(u, l, t, e) === -1) {
        var i = this, c = t;
        e != null && typeof e != "boolean" && e.once === !0 && (c = function(s) {
          i.removeEventListener(
            l,
            t,
            e
          ), typeof t == "function" ? t.call(this, s) : t.handleEvent(s);
        }), a !== null && (n = i.removeEventListener.bind(
          i,
          l,
          t,
          e
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = en(e), u.push({
          type: l,
          listener: t,
          optionsOrUseCapture: e,
          attachedListener: c,
          cleanup: n
        }), p(
          this._fragmentFiber.child,
          !1,
          Ah,
          l,
          c,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function Ah(l, t, e, a) {
    return M(l).addEventListener(
      t,
      e,
      a
    ), !1;
  }
  Ot.prototype.removeEventListener = function(l, t, e) {
    var a = this._eventListeners;
    if (a !== null && (t = Tm(
      a,
      l,
      t,
      e
    ), t !== -1)) {
      var n = a[t];
      e = n.attachedListener;
      var u = n.cleanup;
      n = en(n.optionsOrUseCapture), p(
        this._fragmentFiber.child,
        !1,
        jh,
        l,
        e,
        n
      ), a.splice(t, 1), u !== null && u();
    }
  };
  function jh(l, t, e, a) {
    return M(l).removeEventListener(
      t,
      e,
      a
    ), !1;
  }
  function en(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function pm(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function Tm(l, t, e, a) {
    if (l.length === 0) return -1;
    a = pm(a);
    for (var n = 0; n < l.length; n++) {
      var u = l[n];
      if (u.type === t && u.listener === e && pm(u.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  Ot.prototype.dispatchEvent = function(l) {
    var t = R(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = M(t);
    var e = this._eventListeners;
    if (e !== null && 0 < e.length || !l.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (e)
        for (var n = 0; n < e.length; n++) {
          var u = e[n];
          a.addEventListener(
            u.type,
            u.attachedListener,
            en(u.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), l = a.dispatchEvent(l), e)
        for (n = 0; n < e.length; n++)
          u = e[n], a.removeEventListener(
            u.type,
            u.attachedListener,
            en(u.optionsOrUseCapture)
          );
      return t.removeChild(a), l;
    }
    return t.dispatchEvent(l);
  }, Ot.prototype.focus = function(l) {
    p(
      this._fragmentFiber.child,
      !0,
      zm,
      l,
      void 0,
      void 0
    );
  };
  function zm(l, t) {
    return l.tag === 6 ? !1 : (l = M(l), Xh(l, t));
  }
  Ot.prototype.focusLast = function(l) {
    var t = [];
    p(
      this._fragmentFiber.child,
      !0,
      is,
      t,
      void 0,
      void 0
    );
    for (var e = t.length - 1; 0 <= e && !zm(t[e], l); e--) ;
  };
  function is(l, t) {
    return t.push(l), !1;
  }
  Ot.prototype.blur = function() {
    var l = R(
      this._fragmentFiber
    );
    l !== null && (l = M(l), l = Wn(l).activeElement, l !== null && p(
      this._fragmentFiber.child,
      !1,
      Ch,
      l,
      void 0,
      void 0
    ));
  };
  function Ch(l, t) {
    return l.tag === 6 ? !1 : (l = M(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  Ot.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), p(
      this._fragmentFiber.child,
      !1,
      Dh,
      l,
      void 0,
      void 0
    );
  };
  function Dh(l, t) {
    return l.tag === 6 || (l = M(l), t.observe(l)), !1;
  }
  Ot.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), p(
        this._fragmentFiber.child,
        !1,
        Mh,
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
  function Mh(l, t) {
    return l.tag === 6 || (l = M(l), t.unobserve(l)), !1;
  }
  var Vt = [], cs = !1;
  function Uh(l, t, e) {
    Vt.push({
      fragmentInstance: l,
      observer: t,
      instance: e
    }), cs || (cs = !0, Zh(function() {
      cs = !1;
      var a = Vt;
      Vt = [];
      for (var n = 0; n < a.length; n++) {
        var u = a[n];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  Ot.prototype.getClientRects = function() {
    var l = [];
    return p(
      this._fragmentFiber.child,
      !1,
      Rh,
      l,
      void 0,
      void 0
    ), l;
  };
  function Rh(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var e = l.ownerDocument.createRange();
      e.selectNodeContents(l), t.push.apply(t, e.getClientRects());
    } else
      l = M(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  Ot.prototype.getRootNode = function(l) {
    var t = R(
      this._fragmentFiber
    );
    return t === null ? this : M(t).getRootNode(l);
  }, Ot.prototype.compareDocumentPosition = function(l) {
    var t = R(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    p(
      this._fragmentFiber.child,
      !1,
      is,
      e,
      void 0,
      void 0
    );
    var a = M(t);
    if (e.length === 0) {
      if (e = a, q(this._fragmentFiber)) {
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
      var n = a = e.compareDocumentPosition(l);
      return e === l ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = yl(t)[1], e === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (l = M(e).compareDocumentPosition(
        l
      ), n = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = M(e[0]), n = M(e[e.length - 1]);
    var u = q(this._fragmentFiber) ? t.parentElement : a;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = u.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = t.compareDocumentPosition(l), c = n.compareDocumentPosition(l), s = i & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return c = a && u && i & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || u && n === l || s || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !u && n === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Hh(
      t,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Hh(l, t, e, a, n) {
    var u = We(n);
    if (l & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (e = !!u)
        l: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === t || u.alternate === t)) {
              e = !0;
              break l;
            }
            u = u.return;
          }
          e = !1;
        }
      return e;
    }
    if (l & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = n.ownerDocument, n === u || n === u.documentElement || n === u.body;
      l: {
        for (u = t, t = R(t); u !== null; ) {
          if (!(u.tag !== 5 && u.tag !== 3 && u.tag !== 27 || u !== t && u.alternate !== t)) {
            u = !0;
            break l;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!u) && !(t = u === e) && (t = Ul(
      e,
      u,
      Ml
    ), t === null ? t = !1 : (p(
      t,
      !0,
      K,
      u,
      e
    ), u = xl, xl = null, t = u !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!u) && !(t = u === a) && (t = Ul(
      a,
      u,
      Ml
    ), t === null ? t = !1 : (p(
      t,
      !0,
      el,
      u,
      a
    ), u = xl, ol = xl = null, t = u !== null)), t) : !1;
  }
  function Em(l, t) {
    var e = l.ownerDocument.createRange();
    e.selectNodeContents(l), l = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  Ot.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(o(566));
    var t = [];
    p(
      this._fragmentFiber.child,
      !1,
      is,
      t,
      void 0,
      void 0
    );
    var e = l !== !1;
    if (t.length === 0) {
      var a = yl(
        this._fragmentFiber
      );
      if (a = e ? a[1] || a[0] || R(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = M(a), Em(l, e);
        return;
      }
      if (a = M(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          e = "host" in a ? a.host : null, e !== null && e.scrollIntoView(l);
          return;
        }
        a.scrollIntoView(l);
      }
    }
    for (a = e ? t.length - 1 : 0; a !== (e ? -1 : t.length); ) {
      var n = t[a];
      n.tag === 6 ? (n = M(n), Em(n, e)) : M(n).scrollIntoView(l), a += e ? -1 : 1;
    }
  };
  function qh(l, t) {
    return l = M(l), xm(l, t), !1;
  }
  function xm(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function Nm(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var n = e[a];
        l.addEventListener(
          n.type,
          n.attachedListener,
          en(n.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(u) {
      for (var i = 0, c = 0; c < Vt.length; c++) {
        var s = Vt[c];
        (s.fragmentInstance !== t || s.observer !== u || s.instance !== l) && (Vt[i++] = s);
      }
      Vt.length = i, u.observe(l);
    }), xm(l, t));
  }
  function Yh(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var n = e[a];
        l.removeEventListener(
          n.type,
          n.attachedListener,
          en(n.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(u) {
      typeof u.rootMargin == "string" ? Uh(
        t,
        u,
        l
      ) : u.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function fs(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var e = t;
      switch (t = t.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          fs(e), yu(e);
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
  function Bh(l, t, e, a) {
    for (; l.nodeType === 1; ) {
      var n = e;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (a) {
        if (!l[vn])
          switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (u = l.getAttribute("rel"), u === "stylesheet" && l.hasAttribute("data-precedence"))
                break;
              if (u !== n.rel || l.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || l.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || l.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (u = l.getAttribute("src"), (u !== (n.src == null ? null : n.src) || l.getAttribute("type") !== (n.type == null ? null : n.type) || l.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && u && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                break;
              return l;
            default:
              return l;
          }
      } else if (t === "input" && l.type === "hidden") {
        var u = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && l.getAttribute("name") === u)
          return l;
      } else return l;
      if (l = Ht(l.nextSibling), l === null) break;
    }
    return null;
  }
  function Gh(l, t, e) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !e || (l = Ht(l.nextSibling), l === null)) return null;
    return l;
  }
  function _m(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Ht(l.nextSibling), l === null)) return null;
    return l;
  }
  function ss(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function rs(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function Qh(l, t) {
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
  function Ht(l) {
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
            return Ht(l.nextSibling);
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
  function Zh(l) {
    vm(function() {
      vm(function(t) {
        return l(t);
      });
    });
  }
  function jm(l, t, e) {
    switch (t = Wn(e), l) {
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
      var n = e[a];
      e.hasOwnProperty(a) && n != null && Tl(l, t, a, null, gh, n);
    }
    e.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Jt && (l.onclick = null), yu(l);
  }
  function ds(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    yu(l);
  }
  var qt = /* @__PURE__ */ new Map(), Dm = /* @__PURE__ */ new Set();
  function $n(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var Se = $.d;
  $.d = {
    f: Vh,
    r: Lh,
    D: wh,
    C: Kh,
    L: Jh,
    m: kh,
    X: Wh,
    S: Fh,
    M: $h
  };
  function Vh() {
    var l = Se.f(), t = Si();
    return l || t;
  }
  function Lh(l) {
    var t = Ta(l);
    t !== null && t.tag === 5 && t.type === "form" ? Uo(t) : Se.r(l);
  }
  var an = typeof document > "u" ? null : document;
  function Mm(l, t, e) {
    var a = an;
    if (a && typeof t == "string" && t) {
      var n = At(t);
      n = 'link[rel="' + l + '"][href="' + n + '"]', typeof e == "string" && (n += '[crossorigin="' + e + '"]'), Dm.has(n) || (Dm.add(n), l = { rel: l, crossOrigin: e, href: t }, a.querySelector(n) === null && (t = a.createElement("link"), at(t, "link", l), Kl(t), a.head.appendChild(t)));
    }
  }
  function wh(l) {
    Se.D(l), Mm("dns-prefetch", l, null);
  }
  function Kh(l, t) {
    Se.C(l, t), Mm("preconnect", l, t);
  }
  function Jh(l, t, e) {
    Se.L(l, t, e);
    var a = an;
    if (a && l && t) {
      var n = 'link[rel="preload"][as="' + At(t) + '"]';
      t === "image" && e && e.imageSrcSet ? (n += '[imagesrcset="' + At(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (n += '[imagesizes="' + At(
        e.imageSizes
      ) + '"]')) : n += '[href="' + At(l) + '"]';
      var u = n;
      switch (t) {
        case "style":
          u = nn(l);
          break;
        case "script":
          u = un(l);
      }
      if (!(qt.has(u) || (l = W(
        {
          rel: "preload",
          href: t === "image" && e && e.imageSrcSet ? void 0 : l,
          as: t
        },
        e
      ), qt.set(u, l), a.querySelector(n) !== null || t === "style" && a.querySelector(In(u)) || t === "script" && a.querySelector(Pn(u))))) {
        var i = a.createElement("link");
        at(i, "link", l), t === "style" && (i[hu] = !0, i.onload = i.onerror = function() {
          Ls(i);
        }), Kl(i), a.head.appendChild(i);
      }
    }
  }
  function kh(l, t) {
    Se.m(l, t);
    var e = an;
    if (e && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + At(a) + '"][href="' + At(l) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = un(l);
      }
      if (!qt.has(u) && (l = W({ rel: "modulepreload", href: l }, t), qt.set(u, l), e.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(Pn(u)))
              return;
        }
        a = e.createElement("link"), at(a, "link", l), Kl(a), e.head.appendChild(a);
      }
    }
  }
  function Fh(l, t, e) {
    Se.S(l, t, e);
    var a = an;
    if (a && l) {
      var n = za(a).hoistableStyles, u = nn(l);
      t = t || "default";
      var i = n.get(u);
      if (!i) {
        var c = { loading: 0, preload: null };
        if (i = a.querySelector(
          In(u)
        ))
          c.loading = 5;
        else {
          l = W(
            { rel: "stylesheet", href: l, "data-precedence": t },
            e
          ), (e = qt.get(u)) && ms(l, e);
          var s = i = a.createElement("link");
          Kl(s), at(s, "link", l), s._p = new Promise(function(y, S) {
            s.onload = y, s.onerror = S;
          }), s.addEventListener("load", function() {
            c.loading |= 1;
          }), s.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, _i(i, t, a);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: c
        }, n.set(u, i);
      }
    }
  }
  function Wh(l, t) {
    Se.X(l, t);
    var e = an;
    if (e && l) {
      var a = za(e).hoistableScripts, n = un(l), u = a.get(n);
      u || (u = e.querySelector(Pn(n)), u || (l = W({ src: l, async: !0 }, t), (t = qt.get(n)) && vs(l, t), u = e.createElement("script"), Kl(u), at(u, "link", l), e.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function $h(l, t) {
    Se.M(l, t);
    var e = an;
    if (e && l) {
      var a = za(e).hoistableScripts, n = un(l), u = a.get(n);
      u || (u = e.querySelector(Pn(n)), u || (l = W({ src: l, async: !0, type: "module" }, t), (t = qt.get(n)) && vs(l, t), u = e.createElement("script"), Kl(u), at(u, "link", l), e.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Um(l, t, e, a) {
    var n = (n = pe.current) ? $n(n) : null;
    if (!n) throw Error(o(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = nn(e.href), t = za(
          n
        ).hoistableStyles, a = t.get(e), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          l = nn(e.href);
          var u = za(
            n
          ).hoistableStyles, i = u.get(l);
          if (i || (n = n.ownerDocument || n, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(l, i), (u = n.querySelector(
            In(l)
          )) ? u._p || (i.instance = u, i.state.loading = 5) : (u = qt.get(l), u || (u = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, qt.set(l, u)), Ih(
            n,
            l,
            u,
            i.state
          ))), t && a === null)
            throw Error(o(528, ""));
          return i;
        }
        if (t && a !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return t = e.async, e = e.src, typeof e == "string" && t && typeof t != "function" && typeof t != "symbol" ? (e = un(e), t = za(
          n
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
  function nn(l) {
    return 'href="' + At(l) + '"';
  }
  function In(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function Rm(l) {
    return W({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function Ih(l, t, e, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[hu] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[hu] = !0, t.onload = t.onerror = Ls.bind(null, t), at(t, "link", e), Kl(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function un(l) {
    return '[src="' + At(l) + '"]';
  }
  function Pn(l) {
    return "script[async]" + l;
  }
  function Hm(l, t, e) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + At(e.href) + '"]'
          );
          if (a)
            return t.instance = a, Kl(a), a;
          var n = W({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), Kl(a), at(a, "style", n), _i(a, e.precedence, l), t.instance = a;
        case "stylesheet":
          n = nn(e.href);
          var u = l.querySelector(
            In(n)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, Kl(u), u;
          a = Rm(e), (n = qt.get(n)) && ms(a, n), u = (l.ownerDocument || l).createElement("link"), Kl(u);
          var i = u;
          return i._p = new Promise(function(c, s) {
            i.onload = c, i.onerror = s;
          }), at(u, "link", a), t.state.loading |= 4, _i(u, e.precedence, l), t.instance = u;
        case "script":
          return u = un(e.src), (n = l.querySelector(
            Pn(u)
          )) ? (t.instance = n, Kl(n), n) : (a = e, (n = qt.get(u)) && (a = W({}, e), vs(a, n)), l = l.ownerDocument || l, n = l.createElement("script"), Kl(n), at(n, "link", a), l.head.appendChild(n), t.instance = n);
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, _i(a, e.precedence, l));
    return t.instance;
  }
  function _i(l, t, e) {
    for (var a = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, u = n, i = 0; i < a.length; i++) {
      var c = a[i];
      if (c.dataset.precedence === t) u = c;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(l, u.nextSibling) : (t = e.nodeType === 9 ? e.head : e, t.insertBefore(l, t.firstChild));
  }
  function ms(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function vs(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Oi = null;
  function qm(l, t, e) {
    if (Oi === null) {
      var a = /* @__PURE__ */ new Map(), n = Oi = /* @__PURE__ */ new Map();
      n.set(e, a);
    } else
      n = Oi, a = n.get(e), a || (a = /* @__PURE__ */ new Map(), n.set(e, a));
    if (a.has(l)) return a;
    for (a.set(l, null), e = e.getElementsByTagName(l), n = 0; n < e.length; n++) {
      var u = e[n];
      if (!(u[vn] || u[Il] || l === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = u.getAttribute(t) || "";
        i = l + i;
        var c = a.get(i);
        c ? c.push(u) : a.set(i, [u]);
      }
    }
    return a;
  }
  function hs(l, t, e) {
    l = l.ownerDocument || l, l.head.insertBefore(
      e,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function Ph(l, t, e) {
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
  function Qm(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += Gm(t), l.suspenseyImages.push(t)), l = ey.bind(l), t.decode().then(l, l));
  }
  function ly(l, t, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var n = nn(a.href), u = t.querySelector(
          In(n)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = lu.bind(l), t.then(l, l)), e.state.loading |= 4, e.instance = u, Kl(u);
          return;
        }
        u = t.ownerDocument || t, a = Rm(a), (n = qt.get(n)) && ms(a, n), u = u.createElement("link"), Kl(u);
        var i = u;
        i._p = new Promise(function(c, s) {
          i.onload = c, i.onerror = s;
        }), at(u, "link", a), e.instance = u;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(e, t), (t = e.state.preload) && (e.state.loading & 3) === 0 && (l.count++, e = lu.bind(l), t.addEventListener("load", e), t.addEventListener("error", e));
    }
  }
  var Ai = 0;
  function ty(l, t) {
    return l.stylesheets && l.count === 0 && Ci(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (l.stylesheets && Ci(l, l.stylesheets), l.unsuspend) {
          var u = l.unsuspend;
          l.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Ai === 0 && (Ai = 62500 * Sh());
      var n = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Ci(l, l.stylesheets), l.unsuspend)) {
            var u = l.unsuspend;
            l.unsuspend = null, u();
          }
        },
        (l.imgBytes > Ai ? 50 : 800) + t
      );
      return l.unsuspend = e, function() {
        l.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function Xm(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Ci(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function lu() {
    this.count--, Xm(this);
  }
  function ey() {
    this.imgCount--, Xm(this);
  }
  var ji = null;
  function Ci(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, ji = /* @__PURE__ */ new Map(), t.forEach(ay, l), ji = null, lu.call(l));
  }
  function ay(l, t) {
    if (!(t.state.loading & 4)) {
      var e = ji.get(l);
      if (e) var a = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), ji.set(l, e);
        for (var n = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var i = n[u];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (e.set(i.dataset.precedence, i), a = i);
        }
        a && e.set(null, a);
      }
      n = t.instance, i = n.getAttribute("data-precedence"), u = e.get(i) || a, u === a && e.set(null, n), e.set(i, n), this.count++, a = lu.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(n, l.firstChild)), t.state.loading |= 4;
    }
  }
  var cn = {
    $$typeof: Cl,
    Provider: null,
    Consumer: null,
    _currentValue: ne,
    _currentValue2: ne,
    _threadCount: 0
  };
  function ny(l, t, e, a, n, u, i, c, s) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ki(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ki(0), this.hiddenUpdates = ki(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = s, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Zm(l, t, e, a, n, u, i, c, s, y, S, z) {
    return l = new ny(
      l,
      t,
      e,
      i,
      s,
      y,
      S,
      z,
      c
    ), t = 1, u === !0 && (t |= 24), u = dt(3, null, null, t), l.current = u, u.stateNode = l, t = jc(), t.refCount++, l.pooledCache = t, t.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: t
    }, Uc(u), l;
  }
  function Vm(l) {
    return l ? (l = Ma, l) : Ma;
  }
  function Lm(l, t, e, a, n, u) {
    n = Vm(n), a.context === null ? a.context = n : a.pendingContext = n, a = De(t), a.payload = { element: e }, u = u === void 0 ? null : u, u !== null && (a.callback = u), e = Me(l, a, t), e !== null && (yt(e, l, t), Dn(e, l, t));
  }
  function wm(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var e = l.retryLane;
      l.retryLane = e !== 0 && e < t ? e : t;
    }
  }
  function ys(l, t) {
    wm(l, t), (l = l.alternate) && wm(l, t);
  }
  function Km(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = la(l, 67108864);
      t !== null && yt(t, l, 67108864), ys(l, 67108864);
    }
  }
  function Jm(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = _t();
      t = Fi(t);
      var e = la(l, t);
      e !== null && yt(e, l, t), ys(l, t);
    }
  }
  var fn = !0;
  function uy(l, t, e, a) {
    var n = Q.T;
    Q.T = null;
    var u = $.p;
    try {
      $.p = 2, gs(l, t, e, a);
    } finally {
      $.p = u, Q.T = n;
    }
  }
  function iy(l, t, e, a) {
    var n = Q.T;
    Q.T = null;
    var u = $.p;
    try {
      $.p = 8, gs(l, t, e, a);
    } finally {
      $.p = u, Q.T = n;
    }
  }
  function gs(l, t, e, a) {
    if (fn) {
      var n = bs(a);
      if (n === null)
        If(
          l,
          t,
          a,
          Di,
          e
        ), Fm(l, a);
      else if (fy(
        n,
        l,
        t,
        e,
        a
      ))
        a.stopPropagation();
      else if (Fm(l, a), t & 4 && -1 < cy.indexOf(l)) {
        for (; n !== null; ) {
          var u = Ta(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var i = Fe(u.pendingLanes);
                  if (i !== 0) {
                    var c = u;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                      var s = 1 << 31 - St(i);
                      c.entanglements[1] |= s, i &= ~s;
                    }
                    ae(u), (hl & 6) === 0 && (yi = gt() + 500, Jn(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = la(u, 2), c !== null && yt(c, u, 2), Si(), ys(u, 2);
            }
          if (u = bs(a), u === null && If(
            l,
            t,
            a,
            Di,
            e
          ), u === n) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else
        If(
          l,
          t,
          a,
          null,
          e
        );
    }
  }
  function bs(l) {
    return l = ec(l), Ss(l);
  }
  var Di = null;
  function Ss(l) {
    if (Di = null, l = We(l), l !== null) {
      var t = Y(l);
      if (t === null) l = null;
      else {
        var e = t.tag;
        if (e === 13) {
          if (l = G(t), l !== null) return l;
          l = null;
        } else if (e === 31) {
          if (l = V(t), l !== null) return l;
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
        switch (Sv()) {
          case Ms:
            return 2;
          case Us:
            return 8;
          case ru:
          case pv:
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
  var ps = !1, Le = null, we = null, Ke = null, tu = /* @__PURE__ */ new Map(), eu = /* @__PURE__ */ new Map(), Je = [], cy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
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
        tu.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        eu.delete(t.pointerId);
    }
  }
  function au(l, t, e, a, n, u) {
    return l === null || l.nativeEvent !== u ? (l = {
      blockedOn: t,
      domEventName: e,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [n]
    }, t !== null && (t = Ta(t), t !== null && Km(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), l);
  }
  function fy(l, t, e, a, n) {
    switch (t) {
      case "focusin":
        return Le = au(
          Le,
          l,
          t,
          e,
          a,
          n
        ), !0;
      case "dragenter":
        return we = au(
          we,
          l,
          t,
          e,
          a,
          n
        ), !0;
      case "mouseover":
        return Ke = au(
          Ke,
          l,
          t,
          e,
          a,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return tu.set(
          u,
          au(
            tu.get(u) || null,
            l,
            t,
            e,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return u = n.pointerId, eu.set(
          u,
          au(
            eu.get(u) || null,
            l,
            t,
            e,
            a,
            n
          )
        ), !0;
    }
    return !1;
  }
  function Wm(l) {
    var t = We(l.target);
    if (t !== null) {
      var e = Y(t);
      if (e !== null) {
        if (t = e.tag, t === 13) {
          if (t = G(e), t !== null) {
            l.blockedOn = t, Xs(l.priority, function() {
              Jm(e);
            });
            return;
          }
        } else if (t === 31) {
          if (t = V(e), t !== null) {
            l.blockedOn = t, Xs(l.priority, function() {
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
      var e = bs(l.nativeEvent);
      if (e === null) {
        e = l.nativeEvent;
        var a = new e.constructor(
          e.type,
          e
        );
        tc = a, e.target.dispatchEvent(a), tc = null;
      } else
        return t = Ta(e), t !== null && Km(t), l.blockedOn = e, !1;
      t.shift();
    }
    return !0;
  }
  function $m(l, t, e) {
    Mi(l) && e.delete(t);
  }
  function sy() {
    ps = !1, Le !== null && Mi(Le) && (Le = null), we !== null && Mi(we) && (we = null), Ke !== null && Mi(Ke) && (Ke = null), tu.forEach($m), eu.forEach($m);
  }
  function Ui(l, t) {
    l.blockedOn === t && (l.blockedOn = null, ps || (ps = !0, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      sy
    )));
  }
  var Ri = null;
  function Im(l) {
    Ri !== l && (Ri = l, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      function() {
        Ri === l && (Ri = null);
        for (var t = 0; t < l.length; t += 3) {
          var e = l[t], a = l[t + 1], n = l[t + 2];
          if (typeof a != "function") {
            if (Ss(a || e) === null)
              continue;
            break;
          }
          var u = Ta(e);
          u !== null && (l.splice(t, 3), t -= 3, lf(
            u,
            {
              pending: !0,
              data: n,
              method: e.method,
              action: a
            },
            a,
            n
          ));
        }
      }
    ));
  }
  function sn(l) {
    function t(s) {
      return Ui(s, l);
    }
    Le !== null && Ui(Le, l), we !== null && Ui(we, l), Ke !== null && Ui(Ke, l), tu.forEach(t), eu.forEach(t);
    for (var e = 0; e < Je.length; e++) {
      var a = Je[e];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < Je.length && (e = Je[0], e.blockedOn === null); )
      Wm(e), e.blockedOn === null && Je.shift();
    if (e = (l.ownerDocument || l).$$reactFormReplay, e != null)
      for (a = 0; a < e.length; a += 3) {
        var n = e[a], u = e[a + 1], i = n[ot] || null;
        if (typeof u == "function")
          i || Im(e);
        else if (i) {
          var c = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, i = u[ot] || null)
              c = i.formAction;
            else if (Ss(n) !== null) continue;
          } else c = i.action;
          typeof c == "function" ? e[a + 1] = c : (e.splice(a, 3), a -= 3), Im(e);
        }
      }
  }
  function Pm() {
    function l(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(i) {
            return n = i;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      n !== null && (n(), n = null), a || setTimeout(e, 20);
    }
    function e() {
      if (!a && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, n = null;
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(e, 100), function() {
        a = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), n !== null && (n(), n = null);
      };
    }
  }
  function Ts(l) {
    this._internalRoot = l;
  }
  Hi.prototype.render = Ts.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    var e = t.current, a = _t();
    Lm(e, a, l, t, null, null);
  }, Hi.prototype.unmount = Ts.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      Lm(l.current, 2, null, l, null, null), Si(), t[pa] = null;
    }
  };
  function Hi(l) {
    this._internalRoot = l;
  }
  Hi.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = Qs();
      l = { blockedOn: null, target: l, priority: t };
      for (var e = 0; e < Je.length && t !== 0 && t < Je[e].priority; e++) ;
      Je.splice(e, 0, l), e === 0 && Wm(l);
    }
  };
  var lv = x.version;
  if (lv !== "19.3.1")
    throw Error(
      o(
        527,
        lv,
        "19.3.1"
      )
    );
  $.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(o(188)) : (l = Object.keys(l).join(","), Error(o(268, l)));
    return l = w(t), l = l !== null ? j(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var ry = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: Q,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var qi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!qi.isDisabled && qi.supportsFiber)
      try {
        on = qi.inject(
          ry
        ), bt = qi;
      } catch {
      }
  }
  return uu.createRoot = function(l, t) {
    if (!O(l)) throw Error(o(299));
    var e = !1, a = "", n = Vo, u = Lo, i = wo;
    return t != null && (t.unstable_strictMode === !0 && (e = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (n = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = Zm(
      l,
      1,
      !1,
      null,
      null,
      e,
      a,
      null,
      n,
      u,
      i,
      Pm
    ), l[pa] = t.current, $f(l), new Ts(t);
  }, uu.hydrateRoot = function(l, t, e) {
    if (!O(l)) throw Error(o(299));
    var a = !1, n = "", u = Vo, i = Lo, c = wo, s = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (n = e.identifierPrefix), e.onUncaughtError !== void 0 && (u = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (c = e.onRecoverableError), e.formState !== void 0 && (s = e.formState)), t = Zm(
      l,
      1,
      !0,
      t,
      e ?? null,
      a,
      n,
      s,
      u,
      i,
      c,
      Pm
    ), t.context = Vm(null), e = t.current, a = _t(), a = Fi(a), n = De(a), n.callback = null, Me(e, n, a), e = a, t.current.lanes = e, mn(t, e), ae(t), l[pa] = t.current, $f(l), new Hi(t);
  }, uu.version = "19.3.1", uu;
}
var rv;
function py() {
  if (rv) return xs.exports;
  rv = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (x) {
        console.error(x);
      }
  }
  return r(), xs.exports = Sy(), xs.exports;
}
var mv = py();
const Ty = {
  work: "Work",
  supplies: "Supplies",
  hotel: "Hotel",
  food: "Food",
  gas: "Gas",
  place: "Other place"
}, vv = {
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
  const x = Math.round(r / 60);
  return x >= 60 ? Math.floor(x / 60) + "h " + x % 60 + "m" : x + "m";
}
const js = (r) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(r), Gi = (r, ...x) => x.join(" ").toLowerCase().includes(r.trim().toLowerCase()), hv = (r) => !r || window.confirm("Discard your unsaved changes?");
function zy(r) {
  return r.customer ? "record:" + r.customer : r.via === "home" ? "zone:home" : r.via === "place" ? "saved:" + r.name.toLowerCase() : r.street ? "street:" + r.street.toLowerCase() : r.business && r.address !== r.business ? "address:" + r.address.toLowerCase() : "fix:" + r.address.toLowerCase() + "|" + (r.coords?.map((x) => x.toFixed(4)).join(",") ?? r.name);
}
function Ey(r) {
  const x = new Map(r.customers.map((o) => [o.id, o])), E = /* @__PURE__ */ new Map();
  for (const o of r.visits) {
    if (o.side !== "end") continue;
    const O = x.get(o.customer || ""), Y = zy(o), G = E.get(Y) ?? {
      key: Y,
      visit: o,
      count: 0,
      total: 0,
      longest: 0,
      known: 0,
      category: O?.timelineCategory || (o.via === "home" ? "home" : o.via === "place" ? "place" : "unlinked"),
      place: O?.kind === "place" || o.via === "home" || o.via === "place",
      variants: /* @__PURE__ */ new Map(),
      search: O?.timelineAliases.join(" ") ?? ""
    };
    G.count++, G.total += o.seconds || 0, G.longest = Math.max(G.longest, o.seconds || 0), o.seconds !== null && G.known++, Date.parse(o.time) > Date.parse(G.visit.time) && (G.visit = o);
    const _ = o.street || o.address || "" || o.coords?.join(",") || o.name, w = G.variants.get(_);
    w ? (w.count++, !w.visit.coords && o.coords && (w.visit = o)) : G.variants.set(_, { visit: o, count: 1 }), G.search += " " + [o.street, o.address, o.business, o.coords?.join(" ")].join(" "), E.set(Y, G);
  }
  return Array.from(E.values());
}
const xy = (r) => r.flatMap(
  (x) => Array.from(x.variants.values(), ({ visit: E }) => ({
    coords: E.coords,
    street: E.street,
    address: E.address,
    name: E.via ? E.name : E.business,
    via: E.via
  }))
);
function Ny({ visits: r, host: x }) {
  const [E, o] = jl.useState(""), [O, Y] = jl.useState("newest"), G = new Intl.DateTimeFormat(void 0, {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: x.timeZone
  }), V = r.filter((_) => Gi(E, _.day, _.address, _.name)).sort(
    (_, w) => O === "longest" ? (w.seconds || 0) - (_.seconds || 0) : (O === "oldest" ? 1 : -1) * (Date.parse(_.time) - Date.parse(w.time))
  );
  return /* @__PURE__ */ f.jsxs("section", { className: "box", children: [
    /* @__PURE__ */ f.jsx("h3", { children: "Trip history" }),
    /* @__PURE__ */ f.jsxs("p", { children: [
      r.filter((_) => _.side === "end").length,
      " arrivals ·",
      " ",
      Bi(r.reduce((_, w) => _ + (w.seconds || 0), 0)),
      " estimated on site"
    ] }),
    /* @__PURE__ */ f.jsxs("div", { className: "controls", children: [
      /* @__PURE__ */ f.jsx(
        "input",
        {
          "aria-label": "Search history",
          type: "search",
          placeholder: "Address or date",
          value: E,
          onChange: (_) => o(_.target.value)
        }
      ),
      /* @__PURE__ */ f.jsxs(
        "select",
        {
          "aria-label": "Sort history",
          value: O,
          onChange: (_) => Y(_.target.value),
          children: [
            /* @__PURE__ */ f.jsx("option", { value: "newest", children: "Newest" }),
            /* @__PURE__ */ f.jsx("option", { value: "oldest", children: "Oldest" }),
            /* @__PURE__ */ f.jsx("option", { value: "longest", children: "Longest" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ f.jsxs("div", { className: "history", children: [
      V.map((_, w) => /* @__PURE__ */ f.jsxs(
        "button",
        {
          type: "button",
          className: "visit",
          onClick: () => x.navigate("timeline", { day: _.day }),
          children: [
            /* @__PURE__ */ f.jsx("strong", { children: G.format(new Date(_.time)) }),
            /* @__PURE__ */ f.jsxs("span", { children: [
              _.side === "end" ? "Arrival" : "Departure",
              " ·",
              " ",
              _.via === "gps" ? "GPS" : _.via === "address" ? "Address" : _.via === "home" ? "Home" : _.via === "place" ? "Saved place" : "Name",
              _.seconds !== null ? " · " + Bi(_.seconds) : ""
            ] }),
            /* @__PURE__ */ f.jsx("small", { children: _.address || _.coords?.join(", ") })
          ]
        },
        _.time + w
      )),
      !V.length && /* @__PURE__ */ f.jsx("p", { children: "No matching trips." })
    ] }),
    /* @__PURE__ */ f.jsx("small", { children: "Times use nearby arrivals and departures up to 24 hours apart. Select an entry to open the day." })
  ] });
}
function ov({ groups: r, host: x }) {
  const E = xy(r);
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsx("button", { onClick: () => x.navigate("places", { points: E }), children: "Link known place" }),
    !r.some((o) => o.place) && /* @__PURE__ */ f.jsx("button", { onClick: () => x.navigate("customers", { points: E }), children: "Link customer" })
  ] });
}
function _y({ data: r, host: x }) {
  const [E, o] = jl.useState(""), [O, Y] = jl.useState("visits"), [G, V] = jl.useState("0"), [_, w] = jl.useState("all"), j = jl.useMemo(() => Ey(r), [r]), [p, R] = jl.useState([]), q = j.filter((B) => p.includes(B.key)), yl = j.filter(
    (B) => Gi(E, B.visit.name, B.search) && (_ === "all" || _ === B.category || _ === "known" && B.place || _ === "customer" && B.visit.customer && !B.place) && B.longest >= Number(G) * 60
  ).sort(
    (B, M) => O === "recent" ? Date.parse(M.visit.time) - Date.parse(B.visit.time) : O === "name" ? B.visit.name.localeCompare(M.visit.name) : O === "longest" ? M.longest - B.longest : O === "total" ? M.total - B.total : M.count - B.count
  );
  return /* @__PURE__ */ f.jsxs("section", { className: "box", children: [
    /* @__PURE__ */ f.jsx("h2", { children: "Locations" }),
    /* @__PURE__ */ f.jsxs("p", { children: [
      yl.length,
      " ",
      yl.length === 1 ? "destination" : "destinations",
      " · Select stops to save them under one name. Time on site is estimated from consecutive trips."
    ] }),
    /* @__PURE__ */ f.jsxs("div", { className: "controls", children: [
      /* @__PURE__ */ f.jsx(
        "input",
        {
          type: "search",
          "aria-label": "Search locations",
          placeholder: "Find a customer or address",
          value: E,
          onChange: (B) => o(B.target.value)
        }
      ),
      /* @__PURE__ */ f.jsxs(
        "select",
        {
          value: _,
          "aria-label": "Category",
          onChange: (B) => w(B.target.value),
          children: [
            /* @__PURE__ */ f.jsx("option", { value: "all", children: "All categories" }),
            /* @__PURE__ */ f.jsx("option", { value: "unlinked", children: "Unlinked" }),
            /* @__PURE__ */ f.jsx("option", { value: "known", children: "Known places" }),
            /* @__PURE__ */ f.jsx("option", { value: "customer", children: "Customers" }),
            Object.entries(vv).map(([B, M]) => /* @__PURE__ */ f.jsx("option", { value: B, children: M }, B))
          ]
        }
      ),
      /* @__PURE__ */ f.jsx(
        "select",
        {
          value: O,
          "aria-label": "Sort locations",
          onChange: (B) => Y(B.target.value),
          children: Object.entries({
            visits: "Most visits",
            longest: "Longest stay",
            total: "Total time",
            recent: "Most recent",
            name: "Name"
          }).map(([B, M]) => /* @__PURE__ */ f.jsx("option", { value: B, children: M }, B))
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
            value: G,
            onChange: (B) => V(B.target.value)
          }
        )
      ] })
    ] }),
    !!q.length && /* @__PURE__ */ f.jsxs("div", { className: "controls picked", children: [
      /* @__PURE__ */ f.jsxs("strong", { "aria-live": "polite", children: [
        q.length,
        " selected"
      ] }),
      /* @__PURE__ */ f.jsx(ov, { host: x, groups: q }),
      /* @__PURE__ */ f.jsx("button", { onClick: () => R([]), children: "Clear selection" })
    ] }),
    yl.map((B) => {
      const { visit: M, key: xl, count: ol, total: K, longest: el, known: Ml, variants: Ul } = B, W = !M.customer && !!(M.coords || M.street || M.business);
      return /* @__PURE__ */ f.jsxs("article", { className: "destination", children: [
        /* @__PURE__ */ f.jsxs("div", { children: [
          /* @__PURE__ */ f.jsxs("label", { className: "inline", children: [
            W && /* @__PURE__ */ f.jsx(
              "input",
              {
                type: "checkbox",
                "aria-label": "Select " + M.name + " " + (M.street || M.address || M.coords?.join(", ")),
                checked: p.includes(xl),
                onChange: () => R(
                  (P) => P.includes(xl) ? P.filter((Wl) => Wl !== xl) : [...P, xl]
                )
              }
            ),
            /* @__PURE__ */ f.jsx("strong", { children: M.name })
          ] }),
          Ul.size > 1 ? /* @__PURE__ */ f.jsxs("details", { children: [
            /* @__PURE__ */ f.jsxs("summary", { children: [
              Ul.size,
              " linked addresses or points"
            ] }),
            Array.from(Ul, ([P, Wl]) => /* @__PURE__ */ f.jsxs("small", { children: [
              P,
              " · ",
              Wl.count
            ] }, P))
          ] }) : /* @__PURE__ */ f.jsx("small", { children: M.address || M.coords?.join(", ") }),
          M.coords && /* @__PURE__ */ f.jsx(
            "a",
            {
              href: js(M.coords.join(",")),
              target: "_blank",
              rel: "noreferrer",
              children: "Map ↗"
            }
          )
        ] }),
        /* @__PURE__ */ f.jsxs("div", { children: [
          ol,
          " ",
          ol === 1 ? "arrival" : "arrivals",
          /* @__PURE__ */ f.jsx("small", { children: Ml ? Bi(K) + " total · " + Bi(el) + " longest" : "Duration unknown" })
        ] }),
        /* @__PURE__ */ f.jsx("button", { onClick: () => x.navigate("timeline", { day: M.day }), children: M.day }),
        /* @__PURE__ */ f.jsx("div", { className: "links", children: M.customer ? /* @__PURE__ */ f.jsx(
          "button",
          {
            onClick: () => x.navigate(B.place ? "places" : "customers", {
              id: M.customer
            }),
            children: B.place ? "View place" : "View customer"
          }
        ) : W && !q.length ? /* @__PURE__ */ f.jsx(ov, { groups: [B], host: x }) : null })
      ] }, xl);
    }),
    !yl.length && /* @__PURE__ */ f.jsx("p", { children: "No destinations match these filters." })
  ] });
}
function Oy({ p: r }) {
  const x = (E) => /^https?:\/\//i.test(E);
  return /* @__PURE__ */ f.jsxs("article", { children: [
    /* @__PURE__ */ f.jsx("strong", { children: r.name }),
    /* @__PURE__ */ f.jsx("small", { children: r.category }),
    /* @__PURE__ */ f.jsxs(
      "a",
      {
        href: x(r.mapsUrl) ? r.mapsUrl : js(r.address || r.name),
        rel: "noreferrer",
        target: "_blank",
        children: [
          r.address || "View in Maps",
          " ↗"
        ]
      }
    ),
    r.phone && /* @__PURE__ */ f.jsx("a", { href: "tel:" + r.phone.replace(/[^0-9+]/g, ""), children: r.phone }),
    x(r.website) && /* @__PURE__ */ f.jsx("a", { href: r.website, rel: "noreferrer", target: "_blank", children: "Website ↗" }),
    r.currentHours && /* @__PURE__ */ f.jsxs("small", { children: [
      "Saved hours · ",
      r.currentHours
    ] })
  ] });
}
function Ay({ pins: r, set: x }) {
  return /* @__PURE__ */ f.jsxs("section", { className: "rules", children: [
    /* @__PURE__ */ f.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ f.jsx("h3", { children: "GPS pins" }),
      /* @__PURE__ */ f.jsx(
        "button",
        {
          type: "button",
          onClick: () => x([...r, { latitude: NaN, longitude: NaN, radiusMeters: 150 }]),
          children: "+ Add pin"
        }
      )
    ] }),
    /* @__PURE__ */ f.jsx("p", { children: "Use one pin per building or lot. Smaller circles help separate neighboring sites." }),
    r.map((E, o) => /* @__PURE__ */ f.jsxs("div", { className: "pin", children: [
      ["latitude", "longitude", "radiusMeters"].map((O, Y) => /* @__PURE__ */ f.jsxs("label", { children: [
        ["Latitude", "Longitude", "Radius (m)"][Y],
        /* @__PURE__ */ f.jsx(
          "input",
          {
            required: !0,
            type: "number",
            step: "any",
            min: [-90, -180, 1][Y],
            max: [90, 180, 5e3][Y],
            value: Number.isFinite(E[O]) ? E[O] : "",
            onChange: (G) => x(
              r.map(
                (V, _) => _ === o ? { ...V, [O]: G.target.valueAsNumber } : V
              )
            )
          }
        )
      ] }, O)),
      /* @__PURE__ */ f.jsxs("div", { className: "row", children: [
        Number.isFinite(E.latitude) && Number.isFinite(E.longitude) && /* @__PURE__ */ f.jsx(
          "a",
          {
            target: "_blank",
            rel: "noreferrer",
            href: js(E.latitude + "," + E.longitude),
            children: "Map ↗"
          }
        ),
        /* @__PURE__ */ f.jsx(
          "button",
          {
            type: "button",
            "aria-label": "Remove pin " + (o + 1),
            onClick: () => x(r.filter((O, Y) => Y !== o)),
            children: "Remove"
          }
        )
      ] })
    ] }, o))
  ] });
}
function jy({
  record: r,
  change: x,
  save: E,
  remove: o,
  linking: O,
  busy: Y,
  dirty: G,
  cancel: V
}) {
  const _ = (q) => x({ ...r, ...q }), w = r.kind === "place", j = w ? "place" : "customer", [p, R] = jl.useState(!1);
  return /* @__PURE__ */ f.jsx(
    "form",
    {
      className: "box record",
      onSubmit: (q) => {
        q.preventDefault(), !Y && !p && E();
      },
      children: /* @__PURE__ */ f.jsxs("fieldset", { disabled: Y, children: [
        /* @__PURE__ */ f.jsxs("div", { className: "row", children: [
          O && /* @__PURE__ */ f.jsx("button", { type: "button", onClick: V, children: "Back to list" }),
          /* @__PURE__ */ f.jsx("span", { className: "eyebrow", children: w ? r.id ? "Known place" : "New known place" : r.id ? "Customer record" : "New customer" }),
          G && /* @__PURE__ */ f.jsx("small", { children: "Unsaved changes" })
        ] }),
        /* @__PURE__ */ f.jsx("h2", { children: r.name || "Add " + j }),
        /* @__PURE__ */ f.jsxs("div", { className: "identity", children: [
          /* @__PURE__ */ f.jsxs("label", { children: [
            "Color",
            /* @__PURE__ */ f.jsx(
              "input",
              {
                type: "color",
                value: r.color,
                onChange: (q) => _({ color: q.target.value })
              }
            )
          ] }),
          /* @__PURE__ */ f.jsxs("label", { children: [
            w ? "Place name" : "Customer name",
            /* @__PURE__ */ f.jsx(
              "input",
              {
                required: !0,
                maxLength: 200,
                value: r.name,
                onChange: (q) => _({ name: q.target.value })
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
              onChange: (q) => _({ contact: q.target.value })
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
                onChange: (q) => _({
                  timelineCategory: q.target.value,
                  ...q.target.value === "home" ? { timelineContext: "personal", name: r.name || "Home" } : {}
                }),
                children: Object.entries(w ? vv : Ty).map(
                  ([q, yl]) => /* @__PURE__ */ f.jsx("option", { value: q, children: yl }, q)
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
                onChange: (q) => _({ timelineContext: q.target.value }),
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
          Ay,
          {
            pins: r.timelineLocations,
            set: (q) => _({ timelineLocations: q })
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
              onChange: (q) => _({ timelineAliases: q.target.value.split(`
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
              onChange: (q) => _({ notes: q.target.value })
            }
          )
        ] }),
        r.businessProfiles.length > 0 && /* @__PURE__ */ f.jsxs("details", { children: [
          /* @__PURE__ */ f.jsxs("summary", { children: [
            "Saved business details (",
            r.businessProfiles.length,
            ")"
          ] }),
          r.businessProfiles.map((q, yl) => /* @__PURE__ */ f.jsx(Oy, { p: q }, yl))
        ] }),
        p ? /* @__PURE__ */ f.jsxs("section", { className: "confirm", role: "alert", children: [
          /* @__PURE__ */ f.jsxs("strong", { children: [
            "Delete ",
            r.name,
            "?"
          ] }),
          /* @__PURE__ */ f.jsxs("p", { children: [
            "This removes the ",
            j,
            " and matching rules. Archived trips and addresses will be kept."
          ] }),
          /* @__PURE__ */ f.jsxs("div", { className: "controls", children: [
            /* @__PURE__ */ f.jsxs("button", { type: "button", onClick: () => R(!1), children: [
              "Keep ",
              j
            ] }),
            /* @__PURE__ */ f.jsx("button", { type: "button", className: "danger", onClick: o, children: "Confirm deletion" })
          ] })
        ] }) : /* @__PURE__ */ f.jsxs("div", { className: "controls", children: [
          /* @__PURE__ */ f.jsx(
            "button",
            {
              className: "primary",
              disabled: !G || !r.name.trim(),
              type: "submit",
              children: r.id ? "Save changes" : "Add " + j
            }
          ),
          G && /* @__PURE__ */ f.jsx("button", { type: "button", onClick: V, children: "Discard" }),
          r.id && !O && /* @__PURE__ */ f.jsxs(
            "button",
            {
              type: "button",
              className: "danger",
              onClick: () => R(!0),
              children: [
                "Delete ",
                j
              ]
            }
          )
        ] })
      ] })
    }
  );
}
function dv(r, x) {
  const E = r.timelineLocations.slice(), o = new Set(r.timelineAliases);
  for (const O of x) {
    if (O.coords) {
      const [G, V] = O.coords;
      E.some(
        (_) => _.latitude === G && _.longitude === V
      ) || E.push({
        latitude: G,
        longitude: V,
        radiusMeters: r.kind === "place" ? 30 : 100
      });
    }
    const Y = O.street || (O.via ? "" : O.name);
    Y && Y !== r.name && o.add(Y), O.via === "place" && O.name && O.name !== r.name && o.add(O.name);
  }
  return { ...r, timelineLocations: E, timelineAliases: [...o] };
}
function Cy({
  points: r,
  place: x,
  records: E,
  importer: o,
  busy: O,
  review: Y,
  cancel: G,
  suggestedId: V
}) {
  const _ = E.find(
    (K) => K.timelineCategory === "home" || K.name.toLowerCase() === "home"
  ), w = x && r.some((K) => K.via === "home"), j = x && r.find((K) => K.via === "place"), [p, R] = jl.useState(""), q = w ? _?.id : V || j && E.find((K) => K.name === j.name)?.id, yl = x ? "known place" : "customer", B = x ? "known places" : "customers", M = w ? _ ? [_] : [] : E, xl = M.filter(
    (K) => Gi(
      p,
      K.name,
      K.contact,
      ...K.timelineAliases,
      ...K.businessProfiles.flatMap((el) => [el.name, el.address])
    )
  ).sort(
    (K, el) => +(el.id === q) - +(K.id === q) || K.name.localeCompare(el.name, void 0, {
      numeric: !0,
      sensitivity: "base"
    })
  );
  function ol(K) {
    const el = Yi(x);
    K === "home" ? (el.name = "Home", el.timelineCategory = "home") : K === "hotel" && (el.timelineCategory = "hotel"), el.name || (el.name = j ? j.name || "" : r[0].name || ""), Y(dv(el, r));
  }
  return /* @__PURE__ */ f.jsxs("div", { className: "linking", children: [
    /* @__PURE__ */ f.jsxs("section", { className: "box link-source", children: [
      /* @__PURE__ */ f.jsxs("div", { className: "row", children: [
        /* @__PURE__ */ f.jsx("h3", { children: r.length === 1 ? "Link this stop" : "Link " + r.length + " stops" }),
        /* @__PURE__ */ f.jsx("button", { type: "button", disabled: O, onClick: G, children: "Cancel" })
      ] }),
      /* @__PURE__ */ f.jsx("div", { className: "points", children: r.map((K, el) => /* @__PURE__ */ f.jsxs("div", { children: [
        /* @__PURE__ */ f.jsx("strong", { children: K.street || K.address || K.name || "GPS point" }),
        K.coords && /* @__PURE__ */ f.jsx("small", { children: K.coords.join(", ") })
      ] }, el)) }),
      w && /* @__PURE__ */ f.jsx("small", { children: "Home zone stops link to the Home record." })
    ] }),
    /* @__PURE__ */ f.jsxs("section", { className: "box link-picker", "aria-label": "Link to " + yl, children: [
      /* @__PURE__ */ f.jsxs("div", { className: "row", children: [
        /* @__PURE__ */ f.jsx("h2", { children: "Add to existing" }),
        /* @__PURE__ */ f.jsxs("small", { role: "status", children: [
          xl.length,
          " ",
          xl.length === 1 ? yl : B
        ] })
      ] }),
      M.length > 0 ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
        /* @__PURE__ */ f.jsx(
          "input",
          {
            type: "search",
            "aria-label": "Search " + B,
            placeholder: "Name, address, contact or alias",
            value: p,
            onChange: (K) => R(K.target.value)
          }
        ),
        /* @__PURE__ */ f.jsxs(
          "div",
          {
            className: "list",
            role: "group",
            "aria-label": "Existing " + B,
            children: [
              xl.map((K) => {
                const el = K.timelineLocations.length, Ml = K.businessProfiles.find((Ul) => Ul.address)?.address || K.timelineAliases[0] || K.contact;
                return /* @__PURE__ */ f.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "person",
                    disabled: O,
                    onClick: () => Y(dv(K, r)),
                    children: [
                      /* @__PURE__ */ f.jsx("i", { style: { backgroundColor: K.color } }),
                      /* @__PURE__ */ f.jsxs("span", { children: [
                        /* @__PURE__ */ f.jsx("strong", { children: K.name }),
                        /* @__PURE__ */ f.jsxs("small", { children: [
                          Ml && Ml + " · ",
                          el,
                          " ",
                          el === 1 ? "GPS pin" : "GPS pins"
                        ] })
                      ] }),
                      q === K.id ? /* @__PURE__ */ f.jsx("b", { children: "Matched" }) : /* @__PURE__ */ f.jsx("span", { className: "forward", "aria-hidden": "true", children: "›" })
                    ]
                  },
                  K.id
                );
              }),
              !xl.length && /* @__PURE__ */ f.jsxs("div", { className: "row", children: [
                /* @__PURE__ */ f.jsxs("p", { children: [
                  "No matching ",
                  B,
                  "."
                ] }),
                /* @__PURE__ */ f.jsx("button", { type: "button", onClick: () => R(""), children: "Show all" })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ f.jsxs("small", { children: [
          "Choose a ",
          yl,
          " to review the new pins and addresses before saving."
        ] })
      ] }) : /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
        /* @__PURE__ */ f.jsx("p", { children: w ? "No Home record yet." : "No saved " + B + " yet. Import a directory or create one below." }),
        o
      ] }),
      (!w || !_) && /* @__PURE__ */ f.jsxs("div", { className: "controls create-destination", children: [
        !w && /* @__PURE__ */ f.jsxs("button", { type: "button", disabled: O, onClick: () => ol(), children: [
          "+ New ",
          yl
        ] }),
        x && !_ && /* @__PURE__ */ f.jsx(
          "button",
          {
            type: "button",
            disabled: O,
            onClick: () => ol("home"),
            children: "+ New home"
          }
        ),
        x && !w && /* @__PURE__ */ f.jsx(
          "button",
          {
            type: "button",
            disabled: O,
            onClick: () => ol("hotel"),
            children: "+ New hotel"
          }
        )
      ] })
    ] })
  ] });
}
const Dy = ".sunrise{--ink: var(--primary-text-color, #152e3b);--muted: var(--secondary-text-color, #465b67);--surface: var(--tl-card, #fff);--accent: var(--tl-accent, #086965);--line: var(--tl-line, #ccd9da);--wash: color-mix(in srgb, var(--accent) 8%, var(--surface));font-size:14px;line-height:1.45;color:var(--ink);container-type:inline-size}.sunrise *{box-sizing:border-box;min-width:0}.sunrise h2,.sunrise h3,.sunrise p{margin:0}.sunrise h2{letter-spacing:-.035em;font-size:1.4rem;line-height:1.22;overflow-wrap:anywhere}.sunrise h3{font-size:1rem;font-weight:650}.sunrise small,.sunrise p{display:block;color:var(--muted);overflow-wrap:anywhere}.sunrise small{font-size:.79rem}.sunrise [role=alert]{color:var(--error-color, #b43b33)}.sunrise .feedback{position:sticky;top:.25rem;background:var(--surface);padding:1rem;z-index:1;border-left:4px solid currentColor;margin-bottom:.75rem}.sunrise .linking{display:grid;gap:1rem;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);align-items:start}.sunrise .link-review{max-width:43rem;margin-inline:auto}.sunrise .linking .points strong,.sunrise .link-picker .person span{overflow-wrap:anywhere}.sunrise .link-picker input[type=search]{width:100%}.sunrise .link-picker .person{grid-template-columns:.45rem minmax(0,1fr) auto;border-bottom-color:var(--line)}.sunrise .link-picker .forward{color:var(--accent);font-size:1.45rem}.sunrise .create-destination{padding-top:.8rem;border-top:1px solid var(--line)}.sunrise .workspace{display:grid;gap:1rem;align-items:start;grid-template-columns:minmax(16rem,.92fr) minmax(23rem,1.46fr) minmax(15rem,1fr)}.sunrise .box{display:grid;gap:.8rem;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:clamp(.85rem,1.5cqw,1.25rem);margin:0 0 .9rem}.sunrise .record{background:linear-gradient(160deg,var(--wash),transparent 12rem),var(--surface)}.sunrise .eyebrow{font-size:.72rem;font-weight:700;letter-spacing:.11em;text-transform:uppercase;color:var(--muted)}.sunrise .controls,.sunrise .row,.sunrise .inline{display:flex;align-items:center;flex-wrap:wrap;gap:.5rem}.sunrise .row{justify-content:space-between}.sunrise .controls>input{flex:1 1 9rem}.sunrise .inline input{width:5.5rem}.sunrise .inline input[type=checkbox]{width:1rem;height:1rem;min-height:1rem;accent-color:var(--accent);margin:0}.sunrise label{display:grid;gap:.3rem;font-size:.85rem;font-weight:550}.sunrise fieldset{padding:0;margin:0;border:0;display:grid;gap:.85rem}.sunrise input,.sunrise textarea,.sunrise button,.sunrise select{font:inherit;font-weight:400;color:inherit;max-width:100%;border-radius:9px;background-color:var(--surface);border:1px solid var(--line);min-height:40px;padding:.5rem .62rem}.sunrise textarea{resize:vertical}.sunrise input[type=file]{width:100%}.sunrise input[type=color]{padding:.18rem;width:3rem}.sunrise button{cursor:pointer;font-weight:550;justify-content:center}.sunrise button:disabled{opacity:.6;cursor:default}.sunrise button:hover:not(:disabled),.sunrise button[aria-pressed=true]{background:var(--wash);border-color:var(--accent)}.sunrise button.primary:not(:disabled){background:var(--accent);color:var(--text-primary-color, #fff);border-color:transparent}.sunrise button.primary:hover:not(:disabled){filter:brightness(1.1)}.sunrise button.danger{color:var(--error-color, #af2828)}.sunrise :focus-visible{outline:2px solid var(--accent);outline-offset:2px}.sunrise a,.sunrise summary{color:var(--accent);text-decoration:underline;text-underline-offset:3px;display:block;overflow-wrap:anywhere}.sunrise summary{cursor:pointer;display:list-item}.sunrise .list,.sunrise .history{display:grid;grid-auto-rows:max-content;align-content:start;gap:.3rem;max-height:57vh;overflow-y:auto;padding:.25rem;scrollbar-width:thin}.sunrise .person{display:grid;grid-template-columns:.45rem 1fr auto;align-items:center;text-align:left;gap:.65rem;border-color:transparent;padding:.7rem .45rem}.sunrise .person i{border-radius:4px;width:.35rem;height:1.9rem}.sunrise .person b{font-variant-numeric:tabular-nums;border-radius:7px;background:var(--wash);font-weight:600;padding:.12rem .4rem}.sunrise strong{font-weight:630;overflow-wrap:anywhere}.sunrise .identity,.sunrise .pair,.sunrise .pin{display:grid;grid-template-columns:auto 1fr;gap:.65rem;align-items:end}.sunrise .pair{grid-template-columns:1fr 1fr}.sunrise .pin{grid-template-columns:1fr 1fr .75fr;border-top:1px solid var(--line);margin-top:.7rem;padding-top:.65rem;font-variant-numeric:tabular-nums}.sunrise .pin .row{grid-column:1/-1}.sunrise .pin input{padding:.4rem;font-size:.8rem;width:100%}.sunrise .rules,.sunrise .confirm{background:var(--wash);border-radius:12px;padding:.9rem;display:grid;gap:.4rem}.sunrise .visit{display:grid;text-align:left;justify-content:stretch;gap:.2rem;padding:.75rem;border-color:transparent;border-bottom-color:var(--line)}.sunrise .visit span{font-size:.8rem}.sunrise article{border-top:1px solid var(--line);padding:.8rem 0;display:grid;gap:.4rem}.sunrise .destination{grid-template-columns:1.7fr 1fr 8rem 10rem;gap:1rem;align-items:center}.sunrise .points,.sunrise .links{display:grid;gap:.45rem}.sunrise .points{max-height:15rem;overflow:auto}.sunrise .picked{position:sticky;top:.4rem;z-index:1;background:var(--surface);border:1px solid var(--accent);padding:.65rem;border-radius:12px}.sunrise .destination:has(input:checked){background:var(--wash)}.sunrise .destination .inline{font-size:1rem}@container (max-width: 990px){.sunrise .workspace{grid-template-columns:minmax(15rem,.8fr) minmax(22rem,1.2fr)}.sunrise .workspace>.box:last-child:not(.directory){grid-column:2}}@container (max-width: 680px){.sunrise .link-source .points{max-height:7rem}.sunrise .link-picker .list{max-height:min(40dvh,20rem)}.sunrise .linking,.sunrise .workspace{display:block}.sunrise .list{max-height:15rem}.sunrise .destination,.sunrise .pin{grid-template-columns:1fr 1fr}.sunrise .pin .row{grid-column:2}.sunrise .box{padding:.8rem}}", My = '.timeline{container-type:inline-size;--rail: 2.25rem;--edge: color-mix(in srgb, var(--tl-line) 74%, var(--primary-text-color));font-variant-numeric:tabular-nums}.timeline .visit-day+.visit-day{margin-top:1rem}.timeline .day-heading button{background:var(--tl-card);font-size:1rem}.timeline .visit-list{list-style:none;margin:0;padding:0}.timeline .item{position:relative;display:grid;grid-template-columns:var(--rail) minmax(0,1fr);align-items:start;gap:.7rem;padding:.32rem 0}.timeline .item:before{content:"";position:absolute;left:calc(var(--rail) / 2);transform:translate(-50%);top:0;bottom:0;width:2px;background:var(--edge)}.timeline .item:first-child:before{top:1.5rem}.timeline .item:last-child:before{bottom:calc(100% - 1.5rem)}.timeline .dot{box-sizing:border-box;display:grid;place-items:center;justify-self:center;position:relative;background:var(--tl-card);width:var(--rail);height:var(--rail);border:2px solid var(--site);color:var(--site);border-radius:50%;--mdc-icon-size: 1.2rem}.timeline .trip .dot{width:1.7rem;height:1.7rem;border:1px solid var(--edge);color:var(--tl-muted);--mdc-icon-size: 1rem;margin-top:.28rem}.timeline .visit-card,.timeline .drive-card{min-width:0;overflow-wrap:anywhere;background:var(--tl-card);border:1px solid var(--tl-line);border-radius:var(--tl-radius)}.timeline .visit-card{padding:.9rem 1rem;border-inline-start:4px solid var(--site);background:linear-gradient(110deg,color-mix(in srgb,var(--site) 7%,transparent),transparent 65%),var(--tl-card)}.timeline .visit-head{display:flex;align-items:center;gap:.35rem}.timeline .visit-head>div{flex:1;min-width:0}.timeline .visit-head h3,.timeline .choose-stop h2{margin:.14rem 0 0;font-weight:650;font-size:1.16rem;letter-spacing:-.02em}.timeline .visit-link{display:block;color:inherit;font:inherit;letter-spacing:inherit;text-align:start;min-height:0;border:none;padding:0;background:none;overflow-wrap:anywhere;max-width:100%}.timeline .visit-link:hover{text-decoration:underline}.timeline .kind{font-size:.68rem;text-transform:uppercase;letter-spacing:.11em;font-weight:650;color:var(--tl-muted)}.timeline .address{color:var(--tl-muted);font-size:.83rem;margin-top:.22rem}.timeline .visit-times,.timeline .visit-hours{display:flex;flex-wrap:wrap;gap:.6rem .8rem;font-size:.88rem;margin-top:.8rem}.timeline .visit-times>div{flex:1 1 8.6rem}.timeline .visit-hours{border-top:1px solid var(--tl-line);padding-top:.68rem}.timeline .visit-hours>div{flex:1 1 auto}.timeline .visit-times small,.timeline .visit-hours small{display:block;color:var(--tl-muted);font-size:.76rem;margin-bottom:.18rem}.timeline .visit-hours b{font-size:.95rem;font-weight:600}.timeline .visit-hours .decimal{text-align:end}.timeline .add-stop{display:grid;place-items:center;padding:0;flex:none;width:44px;height:44px;border-radius:50%;color:var(--primary-text-color);border-color:color-mix(in srgb,var(--site) 65%,var(--tl-line));background:color-mix(in srgb,var(--site) 14%,var(--tl-card))}.timeline .add-stop:hover{background:color-mix(in srgb,var(--site) 30%,var(--tl-card))}.timeline .drive-card{padding:.3rem .8rem .55rem;font-size:.84rem;color:var(--tl-muted);border-radius:10px}.timeline .drive-route{background:none;border:none;padding:0;display:flex;justify-content:space-between;flex-wrap:wrap;gap:.25rem .6rem;width:100%;text-align:start}.timeline .drive-route .title{flex:1 1 10rem;min-width:0}.timeline .drive-route:hover .title{text-decoration:underline}.timeline .drive-route span:last-child{font-weight:600;white-space:nowrap}.timeline .trip.selected .drive-card{border-color:var(--edge)}.timeline .drive-card summary{padding-block:.4rem;font-variant-numeric:tabular-nums}.timeline .drive-card dl{grid-template-columns:auto minmax(0,1fr)}.timeline details{margin:0}.timeline summary{font-size:.8rem;color:var(--primary-text-color);overflow-wrap:anywhere}.timeline .parked{background:var(--tl-card);margin:.2rem 0 .4rem calc(var(--rail) + .7rem);padding:.52rem .8rem;border-radius:9px;color:var(--tl-muted);font-size:.8rem}.timeline .parked summary{color:var(--tl-muted)}.timeline .parked div{padding-top:.3rem}.timeline .choose-stop{color:var(--primary-text-color);background:var(--tl-card);border-radius:var(--tl-radius);border:1px solid var(--tl-line);padding:1.3rem;max-width:min(24rem,80vw);width:100%;box-sizing:border-box}.timeline .choose-stop::backdrop{background:#080d1699}.timeline .choose-types{display:flex;gap:.55rem;margin:1rem 0 .6rem;flex-wrap:wrap}.timeline .choose-types button{justify-content:center;min-height:3.5rem;flex:1 1 8rem;font-weight:600}.timeline .choose-types ha-icon{color:var(--tl-accent)}@container (max-width:29rem){.timeline .visit-hours{display:grid;grid-template-columns:1fr 1fr}.timeline .visit-hours .decimal{text-align:start}.timeline .visit-card{padding:.8rem}.timeline .item{gap:.45rem}.timeline .visit-times{gap:.55rem}.timeline .drive-route{padding-block:.32rem}}@media(max-width:500px){.timeline{--rail: 1.85rem}}', iu = (r) => jl.createElement("ha-icon", { icon: "mdi:" + r, "aria-hidden": !0 });
function Uy({ visit: r, host: x }) {
  const E = jl.useRef(null), { t: o } = x, O = r.points.map((V) => ({
    coords: V.coords,
    street: V.street,
    address: V.location,
    name: V.match?.name || V.business,
    via: V.match?.via
  })).filter((V) => V.coords || V.street || V.name);
  if (!O.length) return null;
  const Y = O.some((V) => V.via === "home" || V.via === "place");
  function G(V) {
    E.current?.close(), x.navigate(V, { points: O, id: r.match.id });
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
        onClick: () => E.current?.showModal(),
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
        ref: E,
        "aria-label": o("Link this stop", "Stopp zuordnen"),
        children: [
          /* @__PURE__ */ f.jsx("h2", { children: o("Link this stop", "Stopp zuordnen") }),
          /* @__PURE__ */ f.jsx("p", { children: r.name }),
          r.address !== r.name && /* @__PURE__ */ f.jsx("small", { children: r.address }),
          /* @__PURE__ */ f.jsxs("div", { className: "choose-types", children: [
            !Y && /* @__PURE__ */ f.jsxs("button", { onClick: () => G("customers"), children: [
              iu("account-outline"),
              o("Customer", "Kunde")
            ] }),
            /* @__PURE__ */ f.jsxs("button", { onClick: () => G("places"), children: [
              iu("map-marker-outline"),
              o("Known place", "Bekannter Ort")
            ] })
          ] }),
          /* @__PURE__ */ f.jsx("button", { className: "ghost", onClick: () => E.current?.close(), children: o("Cancel", "Abbrechen") })
        ]
      }
    )
  ] });
}
function Ry({ visit: r, host: x }) {
  const E = jl.useRef(null), { t: o } = x, { match: O, details: Y } = r, G = O.category === "home" || O.via === "home", V = O.kind === "place" || O.via === "place", _ = G ? o("Home", "Zuhause") : V ? o("Known place", "Bekannter Ort") : O.id ? o("Customer", "Kunde") : o("Stop", "Stopp"), w = O.color || (G ? "#28a88b" : V ? "#6989dd" : "var(--tl-accent)"), j = [
    Y?.title,
    Y?.category,
    x.money(Y?.cost_total, Y?.currency),
    Y?.note
  ].filter(Boolean).join(" · ");
  return /* @__PURE__ */ f.jsxs("li", { className: "item stop", style: { "--site": w }, children: [
    /* @__PURE__ */ f.jsx("span", { className: "dot", children: iu(
      G ? "home-outline" : O.kind === "customer" ? "domain" : "map-marker-outline"
    ) }),
    /* @__PURE__ */ f.jsxs("article", { className: "visit-card", children: [
      /* @__PURE__ */ f.jsxs("div", { className: "visit-head", children: [
        /* @__PURE__ */ f.jsxs("div", { children: [
          /* @__PURE__ */ f.jsxs("div", { className: "kind", children: [
            _,
            r.timeline && " · Google Timeline",
            r.continuation && o(" · Continued", " · Fortsetzung")
          ] }),
          /* @__PURE__ */ f.jsx("h3", { children: O.id ? /* @__PURE__ */ f.jsx(
            "button",
            {
              className: "visit-link",
              onClick: () => x.navigate(V ? "places" : "customers", { id: O.id }),
              children: r.name
            }
          ) : r.name })
        ] }),
        r.pause_id && /* @__PURE__ */ f.jsx(
          "button",
          {
            className: "icon ghost",
            "aria-label": o("Edit stop", "Halt bearbeiten"),
            onClick: () => E.current && x.edit(r, E.current),
            children: iu("pencil-outline")
          }
        ),
        /* @__PURE__ */ f.jsx(Uy, { visit: r, host: x })
      ] }),
      r.address && r.address !== r.name && /* @__PURE__ */ f.jsx("div", { className: "address", children: r.address }),
      /* @__PURE__ */ f.jsxs("div", { className: "visit-times", children: [
        /* @__PURE__ */ f.jsxs("div", { children: [
          /* @__PURE__ */ f.jsx("small", { children: o("Arrived", "Ankunft") }),
          r.arrival ? x.stamp(r.arrival) : o("Unknown", "Unbekannt")
        ] }),
        /* @__PURE__ */ f.jsxs("div", { children: [
          /* @__PURE__ */ f.jsx("small", { children: r.estimated_departure ? o("Estimated departure", "Geschätzte Abfahrt") : o("Departed", "Abfahrt") }),
          r.departure ? x.stamp(r.departure) : o("Not recorded", "Nicht erfasst")
        ] })
      ] }),
      r.duration_seconds !== null ? /* @__PURE__ */ f.jsxs("div", { className: "visit-hours", children: [
        /* @__PURE__ */ f.jsxs("div", { children: [
          /* @__PURE__ */ f.jsx("small", { children: o("Total visit", "Gesamt") }),
          /* @__PURE__ */ f.jsx("b", { children: x.duration(r.duration_seconds) })
        ] }),
        !G && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
          /* @__PURE__ */ f.jsxs("div", { children: [
            /* @__PURE__ */ f.jsx("small", { children: o("Normal", "Regulär") }),
            /* @__PURE__ */ f.jsx("b", { children: x.duration(r.normal_seconds) })
          ] }),
          /* @__PURE__ */ f.jsxs("div", { children: [
            /* @__PURE__ */ f.jsx("small", { children: o("Off hours", "Außerhalb") }),
            /* @__PURE__ */ f.jsx("b", { children: x.duration(r.off_seconds) })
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
      j && /* @__PURE__ */ f.jsx("p", { children: j }),
      /* @__PURE__ */ f.jsx("div", { ref: E })
    ] })
  ] });
}
function Hy({ drive: r, host: x }) {
  const { t: E } = x, o = x.name(r, "start"), O = x.name(r, "end"), Y = o + " → " + O;
  return /* @__PURE__ */ f.jsxs("li", { className: "item trip", "data-trip-id": r.trip_id, children: [
    /* @__PURE__ */ f.jsx("span", { className: "dot", children: iu("car-outline") }),
    /* @__PURE__ */ f.jsxs("div", { className: "drive-card", children: [
      /* @__PURE__ */ f.jsxs(
        "button",
        {
          className: "drive-route",
          "aria-label": E("Show route", "Route anzeigen") + " · " + Y,
          onClick: () => x.route(r, Y),
          children: [
            /* @__PURE__ */ f.jsx("span", { className: "title", children: Y }),
            /* @__PURE__ */ f.jsx("span", { children: x.measure(r.distance_km) })
          ]
        }
      ),
      /* @__PURE__ */ f.jsxs("details", { children: [
        /* @__PURE__ */ f.jsxs("summary", { children: [
          r.duration_seconds != null && /* @__PURE__ */ f.jsxs("strong", { children: [
            x.duration(r.duration_seconds),
            " · "
          ] }),
          r.review ? E("Review nearby drive", "Kurze Fahrt prüfen") : E("Details", "Details")
        ] }),
        /* @__PURE__ */ f.jsxs("dl", { children: [
          r.timeline && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
            /* @__PURE__ */ f.jsx("dt", { children: E("Source", "Quelle") }),
            /* @__PURE__ */ f.jsxs("dd", { children: [
              "Google Timeline ·",
              " ",
              E("Estimated leg distance", "Geschätzte Teilstrecke")
            ] })
          ] }),
          /* @__PURE__ */ f.jsx("dt", { children: E("From", "Start") }),
          /* @__PURE__ */ f.jsx("dd", { children: r.start_location || o }),
          /* @__PURE__ */ f.jsx("dt", { children: E("To", "Ziel") }),
          /* @__PURE__ */ f.jsx("dd", { children: r.end_location || O }),
          /* @__PURE__ */ f.jsx("dt", { children: r.parked_start ? E("Estimated departure", "Geschätzte Abfahrt") : E("Departed", "Abfahrt") }),
          /* @__PURE__ */ f.jsx("dd", { children: x.stamp(r.start_time) }),
          r.parked_start && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
            /* @__PURE__ */ f.jsx("dt", { children: E("Ignition on", "Zündung an") }),
            /* @__PURE__ */ f.jsxs("dd", { children: [
              x.stamp(r.parked_start),
              " ·",
              " ",
              E("Parked time excluded", "Standzeit abgezogen")
            ] })
          ] }),
          !!r.pause_seconds && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
            /* @__PURE__ */ f.jsx("dt", { children: E("Pauses excluded", "Pausen abgezogen") }),
            /* @__PURE__ */ f.jsx("dd", { children: x.duration(r.pause_seconds) })
          ] }),
          /* @__PURE__ */ f.jsx("dt", { children: E("Arrived", "Ankunft") }),
          /* @__PURE__ */ f.jsx("dd", { children: r.end_time ? x.stamp(r.end_time) : "—" }),
          r.duration_seconds != null && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
            /* @__PURE__ */ f.jsx("dt", { children: E("Drive time", "Fahrzeit") }),
            /* @__PURE__ */ f.jsxs("dd", { children: [
              x.duration(r.duration_seconds),
              " ·",
              " ",
              (r.duration_seconds / 3600).toFixed(2),
              " ",
              E("hr", "Std.")
            ] })
          ] }),
          r.average_speed_kmh != null && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
            /* @__PURE__ */ f.jsx("dt", { children: E("Speed", "Tempo") }),
            /* @__PURE__ */ f.jsx("dd", { children: x.measure(r.average_speed_kmh, !0) })
          ] })
        ] })
      ] })
    ] })
  ] });
}
function qy({ rows: r, days: x, ignored: E, host: o }) {
  const { t: O } = o, Y = new Intl.DateTimeFormat(O("en-US", "de"), {
    weekday: "long",
    month: "short",
    day: "numeric"
  });
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsx("style", { children: My }),
    !r.length && /* @__PURE__ */ f.jsx("div", { className: "empty", children: O("No arrivals or departures.", "Keine Ankünfte oder Abfahrten.") }),
    x.map((G) => {
      const V = r.filter((p) => p.day === G);
      if (!V.length) return null;
      const _ = E.filter((p) => p.day === G), w = V.filter((p) => p.type === "trip"), j = V.length - w.length;
      return /* @__PURE__ */ f.jsxs("section", { className: "visit-day", children: [
        x.length > 1 && /* @__PURE__ */ f.jsx("h2", { className: "day-heading", children: /* @__PURE__ */ f.jsxs("button", { onClick: () => o.day(G), children: [
          Y.format(/* @__PURE__ */ new Date(G + "T12:00")),
          /* @__PURE__ */ f.jsxs("small", { children: [
            j,
            " ",
            j === 1 ? O("stop", "Stopp") : O("stops", "Stopps"),
            " ·",
            " ",
            w.length ? o.measure(
              w.reduce((p, R) => p + (R.distance_km || 0), 0)
            ) : O("No drives", "Keine Fahrten")
          ] })
        ] }) }),
        /* @__PURE__ */ f.jsx("ol", { className: "visit-list", children: V.map(
          (p) => p.type === "stop" ? /* @__PURE__ */ f.jsx(Ry, { visit: p, host: o }, p.visit_id) : /* @__PURE__ */ f.jsx(Hy, { drive: p, host: o }, p.trip_id)
        ) }),
        !!_.length && /* @__PURE__ */ f.jsxs("details", { className: "parked", children: [
          /* @__PURE__ */ f.jsxs("summary", { children: [
            _.length,
            " ",
            O("stationary records excluded", "Standzeiten ausgeblendet")
          ] }),
          _.map((p) => /* @__PURE__ */ f.jsxs("div", { children: [
            o.stamp(p.start_time),
            " – ",
            o.stamp(p.end_time)
          ] }, p.start_time))
        ] })
      ] }, G);
    })
  ] });
}
function By(r, x) {
  const E = mv.createRoot(r);
  return E.render(/* @__PURE__ */ f.jsx(qy, { ...x })), () => E.unmount();
}
function Yy({ host: r, guard: x }) {
  const [E, o] = jl.useState(), [O, Y] = jl.useState(""), [G, V] = jl.useState(!1), [_, w] = jl.useState(), [j, p] = jl.useState(!1), [R, q] = jl.useState(""), [yl, B] = jl.useState(""), [M, xl] = jl.useState(r.target?.points), ol = r.section === "places", K = ol ? "place" : "customer", el = ol ? "places" : "customers", Ml = (D) => (D?.customers ?? []).filter((Nl) => Nl.kind === "place" === ol), [Ul, W] = jl.useState(), P = jl.useRef(null), Wl = jl.useRef(null), Rl = Ml(E), wl = Rl.find((D) => D.id === _?.id), Vl = !!_ && JSON.stringify(_) !== JSON.stringify(wl || Yi(ol));
  x.dirty = Vl;
  const Lt = jl.useMemo(() => {
    const D = /* @__PURE__ */ new Map();
    for (const Nl of E?.visits || [])
      Nl.customer && Nl.side === "end" && D.set(Nl.customer, (D.get(Nl.customer) || 0) + 1);
    return D;
  }, [E]);
  function Yt(D) {
    j || !hv(Vl) || (M && (Wl.current = P.current?.querySelector(":focus") ?? null), w(D), q(""), B(""), W(void 0), D && requestAnimationFrame(() => {
      M && P.current?.querySelector(".link-review")?.focus({ preventScroll: !0 }), P.current?.scrollIntoView({ block: M ? "start" : "nearest" });
    }));
  }
  async function Cl(D = "list", Nl) {
    if (!x.busy) {
      p(!0), x.busy = !0, q(""), B("");
      try {
        const m = await r.command({
          action: D,
          ...E ? { revision: E.revision, payload: Nl } : {}
        });
        if (o(m), D === "list")
          w(
            M ? void 0 : Ml(m).find((N) => N.id === r.target?.id) ?? Ml(m)[0]
          );
        else {
          const N = D === "save" ? Ml(m).find(
            (sl) => sl.id === (_?.id || Ml(m).at(-1)?.id)
          ) : Ml(m)[0], X = D === "import" && !!M;
          w(X ? void 0 : N), W(void 0), Y(""), V(!1), X || xl(void 0);
          const Z = Ml(m).length - Rl.length;
          B(
            D === "save" ? "Saved. Timeline names updated." : D === "delete" ? (ol ? "Place" : "Customer") + " deleted. Trips preserved." : Z + " " + (Z === 1 ? K : el) + " added. Existing records kept."
          );
        }
      } catch (m) {
        q(m.message || "Unable to load the customer directory.");
      } finally {
        x.busy = !1, p(!1);
      }
    }
  }
  jl.useEffect(() => {
    Cl();
    const D = (Nl) => {
      (x.dirty || x.busy) && (Nl.preventDefault(), Nl.returnValue = !0);
    };
    return window.addEventListener("beforeunload", D), () => window.removeEventListener("beforeunload", D);
  }, []);
  async function C(D) {
    if (D)
      try {
        if (D.size > 4e6) throw Error();
        const Nl = JSON.parse(await D.text())[el];
        if (!Array.isArray(Nl) || !Nl.length || !Nl.every(
          (m) => typeof m?.name == "string" && m.kind === "place" === ol
        ))
          throw Error();
        W(Nl), q("");
      } catch {
        q("Choose a " + K + " JSON export up to 4 MB.");
      }
  }
  function J() {
    const D = document.createElement("a");
    D.download = "Sunrise-" + el + ".json", D.href = URL.createObjectURL(
      new Blob([JSON.stringify({ [el]: Rl }, null, 2)], {
        type: "application/json"
      })
    ), D.click(), setTimeout(() => URL.revokeObjectURL(D.href), 3e3);
  }
  if (!E)
    return R ? /* @__PURE__ */ f.jsxs("p", { role: "alert", children: [
      R,
      " ",
      /* @__PURE__ */ f.jsx("button", { onClick: () => Cl(), children: "Retry" })
    ] }) : /* @__PURE__ */ f.jsx("p", { role: "status", children: "Reading trip history…" });
  if (r.section === "locations")
    return /* @__PURE__ */ f.jsx(_y, { data: E, host: r });
  const k = Rl.filter((D) => !G || D.timelineLocations.length === 0).filter((D) => Gi(O, D.name, D.contact, D.notes, ...D.timelineAliases)).sort((D, Nl) => D.name.localeCompare(Nl.name)), gl = /* @__PURE__ */ f.jsxs("div", { className: "controls", children: [
    /* @__PURE__ */ f.jsxs("label", { children: [
      "Import ",
      el,
      /* @__PURE__ */ f.jsx(
        "input",
        {
          disabled: Vl || j,
          type: "file",
          accept: ".json,application/json",
          onChange: (D) => {
            C(D.target.files?.[0]), D.target.value = "";
          }
        }
      )
    ] }),
    Ul && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      /* @__PURE__ */ f.jsxs("p", { children: [
        "Import ",
        Ul.length,
        " records? Existing names and IDs will be skipped."
      ] }),
      /* @__PURE__ */ f.jsx(
        "button",
        {
          disabled: Vl || j,
          onClick: () => Cl("import", Ul),
          children: "Confirm import"
        }
      ),
      /* @__PURE__ */ f.jsx("button", { disabled: j, onClick: () => W(void 0), children: "Cancel import" })
    ] })
  ] }), fl = _ && /* @__PURE__ */ f.jsx(
    jy,
    {
      record: _,
      change: w,
      busy: j,
      dirty: Vl,
      linking: !!M,
      cancel: () => {
        w(M ? void 0 : wl ?? Yi(ol)), M && (q(""), requestAnimationFrame(() => Wl.current?.focus()));
      },
      save: () => Cl("save", _),
      remove: () => Cl("delete", _.id)
    },
    _.id
  ), rt = /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    R && /* @__PURE__ */ f.jsx("p", { className: "feedback", role: "alert", children: R }),
    yl && /* @__PURE__ */ f.jsx("p", { className: "feedback", role: "status", children: yl })
  ] });
  return M ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    rt,
    /* @__PURE__ */ f.jsxs("div", { ref: P, children: [
      /* @__PURE__ */ f.jsx("div", { hidden: !!fl, children: /* @__PURE__ */ f.jsx(
        Cy,
        {
          suggestedId: r.target?.id,
          points: M,
          place: ol,
          records: Rl,
          busy: j,
          importer: gl,
          review: Yt,
          cancel: () => {
            W(void 0), xl(void 0), q(""), B("");
          }
        }
      ) }),
      fl && /* @__PURE__ */ f.jsx("div", { className: "link-review", tabIndex: -1, children: fl })
    ] })
  ] }) : /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    rt,
    /* @__PURE__ */ f.jsxs("div", { className: "workspace", children: [
      /* @__PURE__ */ f.jsxs("section", { className: "box directory", children: [
        /* @__PURE__ */ f.jsxs("div", { className: "row", children: [
          /* @__PURE__ */ f.jsx("h2", { children: ol ? "Known places" : "Customers" }),
          /* @__PURE__ */ f.jsx(
            "button",
            {
              disabled: j,
              className: "primary",
              onClick: () => Yt(Yi(ol)),
              children: "+ New"
            }
          )
        ] }),
        /* @__PURE__ */ f.jsxs("p", { children: [
          Rl.length,
          " ",
          Rl.length === 1 ? "record" : "records",
          " ·",
          " ",
          Rl.filter((D) => !D.timelineLocations.length).length,
          " ",
          "without GPS pins"
        ] }),
        /* @__PURE__ */ f.jsxs("label", { className: "inline", children: [
          /* @__PURE__ */ f.jsx(
            "input",
            {
              type: "checkbox",
              checked: G,
              onChange: (D) => V(D.target.checked)
            }
          ),
          "Only ",
          el,
          " without GPS pins"
        ] }),
        /* @__PURE__ */ f.jsx(
          "input",
          {
            "aria-label": "Search " + el,
            type: "search",
            placeholder: "Name, address or alias",
            value: O,
            onChange: (D) => Y(D.target.value)
          }
        ),
        /* @__PURE__ */ f.jsxs("div", { className: "list", children: [
          k.map((D) => /* @__PURE__ */ f.jsxs(
            "button",
            {
              disabled: j,
              className: "person",
              "aria-pressed": _?.id === D.id,
              onClick: () => Yt(D),
              children: [
                /* @__PURE__ */ f.jsx("i", { style: { backgroundColor: D.color } }),
                /* @__PURE__ */ f.jsxs("span", { children: [
                  /* @__PURE__ */ f.jsx("strong", { children: D.name }),
                  /* @__PURE__ */ f.jsx("small", { children: D.timelineLocations.length ? D.timelineLocations.length + " GPS · " + D.timelineAliases.length + (D.timelineAliases.length === 1 ? " alias" : " aliases") : "No GPS pin" })
                ] }),
                /* @__PURE__ */ f.jsx("b", { title: "Arrivals", children: Lt.get(D.id) || 0 })
              ]
            },
            D.id
          )),
          !k.length && /* @__PURE__ */ f.jsx("p", { children: Rl.length ? "No " + el + " match." : ol ? "Add your home, a hotel or a regular stop." : "Import your directory or create your first customer." })
        ] }),
        /* @__PURE__ */ f.jsxs("div", { className: "controls", children: [
          gl,
          !!Rl.length && /* @__PURE__ */ f.jsxs("button", { disabled: j, onClick: J, children: [
            "Export saved ",
            el
          ] })
        ] })
      ] }),
      /* @__PURE__ */ f.jsx("div", { className: "editor", ref: P, children: fl || /* @__PURE__ */ f.jsxs("p", { children: [
        "Select a ",
        K,
        " or add one to connect stops across your timeline."
      ] }) }),
      wl && /* @__PURE__ */ f.jsx(
        Ny,
        {
          host: r,
          visits: E.visits.filter((D) => D.customer === wl.id)
        },
        wl.id
      )
    ] })
  ] });
}
function Gy(r, x) {
  const E = mv.createRoot(r), o = { dirty: !1, busy: !1 };
  return E.render(
    /* @__PURE__ */ f.jsxs("div", { className: "sunrise", children: [
      /* @__PURE__ */ f.jsx("style", { children: Dy }),
      /* @__PURE__ */ f.jsx(Yy, { host: x, guard: o })
    ] })
  ), {
    destroy: () => E.unmount(),
    canLeave: () => !o.busy && hv(o.dirty)
  };
}
export {
  Gy as mount,
  By as mountTimeline
};
