var Ts = { exports: {} }, un = {};
var t0;
function fh() {
  if (t0) return un;
  t0 = 1;
  var z = /* @__PURE__ */ Symbol.for("react.transitional.element"), G = /* @__PURE__ */ Symbol.for("react.fragment");
  function H(h, L, ll) {
    var bl = null;
    if (ll !== void 0 && (bl = "" + ll), L.key !== void 0 && (bl = "" + L.key), "key" in L) {
      ll = {};
      for (var cl in L)
        cl !== "key" && (ll[cl] = L[cl]);
    } else ll = L;
    return L = ll.ref, {
      $$typeof: z,
      type: h,
      key: bl,
      ref: L !== void 0 ? L : null,
      props: ll
    };
  }
  return un.Fragment = G, un.jsx = H, un.jsxs = H, un;
}
var e0;
function sh() {
  return e0 || (e0 = 1, Ts.exports = fh()), Ts.exports;
}
var S = sh(), Es = { exports: {} }, V = {};
var u0;
function oh() {
  if (u0) return V;
  u0 = 1;
  var z = /* @__PURE__ */ Symbol.for("react.transitional.element"), G = /* @__PURE__ */ Symbol.for("react.portal"), H = /* @__PURE__ */ Symbol.for("react.fragment"), h = /* @__PURE__ */ Symbol.for("react.strict_mode"), L = /* @__PURE__ */ Symbol.for("react.profiler"), ll = /* @__PURE__ */ Symbol.for("react.consumer"), bl = /* @__PURE__ */ Symbol.for("react.context"), cl = /* @__PURE__ */ Symbol.for("react.forward_ref"), U = /* @__PURE__ */ Symbol.for("react.suspense"), tl = /* @__PURE__ */ Symbol.for("react.memo"), A = /* @__PURE__ */ Symbol.for("react.lazy"), b = /* @__PURE__ */ Symbol.for("react.activity"), N = /* @__PURE__ */ Symbol.for("react.view_transition"), w = Symbol.iterator;
  function $(o) {
    return o === null || typeof o != "object" ? null : (o = w && o[w] || o["@@iterator"], typeof o == "function" ? o : null);
  }
  var Ol = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, W = Object.assign, gl = {};
  function Yl(o, O, q) {
    this.props = o, this.context = O, this.refs = gl, this.updater = q || Ol;
  }
  Yl.prototype.isReactComponent = {}, Yl.prototype.setState = function(o, O) {
    if (typeof o != "object" && typeof o != "function" && o != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, o, O, "setState");
  }, Yl.prototype.forceUpdate = function(o) {
    this.updater.enqueueForceUpdate(this, o, "forceUpdate");
  };
  function te() {
  }
  te.prototype = Yl.prototype;
  function it(o, O, q) {
    this.props = o, this.context = O, this.refs = gl, this.updater = q || Ol;
  }
  var Pl = it.prototype = new te();
  Pl.constructor = it, W(Pl, Yl.prototype), Pl.isPureReactComponent = !0;
  var Vl = Array.isArray;
  function X() {
  }
  var k = { H: null, A: null, T: null, S: null }, Ll = Object.prototype.hasOwnProperty;
  function ct(o, O, q) {
    var Y = q.ref;
    return {
      $$typeof: z,
      type: o,
      key: O,
      ref: Y !== void 0 ? Y : null,
      props: q
    };
  }
  function tt(o, O) {
    return ct(o.type, O, o.props);
  }
  function Hl(o) {
    return typeof o == "object" && o !== null && o.$$typeof === z;
  }
  function Qt(o) {
    var O = { "=": "=0", ":": "=2" };
    return "$" + o.replace(/[=:]/g, function(q) {
      return O[q];
    });
  }
  var ee = /\/+/g;
  function Cl(o, O) {
    return typeof o == "object" && o !== null && o.key != null ? Qt("" + o.key) : O.toString(36);
  }
  function p(o) {
    switch (o.status) {
      case "fulfilled":
        return o.value;
      case "rejected":
        throw o.reason;
      default:
        switch (typeof o.status == "string" ? o.then(X, X) : (o.status = "pending", o.then(
          function(O) {
            o.status === "pending" && (o.status = "fulfilled", o.value = O);
          },
          function(O) {
            o.status === "pending" && (o.status = "rejected", o.reason = O);
          }
        )), o.status) {
          case "fulfilled":
            return o.value;
          case "rejected":
            throw o.reason;
        }
    }
    throw o;
  }
  function _(o, O, q, Y, il) {
    var fl = typeof o;
    (fl === "undefined" || fl === "boolean") && (o = null);
    var ol = !1;
    if (o === null) ol = !0;
    else
      switch (fl) {
        case "bigint":
        case "string":
        case "number":
          ol = !0;
          break;
        case "object":
          switch (o.$$typeof) {
            case z:
            case G:
              ol = !0;
              break;
            case A:
              return ol = o._init, _(
                ol(o._payload),
                O,
                q,
                Y,
                il
              );
          }
      }
    if (ol)
      return il = il(o), ol = Y === "" ? "." + Cl(o, 0) : Y, Vl(il) ? (q = "", ol != null && (q = ol.replace(ee, "$&/") + "/"), _(il, O, q, "", function(ae) {
        return ae;
      })) : il != null && (Hl(il) && (il = tt(
        il,
        q + (il.key == null || o && o.key === il.key ? "" : ("" + il.key).replace(
          ee,
          "$&/"
        ) + "/") + ol
      )), O.push(il)), 1;
    ol = 0;
    var R = Y === "" ? "." : Y + ":";
    if (Vl(o))
      for (var Z = 0; Z < o.length; Z++)
        Y = o[Z], fl = R + Cl(Y, Z), ol += _(
          Y,
          O,
          q,
          fl,
          il
        );
    else if (Z = $(o), typeof Z == "function")
      for (o = Z.call(o), Z = 0; !(Y = o.next()).done; )
        Y = Y.value, fl = R + Cl(Y, Z++), ol += _(
          Y,
          O,
          q,
          fl,
          il
        );
    else if (fl === "object") {
      if (typeof o.then == "function")
        return _(
          p(o),
          O,
          q,
          Y,
          il
        );
      throw O = String(o), Error(
        "Objects are not valid as a React child (found: " + (O === "[object Object]" ? "object with keys {" + Object.keys(o).join(", ") + "}" : O) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ol;
  }
  function C(o, O, q) {
    if (o == null) return o;
    var Y = [], il = 0;
    return _(o, Y, "", "", function(fl) {
      return O.call(q, fl, il++);
    }), Y;
  }
  function Q(o) {
    if (o._status === -1) {
      var O = o._result, q = O();
      q.then(
        function(Y) {
          (o._status === 0 || o._status === -1) && (o._status = 1, o._result = Y, q.status === void 0 && (q.status = "fulfilled", q.value = Y));
        },
        function(Y) {
          (o._status === 0 || o._status === -1) && (o._status = 2, o._result = Y, q.status === void 0 && (q.status = "rejected", q.reason = Y));
        }
      ), o._status === -1 && (o._status = 0, o._result = q);
    }
    if (o._status === 1) return o._result.default;
    throw o._result;
  }
  var el = typeof reportError == "function" ? reportError : function(o) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var O = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof o == "object" && o !== null && typeof o.message == "string" ? String(o.message) : String(o),
        error: o
      });
      if (!window.dispatchEvent(O)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", o);
      return;
    }
    console.error(o);
  };
  function Bl(o) {
    var O = k.T, q = {};
    q.types = O !== null ? O.types : null, k.T = q;
    try {
      var Y = o(), il = k.S;
      il !== null && il(q, Y), typeof Y == "object" && Y !== null && typeof Y.then == "function" && Y.then(X, el);
    } catch (fl) {
      el(fl);
    } finally {
      O !== null && q.types !== null && (O.types = q.types), k.T = O;
    }
  }
  function jt(o) {
    var O = k.T;
    if (O !== null) {
      var q = O.types;
      q === null ? O.types = [o] : q.indexOf(o) === -1 && q.push(o);
    } else Bl(jt.bind(null, o));
  }
  var ue = {
    map: C,
    forEach: function(o, O, q) {
      C(
        o,
        function() {
          O.apply(this, arguments);
        },
        q
      );
    },
    count: function(o) {
      var O = 0;
      return C(o, function() {
        O++;
      }), O;
    },
    toArray: function(o) {
      return C(o, function(O) {
        return O;
      }) || [];
    },
    only: function(o) {
      if (!Hl(o))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return o;
    }
  };
  return V.Activity = b, V.Children = ue, V.Component = Yl, V.Fragment = H, V.Profiler = L, V.PureComponent = it, V.StrictMode = h, V.Suspense = U, V.ViewTransition = N, V.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = k, V.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(o) {
      return k.H.useMemoCache(o);
    }
  }, V.addTransitionType = jt, V.cache = function(o) {
    return function() {
      return o.apply(null, arguments);
    };
  }, V.cacheSignal = function() {
    return null;
  }, V.cloneElement = function(o, O, q) {
    if (o == null)
      throw Error(
        "The argument must be a React element, but you passed " + o + "."
      );
    var Y = W({}, o.props), il = o.key;
    if (O != null)
      for (fl in O.key !== void 0 && (il = "" + O.key), O)
        !Ll.call(O, fl) || fl === "key" || fl === "__self" || fl === "__source" || fl === "ref" && O.ref === void 0 || (Y[fl] = O[fl]);
    var fl = arguments.length - 2;
    if (fl === 1) Y.children = q;
    else if (1 < fl) {
      for (var ol = Array(fl), R = 0; R < fl; R++)
        ol[R] = arguments[R + 2];
      Y.children = ol;
    }
    return ct(o.type, il, Y);
  }, V.createContext = function(o) {
    return o = {
      $$typeof: bl,
      _currentValue: o,
      _currentValue2: o,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, o.Provider = o, o.Consumer = {
      $$typeof: ll,
      _context: o
    }, o;
  }, V.createElement = function(o, O, q) {
    var Y, il = {}, fl = null;
    if (O != null)
      for (Y in O.key !== void 0 && (fl = "" + O.key), O)
        Ll.call(O, Y) && Y !== "key" && Y !== "__self" && Y !== "__source" && (il[Y] = O[Y]);
    var ol = arguments.length - 2;
    if (ol === 1) il.children = q;
    else if (1 < ol) {
      for (var R = Array(ol), Z = 0; Z < ol; Z++)
        R[Z] = arguments[Z + 2];
      il.children = R;
    }
    if (o && o.defaultProps)
      for (Y in ol = o.defaultProps, ol)
        il[Y] === void 0 && (il[Y] = ol[Y]);
    return ct(o, fl, il);
  }, V.createRef = function() {
    return { current: null };
  }, V.forwardRef = function(o) {
    return { $$typeof: cl, render: o };
  }, V.isValidElement = Hl, V.lazy = function(o) {
    return {
      $$typeof: A,
      _payload: { _status: -1, _result: o },
      _init: Q
    };
  }, V.memo = function(o, O) {
    return {
      $$typeof: tl,
      type: o,
      compare: O === void 0 ? null : O
    };
  }, V.startTransition = Bl, V.unstable_useCacheRefresh = function() {
    return k.H.useCacheRefresh();
  }, V.use = function(o) {
    return k.H.use(o);
  }, V.useActionState = function(o, O, q) {
    return k.H.useActionState(o, O, q);
  }, V.useCallback = function(o, O) {
    return k.H.useCallback(o, O);
  }, V.useContext = function(o) {
    return k.H.useContext(o);
  }, V.useDebugValue = function() {
  }, V.useDeferredValue = function(o, O) {
    return k.H.useDeferredValue(o, O);
  }, V.useEffect = function(o, O) {
    return k.H.useEffect(o, O);
  }, V.useEffectEvent = function(o) {
    return k.H.useEffectEvent(o);
  }, V.useId = function() {
    return k.H.useId();
  }, V.useImperativeHandle = function(o, O, q) {
    return k.H.useImperativeHandle(o, O, q);
  }, V.useInsertionEffect = function(o, O) {
    return k.H.useInsertionEffect(o, O);
  }, V.useLayoutEffect = function(o, O) {
    return k.H.useLayoutEffect(o, O);
  }, V.useMemo = function(o, O) {
    return k.H.useMemo(o, O);
  }, V.useOptimistic = function(o, O) {
    return k.H.useOptimistic(o, O);
  }, V.useReducer = function(o, O, q) {
    return k.H.useReducer(o, O, q);
  }, V.useRef = function(o) {
    return k.H.useRef(o);
  }, V.useState = function(o) {
    return k.H.useState(o);
  }, V.useSyncExternalStore = function(o, O, q) {
    return k.H.useSyncExternalStore(
      o,
      O,
      q
    );
  }, V.useTransition = function() {
    return k.H.useTransition();
  }, V.version = "19.3.1", V;
}
var a0;
function Ds() {
  return a0 || (a0 = 1, Es.exports = oh()), Es.exports;
}
var Ml = Ds(), zs = { exports: {} }, an = {}, _s = { exports: {} }, Os = {};
var n0;
function rh() {
  return n0 || (n0 = 1, (function(z) {
    function G(p, _) {
      var C = p.length;
      p.push(_);
      l: for (; 0 < C; ) {
        var Q = C - 1 >>> 1, el = p[Q];
        if (0 < L(el, _))
          p[Q] = _, p[C] = el, C = Q;
        else break l;
      }
    }
    function H(p) {
      return p.length === 0 ? null : p[0];
    }
    function h(p) {
      if (p.length === 0) return null;
      var _ = p[0], C = p.pop();
      if (C !== _) {
        p[0] = C;
        l: for (var Q = 0, el = p.length, Bl = el >>> 1; Q < Bl; ) {
          var jt = 2 * (Q + 1) - 1, ue = p[jt], o = jt + 1, O = p[o];
          if (0 > L(ue, C))
            o < el && 0 > L(O, ue) ? (p[Q] = O, p[o] = C, Q = o) : (p[Q] = ue, p[jt] = C, Q = jt);
          else if (o < el && 0 > L(O, C))
            p[Q] = O, p[o] = C, Q = o;
          else break l;
        }
      }
      return _;
    }
    function L(p, _) {
      var C = p.sortIndex - _.sortIndex;
      return C !== 0 ? C : p.id - _.id;
    }
    if (z.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var ll = performance;
      z.unstable_now = function() {
        return ll.now();
      };
    } else {
      var bl = Date, cl = bl.now();
      z.unstable_now = function() {
        return bl.now() - cl;
      };
    }
    var U = [], tl = [], A = 1, b = null, N = 3, w = !1, $ = !1, Ol = !1, W = !1, gl = typeof setTimeout == "function" ? setTimeout : null, Yl = typeof clearTimeout == "function" ? clearTimeout : null, te = typeof setImmediate < "u" ? setImmediate : null;
    function it(p) {
      for (var _ = H(tl); _ !== null; ) {
        if (_.callback === null) h(tl);
        else if (_.startTime <= p)
          h(tl), _.sortIndex = _.expirationTime, G(U, _);
        else break;
        _ = H(tl);
      }
    }
    function Pl(p) {
      if (Ol = !1, it(p), !$)
        if (H(U) !== null)
          $ = !0, Vl || (Vl = !0, Hl());
        else {
          var _ = H(tl);
          _ !== null && Cl(Pl, _.startTime - p);
        }
    }
    var Vl = !1, X = -1, k = 5, Ll = -1;
    function ct() {
      return W ? !0 : !(z.unstable_now() - Ll < k);
    }
    function tt() {
      if (W = !1, Vl) {
        var p = z.unstable_now();
        Ll = p;
        var _ = !0;
        try {
          l: {
            $ = !1, Ol && (Ol = !1, Yl(X), X = -1), w = !0;
            var C = N;
            try {
              t: {
                for (it(p), b = H(U); b !== null && !(b.expirationTime > p && ct()); ) {
                  var Q = b.callback;
                  if (typeof Q == "function") {
                    b.callback = null, N = b.priorityLevel;
                    var el = Q(
                      b.expirationTime <= p
                    );
                    if (p = z.unstable_now(), typeof el == "function") {
                      b.callback = el, it(p), _ = !0;
                      break t;
                    }
                    b === H(U) && h(U), it(p);
                  } else h(U);
                  b = H(U);
                }
                if (b !== null) _ = !0;
                else {
                  var Bl = H(tl);
                  Bl !== null && Cl(
                    Pl,
                    Bl.startTime - p
                  ), _ = !1;
                }
              }
              break l;
            } finally {
              b = null, N = C, w = !1;
            }
            _ = void 0;
          }
        } finally {
          _ ? Hl() : Vl = !1;
        }
      }
    }
    var Hl;
    if (typeof te == "function")
      Hl = function() {
        te(tt);
      };
    else if (typeof MessageChannel < "u") {
      var Qt = new MessageChannel(), ee = Qt.port2;
      Qt.port1.onmessage = tt, Hl = function() {
        ee.postMessage(null);
      };
    } else
      Hl = function() {
        gl(tt, 0);
      };
    function Cl(p, _) {
      X = gl(function() {
        p(z.unstable_now());
      }, _);
    }
    z.unstable_IdlePriority = 5, z.unstable_ImmediatePriority = 1, z.unstable_LowPriority = 4, z.unstable_NormalPriority = 3, z.unstable_Profiling = null, z.unstable_UserBlockingPriority = 2, z.unstable_cancelCallback = function(p) {
      p.callback = null;
    }, z.unstable_forceFrameRate = function(p) {
      0 > p || 125 < p ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : k = 0 < p ? Math.floor(1e3 / p) : 5;
    }, z.unstable_getCurrentPriorityLevel = function() {
      return N;
    }, z.unstable_next = function(p) {
      switch (N) {
        case 1:
        case 2:
        case 3:
          var _ = 3;
          break;
        default:
          _ = N;
      }
      var C = N;
      N = _;
      try {
        return p();
      } finally {
        N = C;
      }
    }, z.unstable_requestPaint = function() {
      W = !0;
    }, z.unstable_runWithPriority = function(p, _) {
      switch (p) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          p = 3;
      }
      var C = N;
      N = p;
      try {
        return _();
      } finally {
        N = C;
      }
    }, z.unstable_scheduleCallback = function(p, _, C) {
      var Q = z.unstable_now();
      switch (typeof C == "object" && C !== null ? (C = C.delay, C = typeof C == "number" && 0 < C ? Q + C : Q) : C = Q, p) {
        case 1:
          var el = -1;
          break;
        case 2:
          el = 250;
          break;
        case 5:
          el = 1073741823;
          break;
        case 4:
          el = 1e4;
          break;
        default:
          el = 5e3;
      }
      return el = C + el, p = {
        id: A++,
        callback: _,
        priorityLevel: p,
        startTime: C,
        expirationTime: el,
        sortIndex: -1
      }, C > Q ? (p.sortIndex = C, G(tl, p), H(U) === null && p === H(tl) && (Ol ? (Yl(X), X = -1) : Ol = !0, Cl(Pl, C - Q))) : (p.sortIndex = el, G(U, p), $ || w || ($ = !0, Vl || (Vl = !0, Hl()))), p;
    }, z.unstable_shouldYield = ct, z.unstable_wrapCallback = function(p) {
      var _ = N;
      return function() {
        var C = N;
        N = _;
        try {
          return p.apply(this, arguments);
        } finally {
          N = C;
        }
      };
    };
  })(Os)), Os;
}
var i0;
function dh() {
  return i0 || (i0 = 1, _s.exports = rh()), _s.exports;
}
var Ns = { exports: {} }, Il = {};
var c0;
function mh() {
  if (c0) return Il;
  c0 = 1;
  var z = Ds();
  function G(A) {
    var b = "https://react.dev/errors/" + A;
    if (1 < arguments.length) {
      b += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var N = 2; N < arguments.length; N++)
        b += "&args[]=" + encodeURIComponent(arguments[N]);
    }
    return "Minified React error #" + A + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function H() {
  }
  var h = {
    d: {
      f: H,
      r: function() {
        throw Error(G(522));
      },
      D: H,
      C: H,
      L: H,
      m: H,
      X: H,
      S: H,
      M: H
    },
    p: 0,
    findDOMNode: null
  }, L = /* @__PURE__ */ Symbol.for("react.portal"), ll = /* @__PURE__ */ Symbol.for("react.recoverable"), bl = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function cl(A, b, N) {
    var w = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: L,
      key: w == null ? null : w === bl ? bl : "" + w,
      children: A,
      containerInfo: b,
      implementation: N
    };
  }
  var U = z.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function tl(A, b) {
    if (A === "font") return "";
    if (typeof b == "string")
      return b === "use-credentials" ? b : "";
  }
  return Il.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = h, Il.browser = function(A) {
    return { $$typeof: ll, _reason: A };
  }, Il.createPortal = function(A, b) {
    var N = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!b || b.nodeType !== 1 && b.nodeType !== 9 && b.nodeType !== 11)
      throw Error(G(299));
    return cl(A, b, null, N);
  }, Il.flushSync = function(A) {
    var b = U.T, N = h.p;
    try {
      if (U.T = null, h.p = 2, A) return A();
    } finally {
      U.T = b, h.p = N, h.d.f();
    }
  }, Il.preconnect = function(A, b) {
    typeof A == "string" && (b ? (b = b.crossOrigin, b = typeof b == "string" ? b === "use-credentials" ? b : "" : void 0) : b = null, h.d.C(A, b));
  }, Il.prefetchDNS = function(A) {
    typeof A == "string" && h.d.D(A);
  }, Il.preinit = function(A, b) {
    if (typeof A == "string" && b && typeof b.as == "string") {
      var N = b.as, w = tl(N, b.crossOrigin), $ = typeof b.integrity == "string" ? b.integrity : void 0, Ol = typeof b.fetchPriority == "string" ? b.fetchPriority : void 0;
      N === "style" ? h.d.S(
        A,
        typeof b.precedence == "string" ? b.precedence : void 0,
        {
          crossOrigin: w,
          integrity: $,
          fetchPriority: Ol
        }
      ) : N === "script" && h.d.X(A, {
        crossOrigin: w,
        integrity: $,
        fetchPriority: Ol,
        nonce: typeof b.nonce == "string" ? b.nonce : void 0
      });
    }
  }, Il.preinitModule = function(A, b) {
    if (typeof A == "string")
      if (typeof b == "object" && b !== null) {
        if (b.as == null || b.as === "script") {
          var N = tl(
            b.as,
            b.crossOrigin
          );
          h.d.M(A, {
            crossOrigin: N,
            integrity: typeof b.integrity == "string" ? b.integrity : void 0,
            nonce: typeof b.nonce == "string" ? b.nonce : void 0,
            fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0
          });
        }
      } else b == null && h.d.M(A);
  }, Il.preload = function(A, b) {
    if (typeof A == "string" && typeof b == "object" && b !== null && typeof b.as == "string") {
      var N = b.as, w = tl(N, b.crossOrigin);
      h.d.L(A, N, {
        crossOrigin: w,
        integrity: typeof b.integrity == "string" ? b.integrity : void 0,
        nonce: typeof b.nonce == "string" ? b.nonce : void 0,
        type: typeof b.type == "string" ? b.type : void 0,
        fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0,
        referrerPolicy: typeof b.referrerPolicy == "string" ? b.referrerPolicy : void 0,
        imageSrcSet: typeof b.imageSrcSet == "string" ? b.imageSrcSet : void 0,
        imageSizes: typeof b.imageSizes == "string" ? b.imageSizes : void 0,
        media: typeof b.media == "string" ? b.media : void 0
      });
    }
  }, Il.preloadModule = function(A, b) {
    if (typeof A == "string")
      if (b) {
        var N = tl(b.as, b.crossOrigin);
        h.d.m(A, {
          as: typeof b.as == "string" && b.as !== "script" ? b.as : void 0,
          crossOrigin: N,
          integrity: typeof b.integrity == "string" ? b.integrity : void 0,
          nonce: typeof b.nonce == "string" ? b.nonce : void 0,
          fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0
        });
      } else h.d.m(A);
  }, Il.requestFormReset = function(A) {
    h.d.r(A);
  }, Il.unstable_batchedUpdates = function(A, b) {
    return A(b);
  }, Il.useFormState = function(A, b, N) {
    return U.H.useFormState(A, b, N);
  }, Il.useFormStatus = function() {
    return U.H.useHostTransitionStatus();
  }, Il.version = "19.3.1", Il;
}
var f0;
function vh() {
  if (f0) return Ns.exports;
  f0 = 1;
  function z() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(z);
      } catch (G) {
        console.error(G);
      }
  }
  return z(), Ns.exports = mh(), Ns.exports;
}
var s0;
function yh() {
  if (s0) return an;
  s0 = 1;
  var z = dh(), G = Ds(), H = vh();
  function h(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        t += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function L(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function ll(l) {
    for (var t = l, e = t; e && !e.alternate; )
      t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function bl(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function cl(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function U(l) {
    if (ll(l) !== l)
      throw Error(h(188));
  }
  function tl(l) {
    var t = l.alternate;
    if (!t) {
      if (t = ll(l), t === null) throw Error(h(188));
      return t !== l ? null : l;
    }
    for (var e = l, u = t; ; ) {
      var a = e.return;
      if (a === null) break;
      var n = a.alternate;
      if (n === null) {
        if (u = a.return, u !== null) {
          e = u;
          continue;
        }
        break;
      }
      if (a.child === n.child) {
        for (n = a.child; n; ) {
          if (n === e) return U(a), l;
          if (n === u) return U(a), t;
          n = n.sibling;
        }
        throw Error(h(188));
      }
      if (e.return !== u.return) e = a, u = n;
      else {
        for (var i = !1, c = a.child; c; ) {
          if (c === e) {
            i = !0, e = a, u = n;
            break;
          }
          if (c === u) {
            i = !0, u = a, e = n;
            break;
          }
          c = c.sibling;
        }
        if (!i) {
          for (c = n.child; c; ) {
            if (c === e) {
              i = !0, e = n, u = a;
              break;
            }
            if (c === u) {
              i = !0, u = n, e = a;
              break;
            }
            c = c.sibling;
          }
          if (!i) throw Error(h(189));
        }
      }
      if (e.alternate !== u) throw Error(h(190));
    }
    if (e.tag !== 3) throw Error(h(188));
    return e.stateNode.current === e ? l : t;
  }
  function A(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = A(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  function b(l, t, e, u, a, n) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && e(l, u, a, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && b(
        l.child,
        t,
        e,
        u,
        a,
        n
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function N(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function w(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function $(l) {
    var t = [null, null], e = N(l);
    return e === null || Ol(
      t,
      l,
      e.child,
      { foundSelf: !1 }
    ), t;
  }
  function Ol(l, t, e, u) {
    for (; e !== null; ) {
      if (e === t) u.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (u.foundSelf) return l[1] = e, !0;
        l[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && Ol(
        l,
        t,
        e.child,
        u
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function W(l) {
    switch (l.tag) {
      case 5:
      case 27:
      case 6:
        return l.stateNode;
      case 3:
        return l.stateNode.containerInfo;
      default:
        throw Error(h(559));
    }
  }
  var gl = null, Yl = null;
  function te(l, t, e) {
    return l === e ? !0 : l === t ? (gl = l, !0) : !1;
  }
  function it(l, t, e) {
    return l === e ? (Yl = l, !1) : l === t ? (Yl !== null && (gl = l), !0) : !1;
  }
  function Pl(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function Vl(l, t, e) {
    for (var u = 0, a = l; a; a = e(a)) u++;
    a = 0;
    for (var n = t; n; n = e(n)) a++;
    for (; 0 < u - a; ) l = e(l), u--;
    for (; 0 < a - u; ) t = e(t), a--;
    for (; u--; ) {
      if (l === t || t !== null && l === t.alternate)
        return l;
      l = e(l), t = e(t);
    }
    return null;
  }
  var X = Object.assign, k = /* @__PURE__ */ Symbol.for("react.element"), Ll = /* @__PURE__ */ Symbol.for("react.transitional.element"), ct = /* @__PURE__ */ Symbol.for("react.portal"), tt = /* @__PURE__ */ Symbol.for("react.fragment"), Hl = /* @__PURE__ */ Symbol.for("react.strict_mode"), Qt = /* @__PURE__ */ Symbol.for("react.profiler"), ee = /* @__PURE__ */ Symbol.for("react.consumer"), Cl = /* @__PURE__ */ Symbol.for("react.context"), p = /* @__PURE__ */ Symbol.for("react.forward_ref"), _ = /* @__PURE__ */ Symbol.for("react.suspense"), C = /* @__PURE__ */ Symbol.for("react.suspense_list"), Q = /* @__PURE__ */ Symbol.for("react.memo"), el = /* @__PURE__ */ Symbol.for("react.lazy"), Bl = /* @__PURE__ */ Symbol.for("react.activity"), jt = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), ue = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), o = /* @__PURE__ */ Symbol.for("react.view_transition"), O = /* @__PURE__ */ Symbol.for("react.recoverable"), q = Symbol.iterator;
  function Y(l) {
    return l === null || typeof l != "object" ? null : (l = q && l[q] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var il = /* @__PURE__ */ Symbol.for("react.client.reference");
  function fl(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === il ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case tt:
        return "Fragment";
      case Qt:
        return "Profiler";
      case Hl:
        return "StrictMode";
      case _:
        return "Suspense";
      case C:
        return "SuspenseList";
      case Bl:
        return "Activity";
      case o:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case ct:
          return "Portal";
        case Cl:
          return l.displayName || "Context";
        case ee:
          return (l._context.displayName || "Context") + ".Consumer";
        case p:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case Q:
          return t = l.displayName || null, t !== null ? t : fl(l.type) || "Memo";
        case el:
          t = l._payload, l = l._init;
          try {
            return fl(l(t));
          } catch {
          }
      }
    return null;
  }
  var ol = Array.isArray, R = G.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Z = H.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ae = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Bi = [], Su = -1;
  function Zt(l) {
    return { current: l };
  }
  function Kl(l) {
    0 > Su || (l.current = Bi[Su], Bi[Su] = null, Su--);
  }
  function Tl(l, t) {
    Su++, Bi[Su] = l.current, l.current = t;
  }
  var Vt = Zt(null), sa = Zt(null), Te = Zt(null), nn = Zt(null);
  function cn(l, t) {
    switch (Tl(Te, t), Tl(sa, l), Tl(Vt, null), t.nodeType) {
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
    Kl(Vt), Tl(Vt, l);
  }
  function bu() {
    Kl(Vt), Kl(sa), Kl(Te);
  }
  function Gi(l) {
    var t = l.memoizedState;
    t !== null && (ia._currentValue = t.memoizedState, Tl(nn, l)), t = Vt.current;
    var e = rm(t, l.type);
    t !== e && (Tl(sa, l), Tl(Vt, e));
  }
  function fn(l) {
    sa.current === l && (Kl(Vt), Kl(sa)), nn.current === l && (Kl(nn), ia._currentValue = ae);
  }
  var Xi, Cs;
  function Ee(l) {
    if (Xi === void 0)
      try {
        throw Error();
      } catch (e) {
        var t = e.stack.trim().match(/\n( *(at )?)/);
        Xi = t && t[1] || "", Cs = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Xi + l + Cs;
  }
  var Qi = !1;
  function Zi(l, t) {
    if (!l || Qi) return "";
    Qi = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var u = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var E = function() {
                throw Error();
              };
              if (Object.defineProperty(E.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(E, []);
                } catch (D) {
                  var r = D;
                }
                Reflect.construct(l, [], E);
              } else {
                try {
                  E.call();
                } catch (D) {
                  r = D;
                }
                E = !1;
                try {
                  var y = Object.getOwnPropertyDescriptor(
                    l.prototype,
                    "props"
                  );
                  Object.defineProperty(l.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), E = !0, new l();
                } finally {
                  E && (y !== void 0 ? Object.defineProperty(l.prototype, "props", y) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (D) {
                r = D;
              }
              (E = l()) && typeof E.catch == "function" && E.catch(function() {
              });
            }
          } catch (D) {
            if (D && r && typeof D.stack == "string")
              return [D.stack, r.stack];
          }
          return [null, null];
        }
      };
      u.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var a = Object.getOwnPropertyDescriptor(
        u.DetermineComponentFrameRoot,
        "name"
      );
      a && a.configurable && Object.defineProperty(
        u.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = u.DetermineComponentFrameRoot(), i = n[0], c = n[1];
      if (i && c) {
        var f = i.split(`
`), m = c.split(`
`);
        for (a = u = 0; u < f.length && !f[u].includes("DetermineComponentFrameRoot"); )
          u++;
        for (; a < m.length && !m[a].includes(
          "DetermineComponentFrameRoot"
        ); )
          a++;
        if (u === f.length || a === m.length)
          for (u = f.length - 1, a = m.length - 1; 1 <= u && 0 <= a && f[u] !== m[a]; )
            a--;
        for (; 1 <= u && 0 <= a; u--, a--)
          if (f[u] !== m[a]) {
            if (u !== 1 || a !== 1)
              do
                if (u--, a--, 0 > a || f[u] !== m[a]) {
                  var g = `
` + f[u].replace(" at new ", " at ");
                  return l.displayName && g.includes("<anonymous>") && (g = g.replace("<anonymous>", l.displayName)), g;
                }
              while (1 <= u && 0 <= a);
            break;
          }
      }
    } finally {
      Qi = !1, Error.prepareStackTrace = e;
    }
    return (e = l ? l.displayName || l.name : "") ? Ee(e) : "";
  }
  function d0(l, t) {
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
  function Us(l) {
    try {
      var t = "", e = null;
      do
        t += d0(l, e), e = l, l = l.return;
      while (l);
      return t;
    } catch (u) {
      return `
Error generating stack: ` + u.message + `
` + u.stack;
    }
  }
  var Vi = Object.prototype.hasOwnProperty, Li = z.unstable_scheduleCallback, Ki = z.unstable_cancelCallback, m0 = z.unstable_shouldYield, v0 = z.unstable_requestPaint, vt = z.unstable_now, y0 = z.unstable_getCurrentPriorityLevel, xs = z.unstable_ImmediatePriority, Rs = z.unstable_UserBlockingPriority, sn = z.unstable_NormalPriority, h0 = z.unstable_LowPriority, js = z.unstable_IdlePriority, g0 = z.log, S0 = z.unstable_setDisableYieldValue, oa = null, yt = null;
  function ze(l) {
    if (typeof g0 == "function" && S0(l), yt && typeof yt.setStrictMode == "function")
      try {
        yt.setStrictMode(oa, l);
      } catch {
      }
  }
  var ht = Math.clz32 ? Math.clz32 : E0, b0 = Math.log, T0 = Math.LN2;
  function E0(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (b0(l) / T0 | 0) | 0;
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
    var u = l.pendingLanes;
    if (u === 0) return 0;
    var a = 0, n = l.suspendedLanes, i = l.pingedLanes;
    l = l.warmLanes;
    var c = u & 134217727;
    return c !== 0 ? (u = c & ~n, u !== 0 ? a = We(u) : (i &= c, i !== 0 ? a = We(i) : e || (e = c & ~l, e !== 0 && (a = We(e))))) : (c = u & ~n, c !== 0 ? a = We(c) : i !== 0 ? a = We(i) : e || (e = u & ~l, e !== 0 && (a = We(e)))), a === 0 ? 0 : t !== 0 && t !== a && (t & n) === 0 && (n = a & -a, e = t & -t, n >= e || n === 32 && (e & 4194048) !== 0) ? t : a;
  }
  function ra(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function Hs(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var e = l.entangledLanes;
    if (e !== 0)
      for (l = l.entanglements, e &= t; 0 < e; ) {
        var u = 31 - ht(e), a = 1 << u;
        t |= l[u], e &= ~a;
      }
    return t;
  }
  function z0(l, t) {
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
    var l = dn;
    return dn <<= 1, (dn & 62914560) === 0 && (dn = 4194304), l;
  }
  function Ji(l) {
    for (var t = [], e = 0; 31 > e; e++) t.push(l);
    return t;
  }
  function da(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function _0(l, t, e, u, a, n) {
    var i = l.pendingLanes;
    l.pendingLanes = e, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= e, l.entangledLanes &= e, l.errorRecoveryDisabledLanes &= e, l.shellSuspendCounter = 0;
    var c = l.entanglements, f = l.expirationTimes, m = l.hiddenUpdates;
    for (e = i & ~e; 0 < e; ) {
      var g = 31 - ht(e), E = 1 << g;
      c[g] = 0, f[g] = -1;
      var r = m[g];
      if (r !== null)
        for (m[g] = null, g = 0; g < r.length; g++) {
          var y = r[g];
          y !== null && (y.lane &= -536870913);
        }
      e &= ~E;
    }
    u !== 0 && Ys(l, u, 0), n !== 0 && a === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(i & ~t));
  }
  function Ys(l, t, e) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var u = 31 - ht(t);
    l.entangledLanes |= t, l.entanglements[u] = l.entanglements[u] | 1073741824 | e & 261930;
  }
  function Bs(l, t) {
    var e = l.entangledLanes |= t;
    for (l = l.entanglements; e; ) {
      var u = 31 - ht(e), a = 1 << u;
      a & t | l[u] & t && (l[u] |= t), e &= ~a;
    }
  }
  function Gs(l, t) {
    var e = t & -t;
    return e = (e & 42) !== 0 ? 1 : wi(e), (e & (l.suspendedLanes | t)) !== 0 ? 0 : e;
  }
  function wi(l) {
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
    var l = Z.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : Fm(l.type));
  }
  function Qs(l, t) {
    var e = Z.p;
    try {
      return Z.p = l, t();
    } finally {
      Z.p = e;
    }
  }
  var ne = Math.random().toString(36).slice(2), Jl = "__reactFiber$" + ne, ft = "__reactProps$" + ne, Tu = "__reactContainer$" + ne, Zs = "__reactEvents$" + ne, O0 = "__reactListeners$" + ne, N0 = "__reactHandles$" + ne, Vs = "__reactResources$" + ne, ma = "__reactMarker$" + ne, vn = "__reactLoad$" + ne;
  function yn(l) {
    delete l[Jl], delete l[ft], delete l[O0], delete l[N0];
  }
  function $e(l) {
    var t;
    if (t = l[Jl]) return t;
    for (var e = l.parentNode; e; ) {
      if (t = e[Tu] || e[Jl]) {
        if (e = t.alternate, t.child !== null || e !== null && e.child !== null)
          for (l = pm(l); l !== null; ) {
            if (e = l[Jl]) return e;
            l = pm(l);
          }
        return t;
      }
      l = e, e = l.parentNode;
    }
    return null;
  }
  function Eu(l) {
    if (l = l[Jl] || l[Tu]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function va(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(h(33));
  }
  function zu(l) {
    var t = l[Vs];
    return t || (t = l[Vs] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Gl(l) {
    l[ma] = !0;
  }
  function Ls(l) {
    l[vn] = void 0;
  }
  var Ks = /* @__PURE__ */ new Set(), Js = {};
  function ke(l, t) {
    _u(l, t), _u(l + "Capture", t);
  }
  function _u(l, t) {
    for (Js[l] = t, l = 0; l < t.length; l++)
      Ks.add(t[l]);
  }
  var A0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), ws = {}, Fs = {};
  function D0(l) {
    return Vi.call(Fs, l) ? !0 : Vi.call(ws, l) ? !1 : A0.test(l) ? Fs[l] = !0 : (ws[l] = !0, !1);
  }
  var sl = !1;
  function Ws() {
    var l = sl;
    return sl = !1, l;
  }
  function hn(l, t, e) {
    if (D0(t))
      if (e === null) l.removeAttribute(t);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(t);
            return;
          case "boolean":
            var u = t.toLowerCase().slice(0, 5);
            if (u !== "data-" && u !== "aria-") {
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
  function ie(l, t, e, u) {
    if (u === null) l.removeAttribute(e);
    else {
      switch (typeof u) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(e);
          return;
      }
      l.setAttributeNS(t, e, u);
    }
  }
  function gt(l) {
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
  function $s(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function p0(l, t, e) {
    var u = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      t
    );
    if (!l.hasOwnProperty(t) && typeof u < "u" && typeof u.get == "function" && typeof u.set == "function") {
      var a = u.get, n = u.set;
      return Object.defineProperty(l, t, {
        configurable: !0,
        get: function() {
          return a.call(this);
        },
        set: function(i) {
          e = "" + i, n.call(this, i);
        }
      }), Object.defineProperty(l, t, {
        enumerable: u.enumerable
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
      var t = $s(l) ? "checked" : "value";
      l._valueTracker = p0(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function ks(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var e = t.getValue(), u = "";
    return l && (u = $s(l) ? l.checked ? "true" : "false" : l.value), l = u, l !== e ? (t.setValue(l), !0) : !1;
  }
  var M0 = /[\n"\\]/g;
  function Nt(l) {
    return l.replace(
      M0,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function $i(l, t, e, u, a, n, i, c) {
    l.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.type = i : l.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + gt(t)) : l.value !== "" + gt(t) && (l.value = "" + gt(t)) : i !== "submit" && i !== "reset" || l.removeAttribute("value"), t != null ? i === "number" && l.value == t ? ki(l, gt(l.value)) : ki(l, gt(t)) : e != null ? ki(l, gt(e)) : u != null && l.removeAttribute("value"), a == null && n != null && (l.defaultChecked = !!n), a != null && (l.checked = a && typeof a != "function" && typeof a != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.name = "" + gt(c) : l.removeAttribute("name");
  }
  function Is(l, t, e, u, a, n, i, c) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        Wi(l);
        return;
      }
      e = e != null ? "" + gt(e) : "", t = t != null ? "" + gt(t) : e, c || t === l.value || (l.value = t), l.defaultValue = t;
    }
    u = u ?? a, u = typeof u != "function" && typeof u != "symbol" && !!u, l.checked = c ? l.checked : !!u, l.defaultChecked = !!u, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (l.name = i), Wi(l);
  }
  function ki(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function Ou(l, t, e, u) {
    if (l = l.options, t) {
      t = {};
      for (var a = 0; a < e.length; a++)
        t["$" + e[a]] = !0;
      for (e = 0; e < l.length; e++)
        a = t.hasOwnProperty("$" + l[e].value), l[e].selected !== a && (l[e].selected = a), a && u && (l[e].defaultSelected = !0);
    } else {
      for (e = "" + gt(e), t = null, a = 0; a < l.length; a++) {
        if (l[a].value === e) {
          l[a].selected = !0, u && (l[a].defaultSelected = !0);
          return;
        }
        t !== null || l[a].disabled || (t = l[a]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Ps(l, t, e) {
    if (t != null && (t = "" + gt(t), t !== l.value && (l.value = t), e == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = e != null ? "" + gt(e) : "";
  }
  function lo(l, t, e, u) {
    if (t == null) {
      if (u != null) {
        if (e != null) throw Error(h(92));
        if (ol(u)) {
          if (1 < u.length) throw Error(h(93));
          u = u[0];
        }
        e = u;
      }
      e == null && (e = ""), t = e;
    }
    e = gt(t), l.defaultValue = e, u = l.textContent, u === e && u !== "" && u !== null && (l.value = u), Wi(l);
  }
  function Nu(l, t) {
    if (t) {
      var e = l.firstChild;
      if (e && e === l.lastChild && e.nodeType === 3) {
        e.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var C0 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function to(l, t, e) {
    var u = t.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? u ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : u ? l.setProperty(t, e) : typeof e != "number" || e === 0 || C0.has(t) ? t === "float" ? l.cssFloat = e : l[t] = ("" + e).trim() : l[t] = e + "px";
  }
  function eo(l, t, e) {
    if (t != null && typeof t != "object")
      throw Error(h(62));
    if (l = l.style, e != null) {
      for (var u in e)
        !e.hasOwnProperty(u) || t != null && t.hasOwnProperty(u) || (u.indexOf("--") === 0 ? l.setProperty(u, "") : u === "float" ? l.cssFloat = "" : l[u] = "", sl = !0);
      for (var a in t)
        u = t[a], t.hasOwnProperty(a) && e[a] !== u && (to(l, a, u), sl = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && to(l, n, t[n]);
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
  ]), x0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Sn(l) {
    return x0.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Lt() {
  }
  var Pi = null;
  function lc(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Au = null, Du = null;
  function uo(l) {
    var t = Eu(l);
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
              'input[name="' + Nt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < e.length; t++) {
              var u = e[t];
              if (u !== l && u.form === l.form) {
                var a = u[ft] || null;
                if (!a) throw Error(h(90));
                $i(
                  u,
                  a.value,
                  a.defaultValue,
                  a.defaultValue,
                  a.checked,
                  a.defaultChecked,
                  a.type,
                  a.name
                );
              }
            }
            for (t = 0; t < e.length; t++)
              u = e[t], u.form === l.form && ks(u);
          }
          break l;
        case "textarea":
          Ps(l, e.value, e.defaultValue);
          break l;
        case "select":
          t = e.value, t != null && Ou(l, !!e.multiple, t, !1);
      }
    }
  }
  var tc = !1;
  function ao(l, t, e) {
    if (tc) return l(t, e);
    tc = !0;
    try {
      var u = l(t);
      return u;
    } finally {
      if (tc = !1, (Au !== null || Du !== null) && (Si(), Au && (t = Au, l = Du, Du = Au = null, uo(t), l)))
        for (t = 0; t < l.length; t++) uo(l[t]);
    }
  }
  function ya(l, t) {
    var e = l.stateNode;
    if (e === null) return null;
    var u = e[ft] || null;
    if (u === null) return null;
    e = u[t];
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
        (u = !u.disabled) || (l = l.type, u = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !u;
        break l;
      default:
        l = !1;
    }
    if (l) return null;
    if (e && typeof e != "function")
      throw Error(
        h(231, t, typeof e)
      );
    return e;
  }
  var ce = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ec = !1;
  if (ce)
    try {
      var ha = {};
      Object.defineProperty(ha, "passive", {
        get: function() {
          ec = !0;
        }
      }), window.addEventListener("test", ha, ha), window.removeEventListener("test", ha, ha);
    } catch {
      ec = !1;
    }
  var _e = null, uc = null, bn = null;
  function no() {
    if (bn) return bn;
    var l, t = uc, e = t.length, u, a = "value" in _e ? _e.value : _e.textContent, n = a.length;
    for (l = 0; l < e && t[l] === a[l]; l++) ;
    var i = e - l;
    for (u = 1; u <= i && t[e - u] === a[n - u]; u++) ;
    return bn = a.slice(l, 1 < u ? 1 - u : void 0);
  }
  function Tn(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function En() {
    return !0;
  }
  function io() {
    return !1;
  }
  function et(l) {
    function t(e, u, a, n, i) {
      this._reactName = e, this._targetInst = a, this.type = u, this.nativeEvent = n, this.target = i, this.currentTarget = null;
      for (var c in l)
        l.hasOwnProperty(c) && (e = l[c], this[c] = e ? e(n) : n[c]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? En : io, this.isPropagationStopped = io, this;
    }
    return X(t.prototype, {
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
  var Oe = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, zn = et(Oe), ga = X({}, Oe, { view: 0, detail: 0 }), R0 = et(ga), ac, nc, Sa, _n = X({}, ga, {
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
      return "movementX" in l ? l.movementX : (l !== Sa && (Sa && l.type === "mousemove" ? (ac = l.screenX - Sa.screenX, nc = l.screenY - Sa.screenY) : nc = ac = 0, Sa = l), ac);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : nc;
    }
  }), co = et(_n), j0 = X({}, _n, { dataTransfer: 0 }), H0 = et(j0), q0 = X({}, ga, { relatedTarget: 0 }), ic = et(q0), Y0 = X({}, Oe, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), B0 = et(Y0), G0 = X({}, Oe, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), X0 = et(G0), Q0 = X({}, Oe, { data: 0 }), fo = et(Q0), Z0 = {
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
  }, V0 = {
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
  }, L0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function K0(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = L0[l]) ? !!t[l] : !1;
  }
  function cc() {
    return K0;
  }
  var J0 = X({}, ga, {
    key: function(l) {
      if (l.key) {
        var t = Z0[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = Tn(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? V0[l.keyCode] || "Unidentified" : "";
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
  }), w0 = et(J0), F0 = X({}, _n, {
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
  }), so = et(F0), W0 = X({}, Oe, { submitter: 0 }), $0 = et(W0), k0 = X({}, ga, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: cc
  }), I0 = et(k0), P0 = X({}, Oe, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), lv = et(P0), tv = X({}, _n, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), ev = et(tv), uv = X({}, Oe, {
    newState: 0,
    oldState: 0,
    source: 0
  }), av = et(uv), nv = [9, 13, 27, 32], fc = ce && "CompositionEvent" in window, ba = null;
  ce && "documentMode" in document && (ba = document.documentMode);
  var iv = ce && "TextEvent" in window && !ba, oo = ce && (!fc || ba && 8 < ba && 11 >= ba), ro = " ", mo = !1;
  function vo(l, t) {
    switch (l) {
      case "keyup":
        return nv.indexOf(t.keyCode) !== -1;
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
  function yo(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var pu = !1;
  function cv(l, t) {
    switch (l) {
      case "compositionend":
        return yo(t);
      case "keypress":
        return t.which !== 32 ? null : (mo = !0, ro);
      case "textInput":
        return l = t.data, l === ro && mo ? null : l;
      default:
        return null;
    }
  }
  function fv(l, t) {
    if (pu)
      return l === "compositionend" || !fc && vo(l, t) ? (l = no(), bn = uc = _e = null, pu = !1, l) : null;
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
  var sv = {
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
    return t === "input" ? !!sv[l.type] : t === "textarea";
  }
  function go(l, t, e, u) {
    Au ? Du ? Du.push(u) : Du = [u] : Au = u, t = Oi(t, "onChange"), 0 < t.length && (e = new zn(
      "onChange",
      "change",
      null,
      e,
      u
    ), l.push({ event: e, listeners: t }));
  }
  var Ta = null, Ea = null;
  function ov(l) {
    am(l, 0);
  }
  function On(l) {
    var t = va(l);
    if (ks(t)) return l;
  }
  function So(l, t) {
    if (l === "change") return t;
  }
  var bo = !1;
  if (ce) {
    var sc;
    if (ce) {
      var oc = "oninput" in document;
      if (!oc) {
        var To = document.createElement("div");
        To.setAttribute("oninput", "return;"), oc = typeof To.oninput == "function";
      }
      sc = oc;
    } else sc = !1;
    bo = sc && (!document.documentMode || 9 < document.documentMode);
  }
  function Eo() {
    Ta && (Ta.detachEvent("onpropertychange", zo), Ea = Ta = null);
  }
  function zo(l) {
    if (l.propertyName === "value" && On(Ea)) {
      var t = [];
      go(
        t,
        Ea,
        l,
        lc(l)
      ), ao(ov, t);
    }
  }
  function rv(l, t, e) {
    l === "focusin" ? (Eo(), Ta = t, Ea = e, Ta.attachEvent("onpropertychange", zo)) : l === "focusout" && Eo();
  }
  function dv(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return On(Ea);
  }
  function mv(l, t) {
    if (l === "click") return On(t);
  }
  function vv(l, t) {
    if (l === "input" || l === "change")
      return On(t);
  }
  function yv(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var St = typeof Object.is == "function" ? Object.is : yv;
  function za(l, t) {
    if (St(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var e = Object.keys(l), u = Object.keys(t);
    if (e.length !== u.length) return !1;
    for (u = 0; u < e.length; u++) {
      var a = e[u];
      if (!Vi.call(t, a) || !St(l[a], t[a]))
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
  function _o(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function Oo(l, t) {
    var e = _o(l);
    l = 0;
    for (var u; e; ) {
      if (e.nodeType === 3) {
        if (u = l + e.textContent.length, l <= t && u >= t)
          return { node: e, offset: t - l };
        l = u;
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
      e = _o(e);
    }
  }
  function No(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? No(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Ao(l) {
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
  var hv = ce && "documentMode" in document && 11 >= document.documentMode, Mu = null, mc = null, _a = null, vc = !1;
  function Do(l, t, e) {
    var u = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    vc || Mu == null || Mu !== rc(u) || (u = Mu, "selectionStart" in u && dc(u) ? u = { start: u.selectionStart, end: u.selectionEnd } : (u = (u.ownerDocument && u.ownerDocument.defaultView || window).getSelection(), u = {
      anchorNode: u.anchorNode,
      anchorOffset: u.anchorOffset,
      focusNode: u.focusNode,
      focusOffset: u.focusOffset
    }), _a && za(_a, u) || (_a = u, u = Oi(mc, "onSelect"), 0 < u.length && (t = new zn(
      "onSelect",
      "select",
      null,
      t,
      e
    ), l.push({ event: t, listeners: u }), t.target = Mu)));
  }
  function Ie(l, t) {
    var e = {};
    return e[l.toLowerCase()] = t.toLowerCase(), e["Webkit" + l] = "webkit" + t, e["Moz" + l] = "moz" + t, e;
  }
  var Cu = {
    animationend: Ie("Animation", "AnimationEnd"),
    animationiteration: Ie("Animation", "AnimationIteration"),
    animationstart: Ie("Animation", "AnimationStart"),
    transitionrun: Ie("Transition", "TransitionRun"),
    transitionstart: Ie("Transition", "TransitionStart"),
    transitioncancel: Ie("Transition", "TransitionCancel"),
    transitionend: Ie("Transition", "TransitionEnd")
  }, yc = {}, po = {};
  ce && (po = document.createElement("div").style, "AnimationEvent" in window || (delete Cu.animationend.animation, delete Cu.animationiteration.animation, delete Cu.animationstart.animation), "TransitionEvent" in window || delete Cu.transitionend.transition);
  function Pe(l) {
    if (yc[l]) return yc[l];
    if (!Cu[l]) return l;
    var t = Cu[l], e;
    for (e in t)
      if (t.hasOwnProperty(e) && e in po)
        return yc[l] = t[e];
    return l;
  }
  var Mo = Pe("animationend"), Co = Pe("animationiteration"), Uo = Pe("animationstart"), gv = Pe("transitionrun"), Sv = Pe("transitionstart"), bv = Pe("transitioncancel"), xo = Pe("transitionend"), Ro = /* @__PURE__ */ new Map(), hc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  hc.push("scrollEnd");
  function Ht(l, t) {
    Ro.set(l, t), ke(t, [l]);
  }
  var Tv = 0;
  function fe(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Gt.identifierPrefix;
    var e = Tv++;
    return l = "_" + l + "t_" + e.toString(32) + "_", t.autoName = l;
  }
  function jo(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, e = $u;
    if (e !== null)
      for (var u = 0; u < e.length; u++) {
        var a = l[e[u]];
        if (a != null) {
          if (a === "none") return "none";
          t = t == null ? a : t + (" " + a);
        }
      }
    return t ?? l.default;
  }
  function se(l, t) {
    return l = jo(l), t = jo(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var Nn = typeof reportError == "function" ? reportError : function(l) {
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
  }, At = [], Uu = 0, gc = 0;
  function An() {
    for (var l = Uu, t = gc = Uu = 0; t < l; ) {
      var e = At[t];
      At[t++] = null;
      var u = At[t];
      At[t++] = null;
      var a = At[t];
      At[t++] = null;
      var n = At[t];
      if (At[t++] = null, u !== null && a !== null) {
        var i = u.pending;
        i === null ? a.next = a : (a.next = i.next, i.next = a), u.pending = a;
      }
      n !== 0 && Ho(e, a, n);
    }
  }
  function Dn(l, t, e, u) {
    At[Uu++] = l, At[Uu++] = t, At[Uu++] = e, At[Uu++] = u, gc |= u, l.lanes |= u, l = l.alternate, l !== null && (l.lanes |= u);
  }
  function Sc(l, t, e, u) {
    return Dn(l, t, e, u), pn(l);
  }
  function lu(l, t) {
    return Dn(l, null, null, t), pn(l);
  }
  function Ho(l, t, e) {
    l.lanes |= e;
    var u = l.alternate;
    u !== null && (u.lanes |= e);
    for (var a = !1, n = l.return; n !== null; )
      n.childLanes |= e, u = n.alternate, u !== null && (u.childLanes |= e), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (a = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, a && t !== null && (a = 31 - ht(e), l = n.hiddenUpdates, u = l[a], u === null ? l[a] = [t] : u.push(t), t.lane = e | 536870912), n) : null;
  }
  function pn(l) {
    if (50 < Ka)
      throw Ka = 0, gi = null, Error(h(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var xu = {};
  function Ev(l, t, e, u) {
    this.tag = l, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = u, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function st(l, t, e, u) {
    return new Ev(l, t, e, u);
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
  function qo(l, t) {
    l.flags &= 1206910978;
    var e = l.alternate;
    return e === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, l.type = e.type, t = e.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Mn(l, t, e, u, a, n) {
    var i = 0;
    if (u = l, typeof u == "function") bc(u) && (i = 1);
    else if (typeof u == "string")
      i = Wy(
        l,
        e,
        Vt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (u) {
        case Bl:
          return l = st(31, e, t, a), l.elementType = Bl, l.lanes = n, l;
        case tt:
          return tu(e.children, a, n, t);
        case Hl:
          i = 8, a |= 24;
          break;
        case Qt:
          return l = st(12, e, t, a | 2), l.elementType = Qt, l.lanes = n, l;
        case _:
          return l = st(13, e, t, a), l.elementType = _, l.lanes = n, l;
        case C:
          return l = st(19, e, t, a), l.elementType = C, l.lanes = n, l;
        case jt:
        case o:
          return l = a | 32, l = st(30, e, t, l), l.elementType = o, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof u == "object" && u !== null)
            switch (u.$$typeof) {
              case Cl:
                i = 10;
                break l;
              case ee:
                i = 9;
                break l;
              case p:
                i = 11;
                break l;
              case Q:
                i = 14;
                break l;
              case el:
                i = 16, u = null;
                break l;
            }
          i = 29, e = Error(
            h(130, l === null ? "null" : typeof l, "")
          ), u = null;
      }
    return t = st(i, e, t, a), t.elementType = l, t.type = u, t.lanes = n, t;
  }
  function tu(l, t, e, u) {
    return l = st(7, l, u, t), l.lanes = e, l;
  }
  function Tc(l, t, e) {
    return l = st(6, l, null, t), l.lanes = e, l;
  }
  function Yo(l) {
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
  var Bo = /* @__PURE__ */ new WeakMap();
  function Dt(l, t) {
    if (typeof l == "object" && l !== null) {
      var e = Bo.get(l);
      return e !== void 0 ? e : (t = {
        value: l,
        source: t,
        stack: Us(t)
      }, Bo.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: Us(t)
    };
  }
  var Ru = [], ju = 0, Cn = null, Oa = 0, pt = [], Mt = 0, Ne = null, Kt = 1, Jt = "";
  function re(l, t) {
    Ru[ju++] = Oa, Ru[ju++] = Cn, Cn = l, Oa = t;
  }
  function Go(l, t, e) {
    pt[Mt++] = Kt, pt[Mt++] = Jt, pt[Mt++] = Ne, Ne = l;
    var u = Kt;
    l = Jt;
    var a = 32 - ht(u) - 1;
    u &= ~(1 << a), e += 1;
    var n = 32 - ht(t) + a;
    if (30 < n) {
      var i = a - a % 5;
      n = (u & (1 << i) - 1).toString(32), u >>= i, a -= i, Kt = 1 << 32 - ht(t) + a | e << a | u, Jt = n + l;
    } else
      Kt = 1 << n | e << a | u, Jt = l;
  }
  function Un(l) {
    l.return !== null && (re(l, 1), Go(l, 1, 0));
  }
  function zc(l) {
    for (; l === Cn; )
      Cn = Ru[--ju], Ru[ju] = null, Oa = Ru[--ju], Ru[ju] = null;
    for (; l === Ne; )
      Ne = pt[--Mt], pt[Mt] = null, Jt = pt[--Mt], pt[Mt] = null, Kt = pt[--Mt], pt[Mt] = null;
  }
  function Xo(l, t) {
    pt[Mt++] = Kt, pt[Mt++] = Jt, pt[Mt++] = Ne, Kt = t.id, Jt = t.overflow, Ne = l;
  }
  var Xl = null, El = null, F = !1, Ae = null, Ct = !1, _c = Error(h(519));
  function De(l) {
    var t = Error(
      h(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Na(Dt(t, l)), _c;
  }
  function Qo(l) {
    var t = l.stateNode, e = l.type, u = l.memoizedProps;
    switch (t[Jl] = l, t[ft] = u, e) {
      case "dialog":
        P("cancel", t), P("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        P("load", t);
        break;
      case "video":
      case "audio":
        for (e = 0; e < wa.length; e++)
          P(wa[e], t);
        break;
      case "source":
        P("error", t);
        break;
      case "img":
      case "image":
      case "link":
        P("error", t), P("load", t);
        break;
      case "details":
        P("toggle", t);
        break;
      case "input":
        P("invalid", t), Is(
          t,
          u.value,
          u.defaultValue,
          u.checked,
          u.defaultChecked,
          u.type,
          u.name,
          !0
        );
        break;
      case "select":
        P("invalid", t);
        break;
      case "textarea":
        P("invalid", t), lo(t, u.value, u.defaultValue, u.children);
    }
    e = u.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || t.textContent === "" + e || u.suppressHydrationWarning === !0 || fm(t.textContent, e) ? (u.popover != null && (P("beforetoggle", t), P("toggle", t)), u.onScroll != null && P("scroll", t), u.onScrollEnd != null && P("scrollend", t), u.onClick != null && (t.onclick = Lt), t = !0) : t = !1, t || De(l, !0);
  }
  function xn(l) {
    for (Xl = l.return; Xl; )
      switch (Xl.tag) {
        case 5:
        case 31:
        case 13:
          Ct = !1;
          return;
        case 27:
        case 3:
          Ct = !0;
          return;
        default:
          Xl = Xl.return;
      }
  }
  function Hu(l) {
    if (l !== Xl) return !1;
    if (!F) return xn(l), F = !0, !1;
    var t = l.tag, e;
    if ((e = t !== 3 && t !== 27) && ((e = t === 5) && (e = l.type, e = !(e !== "form" && e !== "button") || ls(l.type, l.memoizedProps)), e = !e), e && El && De(l), xn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(h(317));
      El = Dm(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(h(317));
      El = Dm(l);
    } else
      t === 27 ? (t = El, Ve(l.type) ? (l = ss, ss = null, El = l) : El = t) : El = Xl ? xt(l.stateNode.nextSibling) : null;
    return !0;
  }
  function eu() {
    El = Xl = null, F = !1;
  }
  function Oc() {
    var l = Ae;
    return l !== null && (dt === null ? dt = l : dt.push.apply(
      dt,
      l
    ), Ae = null), l;
  }
  function Na(l) {
    Ae === null ? Ae = [l] : Ae.push(l);
  }
  var Nc = Zt(null), uu = null, de = null;
  function pe(l, t, e) {
    Tl(Nc, t._currentValue), t._currentValue = e;
  }
  function me(l) {
    l._currentValue = Nc.current, Kl(Nc);
  }
  function Rn(l, t, e) {
    for (; l !== null; ) {
      var u = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, u !== null && (u.childLanes |= t)) : u !== null && (u.childLanes & t) !== t && (u.childLanes |= t), l === e) break;
      l = l.return;
    }
  }
  function Ac(l, t, e, u) {
    var a = l.child;
    for (a !== null && (a.return = l); a !== null; ) {
      var n = a.dependencies;
      if (n !== null) {
        var i = a.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var c = n;
          n = a;
          for (var f = 0; f < t.length; f++)
            if (c.context === t[f]) {
              n.lanes |= e, c = n.alternate, c !== null && (c.lanes |= e), Rn(
                n.return,
                e,
                l
              ), u || (i = null);
              break l;
            }
          n = c.next;
        }
      } else if (a.tag === 18) {
        if (i = a.return, i === null) throw Error(h(341));
        i.lanes |= e, n = i.alternate, n !== null && (n.lanes |= e), Rn(i, e, l), i = null;
      } else
        a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= e, i = a.alternate, i !== null && (i.lanes |= e), Rn(
          a.return,
          e,
          l
        ), i = a.child, i = i !== null ? i.sibling : null) : i = a.child;
      if (i !== null) i.return = a;
      else
        for (i = a; i !== null; ) {
          if (i === l) {
            i = null;
            break;
          }
          if (a = i.sibling, a !== null) {
            a.return = i.return, i = a;
            break;
          }
          i = i.return;
        }
      a = i;
    }
  }
  function au(l, t, e, u) {
    l = null;
    for (var a = t, n = !1; a !== null; ) {
      if (!n) {
        if ((a.flags & 524288) !== 0) n = !0;
        else if ((a.flags & 262144) !== 0) break;
      }
      if (a.tag === 10) {
        var i = a.alternate;
        if (i === null) throw Error(h(387));
        if (i = i.memoizedProps, i !== null) {
          var c = a.type;
          St(a.pendingProps.value, i.value) || (l !== null ? l.push(c) : l = [c]);
        }
      } else if (a === nn.current) {
        if (i = a.alternate, i === null) throw Error(h(387));
        i.memoizedState.memoizedState !== a.memoizedState.memoizedState && (l !== null ? l.push(ia) : l = [ia]);
      }
      a = a.return;
    }
    return l !== null && Ac(
      t,
      l,
      e,
      u
    ), t.flags |= 262144, l !== null;
  }
  function jn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!St(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function nu(l) {
    uu = l, de = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function wl(l) {
    return Zo(uu, l);
  }
  function Hn(l, t) {
    return uu === null && nu(l), Zo(l, t);
  }
  function Zo(l, t) {
    var e = t._currentValue;
    if (t = { context: t, memoizedValue: e, next: null }, de === null) {
      if (l === null) throw Error(h(308));
      de = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else de = de.next = t;
    return e;
  }
  var zv = typeof AbortController < "u" ? AbortController : function() {
    var l = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(e, u) {
        l.push(u);
      }
    };
    this.abort = function() {
      t.aborted = !0, l.forEach(function(e) {
        return e();
      });
    };
  }, _v = z.unstable_scheduleCallback, Ov = z.unstable_NormalPriority, Ul = {
    $$typeof: Cl,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Dc() {
    return {
      controller: new zv(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Aa(l) {
    l.refCount--, l.refCount === 0 && _v(Ov, function() {
      l.controller.abort();
    });
  }
  function Vo(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var e = l.transitionTypes;
      for (e === null && (e = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var u = t[l];
        e.indexOf(u) === -1 && e.push(u);
      }
    }
  }
  var Da = null;
  function Nv(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var pa = null, pc = 0, iu = 0, qu = null;
  function Av(l, t) {
    if (pa === null) {
      var e = pa = [];
      pc = 0, iu = Kf(), qu = {
        status: "pending",
        value: void 0,
        then: function(u) {
          e.push(u);
        }
      };
    }
    return pc++, t.then(Lo, Lo), t;
  }
  function Lo() {
    if (--pc === 0 && (Da = null, pa !== null)) {
      qu !== null && (qu.status = "fulfilled");
      var l = pa;
      pa = null, iu = 0, qu = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function Dv(l, t) {
    var e = [], u = {
      status: "pending",
      value: null,
      reason: null,
      then: function(a) {
        e.push(a);
      }
    };
    return l.then(
      function() {
        u.status = "fulfilled", u.value = t;
        for (var a = 0; a < e.length; a++) (0, e[a])(t);
      },
      function(a) {
        for (u.status = "rejected", u.reason = a, a = 0; a < e.length; a++)
          (0, e[a])(void 0);
      }
    ), u;
  }
  var Ko = R.S;
  R.S = function(l, t) {
    if (Yd = vt(), typeof t == "object" && t !== null && typeof t.then == "function" && Av(l, t), Da !== null)
      for (var e = la; e !== null; )
        Vo(e, Da), e = e.next;
    if (e = l.types, e !== null) {
      for (var u = la; u !== null; )
        Vo(u, e), u = u.next;
      if (iu !== 0) {
        u = Da, u === null && (u = Da = []);
        for (var a = 0; a < e.length; a++) {
          var n = e[a];
          u.indexOf(n) === -1 && u.push(n);
        }
      }
    }
    Ko !== null && Ko(l, t);
  };
  var cu = Zt(null);
  function Mc() {
    var l = cu.current;
    return l !== null ? l : Sl.pooledCache;
  }
  function qn(l, t) {
    t === null ? Tl(cu, cu.current) : Tl(cu, t.pool);
  }
  function Jo() {
    var l = Mc();
    return l === null ? null : { parent: Ul._currentValue, pool: l };
  }
  var Yu = Error(h(460)), Cc = Error(h(474)), Yn = Error(h(542)), Bn = { then: function() {
  } };
  function wo(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function Fo(l, t, e) {
    switch (e = l[e], e === void 0 ? l.push(t) : e !== t && (t.then(Lt, Lt), t = e), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, $o(l), l === void 0 && !("reason" in t) ? Error(h(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Lt, Lt);
        else {
          if (l = Sl, l !== null && 100 < l.shellSuspendCounter)
            throw Error(h(482));
          l = t, l.status = "pending", l.then(
            function(u) {
              if (t.status === "pending") {
                var a = t;
                a.status = "fulfilled", a.value = u;
              }
            },
            function(u) {
              if (t.status === "pending") {
                var a = t;
                a.status = "rejected", a.reason = u;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw l = t.reason, $o(l), l;
        }
        throw su = t, Yu;
    }
  }
  function fu(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (su = e, Yu) : e;
    }
  }
  var su = null;
  function Wo() {
    if (su === null) throw Error(h(459));
    var l = su;
    return su = null, l;
  }
  function $o(l) {
    if (l === Yu || l === Yn)
      throw Error(h(483));
  }
  var Bu = null, Ma = 0;
  function Gn(l) {
    var t = Ma;
    return Ma += 1, Bu === null && (Bu = []), Fo(Bu, l, t);
  }
  function Me(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Xn(l, t) {
    throw t.$$typeof === k ? Error(h(525)) : (l = Object.prototype.toString.call(t), Error(
      h(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function ko(l) {
    function t(d, s) {
      if (l) {
        var v = d.deletions;
        v === null ? (d.deletions = [s], d.flags |= 16) : v.push(s);
      }
    }
    function e(d, s) {
      if (!l) return null;
      for (; s !== null; )
        t(d, s), s = s.sibling;
      return null;
    }
    function u(d) {
      for (var s = /* @__PURE__ */ new Map(); d !== null; )
        d.key === null ? s.set(d.index, d) : s.set(d.key, d), d = d.sibling;
      return s;
    }
    function a(d, s) {
      return d = oe(d, s), d.index = 0, d.sibling = null, d;
    }
    function n(d, s, v) {
      return d.index = v, l ? (v = d.alternate, v !== null ? (v = v.index, v < s ? (d.flags |= 2, s) : v) : (d.flags |= 134217730, s)) : (d.flags |= 1048576, s);
    }
    function i(d) {
      return l && d.alternate === null && (d.flags |= 134217730), d;
    }
    function c(d, s, v, T) {
      return s === null || s.tag !== 6 ? (s = Tc(v, d.mode, T), s.return = d, s) : (s = a(s, v), s.return = d, s);
    }
    function f(d, s, v, T) {
      var M = v.type;
      return M === tt ? (d = g(
        d,
        s,
        v.props.children,
        T,
        v.key
      ), Me(d, v), d) : s !== null && (s.elementType === M || typeof M == "object" && M !== null && M.$$typeof === el && fu(M) === s.type) ? (s = a(s, v.props), Me(s, v), s.return = d, s) : (s = Mn(
        v.type,
        v.key,
        v.props,
        null,
        d.mode,
        T
      ), Me(s, v), s.return = d, s);
    }
    function m(d, s, v, T) {
      return s === null || s.tag !== 4 || s.stateNode.containerInfo !== v.containerInfo || s.stateNode.implementation !== v.implementation ? (s = Ec(v, d.mode, T), s.return = d, s) : (s = a(s, v.children || []), s.return = d, s);
    }
    function g(d, s, v, T, M) {
      return s === null || s.tag !== 7 ? (s = tu(
        v,
        d.mode,
        T,
        M
      ), s.return = d, s) : (s = a(s, v), s.return = d, s);
    }
    function E(d, s, v) {
      if (typeof s == "string" && s !== "" || typeof s == "number" || typeof s == "bigint")
        return s = Tc(
          "" + s,
          d.mode,
          v
        ), s.return = d, s;
      if (typeof s == "object" && s !== null) {
        switch (s.$$typeof) {
          case Ll:
            return v = Mn(
              s.type,
              s.key,
              s.props,
              null,
              d.mode,
              v
            ), Me(v, s), v.return = d, v;
          case ct:
            return s = Ec(
              s,
              d.mode,
              v
            ), s.return = d, s;
          case el:
            return s = fu(s), E(d, s, v);
        }
        if (ol(s) || Y(s))
          return s = tu(
            s,
            d.mode,
            v,
            null
          ), s.return = d, s;
        if (typeof s.then == "function")
          return E(d, Gn(s), v);
        if (s.$$typeof === Cl)
          return E(
            d,
            Hn(d, s),
            v
          );
        Xn(d, s);
      }
      return null;
    }
    function r(d, s, v, T) {
      var M = s !== null ? s.key : null;
      if (typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint")
        return M !== null ? null : c(d, s, "" + v, T);
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case Ll:
            return v.key === M ? f(d, s, v, T) : null;
          case ct:
            return v.key === M ? m(d, s, v, T) : null;
          case el:
            return v = fu(v), r(d, s, v, T);
        }
        if (ol(v) || Y(v))
          return M !== null ? null : g(d, s, v, T, null);
        if (typeof v.then == "function")
          return r(
            d,
            s,
            Gn(v),
            T
          );
        if (v.$$typeof === Cl)
          return r(
            d,
            s,
            Hn(d, v),
            T
          );
        Xn(d, v);
      }
      return null;
    }
    function y(d, s, v, T, M) {
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return d = d.get(v) || null, c(s, d, "" + T, M);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case Ll:
            return d = d.get(
              T.key === null ? v : T.key
            ) || null, f(s, d, T, M);
          case ct:
            return d = d.get(
              T.key === null ? v : T.key
            ) || null, m(s, d, T, M);
          case el:
            return T = fu(T), y(
              d,
              s,
              v,
              T,
              M
            );
        }
        if (ol(T) || Y(T))
          return d = d.get(v) || null, g(s, d, T, M, null);
        if (typeof T.then == "function")
          return y(
            d,
            s,
            v,
            Gn(T),
            M
          );
        if (T.$$typeof === Cl)
          return y(
            d,
            s,
            v,
            Hn(s, T),
            M
          );
        Xn(s, T);
      }
      return null;
    }
    function D(d, s, v, T) {
      for (var M = null, al = null, j = s, B = s = 0, jl = null; j !== null && B < v.length; B++) {
        j.index > B ? (jl = j, j = null) : jl = j.sibling;
        var nl = r(
          d,
          j,
          v[B],
          T
        );
        if (nl === null) {
          j === null && (j = jl);
          break;
        }
        l && j && nl.alternate === null && t(d, j), s = n(nl, s, B), al === null ? M = nl : al.sibling = nl, al = nl, j = jl;
      }
      if (B === v.length)
        return e(d, j), F && re(d, B), M;
      if (j === null) {
        for (; B < v.length; B++)
          j = E(d, v[B], T), j !== null && (s = n(
            j,
            s,
            B
          ), al === null ? M = j : al.sibling = j, al = j);
        return F && re(d, B), M;
      }
      for (j = u(j); B < v.length; B++)
        jl = y(
          j,
          d,
          B,
          v[B],
          T
        ), jl !== null && (l && (nl = jl.alternate, nl !== null && j.delete(nl.key === null ? B : nl.key)), s = n(
          jl,
          s,
          B
        ), al === null ? M = jl : al.sibling = jl, al = jl);
      return l && j.forEach(function(Fe) {
        return t(d, Fe);
      }), F && re(d, B), M;
    }
    function x(d, s, v, T) {
      if (v == null) throw Error(h(151));
      for (var M = null, al = null, j = s, B = s = 0, jl = null, nl = v.next(); j !== null && !nl.done; B++, nl = v.next()) {
        j.index > B ? (jl = j, j = null) : jl = j.sibling;
        var Fe = r(d, j, nl.value, T);
        if (Fe === null) {
          j === null && (j = jl);
          break;
        }
        l && j && Fe.alternate === null && t(d, j), s = n(Fe, s, B), al === null ? M = Fe : al.sibling = Fe, al = Fe, j = jl;
      }
      if (nl.done)
        return e(d, j), F && re(d, B), M;
      if (j === null) {
        for (; !nl.done; B++, nl = v.next())
          nl = E(d, nl.value, T), nl !== null && (s = n(nl, s, B), al === null ? M = nl : al.sibling = nl, al = nl);
        return F && re(d, B), M;
      }
      for (j = u(j); !nl.done; B++, nl = v.next())
        nl = y(j, d, B, nl.value, T), nl !== null && (l && (jl = nl.alternate, jl !== null && j.delete(
          jl.key === null ? B : jl.key
        )), s = n(nl, s, B), al === null ? M = nl : al.sibling = nl, al = nl);
      return l && j.forEach(function(ch) {
        return t(d, ch);
      }), F && re(d, B), M;
    }
    function J(d, s, v, T) {
      if (typeof v == "object" && v !== null && v.type === tt && v.key === null && v.props.ref === void 0 && (v = v.props.children), typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case Ll:
            l: {
              for (var M = v.key; s !== null; ) {
                if (s.key === M) {
                  if (M = v.type, M === tt) {
                    if (s.tag === 7) {
                      e(
                        d,
                        s.sibling
                      ), T = a(
                        s,
                        v.props.children
                      ), Me(T, v), T.return = d, d = T;
                      break l;
                    }
                  } else if (s.elementType === M || typeof M == "object" && M !== null && M.$$typeof === el && fu(M) === s.type) {
                    e(
                      d,
                      s.sibling
                    ), T = a(s, v.props), Me(T, v), T.return = d, d = T;
                    break l;
                  }
                  e(d, s);
                  break;
                } else t(d, s);
                s = s.sibling;
              }
              v.type === tt ? (T = tu(
                v.props.children,
                d.mode,
                T,
                v.key
              ), Me(T, v), T.return = d, d = T) : (T = Mn(
                v.type,
                v.key,
                v.props,
                null,
                d.mode,
                T
              ), Me(T, v), T.return = d, d = T);
            }
            return i(d);
          case ct:
            l: {
              for (M = v.key; s !== null; ) {
                if (s.key === M)
                  if (s.tag === 4 && s.stateNode.containerInfo === v.containerInfo && s.stateNode.implementation === v.implementation) {
                    e(
                      d,
                      s.sibling
                    ), T = a(s, v.children || []), T.return = d, d = T;
                    break l;
                  } else {
                    e(d, s);
                    break;
                  }
                else t(d, s);
                s = s.sibling;
              }
              T = Ec(v, d.mode, T), T.return = d, d = T;
            }
            return i(d);
          case el:
            return v = fu(v), J(
              d,
              s,
              v,
              T
            );
        }
        if (ol(v))
          return D(
            d,
            s,
            v,
            T
          );
        if (Y(v)) {
          if (M = Y(v), typeof M != "function") throw Error(h(150));
          return v = M.call(v), x(
            d,
            s,
            v,
            T
          );
        }
        if (typeof v.then == "function")
          return J(
            d,
            s,
            Gn(v),
            T
          );
        if (v.$$typeof === Cl)
          return J(
            d,
            s,
            Hn(d, v),
            T
          );
        Xn(d, v);
      }
      return typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint" ? (v = "" + v, s !== null && s.tag === 6 ? (e(d, s.sibling), T = a(s, v), T.return = d, d = T) : (e(d, s), T = Tc(v, d.mode, T), T.return = d, d = T), i(d)) : e(d, s);
    }
    return function(d, s, v, T) {
      try {
        Ma = 0;
        var M = J(
          d,
          s,
          v,
          T
        );
        return Bu = null, M;
      } catch (j) {
        if (j === Yu || j === Yn) throw j;
        var al = st(29, j, null, d.mode);
        return al.lanes = T, al.return = d, al;
      }
    };
  }
  var ou = ko(!0), Io = ko(!1), Ce = !1;
  function Uc(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function xc(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function Ue(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function xe(l, t, e) {
    var u = l.updateQueue;
    if (u === null) return null;
    if (u = u.shared, (rl & 2) !== 0) {
      var a = u.pending;
      return a === null ? t.next = t : (t.next = a.next, a.next = t), u.pending = t, t = pn(l), Ho(l, null, e), t;
    }
    return Dn(l, u, t, e), pn(l);
  }
  function Ca(l, t, e) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (e & 4194048) !== 0)) {
      var u = t.lanes;
      u &= l.pendingLanes, e |= u, t.lanes = e, Bs(l, e);
    }
  }
  function Rc(l, t) {
    var e = l.updateQueue, u = l.alternate;
    if (u !== null && (u = u.updateQueue, e === u)) {
      var a = null, n = null;
      if (e = e.firstBaseUpdate, e !== null) {
        do {
          var i = {
            lane: e.lane,
            tag: e.tag,
            payload: e.payload,
            callback: null,
            next: null
          };
          n === null ? a = n = i : n = n.next = i, e = e.next;
        } while (e !== null);
        n === null ? a = n = t : n = n.next = t;
      } else a = n = t;
      e = {
        baseState: u.baseState,
        firstBaseUpdate: a,
        lastBaseUpdate: n,
        shared: u.shared,
        callbacks: u.callbacks
      }, l.updateQueue = e;
      return;
    }
    l = e.lastBaseUpdate, l === null ? e.firstBaseUpdate = t : l.next = t, e.lastBaseUpdate = t;
  }
  var jc = !1;
  function Ua() {
    if (jc) {
      var l = qu;
      if (l !== null) throw l;
    }
  }
  function xa(l, t, e, u) {
    jc = !1;
    var a = l.updateQueue;
    Ce = !1;
    var n = a.firstBaseUpdate, i = a.lastBaseUpdate, c = a.shared.pending;
    if (c !== null) {
      a.shared.pending = null;
      var f = c, m = f.next;
      f.next = null, i === null ? n = m : i.next = m, i = f;
      var g = l.alternate;
      g !== null && (g = g.updateQueue, c = g.lastBaseUpdate, c !== i && (c === null ? g.firstBaseUpdate = m : c.next = m, g.lastBaseUpdate = f));
    }
    if (n !== null) {
      var E = a.baseState;
      i = 0, g = m = f = null, c = n;
      do {
        var r = c.lane & -536870913, y = r !== c.lane;
        if (y ? (ul & r) === r : (u & r) === r) {
          r !== 0 && r === iu && (jc = !0), g !== null && (g = g.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          l: {
            var D = l, x = c;
            r = t;
            var J = e;
            switch (x.tag) {
              case 1:
                if (D = x.payload, typeof D == "function") {
                  E = D.call(J, E, r);
                  break l;
                }
                E = D;
                break l;
              case 3:
                D.flags = D.flags & -65537 | 128;
              case 0:
                if (D = x.payload, r = typeof D == "function" ? D.call(J, E, r) : D, r == null) break l;
                E = X({}, E, r);
                break l;
              case 2:
                Ce = !0;
            }
          }
          r = c.callback, r !== null && (l.flags |= 64, y && (l.flags |= 8192), y = a.callbacks, y === null ? a.callbacks = [r] : y.push(r));
        } else
          y = {
            lane: r,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, g === null ? (m = g = y, f = E) : g = g.next = y, i |= r;
        if (c = c.next, c === null) {
          if (c = a.shared.pending, c === null)
            break;
          y = c, c = y.next, y.next = null, a.lastBaseUpdate = y, a.shared.pending = null;
        }
      } while (!0);
      g === null && (f = E), a.baseState = f, a.firstBaseUpdate = m, a.lastBaseUpdate = g, n === null && (a.shared.lanes = 0), Ge |= i, l.lanes = i, l.memoizedState = E;
    }
  }
  function Po(l, t) {
    if (typeof l != "function")
      throw Error(h(191, l));
    l.call(t);
  }
  function lr(l, t) {
    var e = l.callbacks;
    if (e !== null)
      for (l.callbacks = null, l = 0; l < e.length; l++)
        Po(e[l], t);
  }
  var Re = Zt(null), Qn = Zt(0);
  function tr(l, t) {
    l = Se, Tl(Qn, l), Tl(Re, t), Se = l | t.baseLanes;
  }
  function Hc() {
    Tl(Qn, Se), Tl(Re, Re.current);
  }
  function qc() {
    Se = Qn.current, Kl(Re), Kl(Qn);
  }
  var Fl = Zt(null), lt = null;
  function je(l) {
    var t = l.alternate;
    Tl(Wl, Wl.current & 1), Tl(Fl, l), lt === null && (t === null || Re.current !== null || t.memoizedState !== null) && (lt = l);
  }
  function Yc(l) {
    Tl(Wl, Wl.current), Tl(Fl, l), lt === null && (lt = l);
  }
  function er(l) {
    l.tag === 22 ? (Tl(Wl, Wl.current), Tl(Fl, l), lt === null && (lt = l)) : He();
  }
  function He() {
    Tl(Wl, Wl.current), Tl(Fl, Fl.current);
  }
  function bt(l) {
    Kl(Fl), lt === l && (lt = null), Kl(Wl);
  }
  var Wl = Zt(0);
  function Ra(l, t) {
    Tl(Fl, Fl.current), Tl(Wl, t);
  }
  function Bc(l) {
    Kl(Wl), Kl(Fl), lt === l && (lt = null);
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
  var ve = 0, K = null, hl = null, xl = null, Vn = !1, Gu = !1, ru = !1, Ln = 0, ja = 0, Xu = null, pv = 0;
  function Al() {
    throw Error(h(321));
  }
  function Gc(l, t) {
    if (t === null) return !1;
    for (var e = 0; e < t.length && e < l.length; e++)
      if (!St(l[e], t[e])) return !1;
    return !0;
  }
  function Xc(l, t, e, u, a, n) {
    return ve = n, K = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, R.H = l === null || l.memoizedState === null ? Gr : Xr, ru = !1, n = e(u, a), ru = !1, Gu && (n = ar(
      t,
      e,
      u,
      a
    )), ur(l), n;
  }
  function ur(l) {
    R.H = kn;
    var t = hl !== null && hl.next !== null;
    if (ve = 0, xl = hl = K = null, Vn = !1, ja = 0, Xu = null, t) throw Error(h(300));
    l === null || Rl || (l = l.dependencies, l !== null && jn(l) && (Rl = !0));
  }
  function ar(l, t, e, u) {
    K = l;
    var a = 0;
    do {
      if (Gu && (Xu = null), ja = 0, Gu = !1, 25 <= a) throw Error(h(301));
      if (a += 1, xl = hl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      R.H = qv, n = t(e, u);
    } while (Gu);
    return n;
  }
  function Mv() {
    var l = R.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? Ha(t) : t, l = l.useState()[0], (hl !== null ? hl.memoizedState : null) !== l && (K.flags |= 1024), t;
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
    ve = 0, xl = hl = K = null, Gu = !1, ja = Ln = 0, Xu = null;
  }
  function ut() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return xl === null ? K.memoizedState = xl = l : xl = xl.next = l, xl;
  }
  function pl() {
    if (hl === null) {
      var l = K.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = hl.next;
    var t = xl === null ? K.memoizedState : xl.next;
    if (t !== null)
      xl = t, hl = l;
    else {
      if (l === null)
        throw K.alternate === null ? Error(h(467)) : Error(h(310));
      hl = l, l = {
        memoizedState: hl.memoizedState,
        baseState: hl.baseState,
        baseQueue: hl.baseQueue,
        queue: hl.queue,
        next: null
      }, xl === null ? K.memoizedState = xl = l : xl = xl.next = l;
    }
    return xl;
  }
  function Kn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ha(l) {
    var t = ja;
    return ja += 1, Xu === null && (Xu = []), l = Fo(Xu, l, t), t = K, (xl === null ? t.memoizedState : xl.next) === null && (t = t.alternate, R.H = t === null || t.memoizedState === null ? Gr : Xr), l;
  }
  function Jn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Ha(l);
      if (l.$$typeof === O) return;
      if (l.$$typeof === Cl) return wl(l);
    }
    throw Error(h(438, String(l)));
  }
  function Lc(l) {
    var t = null, e = K.updateQueue;
    if (e !== null && (t = e.memoCache), t == null) {
      var u = K.alternate;
      u !== null && (u = u.updateQueue, u !== null && (u = u.memoCache, u != null && (t = {
        data: u.data.map(function(a) {
          return a.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), e === null && (e = Kn(), K.updateQueue = e), e.memoCache = t, e = t.data[t.index], e === void 0)
      for (e = t.data[t.index] = Array(l), u = 0; u < l; u++)
        e[u] = ue;
    return t.index++, e;
  }
  function ye(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function wn(l) {
    var t = pl();
    return Kc(t, hl, l);
  }
  function Kc(l, t, e) {
    var u = l.queue;
    if (u === null) throw Error(h(311));
    u.lastRenderedReducer = e;
    var a = l.baseQueue, n = u.pending;
    if (n !== null) {
      if (a !== null) {
        var i = a.next;
        a.next = n.next, n.next = i;
      }
      t.baseQueue = a = n, u.pending = null;
    }
    if (n = l.baseState, a === null) l.memoizedState = n;
    else {
      t = a.next;
      var c = i = null, f = null, m = t, g = !1;
      do {
        var E = m.lane & -536870913;
        if (E !== m.lane ? (ul & E) === E : (ve & E) === E) {
          var r = m.revertLane;
          if (r === 0)
            f !== null && (f = f.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: m.action,
              hasEagerState: m.hasEagerState,
              eagerState: m.eagerState,
              next: null
            }), E === iu && (g = !0);
          else if ((ve & r) === r) {
            m = m.next, r === iu && (g = !0);
            continue;
          } else
            E = {
              lane: 0,
              revertLane: m.revertLane,
              gesture: null,
              action: m.action,
              hasEagerState: m.hasEagerState,
              eagerState: m.eagerState,
              next: null
            }, f === null ? (c = f = E, i = n) : f = f.next = E, K.lanes |= r, Ge |= r;
          E = m.action, ru && e(n, E), n = m.hasEagerState ? m.eagerState : e(n, E);
        } else
          r = {
            lane: E,
            revertLane: m.revertLane,
            gesture: m.gesture,
            action: m.action,
            hasEagerState: m.hasEagerState,
            eagerState: m.eagerState,
            next: null
          }, f === null ? (c = f = r, i = n) : f = f.next = r, K.lanes |= E, Ge |= E;
        m = m.next;
      } while (m !== null && m !== t);
      if (f === null ? i = n : f.next = c, !St(n, l.memoizedState) && (Rl = !0, g && (e = qu, e !== null)))
        throw e;
      l.memoizedState = n, l.baseState = i, l.baseQueue = f, u.lastRenderedState = n;
    }
    return a === null && (u.lanes = 0), [l.memoizedState, u.dispatch];
  }
  function Jc(l) {
    var t = pl(), e = t.queue;
    if (e === null) throw Error(h(311));
    e.lastRenderedReducer = l;
    var u = e.dispatch, a = e.pending, n = t.memoizedState;
    if (a !== null) {
      e.pending = null;
      var i = a = a.next;
      do
        n = l(n, i.action), i = i.next;
      while (i !== a);
      St(n, t.memoizedState) || (Rl = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), e.lastRenderedState = n;
    }
    return [n, u];
  }
  function nr(l, t, e) {
    var u = K, a = pl(), n = F;
    if (n) {
      if (e === void 0) throw Error(h(407));
      e = e();
    } else e = t();
    var i = !St(
      (hl || a).memoizedState,
      e
    );
    if (i && (a.memoizedState = e, Rl = !0), a = a.queue, Wc(fr.bind(null, u, a, l), [
      l
    ]), l = a.getSnapshot !== t || i || xl !== null && (xl.memoizedState.tag & 1) !== 0, Qu(
      l ? 9 : 8,
      { destroy: void 0 },
      cr.bind(null, u, a, e, t),
      null
    ), l) {
      if (u.flags |= 2048, Sl === null) throw Error(h(349));
      n || (ve & 127) !== 0 || ir(u, t, e);
    }
    return e;
  }
  function ir(l, t, e) {
    l.flags |= 16384, l = { getSnapshot: t, value: e }, t = K.updateQueue, t === null ? (t = Kn(), K.updateQueue = t, t.stores = [l]) : (e = t.stores, e === null ? t.stores = [l] : e.push(l));
  }
  function cr(l, t, e, u) {
    t.value = e, t.getSnapshot = u, sr(t) && or(l);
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
      return !St(l, e);
    } catch {
      return !0;
    }
  }
  function or(l) {
    var t = lu(l, 2);
    t !== null && mt(t, l, 2);
  }
  function wc(l) {
    var t = ut();
    if (typeof l == "function") {
      var e = l;
      if (l = e(), ru) {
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
      lastRenderedReducer: ye,
      lastRenderedState: l
    }, t;
  }
  function rr(l, t, e, u) {
    return l.baseState = e, Kc(
      l,
      hl,
      typeof u == "function" ? u : ye
    );
  }
  function Cv(l, t, e, u, a) {
    if ($n(l)) throw Error(h(485));
    if (l = t.action, l !== null) {
      var n = {
        payload: a,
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
      R.T !== null ? e(!0) : n.isTransition = !1, u(n), e = t.pending, e === null ? (n.next = t.pending = n, dr(t, n)) : (n.next = e.next, t.pending = e.next = n);
    }
  }
  function dr(l, t) {
    var e = t.action, u = t.payload, a = l.state;
    if (t.isTransition) {
      var n = R.T, i = {};
      i.types = n !== null ? n.types : null, R.T = i;
      try {
        var c = e(a, u), f = R.S;
        f !== null && f(i, c), mr(l, t, c);
      } catch (m) {
        Fc(l, t, m);
      } finally {
        n !== null && i.types !== null && (n.types = i.types), R.T = n;
      }
    } else
      try {
        n = e(a, u), mr(l, t, n);
      } catch (m) {
        Fc(l, t, m);
      }
  }
  function mr(l, t, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(u) {
        vr(l, t, u);
      },
      function(u) {
        return Fc(l, t, u);
      }
    ) : vr(l, t, e);
  }
  function vr(l, t, e) {
    t.status = "fulfilled", t.value = e, yr(t), l.state = e, t = l.pending, t !== null && (e = t.next, e === t ? l.pending = null : (e = e.next, t.next = e, dr(l, e)));
  }
  function Fc(l, t, e) {
    var u = l.pending;
    if (l.pending = null, u !== null) {
      u = u.next;
      do
        t.status = "rejected", t.reason = e, yr(t), t = t.next;
      while (t !== u);
    }
    l.action = null;
  }
  function yr(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function hr(l, t) {
    return t;
  }
  function gr(l, t) {
    if (F) {
      var e = Sl.formState;
      if (e !== null) {
        l: {
          var u = K;
          if (F) {
            if (El) {
              t: {
                for (var a = El, n = Ct; a.nodeType !== 8; ) {
                  if (!n) {
                    a = null;
                    break t;
                  }
                  if (a = xt(
                    a.nextSibling
                  ), a === null) {
                    a = null;
                    break t;
                  }
                }
                n = a.data, a = n === "F!" || n === "F" ? a : null;
              }
              if (a) {
                El = xt(
                  a.nextSibling
                ), u = a.data === "F!";
                break l;
              }
            }
            De(u);
          }
          u = !1;
        }
        u && (t = e[0]);
      }
    }
    return e = ut(), e.memoizedState = e.baseState = t, u = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: hr,
      lastRenderedState: t
    }, e.queue = u, e = qr.bind(
      null,
      K,
      u
    ), u.dispatch = e, u = wc(!1), n = lf.bind(
      null,
      K,
      !1,
      u.queue
    ), u = ut(), a = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, u.queue = a, e = Cv.bind(
      null,
      K,
      a,
      n,
      e
    ), a.dispatch = e, u.memoizedState = l, [t, e, !1];
  }
  function Sr(l) {
    var t = pl();
    return br(t, hl, l);
  }
  function br(l, t, e) {
    if (t = Kc(
      l,
      t,
      hr
    )[0], l = wn(ye)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var u = Ha(t);
      } catch (i) {
        throw i === Yu ? Yn : i;
      }
    else u = t;
    t = pl();
    var a = t.queue, n = a.dispatch;
    return e !== t.memoizedState && (K.flags |= 2048, Qu(
      9,
      { destroy: void 0 },
      Uv.bind(null, a, e),
      null
    )), [u, n, l];
  }
  function Uv(l, t) {
    l.action = t;
  }
  function Tr(l) {
    var t = pl(), e = hl;
    if (e !== null)
      return br(t, e, l);
    pl(), t = t.memoizedState, e = pl();
    var u = e.queue.dispatch;
    return e.memoizedState = l, [t, u, !1];
  }
  function Qu(l, t, e, u) {
    return l = { tag: l, create: e, deps: u, inst: t, next: null }, t = K.updateQueue, t === null && (t = Kn(), K.updateQueue = t), e = t.lastEffect, e === null ? t.lastEffect = l.next = l : (u = e.next, e.next = l, l.next = u, t.lastEffect = l), l;
  }
  function Er() {
    return pl().memoizedState;
  }
  function Fn(l, t, e, u) {
    var a = ut();
    K.flags |= l, a.memoizedState = Qu(
      1 | t,
      { destroy: void 0 },
      e,
      u === void 0 ? null : u
    );
  }
  function Wn(l, t, e, u) {
    var a = pl();
    u = u === void 0 ? null : u;
    var n = a.memoizedState.inst;
    hl !== null && u !== null && Gc(u, hl.memoizedState.deps) ? a.memoizedState = Qu(t, n, e, u) : (K.flags |= l, a.memoizedState = Qu(
      1 | t,
      n,
      e,
      u
    ));
  }
  function zr(l, t) {
    Fn(8390656, 8, l, t);
  }
  function Wc(l, t) {
    Wn(2048, 8, l, t);
  }
  function xv(l) {
    K.flags |= 4;
    var t = K.updateQueue;
    if (t === null)
      t = Kn(), K.updateQueue = t, t.events = [l];
    else {
      var e = t.events;
      e === null ? t.events = [l] : e.push(l);
    }
  }
  function _r(l) {
    var t = pl().memoizedState;
    return xv({ ref: t, nextImpl: l }), function() {
      if ((rl & 2) !== 0) throw Error(h(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Or(l, t) {
    return Wn(4, 2, l, t);
  }
  function Nr(l, t) {
    return Wn(4, 4, l, t);
  }
  function Ar(l, t) {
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
  function Dr(l, t, e) {
    e = e != null ? e.concat([l]) : null, Wn(4, 4, Ar.bind(null, t, l), e);
  }
  function $c() {
  }
  function pr(l, t) {
    var e = pl();
    t = t === void 0 ? null : t;
    var u = e.memoizedState;
    return t !== null && Gc(t, u[1]) ? u[0] : (e.memoizedState = [l, t], l);
  }
  function Mr(l, t) {
    var e = pl();
    t = t === void 0 ? null : t;
    var u = e.memoizedState;
    if (t !== null && Gc(t, u[1]))
      return u[0];
    if (u = l(), ru) {
      ze(!0);
      try {
        l();
      } finally {
        ze(!1);
      }
    }
    return e.memoizedState = [u, t], u;
  }
  function kc(l, t, e) {
    return e === void 0 || (ve & 1073741824) !== 0 && (ul & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = e, l = Gd(), K.lanes |= l, Ge |= l, e);
  }
  function Cr(l, t, e, u) {
    return St(e, t) ? e : Re.current !== null ? (l = kc(l, e, u), St(l, t) || (Rl = !0), l) : (ve & 106) === 0 || (ve & 1073741824) !== 0 && (ul & 261930) === 0 ? (Rl = !0, l.memoizedState = e) : (l = Gd(), K.lanes |= l, Ge |= l, t);
  }
  function Ur(l, t, e, u, a) {
    var n = Z.p;
    Z.p = n !== 0 && 8 > n ? n : 8;
    var i = R.T, c = {};
    c.types = i !== null ? i.types : null, R.T = c, lf(l, !1, t, e);
    try {
      var f = a(), m = R.S;
      if (m !== null && m(c, f), f !== null && typeof f == "object" && typeof f.then == "function") {
        var g = Dv(
          f,
          u
        );
        qa(
          l,
          t,
          g,
          _t(l)
        );
      } else
        qa(
          l,
          t,
          u,
          _t(l)
        );
    } catch (E) {
      qa(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: E },
        _t()
      );
    } finally {
      Z.p = n, i !== null && c.types !== null && (i.types = c.types), R.T = i;
    }
  }
  function Rv() {
  }
  function Ic(l, t, e, u) {
    if (l.tag !== 5) throw Error(h(476));
    var a = xr(l).queue;
    Ur(
      l,
      a,
      t,
      ae,
      e === null ? Rv : function() {
        return Rr(l), e(u);
      }
    );
  }
  function xr(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ae,
      baseState: ae,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ye,
        lastRenderedState: ae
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
        lastRenderedReducer: ye,
        lastRenderedState: e
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function Rr(l) {
    var t = xr(l);
    t.next === null && (t = l.alternate.memoizedState), qa(
      l,
      t.next.queue,
      {},
      _t()
    );
  }
  function Pc() {
    return wl(ia);
  }
  function jr() {
    return pl().memoizedState;
  }
  function Hr() {
    return pl().memoizedState;
  }
  function jv(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var e = _t();
          l = Ue(e);
          var u = xe(t, l, e);
          u !== null && (mt(u, t, e), Ca(u, t, e)), t = { cache: Dc() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Hv(l, t, e) {
    var u = _t();
    e = {
      lane: u,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, $n(l) ? Yr(t, e) : (e = Sc(l, t, e, u), e !== null && (mt(e, l, u), Br(e, t, u)));
  }
  function qr(l, t, e) {
    var u = _t();
    qa(l, t, e, u);
  }
  function qa(l, t, e, u) {
    var a = {
      lane: u,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if ($n(l)) Yr(t, a);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var i = t.lastRenderedState, c = n(i, e);
          if (a.hasEagerState = !0, a.eagerState = c, St(c, i))
            return Dn(l, t, a, 0), Sl === null && An(), !1;
        } catch {
        }
      if (e = Sc(l, t, a, u), e !== null)
        return mt(e, l, u), Br(e, t, u), !0;
    }
    return !1;
  }
  function lf(l, t, e, u) {
    if (u = {
      lane: 2,
      revertLane: Kf(),
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, $n(l)) {
      if (t) throw Error(h(479));
    } else
      t = Sc(
        l,
        e,
        u,
        2
      ), t !== null && mt(t, l, 2);
  }
  function $n(l) {
    var t = l.alternate;
    return l === K || t !== null && t === K;
  }
  function Yr(l, t) {
    Gu = Vn = !0;
    var e = l.pending;
    e === null ? t.next = t : (t.next = e.next, e.next = t), l.pending = t;
  }
  function Br(l, t, e) {
    if ((e & 4194048) !== 0) {
      var u = t.lanes;
      u &= l.pendingLanes, e |= u, t.lanes = e, Bs(l, e);
    }
  }
  var kn = {
    readContext: wl,
    use: Jn,
    useCallback: Al,
    useContext: Al,
    useEffect: Al,
    useImperativeHandle: Al,
    useLayoutEffect: Al,
    useInsertionEffect: Al,
    useMemo: Al,
    useReducer: Al,
    useRef: Al,
    useState: Al,
    useDebugValue: Al,
    useDeferredValue: Al,
    useTransition: Al,
    useSyncExternalStore: Al,
    useId: Al,
    useHostTransitionStatus: Al,
    useFormState: Al,
    useActionState: Al,
    useOptimistic: Al,
    useMemoCache: Al,
    useCacheRefresh: Al,
    useEffectEvent: Al
  }, Gr = {
    readContext: wl,
    use: Jn,
    useCallback: function(l, t) {
      return ut().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: wl,
    useEffect: zr,
    useImperativeHandle: function(l, t, e) {
      e = e != null ? e.concat([l]) : null, Fn(
        4194308,
        4,
        Ar.bind(null, t, l),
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
      var e = ut();
      t = t === void 0 ? null : t;
      var u = l();
      if (ru) {
        ze(!0);
        try {
          l();
        } finally {
          ze(!1);
        }
      }
      return e.memoizedState = [u, t], u;
    },
    useReducer: function(l, t, e) {
      var u = ut();
      if (e !== void 0) {
        var a = e(t);
        if (ru) {
          ze(!0);
          try {
            e(t);
          } finally {
            ze(!1);
          }
        }
      } else a = t;
      return u.memoizedState = u.baseState = a, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: a
      }, u.queue = l, l = l.dispatch = Hv.bind(
        null,
        K,
        l
      ), [u.memoizedState, l];
    },
    useRef: function(l) {
      var t = ut();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = wc(l);
      var t = l.queue, e = qr.bind(null, K, t);
      return t.dispatch = e, [l.memoizedState, e];
    },
    useDebugValue: $c,
    useDeferredValue: function(l, t) {
      var e = ut();
      return kc(e, l, t);
    },
    useTransition: function() {
      var l = wc(!1);
      return l = Ur.bind(
        null,
        K,
        l.queue,
        !0,
        !1
      ), ut().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, e) {
      var u = K, a = ut();
      if (F) {
        if (e === void 0)
          throw Error(h(407));
        e = e();
      } else {
        if (e = t(), Sl === null)
          throw Error(h(349));
        (ul & 127) !== 0 || ir(u, t, e);
      }
      a.memoizedState = e;
      var n = { value: e, getSnapshot: t };
      return a.queue = n, zr(fr.bind(null, u, n, l), [
        l
      ]), u.flags |= 2048, Qu(
        9,
        { destroy: void 0 },
        cr.bind(
          null,
          u,
          n,
          e,
          t
        ),
        null
      ), e;
    },
    useId: function() {
      var l = ut(), t = Sl.identifierPrefix;
      if (F) {
        var e = Jt, u = Kt;
        e = (u & ~(1 << 32 - ht(u) - 1)).toString(32) + e, t = "_" + t + "R_" + e, e = Ln++, 0 < e && (t += "H" + e.toString(32)), t += "_";
      } else
        e = pv++, t = "_" + t + "r_" + e.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: Pc,
    useFormState: gr,
    useActionState: gr,
    useOptimistic: function(l) {
      var t = ut();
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
        K,
        !0,
        e
      ), e.dispatch = t, [l, t];
    },
    useMemoCache: Lc,
    useCacheRefresh: function() {
      return ut().memoizedState = jv.bind(
        null,
        K
      );
    },
    useEffectEvent: function(l) {
      var t = ut(), e = { impl: l };
      return t.memoizedState = e, function() {
        if ((rl & 2) !== 0)
          throw Error(h(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, Xr = {
    readContext: wl,
    use: Jn,
    useCallback: pr,
    useContext: wl,
    useEffect: Wc,
    useImperativeHandle: Dr,
    useInsertionEffect: Or,
    useLayoutEffect: Nr,
    useMemo: Mr,
    useReducer: wn,
    useRef: Er,
    useState: function() {
      return wn(ye);
    },
    useDebugValue: $c,
    useDeferredValue: function(l, t) {
      var e = pl();
      return Cr(
        e,
        hl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = wn(ye)[0], t = pl().memoizedState;
      return [
        typeof l == "boolean" ? l : Ha(l),
        t
      ];
    },
    useSyncExternalStore: nr,
    useId: jr,
    useHostTransitionStatus: Pc,
    useFormState: Sr,
    useActionState: Sr,
    useOptimistic: function(l, t) {
      var e = pl();
      return rr(e, hl, l, t);
    },
    useMemoCache: Lc,
    useCacheRefresh: Hr,
    useEffectEvent: _r
  }, qv = {
    readContext: wl,
    use: Jn,
    useCallback: pr,
    useContext: wl,
    useEffect: Wc,
    useImperativeHandle: Dr,
    useInsertionEffect: Or,
    useLayoutEffect: Nr,
    useMemo: Mr,
    useReducer: Jc,
    useRef: Er,
    useState: function() {
      return Jc(ye);
    },
    useDebugValue: $c,
    useDeferredValue: function(l, t) {
      var e = pl();
      return hl === null ? kc(e, l, t) : Cr(
        e,
        hl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Jc(ye)[0], t = pl().memoizedState;
      return [
        typeof l == "boolean" ? l : Ha(l),
        t
      ];
    },
    useSyncExternalStore: nr,
    useId: jr,
    useHostTransitionStatus: Pc,
    useFormState: Tr,
    useActionState: Tr,
    useOptimistic: function(l, t) {
      var e = pl();
      return hl !== null ? rr(e, hl, l, t) : (e.baseState = l, [l, e.queue.dispatch]);
    },
    useMemoCache: Lc,
    useCacheRefresh: Hr,
    useEffectEvent: _r
  };
  function tf(l, t, e, u) {
    t = l.memoizedState, e = e(u, t), e = e == null ? t : X({}, t, e), l.memoizedState = e, l.lanes === 0 && (l.updateQueue.baseState = e);
  }
  var ef = {
    enqueueSetState: function(l, t, e) {
      l = l._reactInternals;
      var u = _t(), a = Ue(u);
      a.payload = t, e != null && (a.callback = e), t = xe(l, a, u), t !== null && (mt(t, l, u), Ca(t, l, u));
    },
    enqueueReplaceState: function(l, t, e) {
      l = l._reactInternals;
      var u = _t(), a = Ue(u);
      a.tag = 1, a.payload = t, e != null && (a.callback = e), t = xe(l, a, u), t !== null && (mt(t, l, u), Ca(t, l, u));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var e = _t(), u = Ue(e);
      u.tag = 2, t != null && (u.callback = t), t = xe(l, u, e), t !== null && (mt(t, l, e), Ca(t, l, e));
    }
  };
  function Qr(l, t, e, u, a, n, i) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(u, n, i) : t.prototype && t.prototype.isPureReactComponent ? !za(e, u) || !za(a, n) : !0;
  }
  function Zr(l, t, e, u) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(e, u), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(e, u), t.state !== l && ef.enqueueReplaceState(t, t.state, null);
  }
  function du(l, t) {
    var e = t;
    if ("ref" in t) {
      e = {};
      for (var u in t)
        u !== "ref" && (e[u] = t[u]);
    }
    if (l = l.defaultProps) {
      e === t && (e = X({}, e));
      for (var a in l)
        e[a] === void 0 && (e[a] = l[a]);
    }
    return e;
  }
  function Vr(l) {
    Nn(l);
  }
  function Lr(l) {
    console.error(l);
  }
  function Kr(l) {
    Nn(l);
  }
  function In(l, t) {
    try {
      var e = l.onUncaughtError;
      e(t.value, { componentStack: t.stack });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function Jr(l, t, e) {
    try {
      var u = l.onCaughtError;
      u(e.value, {
        componentStack: e.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function uf(l, t, e) {
    return e = Ue(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      In(l, t);
    }, e;
  }
  function wr(l) {
    return l = Ue(l), l.tag = 3, l;
  }
  function Fr(l, t, e, u) {
    var a = e.type.getDerivedStateFromError;
    if (typeof a == "function") {
      var n = u.value;
      l.payload = function() {
        return a(n);
      }, l.callback = function() {
        Jr(t, e, u);
      };
    }
    var i = e.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (l.callback = function() {
      Jr(t, e, u), typeof a != "function" && (Xe === null ? Xe = /* @__PURE__ */ new Set([this]) : Xe.add(this));
      var c = u.stack;
      this.componentDidCatch(u.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function Yv(l, t, e, u, a) {
    if (e.flags |= 32768, u !== null && typeof u == "object" && typeof u.then == "function") {
      if (t = e.alternate, t !== null && au(
        t,
        e,
        a,
        !0
      ), e = Fl.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return lt === null ? bi() : e.alternate === null && Dl === 0 && (Dl = 3), e.flags &= -257, e.flags |= 65536, e.lanes = a, u === Bn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? e.updateQueue = /* @__PURE__ */ new Set([u]) : t.add(u), Zf(l, u, a)), !1;
          case 22:
            return e.flags |= 65536, u === Bn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([u])
            }, e.updateQueue = t) : (e = t.retryQueue, e === null ? t.retryQueue = /* @__PURE__ */ new Set([u]) : e.add(u)), Zf(l, u, a)), !1;
        }
        throw Error(h(435, e.tag));
      }
      return Zf(l, u, a), bi(), !1;
    }
    if (F)
      return t = Fl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = a, u !== _c && (l = Error(h(422), { cause: u }), Na(Dt(l, e)))) : (u !== _c && (t = Error(h(423), {
        cause: u
      }), Na(
        Dt(t, e)
      )), l = l.current.alternate, l.flags |= 65536, a &= -a, l.lanes |= a, u = Dt(u, e), a = uf(
        l.stateNode,
        u,
        a
      ), Rc(l, a), Dl !== 4 && (Dl = 2)), !1;
    var n = Error(h(520), { cause: u });
    if (n = Dt(n, e), La === null ? La = [n] : La.push(n), Dl !== 4 && (Dl = 2), t === null) return !0;
    u = Dt(u, e), e = t;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, l = a & -a, e.lanes |= l, l = uf(e.stateNode, u, l), Rc(e, l), !1;
        case 1:
          if (t = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Xe === null || !Xe.has(n))))
            return e.flags |= 65536, a &= -a, e.lanes |= a, a = wr(a), Fr(
              a,
              l,
              e,
              u
            ), Rc(e, a), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var af = Error(h(461)), Rl = !1;
  function ql(l, t, e, u) {
    t.child = l === null ? Io(t, null, e, u) : ou(
      t,
      l.child,
      e,
      u
    );
  }
  function Wr(l, t, e, u, a) {
    e = e.render;
    var n = t.ref;
    if ("ref" in u) {
      var i = {};
      for (var c in u)
        c !== "ref" && (i[c] = u[c]);
    } else i = u;
    return nu(t), u = Xc(
      l,
      t,
      e,
      i,
      n,
      a
    ), c = Qc(), l !== null && !Rl ? (Zc(l, t, a), he(l, t, a)) : (F && c && Un(t), t.flags |= 1, ql(l, t, u, a), t.child);
  }
  function $r(l, t, e, u, a) {
    if (l === null) {
      var n = e.type;
      return typeof n == "function" && !bc(n) && n.defaultProps === void 0 && e.compare === null ? (t.tag = 15, t.type = n, kr(
        l,
        t,
        n,
        u,
        a
      )) : (l = Mn(
        e.type,
        null,
        u,
        t,
        t.mode,
        a
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !mf(l, a)) {
      var i = n.memoizedProps;
      if (e = e.compare, e = e !== null ? e : za, e(i, u) && l.ref === t.ref)
        return he(l, t, a);
    }
    return t.flags |= 1, l = oe(n, u), l.ref = t.ref, l.return = t, t.child = l;
  }
  function kr(l, t, e, u, a) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (za(n, u) && l.ref === t.ref)
        if (Rl = !1, t.pendingProps = u = n, mf(l, a))
          (l.flags & 131072) !== 0 && (Rl = !0);
        else
          return t.lanes = l.lanes, he(l, t, a);
    }
    return nf(
      l,
      t,
      e,
      u,
      a
    );
  }
  function Ir(l, t, e, u) {
    var a = u.children, n = l !== null ? l.memoizedState : null;
    if (l === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), u.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | e : e, l !== null) {
          for (u = t.child = l.child, a = 0; u !== null; )
            a = a | u.lanes | u.childLanes, u = u.sibling;
          u = a & ~n;
        } else u = 0, t.child = null;
        return Pr(
          l,
          t,
          n,
          e,
          u
        );
      }
      if ((e & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && qn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? tr(t, n) : Hc(), er(t);
      else
        return u = t.lanes = 536870912, Pr(
          l,
          t,
          n !== null ? n.baseLanes | e : e,
          e,
          u
        );
    } else
      n !== null ? (qn(t, n.cachePool), tr(t, n), He(), t.memoizedState = null) : (l !== null && qn(t, null), Hc(), He());
    return ql(l, t, a, e), t.child;
  }
  function Ya(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Pr(l, t, e, u, a) {
    var n = Mc();
    return n = n === null ? null : { parent: Ul._currentValue, pool: n }, t.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, l !== null && qn(t, null), Hc(), er(t), l !== null && au(l, t, u, !0), t.childLanes = a, null;
  }
  function Pn(l, t) {
    return t = li(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function ld(l, t, e) {
    return ou(t, l.child, null, e), l = Pn(t, t.pendingProps), l.flags |= 2, bt(t), t.memoizedState = null, l;
  }
  function Bv(l, t, e) {
    var u = t.pendingProps, a = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (F) {
        if (u.mode === "hidden")
          return l = Pn(t, u), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Ya(null, l);
        if (Yc(t), (l = El) ? (l = Am(
          l,
          Ct
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Ne !== null ? { id: Kt, overflow: Jt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Yo(l), e.return = t, t.child = e, Xl = t, El = null)) : l = null, l === null) throw De(t);
        return t.lanes = 536870912, null;
      }
      return Pn(t, u);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var i = n.dehydrated;
      if (Yc(t), a)
        if (t.flags & 256)
          t.flags &= -257, t = ld(
            l,
            t,
            e
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(h(558));
      else if (Rl || au(l, t, e, !1), a = (e & l.childLanes) !== 0, Rl || a) {
        if (Re.current === null) {
          if (u = Sl, u !== null && (i = Gs(u, e), i !== 0 && i !== n.retryLane))
            throw n.retryLane = i, lu(l, i), mt(u, l, i), af;
          bi();
        }
        t = ld(
          l,
          t,
          e
        );
      } else
        l = n.treeContext, El = xt(i.nextSibling), Xl = t, F = !0, Ae = null, Ct = !1, l !== null && Xo(t, l), t = Pn(t, u), t.flags |= 134221824;
      return t;
    }
    return l = oe(l.child, {
      mode: u.mode,
      children: u.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function Zu(l, t) {
    var e = t.ref;
    if (e === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(h(284));
      (l === null || l.ref !== e) && (t.flags |= 4194816);
    }
  }
  function nf(l, t, e, u, a) {
    return nu(t), e = Xc(
      l,
      t,
      e,
      u,
      void 0,
      a
    ), u = Qc(), l !== null && !Rl ? (Zc(l, t, a), he(l, t, a)) : (F && u && Un(t), t.flags |= 1, ql(l, t, e, a), t.child);
  }
  function td(l, t, e, u, a, n) {
    return nu(t), t.updateQueue = null, e = ar(
      t,
      u,
      e,
      a
    ), ur(l), u = Qc(), l !== null && !Rl ? (Zc(l, t, n), he(l, t, n)) : (F && u && Un(t), t.flags |= 1, ql(l, t, e, n), t.child);
  }
  function ed(l, t, e, u, a) {
    if (nu(t), t.stateNode === null) {
      var n = xu, i = e.contextType;
      typeof i == "object" && i !== null && (n = wl(i)), n = new e(u, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = ef, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = u, n.state = t.memoizedState, n.refs = {}, Uc(t), i = e.contextType, n.context = typeof i == "object" && i !== null ? wl(i) : xu, n.state = t.memoizedState, i = e.getDerivedStateFromProps, typeof i == "function" && (tf(
        t,
        e,
        i,
        u
      ), n.state = t.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && ef.enqueueReplaceState(n, n.state, null), xa(t, u, n, a), Ua(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), u = !0;
    } else if (l === null) {
      n = t.stateNode;
      var c = t.memoizedProps, f = du(e, c);
      n.props = f;
      var m = n.context, g = e.contextType;
      i = xu, typeof g == "object" && g !== null && (i = wl(g));
      var E = e.getDerivedStateFromProps;
      g = typeof E == "function" || typeof n.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, g || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c || m !== i) && Zr(
        t,
        n,
        u,
        i
      ), Ce = !1;
      var r = t.memoizedState;
      n.state = r, xa(t, u, n, a), Ua(), m = t.memoizedState, c || r !== m || Ce ? (typeof E == "function" && (tf(
        t,
        e,
        E,
        u
      ), m = t.memoizedState), (f = Ce || Qr(
        t,
        e,
        f,
        u,
        r,
        m,
        i
      )) ? (g || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = u, t.memoizedState = m), n.props = u, n.state = m, n.context = i, u = f) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), u = !1);
    } else {
      n = t.stateNode, xc(l, t), i = t.memoizedProps, g = du(e, i), n.props = g, E = t.pendingProps, r = n.context, m = e.contextType, f = xu, typeof m == "object" && m !== null && (f = wl(m)), c = e.getDerivedStateFromProps, (m = typeof c == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== E || r !== f) && Zr(
        t,
        n,
        u,
        f
      ), Ce = !1, r = t.memoizedState, n.state = r, xa(t, u, n, a), Ua();
      var y = t.memoizedState;
      i !== E || r !== y || Ce || l !== null && l.dependencies !== null && jn(l.dependencies) ? (typeof c == "function" && (tf(
        t,
        e,
        c,
        u
      ), y = t.memoizedState), (g = Ce || Qr(
        t,
        e,
        g,
        u,
        r,
        y,
        f
      ) || l !== null && l.dependencies !== null && jn(l.dependencies)) ? (m || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(u, y, f), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        u,
        y,
        f
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && r === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && r === l.memoizedState || (t.flags |= 1024), t.memoizedProps = u, t.memoizedState = y), n.props = u, n.state = y, n.context = f, u = g) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && r === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && r === l.memoizedState || (t.flags |= 1024), u = !1);
    }
    return n = u, Zu(l, t), u = (t.flags & 128) !== 0, n || u ? (n = t.stateNode, e = u && typeof e.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && u ? (t.child = ou(
      t,
      l.child,
      null,
      a
    ), t.child = ou(
      t,
      null,
      e,
      a
    )) : ql(l, t, e, a), t.memoizedState = n.state, l = t.child) : l = he(
      l,
      t,
      a
    ), l;
  }
  function ud(l, t, e, u) {
    return eu(), t.flags |= 256, ql(l, t, e, u), t.child;
  }
  var cf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function ff(l) {
    return { baseLanes: l, cachePool: Jo() };
  }
  function sf(l, t, e) {
    return l = l !== null ? l.childLanes & ~e : 0, t && (l |= zt), l;
  }
  function ad(l, t, e) {
    var u = t.pendingProps, a = !1, n = (t.flags & 128) !== 0, i;
    if ((i = n) || (i = l !== null && l.memoizedState === null ? !1 : (Wl.current & 2) !== 0), i && (a = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (F) {
        if (a ? je(t) : He(), (l = El) ? (l = Am(
          l,
          Ct
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Ne !== null ? { id: Kt, overflow: Jt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Yo(l), e.return = t, t.child = e, Xl = t, El = null)) : l = null, l === null) throw De(t);
        return fs(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = u.children, u = u.fallback, a ? (He(), a = t.mode, n = li(
        { mode: "hidden", children: n },
        a
      ), u = tu(
        u,
        a,
        e,
        null
      ), n.return = t, u.return = t, n.sibling = u, t.child = n, u = t.child, u.memoizedState = ff(e), u.childLanes = sf(
        l,
        i,
        e
      ), t.memoizedState = cf, Ya(null, u)) : (je(t), of(t, n));
    }
    var c = l.memoizedState;
    if (c !== null) {
      var f = c.dehydrated;
      if (f !== null)
        return Gv(
          l,
          t,
          n,
          i,
          u,
          f,
          c,
          e
        );
    }
    return a ? (He(), a = u.fallback, n = t.mode, c = l.child, f = c.sibling, u = oe(c, {
      mode: "hidden",
      children: u.children
    }), u.subtreeFlags = c.subtreeFlags & 1206910976, f !== null ? a = oe(f, a) : (a = tu(
      a,
      n,
      e,
      null
    ), a.flags |= 2), a.return = t, u.return = t, u.sibling = a, t.child = u, Ya(null, u), u = t.child, a = l.child.memoizedState, a === null ? a = ff(e) : (n = a.cachePool, n !== null ? (c = Ul._currentValue, n = n.parent !== c ? { parent: c, pool: c } : n) : n = Jo(), a = {
      baseLanes: a.baseLanes | e,
      cachePool: n
    }), u.memoizedState = a, u.childLanes = sf(
      l,
      i,
      e
    ), t.memoizedState = cf, Ya(l.child, u)) : (je(t), e = l.child, l = e.sibling, e = oe(e, {
      mode: "visible",
      children: u.children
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
    return ou(t, l.child, null, e), l = of(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function Gv(l, t, e, u, a, n, i, c) {
    if (e)
      return t.flags & 256 ? (je(t), t.flags &= -257, ti(
        l,
        t,
        c
      )) : t.memoizedState !== null ? (He(), t.child = l.child, t.flags |= 128, null) : (He(), n = a.fallback, i = t.mode, a = li(
        { mode: "visible", children: a.children },
        i
      ), n = tu(
        n,
        i,
        c,
        null
      ), n.flags |= 2, a.return = t, n.return = t, a.sibling = n, t.child = a, ou(t, l.child, null, c), a = t.child, a.memoizedState = ff(c), a.childLanes = sf(
        l,
        u,
        c
      ), t.memoizedState = cf, Ya(null, a));
    if (je(t), fs(n)) {
      if (u = n.nextSibling && n.nextSibling.dataset, u) var f = u.dgst;
      return u = f, u !== "" && (a = Error(h(419)), a.stack = "", a.digest = u, Na({ value: a, source: null, stack: null })), ti(
        l,
        t,
        c
      );
    }
    if (Rl || au(l, t, c, !1), u = (c & l.childLanes) !== 0, Rl || u) {
      if (Re.current !== null)
        return ti(
          l,
          t,
          c
        );
      if (u = Sl, u !== null && (a = Gs(
        u,
        c
      ), a !== 0 && a !== i.retryLane))
        throw i.retryLane = a, lu(l, a), mt(u, l, a), af;
      return cs(n) || bi(), ti(
        l,
        t,
        c
      );
    }
    return cs(n) ? (t.flags |= 192, t.child = l.child, null) : (l = i.treeContext, El = xt(n.nextSibling), Xl = t, F = !0, Ae = null, Ct = !1, l !== null && Xo(t, l), t = of(
      t,
      a.children
    ), t.flags |= 134221824, t);
  }
  function nd(l, t, e) {
    l.lanes |= t;
    var u = l.alternate;
    u !== null && (u.lanes |= t), Rn(l.return, t, e);
  }
  function id(l) {
    for (var t = null; l !== null; ) {
      var e = l.alternate;
      e !== null && Zn(e) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function ei(l, t, e, u, a, n) {
    var i = l.memoizedState;
    i === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: u,
      tail: e,
      tailMode: a,
      treeForkCount: n
    } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = u, i.tail = e, i.tailMode = a, i.treeForkCount = n);
  }
  function rf(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var e = t.sibling;
      t.sibling = l.child, l.child = t, t = e;
    }
  }
  function df(l, t, e) {
    var u = t.pendingProps, a = u.revealOrder, n = u.tail;
    u = u.children;
    var i = Wl.current;
    if (t.flags & 128)
      return Ra(t, i), null;
    var c = (i & 2) !== 0;
    if (c ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, Ra(t, i), a === "backwards" && l !== null ? (rf(l), ql(l, t, u, e), rf(l)) : ql(l, t, u, e), u = F ? Oa : 0, !c && l !== null && (l.flags & 128) !== 0)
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
    switch (a) {
      case "backwards":
        e = id(t.child), e === null ? (a = t.child, t.child = null) : (a = e.sibling, e.sibling = null, rf(t)), ei(
          t,
          !0,
          a,
          null,
          n,
          u
        );
        break;
      case "unstable_legacy-backwards":
        for (e = null, a = t.child, t.child = null; a !== null; ) {
          if (l = a.alternate, l !== null && Zn(l) === null) {
            t.child = a;
            break;
          }
          l = a.sibling, a.sibling = e, e = a, a = l;
        }
        ei(
          t,
          !0,
          e,
          null,
          n,
          u
        );
        break;
      case "together":
        ei(
          t,
          !1,
          null,
          null,
          void 0,
          u
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        e = id(t.child), e === null ? (a = t.child, t.child = null) : (a = e.sibling, e.sibling = null), ei(
          t,
          !1,
          a,
          e,
          n,
          u
        );
    }
    return t.child;
  }
  function cd(l, t, e) {
    var u = t.pendingProps;
    return pe(t, t.type, u.value), ql(l, t, u.children, e), t.child;
  }
  function he(l, t, e) {
    if (l !== null && (t.dependencies = l.dependencies), Ge |= t.lanes, (e & t.childLanes) === 0)
      if (l !== null) {
        if (au(
          l,
          t,
          e,
          !1
        ), (e & t.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && t.child !== l.child)
      throw Error(h(153));
    if (t.child !== null) {
      for (l = t.child, e = oe(l, l.pendingProps), t.child = e, e.return = t; l.sibling !== null; )
        l = l.sibling, e = e.sibling = oe(l, l.pendingProps), e.return = t;
      e.sibling = null;
    }
    return t.child;
  }
  function mf(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && jn(l)));
  }
  function Xv(l, t, e) {
    switch (t.tag) {
      case 3:
        cn(t, t.stateNode.containerInfo), pe(t, Ul, l.memoizedState.cache), eu();
        break;
      case 27:
      case 5:
        Gi(t);
        break;
      case 4:
        cn(t, t.stateNode.containerInfo);
        break;
      case 10:
        pe(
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
        var u = t.memoizedState;
        if (u !== null) {
          if (u.dehydrated !== null)
            return je(t), t.flags |= 128, null;
          u = au(
            l,
            t,
            e,
            !1
          );
          var a = t.child.childLanes;
          return u || (e & a) !== 0 ? ad(l, t, e) : (je(t), l = he(
            l,
            t,
            e
          ), l !== null ? l.sibling : null);
        }
        je(t);
        break;
      case 19:
        if (t.flags & 128)
          return df(
            l,
            t,
            e
          );
        if (a = (l.flags & 128) !== 0, u = (e & t.childLanes) !== 0, u || (au(
          l,
          t,
          e,
          !1
        ), u = (e & t.childLanes) !== 0), a) {
          if (u)
            return df(
              l,
              t,
              e
            );
          t.flags |= 128;
        }
        if (a = t.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), Ra(t, Wl.current), u) break;
        return null;
      case 22:
        return t.lanes = 0, Ir(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        pe(t, Ul, l.memoizedState.cache);
    }
    return he(l, t, e);
  }
  function fd(l, t, e) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Rl = !0;
      else {
        if (!mf(l, e) && (t.flags & 128) === 0)
          return Rl = !1, Xv(
            l,
            t,
            e
          );
        Rl = (l.flags & 131072) !== 0;
      }
    else
      Rl = !1, F && (t.flags & 1048576) !== 0 && Go(t, Oa, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var u = t.pendingProps;
          if (l = fu(t.elementType), t.type = l, typeof l == "function")
            bc(l) ? (u = du(l, u), t.tag = 1, t = ed(
              null,
              t,
              l,
              u,
              e
            )) : (t.tag = 0, t = nf(
              null,
              t,
              l,
              u,
              e
            ));
          else {
            if (l != null) {
              var a = l.$$typeof;
              if (a === p) {
                t.tag = 11, t = Wr(
                  null,
                  t,
                  l,
                  u,
                  e
                );
                break l;
              } else if (a === Q) {
                t.tag = 14, t = $r(
                  null,
                  t,
                  l,
                  u,
                  e
                );
                break l;
              } else if (a === Cl) {
                t.tag = 10, t.type = l, t = cd(
                  null,
                  t,
                  e
                );
                break l;
              }
            }
            throw t = fl(l) || l, Error(h(306, t, ""));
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
        return u = t.type, a = du(
          u,
          t.pendingProps
        ), ed(
          l,
          t,
          u,
          a,
          e
        );
      case 3:
        l: {
          if (cn(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(h(387));
          u = t.pendingProps;
          var n = t.memoizedState;
          a = n.element, xc(l, t), xa(t, u, null, e);
          var i = t.memoizedState;
          if (u = i.cache, pe(t, Ul, u), u !== n.cache && Ac(
            t,
            [Ul],
            e,
            !0
          ), Ua(), u = i.element, n.isDehydrated)
            if (n = {
              element: u,
              isDehydrated: !1,
              cache: i.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = ud(
                l,
                t,
                u,
                e
              );
              break l;
            } else if (u !== a) {
              a = Dt(
                Error(h(424)),
                t
              ), Na(a), t = ud(
                l,
                t,
                u,
                e
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, El = xt(l.firstChild), Xl = t, F = !0, Ae = null, Ct = !0, e = Io(
                t,
                null,
                u,
                e
              ), t.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
          else {
            if (eu(), u === a) {
              t = he(
                l,
                t,
                e
              );
              break l;
            }
            ql(l, t, u, e);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Zu(l, t), l === null ? (e = Rm(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = e : F || (t.stateNode = dm(
          t.type,
          t.pendingProps,
          Te.current,
          t
        )) : t.memoizedState = Rm(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Gi(t), l === null && F && (u = t.stateNode = Mm(
          t.type,
          t.pendingProps,
          Te.current
        ), Xl = t, Ct = !0, a = El, Ve(t.type) ? (ss = a, El = xt(u.firstChild)) : El = a), ql(
          l,
          t,
          t.pendingProps.children,
          e
        ), Zu(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && F && ((a = u = El) && (u = jy(
          u,
          t.type,
          t.pendingProps,
          Ct
        ), u !== null ? (t.stateNode = u, Xl = t, El = xt(u.firstChild), Ct = !1, a = !0) : a = !1), a || De(t)), Gi(t), a = t.type, n = t.pendingProps, i = l !== null ? l.memoizedProps : null, u = n.children, ls(a, n) ? u = null : i !== null && ls(a, i) && (t.flags |= 32), t.memoizedState !== null && (a = Xc(
          l,
          t,
          Mv,
          null,
          null,
          e
        ), ia._currentValue = a), Zu(l, t), ql(l, t, u, e), t.child;
      case 6:
        return l === null && F && ((l = e = El) && (e = Hy(
          e,
          t.pendingProps,
          Ct
        ), e !== null ? (t.stateNode = e, Xl = t, El = null, l = !0) : l = !1), l || De(t)), null;
      case 13:
        return ad(l, t, e);
      case 4:
        return cn(
          t,
          t.stateNode.containerInfo
        ), u = t.pendingProps, l === null ? t.child = ou(
          t,
          null,
          u,
          e
        ) : ql(l, t, u, e), t.child;
      case 11:
        return Wr(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 7:
        return u = t.pendingProps, Zu(l, t), ql(l, t, u, e), t.child;
      case 8:
        return ql(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 12:
        return ql(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 10:
        return cd(l, t, e);
      case 9:
        return a = t.type._context, u = t.pendingProps.children, nu(t), a = wl(a), u = u(a), t.flags |= 1, ql(l, t, u, e), t.child;
      case 14:
        return $r(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 15:
        return kr(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 19:
        return df(l, t, e);
      case 31:
        return Bv(l, t, e);
      case 22:
        return Ir(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        return nu(t), u = wl(Ul), l === null ? (a = Mc(), a === null && (a = Sl, n = Dc(), a.pooledCache = n, n.refCount++, n !== null && (a.pooledCacheLanes |= e), a = n), t.memoizedState = { parent: u, cache: a }, Uc(t), pe(t, Ul, a)) : ((l.lanes & e) !== 0 && (xc(l, t), xa(t, null, null, e), Ua()), a = l.memoizedState, n = t.memoizedState, a.parent !== u ? (a = { parent: u, cache: u }, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), pe(t, Ul, u)) : (u = n.cache, pe(t, Ul, u), u !== a.cache && Ac(
          t,
          [Ul],
          e,
          !0
        ))), ql(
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
        }), u = t.pendingProps, u.name != null && u.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : F && Un(t), l !== null && l.memoizedProps.name !== u.name ? t.flags |= 4194816 : Zu(l, t), ql(l, t, u.children, e), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(h(156, t.tag));
  }
  function ge(l) {
    l.flags |= 4;
  }
  function vf(l, t, e, u, a) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = e === null ? Ym(t, u) : Ym(t, u) && (u.src !== e.src || u.srcSet !== e.srcSet)), n) {
      if (l.flags |= 16777216, (a & 335544128) === a)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (Vd()) l.flags |= 8192;
        else
          throw su = Bn, Cc;
    } else l.flags &= -16777217;
  }
  function sd(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Bm(t))
      if (Vd()) l.flags |= 8192;
      else
        throw su = Bn, Cc;
  }
  function ui(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? qs() : 536870912, l.lanes |= t, wu |= t);
  }
  function Ba(l, t) {
    if (!F)
      switch (l.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var e = l.tail, u = null; e !== null; )
            e.alternate !== null && (u = e), e = e.sibling;
          u === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : u.sibling = null;
          break;
        default:
          for (t = l.tail, e = null; t !== null; )
            t.alternate !== null && (e = t), t = t.sibling;
          e === null ? l.tail = null : e.sibling = null;
      }
  }
  function zl(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, e = 0, u = 0;
    if (t)
      for (var a = l.child; a !== null; )
        e |= a.lanes | a.childLanes, u |= a.subtreeFlags & 1206910976, u |= a.flags & 1206910976, a.return = l, a = a.sibling;
    else
      for (a = l.child; a !== null; )
        e |= a.lanes | a.childLanes, u |= a.subtreeFlags, u |= a.flags, a.return = l, a = a.sibling;
    return l.subtreeFlags |= u, l.childLanes = e, t;
  }
  function Qv(l, t, e) {
    var u = t.pendingProps;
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
        return e = t.stateNode, u = null, l !== null && (u = l.memoizedState.cache), t.memoizedState.cache !== u && (t.flags |= 2048), me(Ul), bu(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (l === null || l.child === null) && (Hu(t) ? ge(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Oc())), zl(t), null;
      case 26:
        var a = t.type, n = t.memoizedState;
        return l === null ? (ge(t), n !== null ? (zl(t), sd(t, n)) : (zl(t), vf(
          t,
          a,
          null,
          u,
          e
        ))) : n ? n !== l.memoizedState ? (ge(t), zl(t), sd(t, n)) : (zl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== u && ge(t), zl(t), vf(
          t,
          a,
          l,
          u,
          e
        )), null;
      case 27:
        if (fn(t), e = Te.current, a = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== u && ge(t);
        else {
          if (!u) {
            if (t.stateNode === null)
              throw Error(h(166));
            return zl(t), t.subtreeFlags &= -33554433, null;
          }
          l = Vt.current, Hu(t) ? Qo(t) : (l = Mm(a, u, e), t.stateNode = l, ge(t));
        }
        return zl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (fn(t), a = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== u && ge(t);
        else {
          if (!u) {
            if (t.stateNode === null)
              throw Error(h(166));
            return zl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Vt.current, Hu(t))
            Qo(t);
          else {
            var i = Wa(
              Te.current
            );
            switch (n) {
              case 1:
                n = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  a
                );
                break;
              case 2:
                n = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  a
                );
                break;
              default:
                switch (a) {
                  case "svg":
                    n = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      a
                    );
                    break;
                  case "math":
                    n = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      a
                    );
                    break;
                  case "script":
                    n = i.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof u.is == "string" ? i.createElement("select", {
                      is: u.is
                    }) : i.createElement("select"), u.multiple ? n.multiple = !0 : u.size && (n.size = u.size);
                    break;
                  default:
                    n = typeof u.is == "string" ? i.createElement(a, { is: u.is }) : i.createElement(a);
                }
            }
            n[Jl] = t, n[ft] = u;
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
            l: switch (kl(n, a, u), a) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                u = !!u.autoFocus;
                break l;
              case "img":
                u = !0;
                break l;
              default:
                u = !1;
            }
            u && ge(t);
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
          l.memoizedProps !== u && ge(t);
        else {
          if (typeof u != "string" && t.stateNode === null)
            throw Error(h(166));
          if (l = Te.current, Hu(t)) {
            if (l = t.stateNode, e = t.memoizedProps, u = null, a = Xl, a !== null)
              switch (a.tag) {
                case 27:
                case 5:
                  u = a.memoizedProps;
              }
            l[Jl] = t, l = !!(l.nodeValue === e || u !== null && u.suppressHydrationWarning === !0 || fm(l.nodeValue, e)), l || De(t, !0);
          } else
            l = Wa(l).createTextNode(
              u
            ), l[Jl] = t, t.stateNode = l;
        }
        return zl(t), null;
      case 31:
        if (e = t.memoizedState, l === null || l.memoizedState !== null) {
          if (u = Hu(t), e !== null) {
            if (l === null) {
              if (!u) throw Error(h(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(h(557));
              l[Jl] = t;
            } else
              eu(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            zl(t), l = !1;
          } else
            e = Oc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), l = !0;
          if (!l)
            return t.flags & 256 ? (bt(t), t) : (bt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(h(558));
        }
        return zl(t), null;
      case 13:
        if (u = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (a = Hu(t), u !== null && u.dehydrated !== null) {
            if (l === null) {
              if (!a) throw Error(h(318));
              if (a = t.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(h(317));
              a[Jl] = t;
            } else
              eu(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            zl(t), a = !1;
          } else
            a = Oc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = a), a = !0;
          if (!a)
            return t.flags & 256 ? (bt(t), t) : (bt(t), null);
        }
        return bt(t), (t.flags & 128) !== 0 ? (t.lanes = e, t) : (e = u !== null, l = l !== null && l.memoizedState !== null, e && (u = t.child, a = null, u.alternate !== null && u.alternate.memoizedState !== null && u.alternate.memoizedState.cachePool !== null && (a = u.alternate.memoizedState.cachePool.pool), n = null, u.memoizedState !== null && u.memoizedState.cachePool !== null && (n = u.memoizedState.cachePool.pool), n !== a && (u.flags |= 2048)), e !== l && e && (t.child.flags |= 8192), ui(t, t.updateQueue), zl(t), null);
      case 4:
        return bu(), l === null && Wf(t.stateNode.containerInfo), t.flags |= 67108864, zl(t), null;
      case 10:
        return me(t.type), zl(t), null;
      case 19:
        if (Bc(t), u = t.memoizedState, u === null) return zl(t), null;
        if (a = (t.flags & 128) !== 0, n = u.rendering, n === null)
          if (a) Ba(u, !1);
          else {
            if (Dl !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = Zn(l), n !== null) {
                  for (t.flags |= 128, Ba(u, !1), l = n.updateQueue, t.updateQueue = l, ui(t, l), t.subtreeFlags = 0, l = e, e = t.child; e !== null; )
                    qo(e, l), e = e.sibling;
                  return Ra(
                    t,
                    Wl.current & 1 | 2
                  ), F && re(t, u.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            u.tail !== null && vt() > yi && (t.flags |= 128, a = !0, Ba(u, !1), t.lanes = 4194304);
          }
        else {
          if (!a)
            if (l = Zn(n), l !== null) {
              if (t.flags |= 128, a = !0, l = l.updateQueue, t.updateQueue = l, ui(t, l), Ba(u, !0), u.tail === null && u.tailMode !== "collapsed" && u.tailMode !== "visible" && !n.alternate && !F)
                return zl(t), null;
            } else
              2 * vt() - u.renderingStartTime > yi && e !== 536870912 && (t.flags |= 128, a = !0, Ba(u, !1), t.lanes = 4194304);
          u.isBackwards ? (n.sibling = t.child, t.child = n) : (l = u.last, l !== null ? l.sibling = n : t.child = n, u.last = n);
        }
        if (u.tail !== null) {
          l = u.tail;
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
          return u.rendering = l, u.tail = l.sibling, u.renderingStartTime = vt(), l.sibling = null, n = Wl.current, n = a ? n & 1 | 2 : n & 1, u.tailMode === "visible" || u.tailMode === "collapsed" || !e || F ? Ra(t, n) : (e = n, Tl(Fl, t), Tl(Wl, e), lt === null && (lt = t)), F && re(t, u.treeForkCount), l;
        }
        return zl(t), null;
      case 22:
      case 23:
        return bt(t), qc(), u = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== u && (t.flags |= 8192) : u && (t.flags |= 8192), u ? (e & 536870912) !== 0 && (t.flags & 128) === 0 && (zl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : zl(t), e = t.updateQueue, e !== null && ui(t, e.retryQueue), e = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), u = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (u = t.memoizedState.cachePool.pool), u !== e && (t.flags |= 2048), l !== null && Kl(cu), null;
      case 24:
        return e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), me(Ul), zl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, zl(t), null;
    }
    throw Error(h(156, t.tag));
  }
  function Zv(l, t) {
    switch (zc(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return me(Ul), bu(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return fn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (bt(t), t.alternate === null)
            throw Error(h(340));
          eu();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (bt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(h(340));
          eu();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Bc(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return bu(), null;
      case 10:
        return me(t.type), null;
      case 22:
      case 23:
        return bt(t), qc(), l !== null && Kl(cu), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return me(Ul), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function od(l, t) {
    switch (zc(t), t.tag) {
      case 3:
        me(Ul), bu();
        break;
      case 26:
      case 27:
      case 5:
        fn(t);
        break;
      case 4:
        bu();
        break;
      case 31:
        t.memoizedState !== null && bt(t);
        break;
      case 13:
        bt(t);
        break;
      case 19:
        Bc(t);
        break;
      case 10:
        me(t.type);
        break;
      case 22:
      case 23:
        bt(t), qc(), l !== null && Kl(cu);
        break;
      case 24:
        me(Ul);
    }
  }
  function Ga(l, t) {
    try {
      var e = t.updateQueue, u = e !== null ? e.lastEffect : null;
      if (u !== null) {
        var a = u.next;
        e = a;
        do {
          if ((e.tag & l) === l) {
            u = void 0;
            var n = e.create, i = e.inst;
            u = n(), i.destroy = u;
          }
          e = e.next;
        } while (e !== a);
      }
    } catch (c) {
      vl(t, t.return, c);
    }
  }
  function qe(l, t, e) {
    try {
      var u = t.updateQueue, a = u !== null ? u.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        u = n;
        do {
          if ((u.tag & l) === l) {
            var i = u.inst, c = i.destroy;
            if (c !== void 0) {
              i.destroy = void 0, a = t;
              var f = e, m = c;
              try {
                m();
              } catch (g) {
                vl(
                  a,
                  f,
                  g
                );
              }
            }
          }
          u = u.next;
        } while (u !== n);
      }
    } catch (g) {
      vl(t, t.return, g);
    }
  }
  function rd(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var e = l.stateNode;
      try {
        lr(t, e);
      } catch (u) {
        vl(l, l.return, u);
      }
    }
  }
  function dd(l, t, e) {
    e.props = du(
      l.type,
      l.memoizedProps
    ), e.state = l.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (u) {
      vl(l, t, u);
    }
  }
  function wt(l, t) {
    try {
      var e = l.ref;
      if (e !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var u = l.stateNode;
            break;
          case 30:
            var a = l.stateNode, n = fe(l.memoizedProps, a);
            (a.ref === null || a.ref.name !== n) && (a.ref = bm(n)), u = a.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var i = new Ot(l);
              b(
                l.child,
                !1,
                xy,
                i,
                void 0,
                void 0
              ), l.stateNode = i;
            }
            u = l.stateNode;
            break;
          default:
            u = l.stateNode;
        }
        typeof e == "function" ? l.refCleanup = e(u) : e.current = u;
      }
    } catch (c) {
      vl(l, t, c);
    }
  }
  function $l(l, t) {
    var e = l.ref, u = l.refCleanup;
    if (e !== null)
      if (typeof u == "function")
        try {
          u();
        } catch (a) {
          vl(l, t, a);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (a) {
          vl(l, t, a);
        }
      else e.current = null;
  }
  function ai(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var e = 0; e < t.length; e++)
        Nm(
          l.stateNode,
          t[e]
        );
  }
  function md(l) {
    for (var t = l.return; t !== null && (hf(t) && Nm(l.stateNode, t.stateNode), !yf(t)); )
      t = t.return;
  }
  function Xa(l) {
    for (var t = l.return; t !== null && (hf(t) && Ry(l.stateNode, t.stateNode), !yf(t)); )
      t = t.return;
  }
  function yf(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function hf(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function gf(l) {
    var t = l.type, e = l.memoizedProps, u = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          e.autoFocus && u.focus();
          break l;
        case "img":
          e.src ? u.src = e.src : e.srcSet && (u.srcset = e.srcSet);
      }
    } catch (a) {
      vl(l, l.return, a);
    }
  }
  function Sf(l, t, e) {
    try {
      var u = l.stateNode;
      vy(u, l.type, e, t), u[ft] = t;
    } catch (a) {
      vl(l, l.return, a);
    }
  }
  function vd(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Ve(l.type) || l.tag === 4;
  }
  function bf(l) {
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
  function Tf(l, t, e, u) {
    var a = l.tag;
    if (a === 5 || a === 6)
      a = l.stateNode, t ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(a, t) : (t = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, t.appendChild(a), e = e._reactRootContainer, e != null || t.onclick !== null || (t.onclick = Lt)), ai(l, u), sl = !0;
    else if (a !== 4 && (a === 27 && (ai(l, u), u = null, Ve(l.type) && (e = l.stateNode, t = null)), l = l.child, l !== null))
      for (Tf(
        l,
        t,
        e,
        u
      ), l = l.sibling; l !== null; )
        Tf(
          l,
          t,
          e,
          u
        ), l = l.sibling;
  }
  function ni(l, t, e, u) {
    var a = l.tag;
    if (a === 5 || a === 6)
      a = l.stateNode, t ? e.insertBefore(a, t) : e.appendChild(a), ai(l, u), sl = !0;
    else if (a !== 4 && (a === 27 && (ai(l, u), u = null, Ve(l.type) && (e = l.stateNode)), l = l.child, l !== null))
      for (ni(
        l,
        t,
        e,
        u
      ), l = l.sibling; l !== null; )
        ni(
          l,
          t,
          e,
          u
        ), l = l.sibling;
  }
  function yd(l) {
    var t = l.stateNode, e = l.memoizedProps;
    try {
      for (var u = l.type, a = t.attributes; a.length; )
        t.removeAttributeNode(a[0]);
      kl(t, u, e), t[Jl] = l, t[ft] = e;
    } catch (n) {
      vl(l, l.return, n);
    }
  }
  var ii = !1, Tt = null;
  function hd(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (ii = !0);
  }
  var Ft = null;
  function gd() {
    var l = Ft;
    return Ft = null, l;
  }
  var ot = 0;
  function Vu(l, t, e, u, a) {
    return ot = 0, Sd(
      l.child,
      t,
      e,
      u,
      a
    );
  }
  function Sd(l, t, e, u, a) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var i = l.stateNode;
        if (u !== null) {
          var c = us(i);
          u.push(c), c.view && (n = !0);
        } else
          n || us(i).view && (n = !0);
        ii = !0, gm(
          i,
          ot === 0 ? t : t + "_" + ot,
          e
        ), ot++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && a || Sd(
        l.child,
        t,
        e,
        u,
        a
      ) && (n = !0));
      l = l.sibling;
    }
    return n;
  }
  function Wt(l, t) {
    for (; l !== null; )
      l.tag === 5 ? Sm(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || Wt(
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
            throw Error(h(544));
          var e = t.name;
          t = se(t.default, t.share), t !== "none" && (Vu(
            l,
            e,
            t,
            null,
            !1
          ) || Wt(l.child, !1));
        }
        l = l.sibling;
      }
  }
  function Ef(l, t) {
    if (l.tag === 30) {
      var e = l.stateNode, u = l.memoizedProps, a = fe(u, e), n = se(
        u.default,
        e.paired ? u.share : u.enter
      );
      n !== "none" ? Vu(l, a, n, null, !1) ? (ci(l), e.paired || t || ku(l, u.onEnter)) : Wt(l.child, !1) : ci(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Ef(l, t), l = l.sibling;
    else ci(l);
  }
  function zf(l) {
    if (Tt !== null && Tt.size !== 0) {
      var t = Tt;
      if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var e = l.memoizedProps, u = e.name;
              if (u != null && u !== "auto") {
                var a = t.get(u);
                if (a !== void 0) {
                  var n = se(
                    e.default,
                    e.share
                  );
                  if (n !== "none" && (Vu(
                    l,
                    u,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, a.paired = n, n.paired = a, ku(l, e.onShare)) : Wt(l.child, !1)), t.delete(u), t.size === 0) break;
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
      var t = l.memoizedProps, e = fe(t, l.stateNode), u = Tt !== null ? Tt.get(e) : void 0, a = se(
        t.default,
        u !== void 0 ? t.share : t.exit
      );
      a !== "none" && (Vu(l, e, a, null, !1) ? u !== void 0 ? (a = l.stateNode, u.paired = a, a.paired = u, Tt.delete(e), ku(l, t.onShare)) : ku(l, t.onExit) : Wt(l.child, !1)), Tt !== null && zf(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        _f(l), l = l.sibling;
    else
      Tt !== null && zf(l);
  }
  function bd(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, e = fe(t, l.stateNode);
        t = se(t.default, t.update), l.flags &= -5, t !== "none" && Vu(
          l,
          e,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && bd(l);
      l = l.sibling;
    }
  }
  function Of(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, Wt(l.child, !1));
          }
          Of(l);
        }
        l = l.sibling;
      }
  }
  function fi(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, Wt(l.child, !1), Of(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        fi(l), l = l.sibling;
    else Of(l);
  }
  function Td(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? Wt(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && Td(l), l = l.sibling;
  }
  function Nf(l, t, e, u, a, n, i) {
    for (var c = !1; t !== null; ) {
      if (t.tag === 5) {
        var f = t.stateNode;
        if (n !== null && ot < n.length) {
          var m = n[ot], g = us(f);
          (m.view || g.view) && (c = !0);
          var E;
          if (E = (l.flags & 4) === 0)
            if (g.clip) E = !0;
            else {
              E = m.rect;
              var r = g.rect;
              E = E.y !== r.y || E.x !== r.x || E.height !== r.height || E.width !== r.width;
            }
          E && (l.flags |= 4), g.abs ? g = !m.abs : (m = m.rect, g = g.rect, g = m.height !== g.height || m.width !== g.width), g && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && gm(
          f,
          ot === 0 ? e : e + "_" + ot,
          a
        ), c && (l.flags & 4) !== 0 || (Ft === null && (Ft = []), Ft.push(
          f,
          ot === 0 ? u : u + "_" + ot,
          t.memoizedProps
        )), ot++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && i ? l.flags |= t.flags & 32 : Nf(
        l,
        t.child,
        e,
        u,
        a,
        n,
        i
      ) && (c = !0));
      t = t.sibling;
    }
    return c;
  }
  function Ed(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var e = l.memoizedProps, u = l.stateNode, a = fe(e, u), n = se(e.default, e.update), i;
        i = l.memoizedState, l.memoizedState = null, u = l;
        var c = l.child;
        ot = 0, a = Nf(
          u,
          c,
          a,
          a,
          n,
          i,
          !1
        ), (l.flags & 4) !== 0 && a && ku(l, e.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && Ed(l);
      l = l.sibling;
    }
  }
  var Ql = !1, dl = !1, $t = !1, Af = !1, zd = typeof WeakSet == "function" ? WeakSet : Set, Zl = null, kt = !1, Qa = !1, si = !1, Df = !1;
  function Vv(l, t, e) {
    if (l = l.containerInfo, If = ca, l = Ao(l), dc(l)) {
      if ("selectionStart" in l)
        var u = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        l: {
          u = (u = l.ownerDocument) && u.defaultView || window;
          var a = u.getSelection && u.getSelection();
          if (a && a.rangeCount !== 0) {
            u = a.anchorNode;
            var n = a.anchorOffset, i = a.focusNode;
            a = a.focusOffset;
            try {
              u.nodeType, i.nodeType;
            } catch {
              u = null;
              break l;
            }
            var c = 0, f = -1, m = -1, g = 0, E = 0, r = l, y = null;
            t: for (; ; ) {
              for (var D; r !== u || n !== 0 && r.nodeType !== 3 || (f = c + n), r !== i || a !== 0 && r.nodeType !== 3 || (m = c + a), r.nodeType === 3 && (c += r.nodeValue.length), (D = r.firstChild) !== null; )
                y = r, r = D;
              for (; ; ) {
                if (r === l) break t;
                if (y === u && ++g === n && (f = c), y === i && ++E === a && (m = c), (D = r.nextSibling) !== null) break;
                r = y, y = r.parentNode;
              }
              r = D;
            }
            u = f === -1 || m === -1 ? null : { start: f, end: m };
          } else u = null;
        }
      u = u || { start: 0, end: 0 };
    } else u = null;
    for (Pf = { focusedElem: l, selectionRange: u }, ca = !1, e = (e & 335544064) === e, Zl = t, t = e ? 9270 : 1024; Zl !== null; ) {
      if (l = Zl, e && (u = l.deletions, u !== null))
        for (n = 0; n < u.length; n++)
          e && _f(u[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        e && hd(l), oi(e);
      else {
        if (l.tag === 22) {
          if (u = l.alternate, l.memoizedState !== null) {
            u !== null && u.memoizedState === null && e && _f(u), oi(e);
            continue;
          } else if (u !== null && u.memoizedState !== null) {
            e && hd(l), oi(e);
            continue;
          }
        }
        u = l.child, (l.subtreeFlags & t) !== 0 && u !== null ? (u.return = l, Zl = u) : (e && bd(l), oi(e));
      }
    }
    Tt = null;
  }
  function oi(l) {
    for (; Zl !== null; ) {
      var t = Zl, e = l, u = t.alternate, a = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((a & 1024) !== 0 && u !== null) {
            e = void 0, a = u.memoizedProps, u = u.memoizedState;
            var n = t.stateNode;
            try {
              var i = du(
                t.type,
                a
              );
              e = n.getSnapshotBeforeUpdate(
                i,
                u
              ), n.__reactInternalSnapshotBeforeUpdate = e;
            } catch (c) {
              vl(t, t.return, c);
            }
          }
          break;
        case 3:
          if ((a & 1024) !== 0) {
            if (u = t.stateNode.containerInfo, e = u.nodeType, e === 9)
              is(u);
            else if (e === 1)
              switch (u.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  is(u);
                  break;
                default:
                  u.textContent = "";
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
          e && u !== null && (e = fe(
            u.memoizedProps,
            u.stateNode
          ), a = t.memoizedProps, a = se(a.default, a.update), a !== "none" && Vu(
            u,
            e,
            a,
            u.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((a & 1024) !== 0) throw Error(h(163));
      }
      if (u = t.sibling, u !== null) {
        u.return = t.return, Zl = u;
        break;
      }
      Zl = t.return;
    }
  }
  function _d(l, t, e) {
    var u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        It(l, e), u & 4 && Ga(5, e);
        break;
      case 1:
        if (It(l, e), u & 4)
          if (l = e.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (i) {
              vl(e, e.return, i);
            }
          else {
            var a = du(
              e.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              l.componentDidUpdate(
                a,
                t,
                l.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              vl(
                e,
                e.return,
                i
              );
            }
          }
        u & 64 && rd(e), u & 512 && wt(e, e.return);
        break;
      case 3:
        if (It(l, e), u & 64 && (l = e.updateQueue, l !== null)) {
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
            vl(e, e.return, i);
          }
        }
        break;
      case 27:
        t === null && u & 4 && yd(e);
      case 26:
      case 5:
        It(l, e), t === null && u & 4 && gf(e), u & 512 && wt(e, e.return);
        break;
      case 12:
        It(l, e);
        break;
      case 31:
        It(l, e), u & 4 && Dd(l, e);
        break;
      case 13:
        It(l, e), u & 4 && pd(l, e), u & 64 && (l = e.memoizedState, l !== null && (l = l.dehydrated, l !== null && (e = ty.bind(
          null,
          e
        ), qy(l, e))));
        break;
      case 22:
        if (u = e.memoizedState !== null || Ql, !u) {
          var n = t !== null && t.memoizedState !== null || dl;
          t = Ql, a = dl, Ql = u, (dl = n) && !a ? (u = 2, (e.subtreeFlags & 8772) !== 0 && (u |= 1), Bt(
            l,
            e,
            u
          )) : It(l, e), Ql = t, dl = a;
        }
        break;
      case 30:
        It(l, e), u & 512 && wt(e, e.return);
        break;
      case 7:
        u & 512 && wt(e, e.return);
      default:
        It(l, e);
    }
  }
  function pf(l, t) {
    for (l = l.child; l !== null; )
      Od(l, t), l = l.sibling;
  }
  function Od(l, t) {
    switch (l.tag) {
      case 5:
      case 26:
        try {
          var e = l.stateNode;
          if (t) {
            var u = e.style;
            typeof u.setProperty == "function" ? u.setProperty("display", "none", "important") : u.display = "none";
          } else {
            var a = l.stateNode, n = l.memoizedProps.style, i = n != null && n.hasOwnProperty("display") ? n.display : null;
            a.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (f) {
          vl(l, l.return, f);
        }
        Mf(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, sl = !0;
        } catch (f) {
          vl(l, l.return, f);
        }
        break;
      case 18:
        try {
          var c = l.stateNode;
          t ? hm(c, !0) : hm(l.stateNode, !1);
        } catch (f) {
          vl(l, l.return, f);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && pf(l, t);
        break;
      default:
        pf(l, t);
    }
  }
  function Mf(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var e = l, u = t;
          switch (e.tag) {
            case 4:
              Od(e, u);
              break l;
            case 22:
              e.memoizedState === null && Mf(e, u);
              break l;
            default:
              Mf(e, u);
          }
        }
        l = l.sibling;
      }
  }
  function Nd(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, Nd(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && yn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var _l = null, rt = !1;
  function qt(l, t, e) {
    for (e = e.child; e !== null; )
      Ad(l, t, e), e = e.sibling;
  }
  function Ad(l, t, e) {
    if (yt && typeof yt.onCommitFiberUnmount == "function")
      try {
        yt.onCommitFiberUnmount(oa, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        dl || $l(e, t), qt(
          l,
          t,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !dl && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        dl || $l(e, t), Xa(e);
        var u = _l, a = rt;
        Ve(e.type) && (_l = e.stateNode, rt = !1), qt(
          l,
          t,
          e
        ), Cm(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), _l = u, rt = a;
        break;
      case 5:
        dl || $l(e, t), Xa(e);
      case 6:
        if (e.tag === 6 && Xa(e), u = _l, a = rt, _l = null, qt(
          l,
          t,
          e
        ), _l = u, rt = a, _l !== null)
          if (rt)
            try {
              (_l.nodeType === 9 ? _l.body : _l.nodeName === "HTML" ? _l.ownerDocument.body : _l).removeChild(e.stateNode), sl = !0;
            } catch (n) {
              vl(
                e,
                t,
                n
              );
            }
          else
            try {
              _l.removeChild(e.stateNode), sl = !0;
            } catch (n) {
              vl(
                e,
                t,
                n
              );
            }
        break;
      case 18:
        _l !== null && (rt ? (l = _l, ym(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          e.stateNode
        ), fa(l)) : ym(_l, e.stateNode));
        break;
      case 4:
        u = _l, a = rt, _l = e.stateNode.containerInfo, rt = !0, qt(
          l,
          t,
          e
        ), _l = u, rt = a;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        qe(2, e, t), dl || qe(4, e, t), qt(
          l,
          t,
          e
        );
        break;
      case 1:
        dl || ($l(e, t), u = e.stateNode, typeof u.componentWillUnmount == "function" && dd(
          e,
          t,
          u
        )), qt(
          l,
          t,
          e
        );
        break;
      case 21:
        qt(
          l,
          t,
          e
        );
        break;
      case 22:
        dl = (u = dl) || e.memoizedState !== null, qt(
          l,
          t,
          e
        ), dl = u;
        break;
      case 30:
        $l(e, t), qt(
          l,
          t,
          e
        );
        break;
      case 7:
        dl || $l(e, t), qt(
          l,
          t,
          e
        );
        break;
      default:
        qt(
          l,
          t,
          e
        );
    }
  }
  function Dd(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        fa(l);
      } catch (e) {
        vl(t, t.return, e);
      }
    }
  }
  function pd(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        fa(l);
      } catch (e) {
        vl(t, t.return, e);
      }
  }
  function Lv(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new zd()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new zd()), t;
      default:
        throw Error(h(435, l.tag));
    }
  }
  function ri(l, t) {
    var e = Lv(l);
    t.forEach(function(u) {
      if (!e.has(u)) {
        e.add(u);
        var a = ey.bind(null, l, u);
        u.then(a, a);
      }
    });
  }
  function at(l, t, e) {
    var u = t.deletions;
    if (u !== null)
      for (var a = 0; a < u.length; a++) {
        var n = u[a], i = l, c = t, f = c;
        l: for (; f !== null; ) {
          switch (f.tag) {
            case 27:
              if (Ve(f.type)) {
                _l = f.stateNode, rt = !1;
                break l;
              }
              break;
            case 5:
              _l = f.stateNode, rt = !1;
              break l;
            case 3:
            case 4:
              _l = f.stateNode.containerInfo, rt = !0;
              break l;
          }
          f = f.return;
        }
        if (_l === null) throw Error(h(160));
        Ad(i, c, n), _l = null, rt = !1, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Md(t, l, e), t = t.sibling;
  }
  var Yt = null;
  function Md(l, t, e) {
    var u = l.alternate, a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (a & 4 && (u = l.updateQueue, u = u !== null ? u.events : null, u !== null))
          for (var n = 0; n < u.length; n++) {
            var i = u[n];
            i.ref.impl = i.nextImpl;
          }
        at(t, l, e), nt(l), a & 4 && (qe(3, l, l.return), Ga(3, l), qe(5, l, l.return));
        break;
      case 1:
        at(t, l, e), nt(l), a & 512 && (dl || u === null || $l(u, u.return)), a & 64 && Ql && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (e = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = e === null ? t : e.concat(t))));
        break;
      case 26:
        if (n = Yt, at(t, l, e), nt(l), a & 512 && (dl || u === null || $l(u, u.return)), a & 4)
          if (a = u !== null ? u.memoizedState : null, e = l.memoizedState, u === null)
            if (e === null)
              if (l.stateNode === null)
                if (Ql)
                  l.stateNode = dm(
                    l.type,
                    l.memoizedProps,
                    t.containerInfo,
                    l
                  );
                else {
                  l: {
                    t = l.type, e = l.memoizedProps, a = n.ownerDocument || n;
                    t: switch (t) {
                      case "title":
                        u = a.getElementsByTagName("title")[0], (!u || u[ma] || u[Jl] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = a.createElement(t), a.head.insertBefore(
                          u,
                          a.querySelector("head > title")
                        )), kl(u, t, e), u[Jl] = l, Gl(u), t = u;
                        break l;
                      case "link":
                        if (n = qm(
                          "link",
                          "href",
                          a
                        ).get(t + (e.href || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (u = n[i], u.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && u.getAttribute("rel") === (e.rel == null ? null : e.rel) && u.getAttribute("title") === (e.title == null ? null : e.title) && u.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                              n.splice(i, 1);
                              break t;
                            }
                        }
                        u = a.createElement(t), kl(u, t, e), a.head.appendChild(u);
                        break;
                      case "meta":
                        if (n = qm(
                          "meta",
                          "content",
                          a
                        ).get(t + (e.content || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (u = n[i], u.getAttribute("content") === (e.content == null ? null : "" + e.content) && u.getAttribute("name") === (e.name == null ? null : e.name) && u.getAttribute("property") === (e.property == null ? null : e.property) && u.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && u.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                              n.splice(i, 1);
                              break t;
                            }
                        }
                        u = a.createElement(t), kl(u, t, e), a.head.appendChild(u);
                        break;
                      default:
                        throw Error(h(468, t));
                    }
                    u[Jl] = l, Gl(u), t = u;
                  }
                  l.stateNode = t;
                }
              else
                Ql || ms(n, l.type, l.stateNode);
            else
              l.stateNode = Hm(
                n,
                e,
                l.memoizedProps
              );
          else
            a !== e ? (a === null ? (t = u.stateNode, t === null || dl || t.parentNode.removeChild(t)) : a.count--, e === null ? Ql || ms(n, l.type, l.stateNode) : Hm(n, e, l.memoizedProps)) : e === null && l.stateNode !== null && Sf(
              l,
              l.memoizedProps,
              u.memoizedProps
            );
        break;
      case 27:
        at(t, l, e), nt(l), a & 512 && (dl || u === null || $l(u, u.return)), u !== null && a & 4 && Sf(
          l,
          l.memoizedProps,
          u.memoizedProps
        );
        break;
      case 5:
        if (n = $t, $t = !1, at(t, l, e), $t = n, nt(l), a & 512 && (dl || u === null || $l(u, u.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Nu(t, ""), sl = !0;
          } catch (g) {
            vl(l, l.return, g);
          }
        }
        a & 4 && l.stateNode != null && (t = l.memoizedProps, Sf(
          l,
          t,
          u !== null ? u.memoizedProps : t
        )), a & 1024 && (Af = !0);
        break;
      case 6:
        if (at(t, l, e), nt(l), a & 4) {
          if (l.stateNode === null)
            throw Error(h(162));
          t = l.memoizedProps, e = l.stateNode;
          try {
            e.nodeValue = t, sl = !0;
          } catch (g) {
            vl(l, l.return, g);
          }
        }
        break;
      case 3:
        if (sl = !1, Ai = null, n = Yt, Yt = $a(t.containerInfo), at(t, l, e), Yt = n, nt(l), a & 4 && u !== null && u.memoizedState.isDehydrated)
          try {
            fa(t.containerInfo);
          } catch (g) {
            vl(l, l.return, g);
          }
        Af && (Af = !1, Cd(l)), sl = !1;
        break;
      case 4:
        a = $t, $t = Ql, u = Ws(), n = Yt, Yt = $a(
          l.stateNode.containerInfo
        ), at(t, l, e), nt(l), Yt = n, sl && Qa && (si = !0), sl = u, $t = a;
        break;
      case 12:
        at(t, l, e), nt(l);
        break;
      case 31:
        at(t, l, e), nt(l), a & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, ri(l, t)));
        break;
      case 13:
        at(t, l, e), nt(l), l.child.flags & 8192 && l.memoizedState !== null != (u !== null && u.memoizedState !== null) && (vi = vt()), a & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, ri(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, i = u !== null && u.memoizedState !== null;
        var c = Ql, f = dl, m = $t;
        Ql = c || n, $t = m || n, dl = f || i, at(t, l, e), dl = f, $t = m, Ql = c, nt(l), a & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || u === null || i || Ql || dl || (t = i || dl, e = Ql, u = dl, Ql = n || Ql, dl = t, Ye(l, 2), Ql = e, dl = u), !n && $t || pf(l, n)), a & 4 && (t = l.updateQueue, t !== null && (e = t.retryQueue, e !== null && (t.retryQueue = null, ri(l, e))));
        break;
      case 19:
        at(t, l, e), nt(l), a & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, ri(l, t)));
        break;
      case 30:
        a & 512 && (dl || u === null || $l(u, u.return)), a = Ws(), n = Qa, i = (e & 335544064) === e, c = l.memoizedProps, Qa = i && se(
          c.default,
          c.update
        ) !== "none", at(t, l, e), nt(l), i && u !== null && sl && (l.flags |= 4), Qa = n, sl = a;
        break;
      case 21:
        break;
      case 7:
        a & 512 && (dl || u === null || $l(u, u.return)), u && u.stateNode !== null && (u.stateNode._fragmentFiber = l);
      default:
        at(t, l, e), nt(l);
    }
  }
  function nt(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var e, u = l.return; u !== null; ) {
          if (vd(u)) {
            e = u;
            break;
          }
          u = u.return;
        }
        u = null;
        for (var a = l.return; a !== null; ) {
          if (hf(a)) {
            var n = a.stateNode;
            u === null ? u = [n] : u.push(n);
          }
          if (yf(a)) break;
          a = a.return;
        }
        var i = u;
        if (e == null) throw Error(h(160));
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
            var m = e.stateNode;
            e.flags & 32 && (Nu(m, ""), e.flags &= -33);
            var g = bf(l);
            ni(
              l,
              g,
              m,
              i
            );
            break;
          case 3:
          case 4:
            var E = e.stateNode.containerInfo, r = bf(l);
            Tf(
              l,
              r,
              E,
              i
            );
            break;
          default:
            throw Error(h(161));
        }
      } catch (y) {
        vl(l, l.return, y);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function Cd(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        Cd(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, ca = !0, t.reset(), ca = !1), l = l.sibling;
      }
  }
  function Lu(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Ud(t, l), t = t.sibling;
    else Ed(t);
  }
  function Ud(l, t) {
    var e = l.alternate;
    if (e === null) Ef(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (Df = kt = !1, gd(), Lu(t, l), !kt && !si) {
            if (l = Ft, l !== null)
              for (var u = 0; u < l.length; u += 3) {
                e = l[u];
                var a = l[u + 1];
                Sm(e, l[u + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + a + ")"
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
            )), Df = !0;
          }
          Ft = null;
          break;
        case 5:
          Lu(t, l);
          break;
        case 4:
          u = kt, kt = !1, Lu(t, l), kt && (si = !0), kt = u;
          break;
        case 22:
          l.memoizedState === null && (e.memoizedState !== null ? Ef(l, !1) : Lu(t, l));
          break;
        case 30:
          u = kt, a = gd(), kt = !1, Lu(t, l), kt && (l.flags |= 4);
          var n = l.memoizedProps, i = l.stateNode;
          t = fe(n, i), i = fe(e.memoizedProps, i);
          var c = se(n.default, n.update);
          c === "none" ? t = !1 : (n = e.memoizedState, e.memoizedState = null, e = l.child, ot = 0, t = Nf(
            l,
            e,
            t,
            i,
            c,
            n,
            !0
          ), ot !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (ku(
            l,
            l.memoizedProps.onUpdate
          ), Ft = a) : a !== null && (a.push.apply(a, Ft), Ft = a), kt = (l.flags & 32) !== 0 ? !0 : u;
          break;
        default:
          Lu(t, l);
      }
  }
  function It(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        _d(l, t.alternate, t), t = t.sibling;
  }
  function Ye(l, t) {
    for (l = l.child; l !== null; ) {
      var e = l, u = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          qe(4, e, e.return), Ye(
            e,
            u
          );
          break;
        case 1:
          $l(e, e.return);
          var a = e.stateNode;
          typeof a.componentWillUnmount == "function" && dd(
            e,
            e.return,
            a
          ), Ye(
            e,
            u
          );
          break;
        case 27:
          (u & 2) !== 0 && Cm(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          $l(e, e.return), e.tag !== 5 && e.tag !== 27 || Xa(e), Ye(
            e,
            u
          );
          break;
        case 6:
          Xa(e);
          break;
        case 26:
          $l(e, e.return), a = e.stateNode, e.memoizedState !== null || a === null || dl || a.parentNode.removeChild(a), Ye(
            e,
            u
          );
          break;
        case 22:
          e.memoizedState === null && Ye(
            e,
            u
          );
          break;
        case 30:
          $l(e, e.return), Ye(
            e,
            u
          );
          break;
        case 7:
          $l(e, e.return);
        default:
          Ye(
            e,
            u
          );
      }
      l = l.sibling;
    }
  }
  function Bt(l, t, e) {
    for (e = (t.subtreeFlags & 8772) !== 0 ? e : e & -2, t = t.child; t !== null; ) {
      var u = t.alternate, a = l, n = t, i = n.flags, c = (e & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Bt(
            a,
            n,
            e
          ), Ga(4, n);
          break;
        case 1:
          if (Bt(
            a,
            n,
            e
          ), u = n, a = u.stateNode, typeof a.componentDidMount == "function")
            try {
              a.componentDidMount();
            } catch (g) {
              vl(u, u.return, g);
            }
          if (u = n, a = u.updateQueue, a !== null) {
            var f = u.stateNode;
            try {
              var m = a.shared.hiddenCallbacks;
              if (m !== null)
                for (a.shared.hiddenCallbacks = null, a = 0; a < m.length; a++)
                  Po(m[a], f);
            } catch (g) {
              vl(u, u.return, g);
            }
          }
          c && i & 64 && rd(n), wt(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && yd(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || md(n), Bt(
            a,
            n,
            e
          ), c && u === null && i & 4 && gf(n), wt(n, n.return);
          break;
        case 6:
          md(n);
          break;
        case 26:
          f = n.stateNode, n.memoizedState !== null || f === null || Ql || ms(
            $a(f.ownerDocument),
            n.type,
            f
          ), Bt(
            a,
            n,
            e
          ), c && u === null && i & 4 && gf(n), wt(n, n.return);
          break;
        case 12:
          Bt(
            a,
            n,
            e
          );
          break;
        case 31:
          Bt(
            a,
            n,
            e
          ), c && i & 4 && Dd(a, n);
          break;
        case 13:
          Bt(
            a,
            n,
            e
          ), c && i & 4 && pd(a, n);
          break;
        case 22:
          n.memoizedState === null && Bt(
            a,
            n,
            e
          ), wt(n, n.return);
          break;
        case 30:
          Bt(
            a,
            n,
            e
          ), wt(n, n.return);
          break;
        case 7:
          wt(n, n.return);
        default:
          Bt(
            a,
            n,
            e
          );
      }
      t = t.sibling;
    }
  }
  function Cf(l, t) {
    var e = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== e && (l != null && l.refCount++, e != null && Aa(e));
  }
  function Uf(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Aa(l));
  }
  function Ut(l, t, e, u) {
    var a = (e & 335544064) === e;
    if (t.subtreeFlags & (a ? 10262 : 10256))
      for (t = t.child; t !== null; )
        xd(
          l,
          t,
          e,
          u
        ), t = t.sibling;
    else a && Td(t);
  }
  function xd(l, t, e, u) {
    var a = (e & 335544064) === e;
    a && t.alternate === null && t.return !== null && t.return.alternate !== null && fi(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Ut(
          l,
          t,
          e,
          u
        ), n & 2048 && Ga(9, t);
        break;
      case 1:
        Ut(
          l,
          t,
          e,
          u
        );
        break;
      case 3:
        Ut(
          l,
          t,
          e,
          u
        ), a && Df && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && Aa(n)));
        break;
      case 12:
        if (n & 2048) {
          Ut(
            l,
            t,
            e,
            u
          ), n = t.stateNode;
          try {
            var i = t.memoizedProps, c = i.id, f = i.onPostCommit;
            typeof f == "function" && f(
              c,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (m) {
            vl(t, t.return, m);
          }
        } else
          Ut(
            l,
            t,
            e,
            u
          );
        break;
      case 31:
        Ut(
          l,
          t,
          e,
          u
        );
        break;
      case 13:
        Ut(
          l,
          t,
          e,
          u
        );
        break;
      case 23:
        break;
      case 22:
        i = t.stateNode, c = t.alternate, t.memoizedState !== null ? (a && c !== null && c.memoizedState === null && fi(c), i._visibility & 2 ? Ut(
          l,
          t,
          e,
          u
        ) : Za(
          l,
          t
        )) : (a && c !== null && c.memoizedState !== null && fi(t), i._visibility & 2 ? Ut(
          l,
          t,
          e,
          u
        ) : (i._visibility |= 2, Ku(
          l,
          t,
          e,
          u,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Cf(c, t);
        break;
      case 24:
        Ut(
          l,
          t,
          e,
          u
        ), n & 2048 && Uf(t.alternate, t);
        break;
      case 30:
        a && (n = t.alternate, n !== null && (Wt(n.child, !0), Wt(t.child, !0))), Ut(
          l,
          t,
          e,
          u
        );
        break;
      default:
        Ut(
          l,
          t,
          e,
          u
        );
    }
  }
  function Ku(l, t, e, u, a) {
    for (a = a && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, i = t, c = e, f = u, m = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Ku(
            n,
            i,
            c,
            f,
            a
          ), Ga(8, i);
          break;
        case 23:
          break;
        case 22:
          var g = i.stateNode;
          i.memoizedState !== null ? g._visibility & 2 ? Ku(
            n,
            i,
            c,
            f,
            a
          ) : Za(
            n,
            i
          ) : (g._visibility |= 2, Ku(
            n,
            i,
            c,
            f,
            a
          )), a && m & 2048 && Cf(
            i.alternate,
            i
          );
          break;
        case 24:
          Ku(
            n,
            i,
            c,
            f,
            a
          ), a && m & 2048 && Uf(i.alternate, i);
          break;
        default:
          Ku(
            n,
            i,
            c,
            f,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Za(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var e = l, u = t, a = u.flags;
        switch (u.tag) {
          case 22:
            Za(e, u), a & 2048 && Cf(
              u.alternate,
              u
            );
            break;
          case 24:
            Za(e, u), a & 2048 && Uf(u.alternate, u);
            break;
          default:
            Za(e, u);
        }
        t = t.sibling;
      }
  }
  var mu = 8192;
  function vu(l, t, e) {
    if (l.subtreeFlags & mu)
      for (l = l.child; l !== null; )
        Rd(
          l,
          t,
          e
        ), l = l.sibling;
  }
  function Rd(l, t, e) {
    switch (l.tag) {
      case 26:
        vu(
          l,
          t,
          e
        ), l.flags & mu && (l.memoizedState !== null ? $y(
          e,
          Yt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && Xm(e, l)));
        break;
      case 5:
        vu(
          l,
          t,
          e
        ), l.flags & mu && (l = l.stateNode, (t & 335544128) === t && Xm(e, l));
        break;
      case 3:
      case 4:
        var u = Yt;
        Yt = $a(l.stateNode.containerInfo), vu(
          l,
          t,
          e
        ), Yt = u;
        break;
      case 22:
        l.memoizedState === null && (u = l.alternate, u !== null && u.memoizedState !== null ? (u = mu, mu = 16777216, vu(
          l,
          t,
          e
        ), mu = u) : vu(
          l,
          t,
          e
        ));
        break;
      case 30:
        if ((l.flags & mu) !== 0 && (u = l.memoizedProps.name, u != null && u !== "auto")) {
          var a = l.stateNode;
          a.paired = null, Tt === null && (Tt = /* @__PURE__ */ new Map()), Tt.set(u, a);
        }
        vu(
          l,
          t,
          e
        );
        break;
      default:
        vu(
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
  function Va(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var u = t[e];
          Zl = u, qd(
            u,
            l
          );
        }
      jd(l);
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
        Va(l), l.flags & 2048 && qe(9, l, l.return);
        break;
      case 3:
        Va(l);
        break;
      case 12:
        Va(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, di(l)) : Va(l);
        break;
      default:
        Va(l);
    }
  }
  function di(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var u = t[e];
          Zl = u, qd(
            u,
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
  function qd(l, t) {
    for (; Zl !== null; ) {
      var e = Zl;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          qe(8, e, t);
          break;
        case 23:
        case 22:
          if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            var u = e.memoizedState.cachePool.pool;
            u != null && u.refCount++;
          }
          break;
        case 24:
          Aa(e.memoizedState.cache);
      }
      if (u = e.child, u !== null) u.return = e, Zl = u;
      else
        l: for (e = l; Zl !== null; ) {
          u = Zl;
          var a = u.sibling, n = u.return;
          if (Nd(u), u === e) {
            Zl = null;
            break l;
          }
          if (a !== null) {
            a.return = n, Zl = a;
            break l;
          }
          Zl = n;
        }
    }
  }
  var Kv = {
    getCacheForType: function(l) {
      var t = wl(Ul), e = t.data.get(l);
      return e === void 0 && (e = l(), t.data.set(l, e)), e;
    },
    cacheSignal: function() {
      return wl(Ul).controller.signal;
    }
  }, Jv = typeof WeakMap == "function" ? WeakMap : Map, rl = 0, Sl = null, I = null, ul = 0, ml = 0, Et = null, Be = !1, Ju = !1, xf = !1, Se = 0, Dl = 0, Ge = 0, yu = 0, mi = 0, zt = 0, wu = 0, La = null, dt = null, Rf = !1, vi = 0, Yd = 0, yi = 1 / 0, hi = null, Xe = null, Nl = 0, Gt = null, hu = null, Pt = 0, jf = 0, Hf = null, Bd = null, Fu = null, Wu = null, $u = null, Ka = 0, gi = null;
  function _t() {
    return (rl & 2) !== 0 && ul !== 0 ? ul & -ul : R.T !== null ? Kf() : Xs();
  }
  function Gd() {
    if (zt === 0)
      if ((ul & 536870912) === 0 || F) {
        var l = rn;
        rn <<= 1, (rn & 3932160) === 0 && (rn = 262144), zt = l;
      } else zt = 536870912;
    return l = Fl.current, l !== null && (l.flags |= 32), zt;
  }
  function ku(l, t) {
    if (t != null) {
      var e = l.stateNode, u = e.ref;
      u === null && (u = e.ref = bm(
        fe(l.memoizedProps, e)
      )), Wu === null && (Wu = []), Wu.push(t.bind(null, u));
    }
  }
  function mt(l, t, e) {
    (l === Sl && (ml === 2 || ml === 9) || l.cancelPendingCommit !== null) && (Iu(l, 0), Qe(
      l,
      ul,
      zt,
      !1
    )), da(l, e), ((rl & 2) === 0 || l !== Sl) && (l === Sl && ((rl & 2) === 0 && (yu |= e), Dl === 4 && Qe(
      l,
      ul,
      zt,
      !1
    )), le(l));
  }
  function Xd(l, t, e) {
    if ((rl & 6) !== 0) throw Error(h(327));
    var u = !e && (t & 127) === 0 && (t & l.expiredLanes) === 0 || ra(l, t), a = u ? Wv(l, t) : Yf(l, t, !0), n = u;
    do {
      if (a === 0) {
        Ju && !u && Qe(l, t, 0, !1);
        break;
      } else {
        if (e = l.current.alternate, n && !wv(e)) {
          a = Yf(l, t, !1), n = !1;
          continue;
        }
        if (a === 2) {
          if (n = t, l.errorRecoveryDisabledLanes & n)
            var i = 0;
          else
            i = l.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            t = i;
            l: {
              var c = l;
              a = La;
              var f = c.current.memoizedState.isDehydrated;
              if (f && (Iu(c, i).flags |= 256), i = Yf(
                c,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (xf && !f) {
                  c.errorRecoveryDisabledLanes |= n, yu |= n, a = 4;
                  break l;
                }
                n = dt, dt = a, n !== null && (dt === null ? dt = n : dt.push.apply(
                  dt,
                  n
                ));
              }
              a = i;
            }
            if (n = !1, a !== 2) continue;
          }
        }
        if (a === 1) {
          Iu(l, 0), Qe(l, t, 0, !0);
          break;
        }
        l: {
          switch (u = l, n = a, n) {
            case 0:
            case 1:
              throw Error(h(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Qe(
                u,
                t,
                zt,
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
              throw Error(h(329));
          }
          if ((t & 62914560) === t && (a = vi + 300 - vt(), 10 < a)) {
            if (Qe(
              u,
              t,
              zt,
              !Be
            ), mn(u, 0, !0) !== 0) break l;
            Pt = t, u.timeoutHandle = es(
              Qd.bind(
                null,
                u,
                e,
                dt,
                hi,
                Rf,
                t,
                zt,
                yu,
                wu,
                Be,
                n,
                "Throttled",
                -0,
                0
              ),
              a
            );
            break l;
          }
          Qd(
            u,
            e,
            dt,
            hi,
            Rf,
            t,
            zt,
            yu,
            wu,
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
    le(l);
  }
  function Qd(l, t, e, u, a, n, i, c, f, m, g, E, r, y) {
    l.timeoutHandle = -1;
    var D = t.subtreeFlags, x = (n & 335544064) === n;
    if (E = null, (x || D & 8192 || (D & 16785408) === 16785408) && (E = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Lt
    }, Tt = null, Rd(
      t,
      n,
      E
    ), x && (D = E, x = l.containerInfo, x = (x.nodeType === 9 ? x : x.ownerDocument).__reactViewTransition, x != null && (D.count++, D.waitingForViewTransition = !0, D = Pa.bind(D), x.finished.then(D, D))), D = (n & 62914560) === n ? vi - vt() : (n & 4194048) === n ? Yd - vt() : 0, D = ky(
      E,
      D
    ), D !== null)) {
      Pt = n, l.cancelPendingCommit = D(
        Wd.bind(
          null,
          l,
          t,
          n,
          e,
          u,
          a,
          i,
          c,
          f,
          m,
          g,
          E,
          null,
          r,
          y
        )
      ), Qe(l, n, i, !m);
      return;
    }
    Wd(
      l,
      t,
      n,
      e,
      u,
      a,
      i,
      c,
      f,
      m,
      g,
      E
    );
  }
  function wv(l) {
    for (var t = l; ; ) {
      var e = t.tag;
      if ((e === 0 || e === 11 || e === 15) && t.flags & 16384 && (e = t.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var u = 0; u < e.length; u++) {
          var a = e[u], n = a.getSnapshot;
          a = a.value;
          try {
            if (!St(n(), a)) return !1;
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
  function Qe(l, t, e, u) {
    t = Hs(l, t), t &= ~mi, t &= ~yu, l.suspendedLanes |= t, l.pingedLanes &= ~t, u && (l.warmLanes |= t), u = l.expirationTimes;
    for (var a = t; 0 < a; ) {
      var n = 31 - ht(a), i = 1 << n;
      u[n] = -1, a &= ~i;
    }
    e !== 0 && Ys(l, e, t);
  }
  function Si() {
    return (rl & 6) === 0 ? (Ja(0), !1) : !0;
  }
  function qf() {
    if (I !== null) {
      if (ml === 0)
        var l = I.return;
      else
        l = I, de = uu = null, Vc(l), Bu = null, Ma = 0, l = I;
      for (; l !== null; )
        od(l.alternate, l), l = l.return;
      I = null;
    }
  }
  function Iu(l, t) {
    var e = l.timeoutHandle;
    return e !== -1 && (l.timeoutHandle = -1, gy(e)), e = l.cancelPendingCommit, e !== null && (l.cancelPendingCommit = null, e()), Pt = 0, qf(), Sl = l, I = e = oe(l.current, null), ul = t, ml = 0, Et = null, Be = !1, Ju = ra(l, t), xf = !1, wu = zt = mi = yu = Ge = Dl = 0, dt = La = null, Rf = !1, Se = Hs(l, t), An(), e;
  }
  function Zd(l, t) {
    K = null, R.H = kn, t === Yu || t === Yn ? (t = Wo(), ml = 3) : t === Cc ? (t = Wo(), ml = 4) : ml = t === af ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Et = t, I === null && (Dl = 1, In(
      l,
      Dt(t, l.current)
    ));
  }
  function Vd() {
    var l = Fl.current;
    return l === null ? !0 : (ul & 4194048) === ul ? lt === null : (ul & 62914560) === ul || (ul & 536870912) !== 0 ? l === lt : !1;
  }
  function Ld() {
    var l = R.H;
    return R.H = kn, l === null ? kn : l;
  }
  function Kd() {
    var l = R.A;
    return R.A = Kv, l;
  }
  function bi() {
    Dl = 4, Be || (ul & 4194048) !== ul && Fl.current !== null || (Ju = !0), (Ge & 134217727) === 0 && (yu & 134217727) === 0 || Sl === null || Qe(
      Sl,
      ul,
      zt,
      !1
    );
  }
  function Yf(l, t, e) {
    var u = rl;
    rl |= 2;
    var a = Ld(), n = Kd();
    (Sl !== l || ul !== t) && (hi = null, Iu(l, t)), t = !1;
    var i = Dl;
    l: do
      try {
        if (ml !== 0 && I !== null) {
          var c = I, f = Et;
          switch (ml) {
            case 8:
              qf(), i = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              Fl.current === null && (t = !0);
              var m = ml;
              if (ml = 0, Et = null, Pu(l, c, f, m), e && Ju) {
                i = 0;
                break l;
              }
              break;
            default:
              m = ml, ml = 0, Et = null, Pu(l, c, f, m);
          }
        }
        Fv(), i = Dl;
        break;
      } catch (g) {
        Zd(l, g);
      }
    while (!0);
    return t && l.shellSuspendCounter++, de = uu = null, rl = u, R.H = a, R.A = n, I === null && (Sl = null, ul = 0, An()), i;
  }
  function Fv() {
    for (; I !== null; ) Jd(I);
  }
  function Wv(l, t) {
    var e = rl;
    rl |= 2;
    var u = Ld(), a = Kd();
    Sl !== l || ul !== t ? (hi = null, yi = vt() + 500, Iu(l, t)) : Ju = ra(
      l,
      t
    );
    l: do
      try {
        if (ml !== 0 && I !== null) {
          t = I;
          var n = Et;
          t: switch (ml) {
            case 1:
              ml = 0, Et = null, Pu(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (wo(n)) {
                ml = 0, Et = null, wd(t);
                break;
              }
              t = function() {
                ml !== 2 && ml !== 9 || Sl !== l || (ml = 7), le(l);
              }, n.then(t, t);
              break l;
            case 3:
              ml = 7;
              break l;
            case 4:
              ml = 5;
              break l;
            case 7:
              wo(n) ? (ml = 0, Et = null, wd(t)) : (ml = 0, Et = null, Pu(l, t, n, 7));
              break;
            case 5:
              var i = null;
              switch (I.tag) {
                case 26:
                  i = I.memoizedState;
                case 5:
                case 27:
                  var c = I;
                  if (i ? Bm(i) : c.stateNode.complete) {
                    ml = 0, Et = null;
                    var f = c.sibling;
                    if (f !== null) I = f;
                    else {
                      var m = c.return;
                      m !== null ? (I = m, Ti(m)) : I = null;
                    }
                    break t;
                  }
              }
              ml = 0, Et = null, Pu(l, t, n, 5);
              break;
            case 6:
              ml = 0, Et = null, Pu(l, t, n, 6);
              break;
            case 8:
              qf(), Dl = 6;
              break l;
            default:
              throw Error(h(462));
          }
        }
        $v();
        break;
      } catch (g) {
        Zd(l, g);
      }
    while (!0);
    return de = uu = null, R.H = u, R.A = a, rl = e, I !== null ? 0 : (Sl = null, ul = 0, An(), Dl);
  }
  function $v() {
    for (; I !== null && !m0(); )
      Jd(I);
  }
  function Jd(l) {
    var t = fd(l.alternate, l, Se);
    l.memoizedProps = l.pendingProps, t === null ? Ti(l) : I = t;
  }
  function wd(l) {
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
          ul
        );
        break;
      case 11:
        t = td(
          e,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          ul
        );
        break;
      case 5:
        Vc(t);
        var u = t;
        u === Xl && (F ? (xn(u), u.tag === 5 && u.stateNode != null && (El = u.stateNode)) : (xn(u), F = !0));
      default:
        od(e, t), t = I = qo(t, Se), t = fd(e, t, Se);
    }
    l.memoizedProps = l.pendingProps, t === null ? Ti(l) : I = t;
  }
  function Pu(l, t, e, u) {
    de = uu = null, Vc(t), Bu = null, Ma = 0;
    var a = t.return;
    try {
      if (Yv(
        l,
        a,
        t,
        e,
        ul
      )) {
        Dl = 1, In(
          l,
          Dt(e, l.current)
        ), I = null;
        return;
      }
    } catch (n) {
      if (a !== null) throw I = a, n;
      Dl = 1, In(
        l,
        Dt(e, l.current)
      ), I = null;
      return;
    }
    t.flags & 32768 ? (F || u === 1 ? l = !0 : Ju || (ul & 536870912) !== 0 ? l = !1 : (Be = l = !0, (u === 2 || u === 9 || u === 3 || u === 6) && (u = Fl.current, u !== null && u.tag === 13 && (u.flags |= 16384))), Fd(t, l)) : Ti(t);
  }
  function Ti(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        Fd(
          t,
          Be
        );
        return;
      }
      l = t.return;
      var e = Qv(
        t.alternate,
        t,
        Se
      );
      if (e !== null) {
        I = e;
        return;
      }
      if (t = t.sibling, t !== null) {
        I = t;
        return;
      }
      I = t = l;
    } while (t !== null);
    Dl === 0 && (Dl = 5);
  }
  function Fd(l, t) {
    do {
      var e = Zv(l.alternate, l);
      if (e !== null) {
        e.flags &= 32767, I = e;
        return;
      }
      if (e = l.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !t && (l = l.sibling, l !== null)) {
        I = l;
        return;
      }
      I = l = e;
    } while (l !== null);
    Dl = 6, I = null;
  }
  function Wd(l, t, e, u, a, n, i, c, f, m, g, E) {
    l.cancelPendingCommit = null;
    do
      Ei();
    while (Nl !== 0);
    if ((rl & 6) !== 0) throw Error(h(327));
    if (t !== null) {
      if (t === l.current) throw Error(h(177));
      l === Sl && (I = Sl = null, ul = 0), hu = t, Gt = l, Pt = e, Hf = a, Bd = u, kv(
        l,
        t,
        e,
        i,
        c,
        f,
        E
      );
    }
  }
  function kv(l, t, e, u, a, n, i) {
    var c = t.lanes | t.childLanes;
    if (jf = c, c |= gc, _0(
      l,
      e,
      c,
      u,
      a,
      n
    ), Wu = null, (e & 335544064) === e ? ($u = Nv(l), u = 10262) : ($u = null, u = 10256), (t.subtreeFlags & u) !== 0 || (t.flags & u) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, uy(sn, function() {
      return Qf(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), ii = !1, u = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || u) {
      u = R.T, R.T = null, a = Z.p, Z.p = 2, n = rl, rl |= 4;
      try {
        Vv(l, t, e);
      } finally {
        rl = n, Z.p = a, R.T = u;
      }
    }
    Nl = 1, ii ? Fu = _y(
      i,
      l.containerInfo,
      $u,
      Bf,
      Gf,
      Pv,
      Xf,
      Qf,
      Iv
    ) : (Bf(), Gf(), Xf());
  }
  function Iv(l) {
    if (Nl !== 0) {
      var t = Gt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function Pv() {
    Nl === 3 && (Nl = 0, Ud(hu, Gt), Nl = 4);
  }
  function Bf() {
    if (Nl === 1) {
      Nl = 0;
      var l = Gt, t = hu, e = Pt, u = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || u) {
        u = R.T, R.T = null;
        var a = Z.p;
        Z.p = 2;
        var n = rl;
        rl |= 4;
        try {
          Qa = si = !1, Md(t, l, e), e = Pf;
          var i = Ao(l.containerInfo), c = e.focusedElem, f = e.selectionRange;
          if (i !== c && c && c.ownerDocument && No(
            c.ownerDocument.documentElement,
            c
          )) {
            if (f !== null && dc(c)) {
              var m = f.start, g = f.end;
              if (g === void 0 && (g = m), "selectionStart" in c)
                c.selectionStart = m, c.selectionEnd = Math.min(
                  g,
                  c.value.length
                );
              else {
                var E = c.ownerDocument || document, r = E && E.defaultView || window;
                if (r.getSelection) {
                  var y = r.getSelection(), D = c.textContent.length, x = Math.min(f.start, D), J = f.end === void 0 ? x : Math.min(f.end, D);
                  !y.extend && x > J && (i = J, J = x, x = i);
                  var d = Oo(
                    c,
                    x
                  ), s = Oo(
                    c,
                    J
                  );
                  if (d && s && (y.rangeCount !== 1 || y.anchorNode !== d.node || y.anchorOffset !== d.offset || y.focusNode !== s.node || y.focusOffset !== s.offset)) {
                    var v = E.createRange();
                    v.setStart(d.node, d.offset), y.removeAllRanges(), x > J ? (y.addRange(v), y.extend(s.node, s.offset)) : (v.setEnd(s.node, s.offset), y.addRange(v));
                  }
                }
              }
            }
            for (E = [], y = c; y = y.parentNode; )
              y.nodeType === 1 && E.push({
                element: y,
                left: y.scrollLeft,
                top: y.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < E.length; c++) {
              var T = E[c];
              T.element.scrollLeft = T.left, T.element.scrollTop = T.top;
            }
          }
          ca = !!If, Pf = If = null;
        } finally {
          rl = n, Z.p = a, R.T = u;
        }
      }
      l.current = t, Nl = 2;
    }
  }
  function Gf() {
    if (Nl === 2) {
      Nl = 0;
      var l = Gt, t = hu, e = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || e) {
        e = R.T, R.T = null;
        var u = Z.p;
        Z.p = 2;
        var a = rl;
        rl |= 4;
        try {
          _d(l, t.alternate, t);
        } finally {
          rl = a, Z.p = u, R.T = e;
        }
      }
      Nl = 3;
    }
  }
  function Xf() {
    if (Nl === 4 || Nl === 3) {
      Nl = 0;
      var l = Fu;
      Fu = null, v0();
      var t = Gt, e = hu, u = Pt, a = Bd, n = (u & 335544064) === u ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? Nl = 5 : (Nl = 0, hu = Gt = null, $d(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Xe = null), Fi(u), e = e.stateNode, yt && typeof yt.onCommitFiberRoot == "function")
        try {
          yt.onCommitFiberRoot(
            oa,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        e = R.T, n = Z.p, Z.p = 2, R.T = null;
        try {
          for (var i = t.onRecoverableError, c = 0; c < a.length; c++) {
            var f = a[c];
            i(f.value, {
              componentStack: f.stack
            });
          }
        } finally {
          R.T = e, Z.p = n;
        }
      }
      if (a = Wu, i = $u, $u = null, a !== null && (Wu = null, i === null && (i = []), l !== null))
        for (f = 0; f < a.length; f++)
          e = (0, a[f])(
            i
          ), e !== void 0 && l.finished.finally(e);
      (Pt & 3) !== 0 && Ei(), le(t), n = t.pendingLanes, (u & 261930) !== 0 && (n & 42) !== 0 ? t === gi ? Ka++ : (Ka = 0, gi = t) : (Ka = 0, gi = null), Ja(0);
    }
  }
  function $d(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, Aa(t)));
  }
  function Ei() {
    return Fu !== null && (Fu.skipTransition(), Fu = null), Bf(), Gf(), Xf(), Qf();
  }
  function Qf() {
    if (Nl !== 5) return !1;
    var l = Gt, t = jf;
    jf = 0;
    var e = Fi(Pt), u = R.T, a = Z.p;
    try {
      Z.p = 32 > e ? 32 : e, R.T = null, e = Hf, Hf = null;
      var n = Gt, i = Pt;
      if (Nl = 0, hu = Gt = null, Pt = 0, (rl & 6) !== 0) throw Error(h(331));
      var c = rl;
      if (rl |= 4, Hd(n.current), xd(
        n,
        n.current,
        i,
        e
      ), rl = c, Ja(0, !1), yt && typeof yt.onPostCommitFiberRoot == "function")
        try {
          yt.onPostCommitFiberRoot(oa, n);
        } catch {
        }
      return !0;
    } finally {
      Z.p = a, R.T = u, $d(l, t);
    }
  }
  function kd(l, t, e) {
    t = Dt(e, t), t = uf(l.stateNode, t, 2), l = xe(l, t, 2), l !== null && (da(l, 2), le(l));
  }
  function vl(l, t, e) {
    if (l.tag === 3)
      kd(l, l, e);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          kd(
            t,
            l,
            e
          );
          break;
        } else if (t.tag === 1) {
          var u = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof u.componentDidCatch == "function" && (Xe === null || !Xe.has(u))) {
            l = Dt(e, l), e = wr(2), u = xe(t, e, 2), u !== null && (Fr(
              e,
              u,
              t,
              l
            ), da(u, 2), le(u));
            break;
          }
        }
        t = t.return;
      }
  }
  function Zf(l, t, e) {
    var u = l.pingCache;
    if (u === null) {
      u = l.pingCache = new Jv();
      var a = /* @__PURE__ */ new Set();
      u.set(t, a);
    } else
      a = u.get(t), a === void 0 && (a = /* @__PURE__ */ new Set(), u.set(t, a));
    a.has(e) || (xf = !0, a.add(e), l = ly.bind(null, l, t, e), t.then(l, l));
  }
  function ly(l, t, e) {
    var u = l.pingCache;
    u !== null && u.delete(t), l.pingedLanes |= l.suspendedLanes & e, l.warmLanes &= ~e, Sl === l && (ul & e) === e && ((Dl === 4 || Dl === 3 && (ul & 62914560) === ul && 300 > vt() - vi) && (rl & 2) === 0 ? Iu(l, 0) : mi |= e, wu === ul && (wu = 0)), le(l);
  }
  function Id(l, t) {
    t === 0 && (t = qs()), l = lu(l, t), l !== null && (da(l, t), le(l));
  }
  function ty(l) {
    var t = l.memoizedState, e = 0;
    t !== null && (e = t.retryLane), Id(l, e);
  }
  function ey(l, t) {
    var e = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var u = l.stateNode, a = l.memoizedState;
        a !== null && (e = a.retryLane);
        break;
      case 19:
        u = l.stateNode;
        break;
      case 22:
        u = l.stateNode._retryCache;
        break;
      default:
        throw Error(h(314));
    }
    u !== null && u.delete(t), Id(l, e);
  }
  function uy(l, t) {
    return Li(l, t);
  }
  var la = null, ta = null, Vf = !1, zi = !1, Lf = !1, Ze = 0;
  function le(l) {
    l !== ta && l.next === null && (ta === null ? la = ta = l : ta = ta.next = l), zi = !0, Vf || (Vf = !0, ny());
  }
  function Ja(l, t) {
    if (!Lf && zi) {
      Lf = !0;
      do
        for (var e = !1, u = la; u !== null; ) {
          if (l !== 0) {
            var a = u.pendingLanes;
            if (a === 0) var n = 0;
            else {
              var i = u.suspendedLanes, c = u.pingedLanes;
              n = (1 << 31 - ht(42 | l) + 1) - 1, n &= a & ~(i & ~c), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, em(u, n));
          } else
            n = ul, n = mn(
              u,
              u === Sl ? n : 0,
              u.cancelPendingCommit !== null || u.timeoutHandle !== -1
            ), (n & 3) === 0 || ra(u, n) || (e = !0, em(u, n));
          u = u.next;
        }
      while (e);
      Lf = !1;
    }
  }
  function ay() {
    Pd();
  }
  function Pd() {
    zi = Vf = !1;
    var l = 0;
    Ze !== 0 && hy() && (l = Ze);
    for (var t = vt(), e = null, u = la; u !== null; ) {
      var a = u.next, n = lm(u, t);
      n === 0 ? (u.next = null, e === null ? la = a : e.next = a, a === null && (ta = e)) : (e = u, (l !== 0 || (n & 3) !== 0) && (zi = !0)), u = a;
    }
    Nl !== 0 && Nl !== 5 || Ja(l), Ze !== 0 && (Ze = 0);
  }
  function lm(l, t) {
    for (var e = l.suspendedLanes, u = l.pingedLanes, a = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - ht(n), c = 1 << i, f = a[i];
      f === -1 ? ((c & e) === 0 || (c & u) !== 0) && (a[i] = z0(c, t)) : f <= t && (l.expiredLanes |= c), n &= ~c;
    }
    if (t = Sl, e = ul, e = mn(
      l,
      l === t ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), u = l.callbackNode, e === 0 || l === t && (ml === 2 || ml === 9) || l.cancelPendingCommit !== null)
      return u !== null && u !== null && Ki(u), l.callbackNode = null, l.callbackPriority = 0;
    if ((e & 3) === 0 || ra(l, e)) {
      if (t = e & -e, t === l.callbackPriority) return t;
      switch (u !== null && Ki(u), Fi(e)) {
        case 2:
        case 8:
          e = Rs;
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
      return u = tm.bind(null, l), e = Li(e, u), l.callbackPriority = t, l.callbackNode = e, t;
    }
    return u !== null && u !== null && Ki(u), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function tm(l, t) {
    if (Nl !== 0 && Nl !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var e = l.callbackNode;
    if (Ei() && l.callbackNode !== e)
      return null;
    var u = ul;
    return u = mn(
      l,
      l === Sl ? u : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), u === 0 ? null : (Xd(l, u, t), lm(l, vt()), l.callbackNode != null && l.callbackNode === e ? tm.bind(null, l) : null);
  }
  function em(l, t) {
    if (Ei()) return null;
    Xd(l, t, !0);
  }
  function ny() {
    Sy(function() {
      (rl & 6) !== 0 ? Li(
        xs,
        ay
      ) : Pd();
    });
  }
  function Kf() {
    if (Ze === 0) {
      var l = iu;
      l === 0 && (l = on, on <<= 1, (on & 261888) === 0 && (on = 256)), Ze = l;
    }
    return Ze;
  }
  function um(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : Sn(l);
  }
  function iy(l, t, e, u, a) {
    if (t === "submit" && e && e.stateNode === a) {
      var n = um(
        (a[ft] || null).action
      ), i = u.submitter;
      i && (t = (t = i[ft] || null) ? um(t.formAction) : i.getAttribute("formAction"), t !== null && (n = t, i = null));
      var c = new zn(
        "action",
        "action",
        null,
        u,
        a
      );
      l.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (u.defaultPrevented) {
                if (Ze !== 0) {
                  var f = new FormData(a, i);
                  Ic(
                    e,
                    {
                      pending: !0,
                      data: f,
                      method: a.method,
                      action: n
                    },
                    null,
                    f
                  );
                }
              } else
                typeof n == "function" && (c.preventDefault(), f = new FormData(a, i), Ic(
                  e,
                  {
                    pending: !0,
                    data: f,
                    method: a.method,
                    action: n
                  },
                  n,
                  f
                ));
            },
            currentTarget: a
          }
        ]
      });
    }
  }
  for (var Jf = 0; Jf < hc.length; Jf++) {
    var wf = hc[Jf], cy = wf.toLowerCase(), fy = wf[0].toUpperCase() + wf.slice(1);
    Ht(
      cy,
      "on" + fy
    );
  }
  Ht(Mo, "onAnimationEnd"), Ht(Co, "onAnimationIteration"), Ht(Uo, "onAnimationStart"), Ht("dblclick", "onDoubleClick"), Ht("focusin", "onFocus"), Ht("focusout", "onBlur"), Ht(gv, "onTransitionRun"), Ht(Sv, "onTransitionStart"), Ht(bv, "onTransitionCancel"), Ht(xo, "onTransitionEnd"), _u("onMouseEnter", ["mouseout", "mouseover"]), _u("onMouseLeave", ["mouseout", "mouseover"]), _u("onPointerEnter", ["pointerout", "pointerover"]), _u("onPointerLeave", ["pointerout", "pointerover"]), ke(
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
  var wa = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), sy = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(wa)
  );
  function am(l, t) {
    t = (t & 4) !== 0;
    for (var e = 0; e < l.length; e++) {
      var u = l[e], a = u.event;
      u = u.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var i = u.length - 1; 0 <= i; i--) {
            var c = u[i], f = c.instance, m = c.currentTarget;
            if (c = c.listener, f !== n && a.isPropagationStopped())
              break l;
            n = c, a.currentTarget = m;
            try {
              n(a);
            } catch (g) {
              Nn(g);
            }
            a.currentTarget = null, n = f;
          }
        else
          for (i = 0; i < u.length; i++) {
            if (c = u[i], f = c.instance, m = c.currentTarget, c = c.listener, f !== n && a.isPropagationStopped())
              break l;
            n = c, a.currentTarget = m;
            try {
              n(a);
            } catch (g) {
              Nn(g);
            }
            a.currentTarget = null, n = f;
          }
      }
    }
  }
  function P(l, t) {
    var e = t[Zs];
    e === void 0 && (e = t[Zs] = /* @__PURE__ */ new Set());
    var u = l + "__bubble";
    e.has(u) || (nm(t, l, 2, !1), e.add(u));
  }
  function Ff(l, t, e) {
    var u = 0;
    t && (u |= 4), nm(
      e,
      l,
      u,
      t
    );
  }
  var _i = "_reactListening" + Math.random().toString(36).slice(2);
  function Wf(l) {
    if (!l[_i]) {
      l[_i] = !0, Ks.forEach(function(e) {
        e !== "selectionchange" && (sy.has(e) || Ff(e, !1, l), Ff(e, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[_i] || (t[_i] = !0, Ff("selectionchange", !1, t));
    }
  }
  function nm(l, t, e, u) {
    switch (Fm(t)) {
      case 2:
        var a = th;
        break;
      case 8:
        a = eh;
        break;
      default:
        a = ys;
    }
    e = a.bind(
      null,
      t,
      e,
      l
    ), a = void 0, !ec || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (a = !0), u ? a !== void 0 ? l.addEventListener(t, e, {
      capture: !0,
      passive: a
    }) : l.addEventListener(t, e, !0) : a !== void 0 ? l.addEventListener(t, e, {
      passive: a
    }) : l.addEventListener(t, e, !1);
  }
  function $f(l, t, e, u, a) {
    var n = u;
    if ((t & 1) === 0 && (t & 2) === 0 && u !== null)
      l: for (; ; ) {
        if (u === null) return;
        var i = u.tag;
        if (i === 3 || i === 4) {
          var c = u.stateNode.containerInfo;
          if (c === a) break;
          if (i === 4)
            for (i = u.return; i !== null; ) {
              var f = i.tag;
              if ((f === 3 || f === 4) && i.stateNode.containerInfo === a)
                return;
              i = i.return;
            }
          for (; c !== null; ) {
            if (i = $e(c), i === null) return;
            if (f = i.tag, f === 5 || f === 6 || f === 26 || f === 27) {
              u = n = i;
              continue l;
            }
            c = c.parentNode;
          }
        }
        u = u.return;
      }
    ao(function() {
      var m = n, g = lc(e), E = [];
      l: {
        var r = Ro.get(l);
        if (r !== void 0) {
          var y = zn, D = l;
          switch (l) {
            case "keypress":
              if (Tn(e) === 0) break l;
            case "keydown":
            case "keyup":
              y = w0;
              break;
            case "focusin":
              D = "focus", y = ic;
              break;
            case "focusout":
              D = "blur", y = ic;
              break;
            case "beforeblur":
            case "afterblur":
              y = ic;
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
              y = co;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              y = H0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              y = I0;
              break;
            case Mo:
            case Co:
            case Uo:
              y = B0;
              break;
            case xo:
              y = lv;
              break;
            case "scroll":
            case "scrollend":
              y = R0;
              break;
            case "wheel":
              y = ev;
              break;
            case "copy":
            case "cut":
            case "paste":
              y = X0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              y = so;
              break;
            case "submit":
              y = $0;
              break;
            case "toggle":
            case "beforetoggle":
              y = av;
          }
          var x = (t & 4) !== 0, J = !x && (l === "scroll" || l === "scrollend"), d = x ? r !== null ? r + "Capture" : null : r;
          x = [];
          for (var s = m, v; s !== null; ) {
            var T = s;
            if (v = T.stateNode, T = T.tag, T !== 5 && T !== 26 && T !== 27 || v === null || d === null || (T = ya(s, d), T != null && x.push(
              Fa(s, T, v)
            )), J) break;
            s = s.return;
          }
          0 < x.length && (r = new y(
            r,
            D,
            null,
            e,
            g
          ), E.push({ event: r, listeners: x }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (y = l === "mouseover" || l === "pointerover", r = l === "mouseout" || l === "pointerout", y && e !== Pi && (D = e.relatedTarget || e.fromElement) && ($e(D) || D[Tu]))
            break l;
          (r || y) && (D = g.window === g ? g : (y = g.ownerDocument) ? y.defaultView || y.parentWindow : window, r ? (y = e.relatedTarget || e.toElement, r = m, y = y ? $e(y) : null, y !== null && (J = ll(y), x = y.tag, y !== J || x !== 5 && x !== 27 && x !== 6) && (y = null)) : (r = null, y = m), r !== y && (x = co, T = "onMouseLeave", d = "onMouseEnter", s = "mouse", (l === "pointerout" || l === "pointerover") && (x = so, T = "onPointerLeave", d = "onPointerEnter", s = "pointer"), J = r == null ? D : va(r), v = y == null ? D : va(y), D = new x(
            T,
            s + "leave",
            r,
            e,
            g
          ), D.target = J, D.relatedTarget = v, T = null, $e(g) === m && (x = new x(
            d,
            s + "enter",
            y,
            e,
            g
          ), x.target = v, x.relatedTarget = J, T = x), J = T, x = r && y ? Vl(
            r,
            y,
            oy
          ) : null, r !== null && im(
            E,
            D,
            r,
            x,
            !1
          ), y !== null && J !== null && im(
            E,
            J,
            y,
            x,
            !0
          )));
        }
        l: {
          if (r = m ? va(m) : window, y = r.nodeName && r.nodeName.toLowerCase(), y === "select" || y === "input" && r.type === "file")
            var M = So;
          else if (ho(r))
            if (bo)
              M = vv;
            else {
              M = dv;
              var al = rv;
            }
          else
            y = r.nodeName, !y || y.toLowerCase() !== "input" || r.type !== "checkbox" && r.type !== "radio" ? m && Ii(m.elementType) && (M = So) : M = mv;
          if (M && (M = M(l, m))) {
            go(
              E,
              M,
              e,
              g
            );
            break l;
          }
          al && al(l, r, m);
        }
        switch (al = m ? va(m) : window, l) {
          case "focusin":
            (ho(al) || al.contentEditable === "true") && (Mu = al, mc = m, _a = null);
            break;
          case "focusout":
            _a = mc = Mu = null;
            break;
          case "mousedown":
            vc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            vc = !1, Do(E, e, g);
            break;
          case "selectionchange":
            if (hv) break;
          case "keydown":
          case "keyup":
            Do(E, e, g);
        }
        var j;
        if (fc)
          l: {
            switch (l) {
              case "compositionstart":
                var B = "onCompositionStart";
                break l;
              case "compositionend":
                B = "onCompositionEnd";
                break l;
              case "compositionupdate":
                B = "onCompositionUpdate";
                break l;
            }
            B = void 0;
          }
        else
          pu ? vo(l, e) && (B = "onCompositionEnd") : l === "keydown" && e.keyCode === 229 && (B = "onCompositionStart");
        B && (oo && e.locale !== "ko" && (pu || B !== "onCompositionStart" ? B === "onCompositionEnd" && pu && (j = no()) : (_e = g, uc = "value" in _e ? _e.value : _e.textContent, pu = !0)), al = Oi(m, B), 0 < al.length && (B = new fo(
          B,
          l,
          null,
          e,
          g
        ), E.push({ event: B, listeners: al }), j ? B.data = j : (j = yo(e), j !== null && (B.data = j)))), (j = iv ? cv(l, e) : fv(l, e)) && (B = Oi(m, "onBeforeInput"), 0 < B.length && (al = new fo(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          g
        ), E.push({
          event: al,
          listeners: B
        }), al.data = j)), iy(
          E,
          l,
          m,
          e,
          g
        );
      }
      am(E, t);
    });
  }
  function Fa(l, t, e) {
    return {
      instance: l,
      listener: t,
      currentTarget: e
    };
  }
  function Oi(l, t) {
    for (var e = t + "Capture", u = []; l !== null; ) {
      var a = l, n = a.stateNode;
      if (a = a.tag, a !== 5 && a !== 26 && a !== 27 || n === null || (a = ya(l, e), a != null && u.unshift(
        Fa(l, a, n)
      ), a = ya(l, t), a != null && u.push(
        Fa(l, a, n)
      )), l.tag === 3) return u;
      l = l.return;
    }
    return [];
  }
  function oy(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function im(l, t, e, u, a) {
    for (var n = t._reactName, i = []; e !== null && e !== u; ) {
      var c = e, f = c.alternate, m = c.stateNode;
      if (c = c.tag, f !== null && f === u) break;
      c !== 5 && c !== 26 && c !== 27 || m === null || (f = m, a ? (m = ya(e, n), m != null && i.unshift(
        Fa(e, m, f)
      )) : a || (m = ya(e, n), m != null && i.push(
        Fa(e, m, f)
      ))), e = e.return;
    }
    i.length !== 0 && l.push({ event: t, listeners: i });
  }
  var ry = /\r\n?/g, dy = /\u0000|\uFFFD/g;
  function cm(l) {
    return (typeof l == "string" ? l : "" + l).replace(ry, `
`).replace(dy, "");
  }
  function fm(l, t) {
    return t = cm(t), cm(l) === t;
  }
  function yl(l, t, e, u, a, n) {
    switch (e) {
      case "children":
        if (typeof u == "string")
          t === "body" || t === "textarea" && u === "" || Nu(l, u);
        else if (typeof u == "number" || typeof u == "bigint")
          t !== "body" && Nu(l, "" + u);
        else return;
        break;
      case "className":
        gn(l, "class", u);
        break;
      case "tabIndex":
        gn(l, "tabindex", u);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        gn(l, e, u);
        break;
      case "style":
        eo(l, u, n);
        return;
      case "data":
        if (t !== "object") {
          gn(l, "data", u);
          break;
        }
      case "src":
      case "href":
        if (u === "" && (t !== "a" || e !== "href")) {
          l.removeAttribute(e);
          break;
        }
        if (u == null || typeof u == "function" || typeof u == "symbol" || typeof u == "boolean") {
          l.removeAttribute(e);
          break;
        }
        u = Sn(u), l.setAttribute(e, u);
        break;
      case "action":
      case "formAction":
        if (typeof u == "function") {
          l.setAttribute(
            e,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (e === "formAction" ? (t !== "input" && yl(l, t, "name", a.name, a, null), yl(
            l,
            t,
            "formEncType",
            a.formEncType,
            a,
            null
          ), yl(
            l,
            t,
            "formMethod",
            a.formMethod,
            a,
            null
          ), yl(
            l,
            t,
            "formTarget",
            a.formTarget,
            a,
            null
          )) : (yl(l, t, "encType", a.encType, a, null), yl(l, t, "method", a.method, a, null), yl(l, t, "target", a.target, a, null)));
        if (u == null || typeof u == "symbol" || typeof u == "boolean") {
          l.removeAttribute(e);
          break;
        }
        u = Sn(u), l.setAttribute(e, u);
        break;
      case "onClick":
        u != null && (l.onclick = Lt);
        return;
      case "onScroll":
        u != null && P("scroll", l);
        return;
      case "onScrollEnd":
        u != null && P("scrollend", l);
        return;
      case "dangerouslySetInnerHTML":
        if (u != null) {
          if (typeof u != "object" || !("__html" in u))
            throw Error(h(61));
          if (e = u.__html, e != null) {
            if (a.children != null) throw Error(h(60));
            n?.__html !== e && (l.innerHTML = e);
          }
        }
        break;
      case "multiple":
        l.multiple = u && typeof u != "function" && typeof u != "symbol";
        break;
      case "muted":
        l.muted = u && typeof u != "function" && typeof u != "symbol";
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
        if (u == null || typeof u == "function" || typeof u == "boolean" || typeof u == "symbol") {
          l.removeAttribute("xlink:href");
          break;
        }
        e = Sn(u), l.setAttributeNS(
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
        u != null && typeof u != "function" && typeof u != "symbol" ? l.setAttribute(e, u) : l.removeAttribute(e);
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
        u && typeof u != "function" && typeof u != "symbol" ? l.setAttribute(e, "") : l.removeAttribute(e);
        break;
      case "capture":
      case "download":
        u === !0 ? l.setAttribute(e, "") : u !== !1 && u != null && typeof u != "function" && typeof u != "symbol" ? l.setAttribute(e, u) : l.removeAttribute(e);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        u != null && typeof u != "function" && typeof u != "symbol" && !isNaN(u) && 1 <= u ? l.setAttribute(e, u) : l.removeAttribute(e);
        break;
      case "rowSpan":
      case "start":
        u == null || typeof u == "function" || typeof u == "symbol" || isNaN(u) ? l.removeAttribute(e) : l.setAttribute(e, u);
        break;
      case "popover":
        P("beforetoggle", l), P("toggle", l), hn(l, "popover", u);
        break;
      case "xlinkActuate":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          u
        );
        break;
      case "xlinkArcrole":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          u
        );
        break;
      case "xlinkRole":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          u
        );
        break;
      case "xlinkShow":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          u
        );
        break;
      case "xlinkTitle":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          u
        );
        break;
      case "xlinkType":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          u
        );
        break;
      case "xmlBase":
        ie(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          u
        );
        break;
      case "xmlLang":
        ie(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          u
        );
        break;
      case "xmlSpace":
        ie(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          u
        );
        break;
      case "is":
        hn(l, "is", u);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = U0.get(e) || e, hn(l, e, u);
        else return;
    }
    sl = !0;
  }
  function kf(l, t, e, u, a, n) {
    switch (e) {
      case "style":
        eo(l, u, n);
        return;
      case "dangerouslySetInnerHTML":
        if (u != null) {
          if (typeof u != "object" || !("__html" in u))
            throw Error(h(61));
          if (e = u.__html, e != null) {
            if (a.children != null) throw Error(h(60));
            n?.__html !== e && (l.innerHTML = e);
          }
        }
        break;
      case "children":
        if (typeof u == "string") Nu(l, u);
        else if (typeof u == "number" || typeof u == "bigint")
          Nu(l, "" + u);
        else return;
        break;
      case "onScroll":
        u != null && P("scroll", l);
        return;
      case "onScrollEnd":
        u != null && P("scrollend", l);
        return;
      case "onClick":
        u != null && (l.onclick = Lt);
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
        if (!Js.hasOwnProperty(e))
          l: {
            if (e[0] === "o" && e[1] === "n" && (a = e.endsWith("Capture"), n = e.slice(2, a ? e.length - 7 : void 0), t = l[ft] || null, t = t != null ? t[e] : null, typeof t == "function" && l.removeEventListener(n, t, a), typeof u == "function")) {
              typeof t != "function" && t !== null && (e in l ? l[e] = null : l.hasAttribute(e) && l.removeAttribute(e)), l.addEventListener(n, u, a);
              break l;
            }
            sl = !0, e in l ? l[e] = u : u === !0 ? l.setAttribute(e, "") : hn(l, e, u);
          }
        return;
    }
    sl = !0;
  }
  function kl(l, t, e) {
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
        P("error", l), P("load", l);
        var u = !1, a = !1, n;
        for (n in e)
          if (e.hasOwnProperty(n)) {
            var i = e[n];
            if (i != null)
              switch (n) {
                case "src":
                  u = !0;
                  break;
                case "srcSet":
                  a = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(h(137, t));
                default:
                  yl(l, t, n, i, e, null);
              }
          }
        a && yl(l, t, "srcSet", e.srcSet, e, null), u && yl(l, t, "src", e.src, e, null);
        return;
      case "input":
        P("invalid", l);
        var c = n = i = a = null, f = null, m = null;
        for (u in e)
          if (e.hasOwnProperty(u)) {
            var g = e[u];
            if (g != null)
              switch (u) {
                case "name":
                  a = g;
                  break;
                case "type":
                  i = g;
                  break;
                case "checked":
                  f = g;
                  break;
                case "defaultChecked":
                  m = g;
                  break;
                case "value":
                  n = g;
                  break;
                case "defaultValue":
                  c = g;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (g != null)
                    throw Error(h(137, t));
                  break;
                default:
                  yl(l, t, u, g, e, null);
              }
          }
        Is(
          l,
          n,
          c,
          f,
          m,
          i,
          a,
          !1
        );
        return;
      case "select":
        P("invalid", l), u = i = n = null;
        for (a in e)
          if (e.hasOwnProperty(a) && (c = e[a], c != null))
            switch (a) {
              case "value":
                n = c;
                break;
              case "defaultValue":
                i = c;
                break;
              case "multiple":
                u = c;
              default:
                yl(l, t, a, c, e, null);
            }
        t = n, e = i, l.multiple = !!u, t != null ? Ou(l, !!u, t, !1) : e != null && Ou(l, !!u, e, !0);
        return;
      case "textarea":
        P("invalid", l), n = a = u = null;
        for (i in e)
          if (e.hasOwnProperty(i) && (c = e[i], c != null))
            switch (i) {
              case "value":
                u = c;
                break;
              case "defaultValue":
                a = c;
                break;
              case "children":
                n = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(h(91));
                break;
              default:
                yl(l, t, i, c, e, null);
            }
        lo(l, u, a, n);
        return;
      case "option":
        for (f in e)
          e.hasOwnProperty(f) && (u = e[f], u != null) && (f === "selected" ? l.selected = u && typeof u != "function" && typeof u != "symbol" : yl(l, t, f, u, e, null));
        return;
      case "dialog":
        P("beforetoggle", l), P("toggle", l), P("cancel", l), P("close", l);
        break;
      case "iframe":
      case "object":
        P("load", l);
        break;
      case "video":
      case "audio":
        for (u = 0; u < wa.length; u++)
          P(wa[u], l);
        break;
      case "image":
        P("error", l), P("load", l);
        break;
      case "details":
        P("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        P("error", l), P("load", l);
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
        for (m in e)
          if (e.hasOwnProperty(m) && (u = e[m], u != null))
            switch (m) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(h(137, t));
              default:
                yl(l, t, m, u, e, null);
            }
        return;
      default:
        if (Ii(t)) {
          for (g in e)
            e.hasOwnProperty(g) && (u = e[g], u !== void 0 && kf(
              l,
              t,
              g,
              u,
              e,
              void 0
            ));
          return;
        }
    }
    for (c in e)
      e.hasOwnProperty(c) && (u = e[c], u != null && yl(l, t, c, u, e, null));
  }
  var my = {};
  function vy(l, t, e, u) {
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
        var a = null, n = null, i = null, c = null, f = null, m = null, g = null;
        for (y in e) {
          var E = e[y];
          if (e.hasOwnProperty(y) && E != null)
            switch (y) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                f = E;
              default:
                u.hasOwnProperty(y) || yl(l, t, y, null, u, E);
            }
        }
        for (var r in u) {
          var y = u[r];
          if (E = e[r], u.hasOwnProperty(r) && (y != null || E != null))
            switch (r) {
              case "type":
                y !== E && (sl = !0), n = y;
                break;
              case "name":
                y !== E && (sl = !0), a = y;
                break;
              case "checked":
                y !== E && (sl = !0), m = y;
                break;
              case "defaultChecked":
                y !== E && (sl = !0), g = y;
                break;
              case "value":
                y !== E && (sl = !0), i = y;
                break;
              case "defaultValue":
                y !== E && (sl = !0), c = y;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (y != null)
                  throw Error(h(137, t));
                break;
              default:
                y !== E && yl(
                  l,
                  t,
                  r,
                  y,
                  u,
                  E
                );
            }
        }
        $i(
          l,
          i,
          c,
          f,
          m,
          g,
          n,
          a
        );
        return;
      case "select":
        y = i = c = r = null;
        for (n in e)
          if (f = e[n], e.hasOwnProperty(n) && f != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                y = f;
              default:
                u.hasOwnProperty(n) || yl(
                  l,
                  t,
                  n,
                  null,
                  u,
                  f
                );
            }
        for (a in u)
          if (n = u[a], f = e[a], u.hasOwnProperty(a) && (n != null || f != null))
            switch (a) {
              case "value":
                n !== f && (sl = !0), r = n;
                break;
              case "defaultValue":
                n !== f && (sl = !0), c = n;
                break;
              case "multiple":
                n !== f && (sl = !0), i = n;
              default:
                n !== f && yl(
                  l,
                  t,
                  a,
                  n,
                  u,
                  f
                );
            }
        t = c, e = i, u = y, r != null ? Ou(l, !!e, r, !1) : !!u != !!e && (t != null ? Ou(l, !!e, t, !0) : Ou(l, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        y = r = null;
        for (c in e)
          if (a = e[c], e.hasOwnProperty(c) && a != null && !u.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                yl(l, t, c, null, u, a);
            }
        for (i in u)
          if (a = u[i], n = e[i], u.hasOwnProperty(i) && (a != null || n != null))
            switch (i) {
              case "value":
                a !== n && (sl = !0), r = a;
                break;
              case "defaultValue":
                a !== n && (sl = !0), y = a;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (a != null) throw Error(h(91));
                break;
              default:
                a !== n && yl(l, t, i, a, u, n);
            }
        Ps(l, r, y);
        return;
      case "option":
        for (var D in e)
          r = e[D], e.hasOwnProperty(D) && r != null && !u.hasOwnProperty(D) && (D === "selected" ? l.selected = !1 : yl(
            l,
            t,
            D,
            null,
            u,
            r
          ));
        for (f in u)
          r = u[f], y = e[f], u.hasOwnProperty(f) && r !== y && (r != null || y != null) && (f === "selected" ? (r !== y && (sl = !0), l.selected = r && typeof r != "function" && typeof r != "symbol") : yl(
            l,
            t,
            f,
            r,
            u,
            y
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
        for (var x in e)
          r = e[x], e.hasOwnProperty(x) && r != null && !u.hasOwnProperty(x) && yl(l, t, x, null, u, r);
        for (m in u)
          if (r = u[m], y = e[m], u.hasOwnProperty(m) && r !== y && (r != null || y != null))
            switch (m) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (r != null)
                  throw Error(h(137, t));
                break;
              default:
                yl(
                  l,
                  t,
                  m,
                  r,
                  u,
                  y
                );
            }
        return;
      default:
        if (Ii(t)) {
          for (var J in e)
            r = e[J], e.hasOwnProperty(J) && r !== void 0 && !u.hasOwnProperty(J) && kf(
              l,
              t,
              J,
              void 0,
              u,
              r
            );
          for (g in u)
            r = u[g], y = e[g], !u.hasOwnProperty(g) || r === y || r === void 0 && y === void 0 || kf(
              l,
              t,
              g,
              r,
              u,
              y
            );
          return;
        }
    }
    for (var d in e)
      r = e[d], e.hasOwnProperty(d) && r != null && !u.hasOwnProperty(d) && yl(l, t, d, null, u, r);
    for (E in u)
      r = u[E], y = e[E], !u.hasOwnProperty(E) || r === y || r == null && y == null || yl(l, t, E, r, u, y);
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
  function yy() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, e = performance.getEntriesByType("resource"), u = 0; u < e.length; u++) {
        var a = e[u], n = a.transferSize, i = a.initiatorType, c = a.duration;
        if (n && c && sm(i)) {
          for (i = 0, c = a.responseEnd, u += 1; u < e.length; u++) {
            var f = e[u], m = f.startTime;
            if (m > c) break;
            var g = f.transferSize, E = f.initiatorType;
            g && sm(E) && (f = f.responseEnd, i += g * (f < c ? 1 : (c - m) / (f - m)));
          }
          if (--u, t += 8 * (n + i) / (a.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var If = null, Pf = null;
  function Wa(l) {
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
  function dm(l, t, e, u) {
    return e = Wa(
      e
    ).createElement(l), e[Jl] = u, e[ft] = t, kl(e, l, t), Gl(e), e;
  }
  function ls(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var ts = null;
  function hy() {
    var l = window.event;
    return l && l.type === "popstate" ? l === ts ? !1 : (ts = l, !0) : (ts = null, !1);
  }
  var es = typeof setTimeout == "function" ? setTimeout : void 0, gy = typeof clearTimeout == "function" ? clearTimeout : void 0, mm = typeof Promise == "function" ? Promise : void 0, vm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : es, Sy = typeof queueMicrotask == "function" ? queueMicrotask : typeof mm < "u" ? function(l) {
    return mm.resolve(null).then(l).catch(by);
  } : es;
  function by(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Ve(l) {
    return l === "head";
  }
  function ym(l, t) {
    var e = t, u = 0;
    do {
      var a = e.nextSibling;
      if (l.removeChild(e), a && a.nodeType === 8)
        if (e = a.data, e === "/$" || e === "/&") {
          if (u === 0) {
            l.removeChild(a), fa(t);
            return;
          }
          u--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
          u++;
        else if (e === "html")
          os(
            l.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = l.ownerDocument.head, os(e);
          for (var n = e.firstChild; n; ) {
            var i = n.nextSibling, c = n.nodeName;
            n[ma] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = i;
          }
        } else
          e === "body" && os(l.ownerDocument.body);
      e = a;
    } while (e);
    fa(t);
  }
  function hm(l, t) {
    var e = l;
    l = 0;
    do {
      var u = e.nextSibling;
      if (e.nodeType === 1 ? t ? (e._stashedDisplay = e.style.display, e.style.display = "none") : (e.style.display = e._stashedDisplay || "", e.getAttribute("style") === "" && e.removeAttribute("style")) : e.nodeType === 3 && (t ? (e._stashedText = e.nodeValue, e.nodeValue = "") : e.nodeValue = e._stashedText || ""), u && u.nodeType === 8)
        if (e = u.data, e === "/$") {
          if (l === 0) break;
          l--;
        } else
          e !== "$" && e !== "$?" && e !== "$~" && e !== "$!" || l++;
      e = u;
    } while (e);
  }
  function gm(l, t, e) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, l.style.viewTransitionName = t, e != null && (l.style.viewTransitionClass = e), e = getComputedStyle(l), e.display === "inline") {
      if (t = l.getClientRects(), t.length === 1) var u = 1;
      else
        for (var a = u = 0; a < t.length; a++) {
          var n = t[a];
          0 < n.width && 0 < n.height && u++;
        }
      u === 1 && (l = l.style, l.display = t.length === 1 ? "inline-block" : "block", l.marginTop = "-" + e.paddingTop, l.marginBottom = "-" + e.paddingBottom);
    }
  }
  function Sm(l, t) {
    l = l.style, t = t.style;
    var e = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (e = t.display, l.display = e == null || typeof e == "boolean" ? "" : e, e = t.margin, e != null ? l.margin = e : (e = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = e == null || typeof e == "boolean" ? "" : e, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Ty(l, t, e) {
    return e = e.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= e.innerHeight && l.left <= e.innerWidth
    };
  }
  function us(l) {
    var t = l.getBoundingClientRect(), e = getComputedStyle(l);
    return Ty(t, e, l);
  }
  function Ey(l) {
    return l.documentElement.clientHeight;
  }
  function zy(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function _y(l, t, e, u, a, n, i, c, f) {
    var m = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var g = m.startViewTransition({
        update: function() {
          var r = m.defaultView, y = r.navigation && r.navigation.transition, D = m.fonts.status;
          u();
          var x = [];
          if (D === "loaded" && (Ey(m), m.fonts.status === "loading" && x.push(m.fonts.ready)), D = x.length, l !== null)
            for (var J = l.suspenseyImages, d = 0, s = 0; s < J.length; s++) {
              var v = J[s];
              if (!v.complete) {
                var T = v.getBoundingClientRect();
                if (0 < T.bottom && 0 < T.right && T.top < r.innerHeight && T.left < r.innerWidth) {
                  if (d += Gm(v), d > Di) {
                    x.length = D;
                    break;
                  }
                  v = new Promise(
                    zy.bind(v)
                  ), x.push(v);
                }
              }
            }
          if (0 < x.length)
            return r = Promise.race([
              Promise.all(x),
              new Promise(function(M) {
                return setTimeout(M, 500);
              })
            ]).then(a, a), (y ? Promise.allSettled([y.finished, r]) : r).then(n, n);
          if (a(), y)
            return y.finished.then(
              n,
              n
            );
          n();
        },
        types: e
      });
      m.__reactViewTransition = g;
      var E = [];
      return g.ready.then(
        function() {
          for (var r = m.documentElement.getAnimations({
            subtree: !0
          }), y = 0; y < r.length; y++) {
            var D = r[y], x = D.effect, J = x.pseudoElement;
            if (J != null && J.startsWith("::view-transition")) {
              E.push(D), D = x.getKeyframes();
              for (var d = J = void 0, s = !0, v = 0; v < D.length; v++) {
                var T = D[v], M = T.width;
                if (J === void 0) J = M;
                else if (J !== M) {
                  s = !1;
                  break;
                }
                if (M = T.height, d === void 0) d = M;
                else if (d !== M) {
                  s = !1;
                  break;
                }
                delete T.width, delete T.height, T.transform === "none" && delete T.transform;
              }
              s && J !== void 0 && d !== void 0 && (x.setKeyframes(D), s = getComputedStyle(
                x.target,
                x.pseudoElement
              ), s.width !== J || s.height !== d) && (s = D[0], s.width = J, s.height = d, s = D[D.length - 1], s.width = J, s.height = d, x.setKeyframes(D));
            }
          }
          i();
        },
        function(r) {
          m.__reactViewTransition === g && (m.__reactViewTransition = null);
          try {
            typeof r == "object" && r !== null && r.name === "InvalidStateError" && (r.message === "View transition was skipped because document visibility state is hidden." || r.message === "Skipping view transition because document visibility state has become hidden." || r.message === "Skipping view transition because viewport size changed." || r.message === "Transition was aborted because of invalid state") && (r = null), r !== null && f(r);
          } finally {
            u(), a(), i();
          }
        }
      ), g.finished.finally(function() {
        for (var r = 0; r < E.length; r++)
          E[r].cancel();
        m.__reactViewTransition === g && (m.__reactViewTransition = null), c();
      }), g;
    } catch {
      return u(), a(), i(), null;
    }
  }
  function gu(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  gu.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : X({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, gu.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, e = l.getAnimations({ subtree: !0 }), u = [], a = 0; a < e.length; a++) {
      var n = e[a].effect;
      n !== null && n.target === l && n.pseudoElement === t && u.push(e[a]);
    }
    return u;
  }, gu.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function bm(l) {
    return {
      name: l,
      group: new gu("group", l),
      imagePair: new gu("image-pair", l),
      old: new gu("old", l),
      new: new gu("new", l)
    };
  }
  function Ot(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  Ot.prototype.addEventListener = function(l, t, e) {
    var u = null, a = null;
    if (!(e != null && typeof e != "boolean" && (u = e.signal || null, u !== null && u.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (Em(n, l, t, e) === -1) {
        var i = this, c = t;
        e != null && typeof e != "boolean" && e.once === !0 && (c = function(f) {
          i.removeEventListener(
            l,
            t,
            e
          ), typeof t == "function" ? t.call(this, f) : t.handleEvent(f);
        }), u !== null && (a = i.removeEventListener.bind(
          i,
          l,
          t,
          e
        ), u.addEventListener("abort", a, { once: !0 }), a = u.removeEventListener.bind(u, "abort", a)), u = ea(e), n.push({
          type: l,
          listener: t,
          optionsOrUseCapture: e,
          attachedListener: c,
          cleanup: a
        }), b(
          this._fragmentFiber.child,
          !1,
          Oy,
          l,
          c,
          u
        );
      }
      this._eventListeners = n;
    }
  };
  function Oy(l, t, e, u) {
    return W(l).addEventListener(
      t,
      e,
      u
    ), !1;
  }
  Ot.prototype.removeEventListener = function(l, t, e) {
    var u = this._eventListeners;
    if (u !== null && (t = Em(
      u,
      l,
      t,
      e
    ), t !== -1)) {
      var a = u[t];
      e = a.attachedListener;
      var n = a.cleanup;
      a = ea(a.optionsOrUseCapture), b(
        this._fragmentFiber.child,
        !1,
        Ny,
        l,
        e,
        a
      ), u.splice(t, 1), n !== null && n();
    }
  };
  function Ny(l, t, e, u) {
    return W(l).removeEventListener(
      t,
      e,
      u
    ), !1;
  }
  function ea(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function Tm(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function Em(l, t, e, u) {
    if (l.length === 0) return -1;
    u = Tm(u);
    for (var a = 0; a < l.length; a++) {
      var n = l[a];
      if (n.type === t && n.listener === e && Tm(n.optionsOrUseCapture) === u)
        return a;
    }
    return -1;
  }
  Ot.prototype.dispatchEvent = function(l) {
    var t = N(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = W(t);
    var e = this._eventListeners;
    if (e !== null && 0 < e.length || !l.bubbles) {
      var u = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (e)
        for (var a = 0; a < e.length; a++) {
          var n = e[a];
          u.addEventListener(
            n.type,
            n.attachedListener,
            ea(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(u), l = u.dispatchEvent(l), e)
        for (a = 0; a < e.length; a++)
          n = e[a], u.removeEventListener(
            n.type,
            n.attachedListener,
            ea(n.optionsOrUseCapture)
          );
      return t.removeChild(u), l;
    }
    return t.dispatchEvent(l);
  }, Ot.prototype.focus = function(l) {
    b(
      this._fragmentFiber.child,
      !0,
      zm,
      l,
      void 0,
      void 0
    );
  };
  function zm(l, t) {
    return l.tag === 6 ? !1 : (l = W(l), Yy(l, t));
  }
  Ot.prototype.focusLast = function(l) {
    var t = [];
    b(
      this._fragmentFiber.child,
      !0,
      as,
      t,
      void 0,
      void 0
    );
    for (var e = t.length - 1; 0 <= e && !zm(t[e], l); e--) ;
  };
  function as(l, t) {
    return t.push(l), !1;
  }
  Ot.prototype.blur = function() {
    var l = N(
      this._fragmentFiber
    );
    l !== null && (l = W(l), l = Wa(l).activeElement, l !== null && b(
      this._fragmentFiber.child,
      !1,
      Ay,
      l,
      void 0,
      void 0
    ));
  };
  function Ay(l, t) {
    return l.tag === 6 ? !1 : (l = W(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  Ot.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), b(
      this._fragmentFiber.child,
      !1,
      Dy,
      l,
      void 0,
      void 0
    );
  };
  function Dy(l, t) {
    return l.tag === 6 || (l = W(l), t.observe(l)), !1;
  }
  Ot.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), b(
        this._fragmentFiber.child,
        !1,
        py,
        l,
        void 0,
        void 0
      );
      for (var e = t = 0; e < Xt.length; e++) {
        var u = Xt[e];
        u.fragmentInstance === this && u.observer === l ? l.unobserve(u.instance) : Xt[t++] = u;
      }
      Xt.length = t;
    }
  };
  function py(l, t) {
    return l.tag === 6 || (l = W(l), t.unobserve(l)), !1;
  }
  var Xt = [], ns = !1;
  function My(l, t, e) {
    Xt.push({
      fragmentInstance: l,
      observer: t,
      instance: e
    }), ns || (ns = !0, By(function() {
      ns = !1;
      var u = Xt;
      Xt = [];
      for (var a = 0; a < u.length; a++) {
        var n = u[a];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  Ot.prototype.getClientRects = function() {
    var l = [];
    return b(
      this._fragmentFiber.child,
      !1,
      Cy,
      l,
      void 0,
      void 0
    ), l;
  };
  function Cy(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var e = l.ownerDocument.createRange();
      e.selectNodeContents(l), t.push.apply(t, e.getClientRects());
    } else
      l = W(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  Ot.prototype.getRootNode = function(l) {
    var t = N(
      this._fragmentFiber
    );
    return t === null ? this : W(t).getRootNode(l);
  }, Ot.prototype.compareDocumentPosition = function(l) {
    var t = N(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    b(
      this._fragmentFiber.child,
      !1,
      as,
      e,
      void 0,
      void 0
    );
    var u = W(t);
    if (e.length === 0) {
      if (e = u, w(this._fragmentFiber)) {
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
      var a = u = e.compareDocumentPosition(l);
      return e === l ? a = Node.DOCUMENT_POSITION_CONTAINS : u & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = $(t)[1], e === null ? a = Node.DOCUMENT_POSITION_PRECEDING : (l = W(e).compareDocumentPosition(
        l
      ), a = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), a |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = W(e[0]), a = W(e[e.length - 1]);
    var n = w(this._fragmentFiber) ? t.parentElement : u;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    u = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = t.compareDocumentPosition(l), c = a.compareDocumentPosition(l), f = i & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return c = u && n && i & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, t = u && t === l || n && a === l || f || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !u && t === l || !n && a === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Uy(
      t,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Uy(l, t, e, u, a) {
    var n = $e(a);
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
        return n = a.ownerDocument, a === n || a === n.documentElement || a === n.body;
      l: {
        for (n = t, t = N(t); n !== null; ) {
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
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === e) && (t = Vl(
      e,
      n,
      Pl
    ), t === null ? t = !1 : (b(
      t,
      !0,
      te,
      n,
      e
    ), n = gl, gl = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === u) && (t = Vl(
      u,
      n,
      Pl
    ), t === null ? t = !1 : (b(
      t,
      !0,
      it,
      n,
      u
    ), n = gl, Yl = gl = null, t = n !== null)), t) : !1;
  }
  function _m(l, t) {
    var e = l.ownerDocument.createRange();
    e.selectNodeContents(l), l = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  Ot.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(h(566));
    var t = [];
    b(
      this._fragmentFiber.child,
      !1,
      as,
      t,
      void 0,
      void 0
    );
    var e = l !== !1;
    if (t.length === 0) {
      var u = $(
        this._fragmentFiber
      );
      if (u = e ? u[1] || u[0] || N(this._fragmentFiber) : u[0] || u[1], u === null) return;
      if (u.tag === 6) {
        l = W(u), _m(l, e);
        return;
      }
      if (u = W(u), u.nodeType !== 9) {
        if (u.nodeType === 11) {
          e = "host" in u ? u.host : null, e !== null && e.scrollIntoView(l);
          return;
        }
        u.scrollIntoView(l);
      }
    }
    for (u = e ? t.length - 1 : 0; u !== (e ? -1 : t.length); ) {
      var a = t[u];
      a.tag === 6 ? (a = W(a), _m(a, e)) : W(a).scrollIntoView(l), u += e ? -1 : 1;
    }
  };
  function xy(l, t) {
    return l = W(l), Om(l, t), !1;
  }
  function Om(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function Nm(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var u = 0; u < e.length; u++) {
        var a = e[u];
        l.addEventListener(
          a.type,
          a.attachedListener,
          ea(a.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      for (var i = 0, c = 0; c < Xt.length; c++) {
        var f = Xt[c];
        (f.fragmentInstance !== t || f.observer !== n || f.instance !== l) && (Xt[i++] = f);
      }
      Xt.length = i, n.observe(l);
    }), Om(l, t));
  }
  function Ry(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var u = 0; u < e.length; u++) {
        var a = e[u];
        l.removeEventListener(
          a.type,
          a.attachedListener,
          ea(a.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      typeof n.rootMargin == "string" ? My(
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
          is(e), yn(e);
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
  function jy(l, t, e, u) {
    for (; l.nodeType === 1; ) {
      var a = e;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!u && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (u) {
        if (!l[ma])
          switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence"))
                break;
              if (n !== a.rel || l.getAttribute("href") !== (a.href == null || a.href === "" ? null : a.href) || l.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin) || l.getAttribute("title") !== (a.title == null ? null : a.title))
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (n = l.getAttribute("src"), (n !== (a.src == null ? null : a.src) || l.getAttribute("type") !== (a.type == null ? null : a.type) || l.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                break;
              return l;
            default:
              return l;
          }
      } else if (t === "input" && l.type === "hidden") {
        var n = a.name == null ? null : "" + a.name;
        if (a.type === "hidden" && l.getAttribute("name") === n)
          return l;
      } else return l;
      if (l = xt(l.nextSibling), l === null) break;
    }
    return null;
  }
  function Hy(l, t, e) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !e || (l = xt(l.nextSibling), l === null)) return null;
    return l;
  }
  function Am(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = xt(l.nextSibling), l === null)) return null;
    return l;
  }
  function cs(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function fs(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function qy(l, t) {
    var e = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || e.readyState !== "loading")
      t();
    else {
      var u = function() {
        t(), e.removeEventListener("DOMContentLoaded", u);
      };
      e.addEventListener("DOMContentLoaded", u), l._reactRetry = u;
    }
  }
  function xt(l) {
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
  function Dm(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "/$" || e === "/&") {
          if (t === 0)
            return xt(l.nextSibling);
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
  function Yy(l, t) {
    function e() {
      u = !0;
    }
    if (l.ownerDocument.activeElement === l) return !0;
    var u = !1;
    try {
      l.ownerDocument.addEventListener("focus", e, !0), (l.focus || HTMLElement.prototype.focus).call(l, t);
    } finally {
      l.ownerDocument.removeEventListener("focus", e, !0);
    }
    return u;
  }
  function By(l) {
    vm(function() {
      vm(function(t) {
        return l(t);
      });
    });
  }
  function Mm(l, t, e) {
    switch (t = Wa(e), l) {
      case "html":
        if (l = t.documentElement, !l) throw Error(h(452));
        return l;
      case "head":
        if (l = t.head, !l) throw Error(h(453));
        return l;
      case "body":
        if (l = t.body, !l) throw Error(h(454));
        return l;
      default:
        throw Error(h(451));
    }
  }
  function Cm(l, t, e) {
    for (var u in e) {
      var a = e[u];
      e.hasOwnProperty(u) && a != null && yl(l, t, u, null, my, a);
    }
    e.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Lt && (l.onclick = null), yn(l);
  }
  function os(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    yn(l);
  }
  var Rt = /* @__PURE__ */ new Map(), Um = /* @__PURE__ */ new Set();
  function $a(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var be = Z.d;
  Z.d = {
    f: Gy,
    r: Xy,
    D: Qy,
    C: Zy,
    L: Vy,
    m: Ly,
    X: Jy,
    S: Ky,
    M: wy
  };
  function Gy() {
    var l = be.f(), t = Si();
    return l || t;
  }
  function Xy(l) {
    var t = Eu(l);
    t !== null && t.tag === 5 && t.type === "form" ? Rr(t) : be.r(l);
  }
  var ua = typeof document > "u" ? null : document;
  function xm(l, t, e) {
    var u = ua;
    if (u && typeof t == "string" && t) {
      var a = Nt(t);
      a = 'link[rel="' + l + '"][href="' + a + '"]', typeof e == "string" && (a += '[crossorigin="' + e + '"]'), Um.has(a) || (Um.add(a), l = { rel: l, crossOrigin: e, href: t }, u.querySelector(a) === null && (t = u.createElement("link"), kl(t, "link", l), Gl(t), u.head.appendChild(t)));
    }
  }
  function Qy(l) {
    be.D(l), xm("dns-prefetch", l, null);
  }
  function Zy(l, t) {
    be.C(l, t), xm("preconnect", l, t);
  }
  function Vy(l, t, e) {
    be.L(l, t, e);
    var u = ua;
    if (u && l && t) {
      var a = 'link[rel="preload"][as="' + Nt(t) + '"]';
      t === "image" && e && e.imageSrcSet ? (a += '[imagesrcset="' + Nt(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (a += '[imagesizes="' + Nt(
        e.imageSizes
      ) + '"]')) : a += '[href="' + Nt(l) + '"]';
      var n = a;
      switch (t) {
        case "style":
          n = aa(l);
          break;
        case "script":
          n = na(l);
      }
      if (!(Rt.has(n) || (l = X(
        {
          rel: "preload",
          href: t === "image" && e && e.imageSrcSet ? void 0 : l,
          as: t
        },
        e
      ), Rt.set(n, l), u.querySelector(a) !== null || t === "style" && u.querySelector(ka(n)) || t === "script" && u.querySelector(Ia(n))))) {
        var i = u.createElement("link");
        kl(i, "link", l), t === "style" && (i[vn] = !0, i.onload = i.onerror = function() {
          Ls(i);
        }), Gl(i), u.head.appendChild(i);
      }
    }
  }
  function Ly(l, t) {
    be.m(l, t);
    var e = ua;
    if (e && l) {
      var u = t && typeof t.as == "string" ? t.as : "script", a = 'link[rel="modulepreload"][as="' + Nt(u) + '"][href="' + Nt(l) + '"]', n = a;
      switch (u) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = na(l);
      }
      if (!Rt.has(n) && (l = X({ rel: "modulepreload", href: l }, t), Rt.set(n, l), e.querySelector(a) === null)) {
        switch (u) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(Ia(n)))
              return;
        }
        u = e.createElement("link"), kl(u, "link", l), Gl(u), e.head.appendChild(u);
      }
    }
  }
  function Ky(l, t, e) {
    be.S(l, t, e);
    var u = ua;
    if (u && l) {
      var a = zu(u).hoistableStyles, n = aa(l);
      t = t || "default";
      var i = a.get(n);
      if (!i) {
        var c = { loading: 0, preload: null };
        if (i = u.querySelector(
          ka(n)
        ))
          c.loading = 5;
        else {
          l = X(
            { rel: "stylesheet", href: l, "data-precedence": t },
            e
          ), (e = Rt.get(n)) && rs(l, e);
          var f = i = u.createElement("link");
          Gl(f), kl(f, "link", l), f._p = new Promise(function(m, g) {
            f.onload = m, f.onerror = g;
          }), f.addEventListener("load", function() {
            c.loading |= 1;
          }), f.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, Ni(i, t, u);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: c
        }, a.set(n, i);
      }
    }
  }
  function Jy(l, t) {
    be.X(l, t);
    var e = ua;
    if (e && l) {
      var u = zu(e).hoistableScripts, a = na(l), n = u.get(a);
      n || (n = e.querySelector(Ia(a)), n || (l = X({ src: l, async: !0 }, t), (t = Rt.get(a)) && ds(l, t), n = e.createElement("script"), Gl(n), kl(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, u.set(a, n));
    }
  }
  function wy(l, t) {
    be.M(l, t);
    var e = ua;
    if (e && l) {
      var u = zu(e).hoistableScripts, a = na(l), n = u.get(a);
      n || (n = e.querySelector(Ia(a)), n || (l = X({ src: l, async: !0, type: "module" }, t), (t = Rt.get(a)) && ds(l, t), n = e.createElement("script"), Gl(n), kl(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, u.set(a, n));
    }
  }
  function Rm(l, t, e, u) {
    var a = (a = Te.current) ? $a(a) : null;
    if (!a) throw Error(h(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = aa(e.href), t = zu(
          a
        ).hoistableStyles, u = t.get(e), u || (u = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, u)), u) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          l = aa(e.href);
          var n = zu(
            a
          ).hoistableStyles, i = n.get(l);
          if (i || (a = a.ownerDocument || a, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, i), (n = a.querySelector(
            ka(l)
          )) ? n._p || (i.instance = n, i.state.loading = 5) : (n = Rt.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, Rt.set(l, n)), Fy(
            a,
            l,
            n,
            i.state
          ))), t && u === null)
            throw Error(h(528, ""));
          return i;
        }
        if (t && u !== null)
          throw Error(h(529, ""));
        return null;
      case "script":
        return t = e.async, e = e.src, typeof e == "string" && t && typeof t != "function" && typeof t != "symbol" ? (e = na(e), t = zu(
          a
        ).hoistableScripts, u = t.get(e), u || (u = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, u)), u) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(h(444, l));
    }
  }
  function aa(l) {
    return 'href="' + Nt(l) + '"';
  }
  function ka(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function jm(l) {
    return X({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function Fy(l, t, e, u) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[vn] !== !0) {
        u.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[vn] = !0, t.onload = t.onerror = Ls.bind(null, t), kl(t, "link", e), Gl(t), l.head.appendChild(t);
    u.preload = t, t.addEventListener("load", function() {
      return u.loading |= 1;
    }), t.addEventListener("error", function() {
      return u.loading |= 2;
    });
  }
  function na(l) {
    return '[src="' + Nt(l) + '"]';
  }
  function Ia(l) {
    return "script[async]" + l;
  }
  function Hm(l, t, e) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var u = l.querySelector(
            'style[data-href~="' + Nt(e.href) + '"]'
          );
          if (u)
            return t.instance = u, Gl(u), u;
          var a = X({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return u = (l.ownerDocument || l).createElement(
            "style"
          ), Gl(u), kl(u, "style", a), Ni(u, e.precedence, l), t.instance = u;
        case "stylesheet":
          a = aa(e.href);
          var n = l.querySelector(
            ka(a)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Gl(n), n;
          u = jm(e), (a = Rt.get(a)) && rs(u, a), n = (l.ownerDocument || l).createElement("link"), Gl(n);
          var i = n;
          return i._p = new Promise(function(c, f) {
            i.onload = c, i.onerror = f;
          }), kl(n, "link", u), t.state.loading |= 4, Ni(n, e.precedence, l), t.instance = n;
        case "script":
          return n = na(e.src), (a = l.querySelector(
            Ia(n)
          )) ? (t.instance = a, Gl(a), a) : (u = e, (a = Rt.get(n)) && (u = X({}, e), ds(u, a)), l = l.ownerDocument || l, a = l.createElement("script"), Gl(a), kl(a, "link", u), l.head.appendChild(a), t.instance = a);
        case "void":
          return null;
        default:
          throw Error(h(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (u = t.instance, t.state.loading |= 4, Ni(u, e.precedence, l));
    return t.instance;
  }
  function Ni(l, t, e) {
    for (var u = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), a = u.length ? u[u.length - 1] : null, n = a, i = 0; i < u.length; i++) {
      var c = u[i];
      if (c.dataset.precedence === t) n = c;
      else if (n !== a) break;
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
  function qm(l, t, e) {
    if (Ai === null) {
      var u = /* @__PURE__ */ new Map(), a = Ai = /* @__PURE__ */ new Map();
      a.set(e, u);
    } else
      a = Ai, u = a.get(e), u || (u = /* @__PURE__ */ new Map(), a.set(e, u));
    if (u.has(l)) return u;
    for (u.set(l, null), e = e.getElementsByTagName(l), a = 0; a < e.length; a++) {
      var n = e[a];
      if (!(n[ma] || n[Jl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = n.getAttribute(t) || "";
        i = l + i;
        var c = u.get(i);
        c ? c.push(n) : u.set(i, [n]);
      }
    }
    return u;
  }
  function ms(l, t, e) {
    l = l.ownerDocument || l, l.head.insertBefore(
      e,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function Wy(l, t, e) {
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
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += Gm(t), l.suspenseyImages.push(t)), l = Iy.bind(l), t.decode().then(l, l));
  }
  function $y(l, t, e, u) {
    if (e.type === "stylesheet" && (typeof u.media != "string" || matchMedia(u.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var a = aa(u.href), n = t.querySelector(
          ka(a)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = Pa.bind(l), t.then(l, l)), e.state.loading |= 4, e.instance = n, Gl(n);
          return;
        }
        n = t.ownerDocument || t, u = jm(u), (a = Rt.get(a)) && rs(u, a), n = n.createElement("link"), Gl(n);
        var i = n;
        i._p = new Promise(function(c, f) {
          i.onload = c, i.onerror = f;
        }), kl(n, "link", u), e.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(e, t), (t = e.state.preload) && (e.state.loading & 3) === 0 && (l.count++, e = Pa.bind(l), t.addEventListener("load", e), t.addEventListener("error", e));
    }
  }
  var Di = 0;
  function ky(l, t) {
    return l.stylesheets && l.count === 0 && Mi(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(e) {
      var u = setTimeout(function() {
        if (l.stylesheets && Mi(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Di === 0 && (Di = 62500 * yy());
      var a = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Mi(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > Di ? 50 : 800) + t
      );
      return l.unsuspend = e, function() {
        l.unsuspend = null, clearTimeout(u), clearTimeout(a);
      };
    } : null;
  }
  function Qm(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Mi(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function Pa() {
    this.count--, Qm(this);
  }
  function Iy() {
    this.imgCount--, Qm(this);
  }
  var pi = null;
  function Mi(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, pi = /* @__PURE__ */ new Map(), t.forEach(Py, l), pi = null, Pa.call(l));
  }
  function Py(l, t) {
    if (!(t.state.loading & 4)) {
      var e = pi.get(l);
      if (e) var u = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), pi.set(l, e);
        for (var a = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < a.length; n++) {
          var i = a[n];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (e.set(i.dataset.precedence, i), u = i);
        }
        u && e.set(null, u);
      }
      a = t.instance, i = a.getAttribute("data-precedence"), n = e.get(i) || u, n === u && e.set(null, a), e.set(i, a), this.count++, u = Pa.bind(this), a.addEventListener("load", u), a.addEventListener("error", u), n ? n.parentNode.insertBefore(a, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(a, l.firstChild)), t.state.loading |= 4;
    }
  }
  var ia = {
    $$typeof: Cl,
    Provider: null,
    Consumer: null,
    _currentValue: ae,
    _currentValue2: ae,
    _threadCount: 0
  };
  function lh(l, t, e, u, a, n, i, c, f) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ji(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ji(0), this.hiddenUpdates = Ji(null), this.identifierPrefix = u, this.onUncaughtError = a, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = f, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Zm(l, t, e, u, a, n, i, c, f, m, g, E) {
    return l = new lh(
      l,
      t,
      e,
      i,
      f,
      m,
      g,
      E,
      c
    ), t = 1, n === !0 && (t |= 24), n = st(3, null, null, t), l.current = n, n.stateNode = l, t = Dc(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: u,
      isDehydrated: e,
      cache: t
    }, Uc(n), l;
  }
  function Vm(l) {
    return l ? (l = xu, l) : xu;
  }
  function Lm(l, t, e, u, a, n) {
    a = Vm(a), u.context === null ? u.context = a : u.pendingContext = a, u = Ue(t), u.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (u.callback = n), e = xe(l, u, t), e !== null && (mt(e, l, t), Ca(e, l, t));
  }
  function Km(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var e = l.retryLane;
      l.retryLane = e !== 0 && e < t ? e : t;
    }
  }
  function vs(l, t) {
    Km(l, t), (l = l.alternate) && Km(l, t);
  }
  function Jm(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = lu(l, 67108864);
      t !== null && mt(t, l, 67108864), vs(l, 67108864);
    }
  }
  function wm(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = _t();
      t = wi(t);
      var e = lu(l, t);
      e !== null && mt(e, l, t), vs(l, t);
    }
  }
  var ca = !0;
  function th(l, t, e, u) {
    var a = R.T;
    R.T = null;
    var n = Z.p;
    try {
      Z.p = 2, ys(l, t, e, u);
    } finally {
      Z.p = n, R.T = a;
    }
  }
  function eh(l, t, e, u) {
    var a = R.T;
    R.T = null;
    var n = Z.p;
    try {
      Z.p = 8, ys(l, t, e, u);
    } finally {
      Z.p = n, R.T = a;
    }
  }
  function ys(l, t, e, u) {
    if (ca) {
      var a = hs(u);
      if (a === null)
        $f(
          l,
          t,
          u,
          Ci,
          e
        ), Wm(l, u);
      else if (ah(
        a,
        l,
        t,
        e,
        u
      ))
        u.stopPropagation();
      else if (Wm(l, u), t & 4 && -1 < uh.indexOf(l)) {
        for (; a !== null; ) {
          var n = Eu(a);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var i = We(n.pendingLanes);
                  if (i !== 0) {
                    var c = n;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                      var f = 1 << 31 - ht(i);
                      c.entanglements[1] |= f, i &= ~f;
                    }
                    le(n), (rl & 6) === 0 && (yi = vt() + 500, Ja(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = lu(n, 2), c !== null && mt(c, n, 2), Si(), vs(n, 2);
            }
          if (n = hs(u), n === null && $f(
            l,
            t,
            u,
            Ci,
            e
          ), n === a) break;
          a = n;
        }
        a !== null && u.stopPropagation();
      } else
        $f(
          l,
          t,
          u,
          null,
          e
        );
    }
  }
  function hs(l) {
    return l = lc(l), gs(l);
  }
  var Ci = null;
  function gs(l) {
    if (Ci = null, l = $e(l), l !== null) {
      var t = ll(l);
      if (t === null) l = null;
      else {
        var e = t.tag;
        if (e === 13) {
          if (l = bl(t), l !== null) return l;
          l = null;
        } else if (e === 31) {
          if (l = cl(t), l !== null) return l;
          l = null;
        } else if (e === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return Ci = l, null;
  }
  function Fm(l) {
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
          case Rs:
            return 8;
          case sn:
          case h0:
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
  var Ss = !1, Le = null, Ke = null, Je = null, ln = /* @__PURE__ */ new Map(), tn = /* @__PURE__ */ new Map(), we = [], uh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Wm(l, t) {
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
        Je = null;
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
  function en(l, t, e, u, a, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: e,
      eventSystemFlags: u,
      nativeEvent: n,
      targetContainers: [a]
    }, t !== null && (t = Eu(t), t !== null && Jm(t)), l) : (l.eventSystemFlags |= u, t = l.targetContainers, a !== null && t.indexOf(a) === -1 && t.push(a), l);
  }
  function ah(l, t, e, u, a) {
    switch (t) {
      case "focusin":
        return Le = en(
          Le,
          l,
          t,
          e,
          u,
          a
        ), !0;
      case "dragenter":
        return Ke = en(
          Ke,
          l,
          t,
          e,
          u,
          a
        ), !0;
      case "mouseover":
        return Je = en(
          Je,
          l,
          t,
          e,
          u,
          a
        ), !0;
      case "pointerover":
        var n = a.pointerId;
        return ln.set(
          n,
          en(
            ln.get(n) || null,
            l,
            t,
            e,
            u,
            a
          )
        ), !0;
      case "gotpointercapture":
        return n = a.pointerId, tn.set(
          n,
          en(
            tn.get(n) || null,
            l,
            t,
            e,
            u,
            a
          )
        ), !0;
    }
    return !1;
  }
  function $m(l) {
    var t = $e(l.target);
    if (t !== null) {
      var e = ll(t);
      if (e !== null) {
        if (t = e.tag, t === 13) {
          if (t = bl(e), t !== null) {
            l.blockedOn = t, Qs(l.priority, function() {
              wm(e);
            });
            return;
          }
        } else if (t === 31) {
          if (t = cl(e), t !== null) {
            l.blockedOn = t, Qs(l.priority, function() {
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
  function Ui(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var e = hs(l.nativeEvent);
      if (e === null) {
        e = l.nativeEvent;
        var u = new e.constructor(
          e.type,
          e
        );
        Pi = u, e.target.dispatchEvent(u), Pi = null;
      } else
        return t = Eu(e), t !== null && Jm(t), l.blockedOn = e, !1;
      t.shift();
    }
    return !0;
  }
  function km(l, t, e) {
    Ui(l) && e.delete(t);
  }
  function nh() {
    Ss = !1, Le !== null && Ui(Le) && (Le = null), Ke !== null && Ui(Ke) && (Ke = null), Je !== null && Ui(Je) && (Je = null), ln.forEach(km), tn.forEach(km);
  }
  function xi(l, t) {
    l.blockedOn === t && (l.blockedOn = null, Ss || (Ss = !0, z.unstable_scheduleCallback(
      z.unstable_NormalPriority,
      nh
    )));
  }
  var Ri = null;
  function Im(l) {
    Ri !== l && (Ri = l, z.unstable_scheduleCallback(
      z.unstable_NormalPriority,
      function() {
        Ri === l && (Ri = null);
        for (var t = 0; t < l.length; t += 3) {
          var e = l[t], u = l[t + 1], a = l[t + 2];
          if (typeof u != "function") {
            if (gs(u || e) === null)
              continue;
            break;
          }
          var n = Eu(e);
          n !== null && (l.splice(t, 3), t -= 3, Ic(
            n,
            {
              pending: !0,
              data: a,
              method: e.method,
              action: u
            },
            u,
            a
          ));
        }
      }
    ));
  }
  function fa(l) {
    function t(f) {
      return xi(f, l);
    }
    Le !== null && xi(Le, l), Ke !== null && xi(Ke, l), Je !== null && xi(Je, l), ln.forEach(t), tn.forEach(t);
    for (var e = 0; e < we.length; e++) {
      var u = we[e];
      u.blockedOn === l && (u.blockedOn = null);
    }
    for (; 0 < we.length && (e = we[0], e.blockedOn === null); )
      $m(e), e.blockedOn === null && we.shift();
    if (e = (l.ownerDocument || l).$$reactFormReplay, e != null)
      for (u = 0; u < e.length; u += 3) {
        var a = e[u], n = e[u + 1], i = a[ft] || null;
        if (typeof n == "function")
          i || Im(e);
        else if (i) {
          var c = null;
          if (n && n.hasAttribute("formAction")) {
            if (a = n, i = n[ft] || null)
              c = i.formAction;
            else if (gs(a) !== null) continue;
          } else c = i.action;
          typeof c == "function" ? e[u + 1] = c : (e.splice(u, 3), u -= 3), Im(e);
        }
      }
  }
  function Pm() {
    function l(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(i) {
            return a = i;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      a !== null && (a(), a = null), u || setTimeout(e, 20);
    }
    function e() {
      if (!u && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var u = !1, a = null;
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(e, 100), function() {
        u = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), a !== null && (a(), a = null);
      };
    }
  }
  function bs(l) {
    this._internalRoot = l;
  }
  ji.prototype.render = bs.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(h(409));
    var e = t.current, u = _t();
    Lm(e, u, l, t, null, null);
  }, ji.prototype.unmount = bs.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      Lm(l.current, 2, null, l, null, null), Si(), t[Tu] = null;
    }
  };
  function ji(l) {
    this._internalRoot = l;
  }
  ji.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = Xs();
      l = { blockedOn: null, target: l, priority: t };
      for (var e = 0; e < we.length && t !== 0 && t < we[e].priority; e++) ;
      we.splice(e, 0, l), e === 0 && $m(l);
    }
  };
  var l0 = G.version;
  if (l0 !== "19.3.1")
    throw Error(
      h(
        527,
        l0,
        "19.3.1"
      )
    );
  Z.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(h(188)) : (l = Object.keys(l).join(","), Error(h(268, l)));
    return l = tl(t), l = l !== null ? A(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var ih = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: R,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Hi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Hi.isDisabled && Hi.supportsFiber)
      try {
        oa = Hi.inject(
          ih
        ), yt = Hi;
      } catch {
      }
  }
  return an.createRoot = function(l, t) {
    if (!L(l)) throw Error(h(299));
    var e = !1, u = "", a = Vr, n = Lr, i = Kr;
    return t != null && (t.unstable_strictMode === !0 && (e = !0), t.identifierPrefix !== void 0 && (u = t.identifierPrefix), t.onUncaughtError !== void 0 && (a = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = Zm(
      l,
      1,
      !1,
      null,
      null,
      e,
      u,
      null,
      a,
      n,
      i,
      Pm
    ), l[Tu] = t.current, Wf(l), new bs(t);
  }, an.hydrateRoot = function(l, t, e) {
    if (!L(l)) throw Error(h(299));
    var u = !1, a = "", n = Vr, i = Lr, c = Kr, f = null;
    return e != null && (e.unstable_strictMode === !0 && (u = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (c = e.onRecoverableError), e.formState !== void 0 && (f = e.formState)), t = Zm(
      l,
      1,
      !0,
      t,
      e ?? null,
      u,
      a,
      f,
      n,
      i,
      c,
      Pm
    ), t.context = Vm(null), e = t.current, u = _t(), u = wi(u), a = Ue(u), a.callback = null, xe(e, a, u), e = u, t.current.lanes = e, da(t, e), le(t), l[Tu] = t.current, Wf(l), new ji(t);
  }, an.version = "19.3.1", an;
}
var o0;
function hh() {
  if (o0) return zs.exports;
  o0 = 1;
  function z() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(z);
      } catch (G) {
        console.error(G);
      }
  }
  return z(), zs.exports = yh(), zs.exports;
}
var gh = hh();
const r0 = {
  work: "Work",
  supplies: "Supplies",
  hotel: "Hotel",
  food: "Food",
  gas: "Gas",
  place: "Other place"
}, qi = () => ({
  id: "",
  name: "",
  color: "#159d91",
  contact: "",
  notes: "",
  timelineCategory: "work",
  timelineContext: "work",
  timelineAliases: [],
  timelineLocations: [],
  businessProfiles: []
});
function Yi(z) {
  const G = Math.round(z / 60);
  return G >= 60 ? Math.floor(G / 60) + "h " + G % 60 + "m" : G + "m";
}
const ps = (z) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(z), Ms = (z, ...G) => G.join(" ").toLowerCase().includes(z.trim().toLowerCase()), As = (z) => !z || window.confirm("Discard your unsaved customer changes?");
function Sh({ visits: z, host: G }) {
  const [H, h] = Ml.useState(""), [L, ll] = Ml.useState("newest"), bl = new Intl.DateTimeFormat(void 0, {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: G.timeZone
  }), cl = z.filter((U) => Ms(H, U.day, U.address, U.name)).sort(
    (U, tl) => L === "longest" ? (tl.seconds || 0) - (U.seconds || 0) : (L === "oldest" ? 1 : -1) * (Date.parse(U.time) - Date.parse(tl.time))
  );
  return /* @__PURE__ */ S.jsxs("section", { className: "box", children: [
    /* @__PURE__ */ S.jsx("h3", { children: "Trip history" }),
    /* @__PURE__ */ S.jsxs("p", { children: [
      z.filter((U) => U.side === "end").length,
      " arrivals ·",
      " ",
      Yi(z.reduce((U, tl) => U + (tl.seconds || 0), 0)),
      " estimated on site"
    ] }),
    /* @__PURE__ */ S.jsxs("div", { className: "controls", children: [
      /* @__PURE__ */ S.jsx(
        "input",
        {
          "aria-label": "Search history",
          type: "search",
          placeholder: "Address or date",
          value: H,
          onChange: (U) => h(U.target.value)
        }
      ),
      /* @__PURE__ */ S.jsxs(
        "select",
        {
          "aria-label": "Sort history",
          value: L,
          onChange: (U) => ll(U.target.value),
          children: [
            /* @__PURE__ */ S.jsx("option", { value: "newest", children: "Newest" }),
            /* @__PURE__ */ S.jsx("option", { value: "oldest", children: "Oldest" }),
            /* @__PURE__ */ S.jsx("option", { value: "longest", children: "Longest" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ S.jsxs("div", { className: "history", children: [
      cl.map((U, tl) => /* @__PURE__ */ S.jsxs(
        "button",
        {
          type: "button",
          className: "visit",
          onClick: () => G.navigate("timeline", { day: U.day }),
          children: [
            /* @__PURE__ */ S.jsx("strong", { children: bl.format(new Date(U.time)) }),
            /* @__PURE__ */ S.jsxs("span", { children: [
              U.side === "end" ? "Arrival" : "Departure",
              " ·",
              " ",
              U.via === "gps" ? "GPS" : "Name",
              U.seconds !== null ? " · " + Yi(U.seconds) : ""
            ] }),
            /* @__PURE__ */ S.jsx("small", { children: U.address })
          ]
        },
        U.time + tl
      )),
      !cl.length && /* @__PURE__ */ S.jsx("p", { children: "No matching trips." })
    ] }),
    /* @__PURE__ */ S.jsx("small", { children: "Times use nearby arrivals and departures up to 24 hours apart. Select an entry to open the day." })
  ] });
}
function bh({ data: z, host: G }) {
  const [H, h] = Ml.useState(""), [L, ll] = Ml.useState("visits"), [bl, cl] = Ml.useState("0"), [U, tl] = Ml.useState("all"), b = Ml.useMemo(() => {
    const N = new Map(z.customers.map(($) => [$.id, $])), w = /* @__PURE__ */ new Map();
    for (const $ of z.visits) {
      if ($.side !== "end") continue;
      const Ol = $.customer || $.address.toLowerCase() + ($.coords && (!$.address || $.name === $.address) ? $.coords.map((Yl) => Yl.toFixed(3)).join(",") : ""), W = N.get($.customer || "")?.timelineCategory || "unlinked", gl = w.get(Ol) || {
        visit: $,
        count: 0,
        total: 0,
        longest: 0,
        known: 0,
        category: W
      };
      gl.count++, gl.total += $.seconds || 0, gl.longest = Math.max(gl.longest, $.seconds || 0), $.seconds !== null && gl.known++, Date.parse($.time) > Date.parse(gl.visit.time) && (gl.visit = $), w.set(Ol, gl);
    }
    return Array.from(w.values());
  }, [z]).filter(
    (N) => Ms(H, N.visit.name, N.visit.address) && (U === "all" || U === N.category) && N.longest >= Number(bl) * 60
  ).sort(
    (N, w) => L === "recent" ? Date.parse(w.visit.time) - Date.parse(N.visit.time) : L === "name" ? N.visit.name.localeCompare(w.visit.name) : L === "longest" ? w.longest - N.longest : L === "total" ? w.total - N.total : w.count - N.count
  );
  return /* @__PURE__ */ S.jsxs("section", { className: "box", children: [
    /* @__PURE__ */ S.jsx("h2", { children: "Locations" }),
    /* @__PURE__ */ S.jsxs("p", { children: [
      b.length,
      " destinations · Grouped by customer or address. Time on site is estimated from consecutive trips."
    ] }),
    /* @__PURE__ */ S.jsxs("div", { className: "controls", children: [
      /* @__PURE__ */ S.jsx(
        "input",
        {
          type: "search",
          "aria-label": "Search locations",
          placeholder: "Find a customer or address",
          value: H,
          onChange: (N) => h(N.target.value)
        }
      ),
      /* @__PURE__ */ S.jsxs(
        "select",
        {
          value: U,
          "aria-label": "Category",
          onChange: (N) => tl(N.target.value),
          children: [
            /* @__PURE__ */ S.jsx("option", { value: "all", children: "All categories" }),
            /* @__PURE__ */ S.jsx("option", { value: "unlinked", children: "Unlinked" }),
            Object.entries(r0).map(([N, w]) => /* @__PURE__ */ S.jsx("option", { value: N, children: w }, N))
          ]
        }
      ),
      /* @__PURE__ */ S.jsx(
        "select",
        {
          value: L,
          "aria-label": "Sort locations",
          onChange: (N) => ll(N.target.value),
          children: Object.entries({
            visits: "Most visits",
            longest: "Longest stay",
            total: "Total time",
            recent: "Most recent",
            name: "Name"
          }).map(([N, w]) => /* @__PURE__ */ S.jsx("option", { value: N, children: w }, N))
        }
      ),
      /* @__PURE__ */ S.jsxs("label", { className: "inline", children: [
        "Min stay (min)",
        /* @__PURE__ */ S.jsx(
          "input",
          {
            "aria-label": "Minimum stay in minutes",
            type: "number",
            min: "0",
            value: bl,
            onChange: (N) => cl(N.target.value)
          }
        )
      ] })
    ] }),
    b.map(({ visit: N, count: w, total: $, longest: Ol, known: W }, gl) => /* @__PURE__ */ S.jsxs("article", { className: "destination", children: [
      /* @__PURE__ */ S.jsxs("div", { children: [
        /* @__PURE__ */ S.jsx("strong", { children: N.name }),
        /* @__PURE__ */ S.jsx("small", { children: N.address }),
        N.coords && /* @__PURE__ */ S.jsx(
          "a",
          {
            href: ps(N.coords.join(",")),
            target: "_blank",
            rel: "noreferrer",
            children: "Map ↗"
          }
        )
      ] }),
      /* @__PURE__ */ S.jsxs("div", { children: [
        w,
        " ",
        w === 1 ? "arrival" : "arrivals",
        /* @__PURE__ */ S.jsx("small", { children: W ? Yi($) + " total · " + Yi(Ol) + " longest" : "Duration unknown" })
      ] }),
      /* @__PURE__ */ S.jsx("button", { onClick: () => G.navigate("timeline", { day: N.day }), children: N.day }),
      N.customer ? /* @__PURE__ */ S.jsx(
        "button",
        {
          onClick: () => G.navigate("customers", { id: N.customer }),
          children: "View customer"
        }
      ) : N.coords && N.via !== "home" && N.via !== "place" ? /* @__PURE__ */ S.jsx(
        "button",
        {
          onClick: () => G.navigate("customers", {
            coords: N.coords,
            address: N.address,
            name: N.business
          }),
          children: "Link customer"
        }
      ) : null
    ] }, gl)),
    !b.length && /* @__PURE__ */ S.jsx("p", { children: "No destinations match these filters." })
  ] });
}
function Th({ p: z }) {
  const G = (H) => /^https?:\/\//i.test(H);
  return /* @__PURE__ */ S.jsxs("article", { children: [
    /* @__PURE__ */ S.jsx("strong", { children: z.name }),
    /* @__PURE__ */ S.jsx("small", { children: z.category }),
    /* @__PURE__ */ S.jsxs(
      "a",
      {
        href: G(z.mapsUrl) ? z.mapsUrl : ps(z.address || z.name),
        rel: "noreferrer",
        target: "_blank",
        children: [
          z.address || "View in Maps",
          " ↗"
        ]
      }
    ),
    z.phone && /* @__PURE__ */ S.jsx("a", { href: "tel:" + z.phone.replace(/[^0-9+]/g, ""), children: z.phone }),
    G(z.website) && /* @__PURE__ */ S.jsx("a", { href: z.website, rel: "noreferrer", target: "_blank", children: "Website ↗" }),
    z.currentHours && /* @__PURE__ */ S.jsxs("small", { children: [
      "Saved hours · ",
      z.currentHours
    ] })
  ] });
}
function Eh({ pins: z, set: G }) {
  return /* @__PURE__ */ S.jsxs("section", { className: "rules", children: [
    /* @__PURE__ */ S.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ S.jsx("h3", { children: "GPS pins" }),
      /* @__PURE__ */ S.jsx(
        "button",
        {
          type: "button",
          onClick: () => G([...z, { latitude: NaN, longitude: NaN, radiusMeters: 150 }]),
          children: "+ Add pin"
        }
      )
    ] }),
    /* @__PURE__ */ S.jsx("p", { children: "Use one pin per building or lot. Smaller circles help separate neighboring sites." }),
    z.map((H, h) => /* @__PURE__ */ S.jsxs("div", { className: "pin", children: [
      ["latitude", "longitude", "radiusMeters"].map((L, ll) => /* @__PURE__ */ S.jsxs("label", { children: [
        ["Latitude", "Longitude", "Radius (m)"][ll],
        /* @__PURE__ */ S.jsx(
          "input",
          {
            required: !0,
            type: "number",
            step: "any",
            min: [-90, -180, 1][ll],
            max: [90, 180, 5e3][ll],
            value: Number.isFinite(H[L]) ? H[L] : "",
            onChange: (bl) => G(
              z.map(
                (cl, U) => U === h ? { ...cl, [L]: bl.target.valueAsNumber } : cl
              )
            )
          }
        )
      ] }, L)),
      /* @__PURE__ */ S.jsxs("div", { className: "row", children: [
        Number.isFinite(H.latitude) && Number.isFinite(H.longitude) && /* @__PURE__ */ S.jsx(
          "a",
          {
            target: "_blank",
            rel: "noreferrer",
            href: ps(H.latitude + "," + H.longitude),
            children: "Map ↗"
          }
        ),
        /* @__PURE__ */ S.jsx(
          "button",
          {
            type: "button",
            "aria-label": "Remove pin " + (h + 1),
            onClick: () => G(z.filter((L, ll) => ll !== h)),
            children: "Remove"
          }
        )
      ] })
    ] }, h))
  ] });
}
function zh({
  record: z,
  change: G,
  save: H,
  remove: h,
  busy: L,
  dirty: ll,
  cancel: bl
}) {
  const cl = (A) => G({ ...z, ...A }), [U, tl] = Ml.useState(!1);
  return /* @__PURE__ */ S.jsx(
    "form",
    {
      className: "box record",
      onSubmit: (A) => {
        A.preventDefault(), !L && !U && H();
      },
      children: /* @__PURE__ */ S.jsxs("fieldset", { disabled: L, children: [
        /* @__PURE__ */ S.jsxs("div", { className: "row", children: [
          /* @__PURE__ */ S.jsx("span", { className: "eyebrow", children: z.id ? "Customer record" : "New customer" }),
          ll && /* @__PURE__ */ S.jsx("small", { children: "Unsaved changes" })
        ] }),
        /* @__PURE__ */ S.jsx("h2", { children: z.name || "Add customer" }),
        /* @__PURE__ */ S.jsxs("div", { className: "identity", children: [
          /* @__PURE__ */ S.jsxs("label", { children: [
            "Color",
            /* @__PURE__ */ S.jsx(
              "input",
              {
                type: "color",
                value: z.color,
                onChange: (A) => cl({ color: A.target.value })
              }
            )
          ] }),
          /* @__PURE__ */ S.jsxs("label", { children: [
            "Customer name",
            /* @__PURE__ */ S.jsx(
              "input",
              {
                required: !0,
                maxLength: 200,
                value: z.name,
                onChange: (A) => cl({ name: A.target.value })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ S.jsxs("label", { children: [
          "Contact",
          /* @__PURE__ */ S.jsx(
            "input",
            {
              value: z.contact,
              placeholder: "Phone or email",
              maxLength: 500,
              onChange: (A) => cl({ contact: A.target.value })
            }
          )
        ] }),
        /* @__PURE__ */ S.jsxs("div", { className: "pair", children: [
          /* @__PURE__ */ S.jsxs("label", { children: [
            "Category",
            /* @__PURE__ */ S.jsx(
              "select",
              {
                value: z.timelineCategory,
                onChange: (A) => cl({ timelineCategory: A.target.value }),
                children: Object.entries(r0).map(([A, b]) => /* @__PURE__ */ S.jsx("option", { value: A, children: b }, A))
              }
            )
          ] }),
          /* @__PURE__ */ S.jsxs("label", { children: [
            "Lane",
            /* @__PURE__ */ S.jsxs(
              "select",
              {
                value: z.timelineContext,
                onChange: (A) => cl({ timelineContext: A.target.value }),
                children: [
                  /* @__PURE__ */ S.jsx("option", { value: "work", children: "Work" }),
                  /* @__PURE__ */ S.jsx("option", { value: "personal", children: "Personal" })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ S.jsx(
          Eh,
          {
            pins: z.timelineLocations,
            set: (A) => cl({ timelineLocations: A })
          }
        ),
        /* @__PURE__ */ S.jsxs("label", { children: [
          "Exact location names",
          /* @__PURE__ */ S.jsx(
            "textarea",
            {
              rows: 3,
              placeholder: "One alias per line",
              value: z.timelineAliases.join(`
`),
              onChange: (A) => cl({ timelineAliases: A.target.value.split(`
`) })
            }
          )
        ] }),
        /* @__PURE__ */ S.jsx("small", { children: "Aliases apply across all trips. Avoid generic names shared by several sites. A different business name is protected from GPS matches." }),
        /* @__PURE__ */ S.jsxs("label", { children: [
          "Notes",
          /* @__PURE__ */ S.jsx(
            "textarea",
            {
              rows: 3,
              maxLength: 1e4,
              value: z.notes,
              onChange: (A) => cl({ notes: A.target.value })
            }
          )
        ] }),
        z.businessProfiles.length > 0 && /* @__PURE__ */ S.jsxs("details", { children: [
          /* @__PURE__ */ S.jsxs("summary", { children: [
            "Saved business details (",
            z.businessProfiles.length,
            ")"
          ] }),
          z.businessProfiles.map((A, b) => /* @__PURE__ */ S.jsx(Th, { p: A }, b))
        ] }),
        U ? /* @__PURE__ */ S.jsxs("section", { className: "confirm", role: "alert", children: [
          /* @__PURE__ */ S.jsxs("strong", { children: [
            "Delete ",
            z.name,
            "?"
          ] }),
          /* @__PURE__ */ S.jsx("p", { children: "This removes the customer and matching rules. Archived trips and addresses will be kept." }),
          /* @__PURE__ */ S.jsxs("div", { className: "controls", children: [
            /* @__PURE__ */ S.jsx("button", { type: "button", onClick: () => tl(!1), children: "Keep customer" }),
            /* @__PURE__ */ S.jsx("button", { type: "button", className: "danger", onClick: h, children: "Confirm deletion" })
          ] })
        ] }) : /* @__PURE__ */ S.jsxs("div", { className: "controls", children: [
          /* @__PURE__ */ S.jsx(
            "button",
            {
              className: "primary",
              disabled: !ll || !z.name.trim(),
              type: "submit",
              children: z.id ? "Save changes" : "Add customer"
            }
          ),
          ll && /* @__PURE__ */ S.jsx("button", { type: "button", onClick: bl, children: "Discard" }),
          z.id && /* @__PURE__ */ S.jsx(
            "button",
            {
              type: "button",
              className: "danger",
              onClick: () => tl(!0),
              children: "Delete customer"
            }
          )
        ] })
      ] })
    }
  );
}
const _h = ".sunrise{--ink: var(--primary-text-color, #152e3b);--muted: var(--secondary-text-color, #465b67);--surface: var(--tl-card, #fff);--accent: var(--tl-accent, #086965);--line: var(--tl-line, #ccd9da);--wash: color-mix(in srgb, var(--accent) 8%, var(--surface));font-size:14px;line-height:1.45;color:var(--ink);container-type:inline-size}.sunrise *{box-sizing:border-box;min-width:0}.sunrise h2,.sunrise h3,.sunrise p{margin:0}.sunrise h2{letter-spacing:-.035em;font-size:1.4rem;line-height:1.22;overflow-wrap:anywhere}.sunrise h3{font-size:1rem;font-weight:650}.sunrise small,.sunrise p{display:block;color:var(--muted);overflow-wrap:anywhere}.sunrise small{font-size:.79rem}.sunrise [role=alert]{color:var(--error-color, #b43b33)}.sunrise .feedback{position:sticky;top:.25rem;background:var(--surface);padding:1rem;z-index:1;border-left:4px solid currentColor;margin-bottom:.75rem}.sunrise .workspace{display:grid;gap:1rem;align-items:start;grid-template-columns:minmax(16rem,.92fr) minmax(23rem,1.46fr) minmax(15rem,1fr)}.sunrise .box{display:grid;gap:.8rem;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:clamp(.85rem,1.5cqw,1.25rem);margin:0 0 .9rem}.sunrise .record{background:linear-gradient(160deg,var(--wash),transparent 12rem),var(--surface)}.sunrise .eyebrow{font-size:.72rem;font-weight:700;letter-spacing:.11em;text-transform:uppercase;color:var(--muted)}.sunrise .controls,.sunrise .row,.sunrise .inline{display:flex;align-items:center;flex-wrap:wrap;gap:.5rem}.sunrise .row{justify-content:space-between}.sunrise .controls>input{flex:1 1 9rem}.sunrise .inline input{width:5.5rem}.sunrise .inline input[type=checkbox]{width:1rem;height:1rem;min-height:1rem;accent-color:var(--accent);margin:0}.sunrise label{display:grid;gap:.3rem;font-size:.85rem;font-weight:550}.sunrise fieldset{padding:0;margin:0;border:0;display:grid;gap:.85rem}.sunrise input,.sunrise textarea,.sunrise button,.sunrise select{font:inherit;font-weight:400;color:inherit;max-width:100%;border-radius:9px;background-color:var(--surface);border:1px solid var(--line);min-height:40px;padding:.5rem .62rem}.sunrise textarea{resize:vertical}.sunrise input[type=file]{width:100%}.sunrise input[type=color]{padding:.18rem;width:3rem}.sunrise button{cursor:pointer;font-weight:550;justify-content:center}.sunrise button:disabled{opacity:.6;cursor:default}.sunrise button:hover:not(:disabled),.sunrise button[aria-pressed=true]{background:var(--wash);border-color:var(--accent)}.sunrise button.primary:not(:disabled){background:var(--accent);color:var(--text-primary-color, #fff);border-color:transparent}.sunrise button.primary:hover:not(:disabled){filter:brightness(1.1)}.sunrise button.danger{color:var(--error-color, #af2828)}.sunrise :focus-visible{outline:2px solid var(--accent);outline-offset:2px}.sunrise a,.sunrise summary{color:var(--accent);text-decoration:underline;text-underline-offset:3px;display:block;overflow-wrap:anywhere}.sunrise summary{cursor:pointer;display:list-item}.sunrise .list,.sunrise .history{display:grid;grid-auto-rows:max-content;align-content:start;gap:.3rem;max-height:57vh;overflow-y:auto;padding:.25rem;scrollbar-width:thin}.sunrise .person{display:grid;grid-template-columns:.45rem 1fr auto;align-items:center;text-align:left;gap:.65rem;border-color:transparent;padding:.7rem .45rem}.sunrise .person i{border-radius:4px;width:.35rem;height:1.9rem}.sunrise .person b{font-variant-numeric:tabular-nums;border-radius:7px;background:var(--wash);font-weight:600;padding:.12rem .4rem}.sunrise strong{font-weight:630;overflow-wrap:anywhere}.sunrise .identity,.sunrise .pair,.sunrise .pin{display:grid;grid-template-columns:auto 1fr;gap:.65rem;align-items:end}.sunrise .pair{grid-template-columns:1fr 1fr}.sunrise .pin{grid-template-columns:1fr 1fr .75fr;border-top:1px solid var(--line);margin-top:.7rem;padding-top:.65rem;font-variant-numeric:tabular-nums}.sunrise .pin .row{grid-column:1/-1}.sunrise .pin input{padding:.4rem;font-size:.8rem;width:100%}.sunrise .rules,.sunrise .confirm{background:var(--wash);border-radius:12px;padding:.9rem;display:grid;gap:.4rem}.sunrise .visit{display:grid;text-align:left;justify-content:stretch;gap:.2rem;padding:.75rem;border-color:transparent;border-bottom-color:var(--line)}.sunrise .visit span{font-size:.8rem}.sunrise article{border-top:1px solid var(--line);padding:.8rem 0;display:grid;gap:.4rem}.sunrise .destination{grid-template-columns:1.7fr 1fr 8rem 9rem;gap:1rem;align-items:center}@container (max-width: 990px){.sunrise .workspace{grid-template-columns:minmax(15rem,.8fr) minmax(22rem,1.2fr)}.sunrise .workspace>.box:last-child:not(.directory){grid-column:2}}@container (max-width: 680px){.sunrise .workspace{display:block}.sunrise .list{max-height:15rem}.sunrise .destination,.sunrise .pin{grid-template-columns:1fr 1fr}.sunrise .pin .row{grid-column:2}.sunrise .box{padding:.8rem}}";
function Oh({ host: z, guard: G }) {
  const [H, h] = Ml.useState(), [L, ll] = Ml.useState(""), [bl, cl] = Ml.useState(!1), [U, tl] = Ml.useState(), [A, b] = Ml.useState(!1), [N, w] = Ml.useState(""), [$, Ol] = Ml.useState(""), [W, gl] = Ml.useState(
    z.target?.coords ? z.target : void 0
  ), [Yl, te] = Ml.useState(""), [it, Pl] = Ml.useState(), Vl = Ml.useRef(null), X = H?.customers ?? [], k = X.find((_) => _.id === U?.id), Ll = !!U && JSON.stringify(U) !== JSON.stringify(k || qi());
  G.dirty = Ll;
  const ct = Ml.useMemo(() => {
    const _ = /* @__PURE__ */ new Map();
    for (const C of H?.visits || [])
      C.customer && _.set(C.customer, (_.get(C.customer) || 0) + 1);
    return _;
  }, [H]);
  function tt(_) {
    A || !As(Ll) || (tl(_), w(""), Ol(""), Pl(void 0), _ && requestAnimationFrame(
      () => Vl.current?.scrollIntoView({ block: "nearest" })
    ));
  }
  async function Hl(_ = "list", C) {
    if (!G.busy) {
      b(!0), G.busy = !0, w(""), Ol("");
      try {
        const Q = await z.command({
          action: _,
          ...H ? { revision: H.revision, payload: C } : {}
        });
        if (h(Q), _ === "list")
          tl(
            Q.customers.find((el) => el.id === z.target?.id) ?? (W ? void 0 : Q.customers[0])
          );
        else {
          const el = _ === "save" ? Q.customers.find(
            (Bl) => Bl.id === (U?.id || Q.customers.at(-1)?.id)
          ) : Q.customers[0];
          tl(el), Pl(void 0), ll(""), cl(!1), gl(void 0), Ol(
            _ === "save" ? "Saved. Timeline names updated." : _ === "delete" ? "Customer deleted. Trips preserved." : Q.customers.length - X.length + " customers added. Existing records kept."
          );
        }
      } catch (Q) {
        w(Q.message || "Unable to load the customer directory.");
      } finally {
        G.busy = !1, b(!1);
      }
    }
  }
  Ml.useEffect(() => {
    Hl();
    const _ = (C) => {
      (G.dirty || G.busy) && (C.preventDefault(), C.returnValue = !0);
    };
    return window.addEventListener("beforeunload", _), () => window.removeEventListener("beforeunload", _);
  }, []);
  async function Qt(_) {
    if (_)
      try {
        if (_.size > 4e6) throw Error();
        const C = JSON.parse(await _.text()).customers;
        if (!Array.isArray(C) || !C.length || !C.every((Q) => typeof Q?.name == "string"))
          throw Error();
        Pl(C), w("");
      } catch {
        w("Choose a customer-only JSON export up to 4 MB.");
      }
  }
  function ee() {
    const _ = document.createElement("a");
    _.download = "Sunrise-customers.json", _.href = URL.createObjectURL(
      new Blob([JSON.stringify({ customers: X }, null, 2)], {
        type: "application/json"
      })
    ), _.click(), setTimeout(() => URL.revokeObjectURL(_.href), 3e3);
  }
  function Cl() {
    if (!W?.coords || !As(Ll)) return;
    const [_, C] = W.coords, Q = X.find((ue) => ue.id === Yl) ?? qi(), el = { latitude: _, longitude: C, radiusMeters: 100 }, Bl = W.name || "", jt = Bl && !Q.timelineAliases.includes(Bl) ? [...Q.timelineAliases, Bl] : Q.timelineAliases;
    tl({
      ...Q,
      name: Q.name || Bl,
      timelineAliases: jt,
      timelineLocations: [...Q.timelineLocations, el]
    }), gl(void 0), Pl(void 0), requestAnimationFrame(
      () => Vl.current?.scrollIntoView({ block: "nearest" })
    );
  }
  if (!H)
    return N ? /* @__PURE__ */ S.jsxs("p", { role: "alert", children: [
      N,
      " ",
      /* @__PURE__ */ S.jsx("button", { onClick: () => Hl(), children: "Retry" })
    ] }) : /* @__PURE__ */ S.jsx("p", { role: "status", children: "Reading trip history…" });
  if (z.section === "locations")
    return /* @__PURE__ */ S.jsx(bh, { data: H, host: z });
  const p = X.filter((_) => !bl || _.timelineLocations.length === 0).filter((_) => Ms(L, _.name, _.contact, _.notes, ..._.timelineAliases)).sort((_, C) => _.name.localeCompare(C.name));
  return /* @__PURE__ */ S.jsxs(S.Fragment, { children: [
    N && /* @__PURE__ */ S.jsx("p", { className: "feedback", role: "alert", children: N }),
    $ && /* @__PURE__ */ S.jsx("p", { className: "feedback", role: "status", children: $ }),
    W && /* @__PURE__ */ S.jsxs("section", { className: "box", children: [
      /* @__PURE__ */ S.jsx("h3", { children: "Link this stop" }),
      /* @__PURE__ */ S.jsxs("p", { children: [
        W.address,
        " · ",
        W.coords?.join(", ")
      ] }),
      /* @__PURE__ */ S.jsxs("div", { className: "controls", children: [
        /* @__PURE__ */ S.jsxs(
          "select",
          {
            value: Yl,
            "aria-label": "Link to customer",
            onChange: (_) => te(_.target.value),
            children: [
              /* @__PURE__ */ S.jsx("option", { value: "", children: "New customer" }),
              X.map((_) => /* @__PURE__ */ S.jsx("option", { value: _.id, children: _.name }, _.id))
            ]
          }
        ),
        /* @__PURE__ */ S.jsx("button", { className: "primary", onClick: Cl, children: "Review matching rules" }),
        /* @__PURE__ */ S.jsx("button", { onClick: () => gl(void 0), children: "Cancel" })
      ] })
    ] }),
    /* @__PURE__ */ S.jsxs("div", { className: "workspace", children: [
      /* @__PURE__ */ S.jsxs("section", { className: "box directory", children: [
        /* @__PURE__ */ S.jsxs("div", { className: "row", children: [
          /* @__PURE__ */ S.jsx("h2", { children: "Customers" }),
          /* @__PURE__ */ S.jsx(
            "button",
            {
              disabled: A,
              className: "primary",
              onClick: () => tt(qi()),
              children: "+ New"
            }
          )
        ] }),
        /* @__PURE__ */ S.jsxs("p", { children: [
          X.length,
          " records ·",
          " ",
          X.filter((_) => !_.timelineLocations.length).length,
          " ",
          "without GPS pins"
        ] }),
        /* @__PURE__ */ S.jsxs("label", { className: "inline", children: [
          /* @__PURE__ */ S.jsx(
            "input",
            {
              type: "checkbox",
              checked: bl,
              onChange: (_) => cl(_.target.checked)
            }
          ),
          "Only customers without GPS pins"
        ] }),
        /* @__PURE__ */ S.jsx(
          "input",
          {
            "aria-label": "Search customers",
            type: "search",
            placeholder: "Name, alias or contact",
            value: L,
            onChange: (_) => ll(_.target.value)
          }
        ),
        /* @__PURE__ */ S.jsxs("div", { className: "list", children: [
          p.map((_) => /* @__PURE__ */ S.jsxs(
            "button",
            {
              disabled: A,
              className: "person",
              "aria-pressed": U?.id === _.id,
              onClick: () => tt(_),
              children: [
                /* @__PURE__ */ S.jsx("i", { style: { backgroundColor: _.color } }),
                /* @__PURE__ */ S.jsxs("span", { children: [
                  /* @__PURE__ */ S.jsx("strong", { children: _.name }),
                  /* @__PURE__ */ S.jsx("small", { children: _.timelineLocations.length ? _.timelineLocations.length + " GPS · " + _.timelineAliases.length + (_.timelineAliases.length === 1 ? " alias" : " aliases") : "No GPS pin" })
                ] }),
                /* @__PURE__ */ S.jsx("b", { title: "Linked entries", children: ct.get(_.id) || 0 })
              ]
            },
            _.id
          )),
          !p.length && /* @__PURE__ */ S.jsx("p", { children: X.length ? "No customers match." : "Import your directory or create your first customer." })
        ] }),
        /* @__PURE__ */ S.jsxs("div", { className: "controls", children: [
          /* @__PURE__ */ S.jsxs("label", { children: [
            "Import customers",
            /* @__PURE__ */ S.jsx(
              "input",
              {
                disabled: Ll || A,
                type: "file",
                accept: ".json,application/json",
                onChange: (_) => {
                  Qt(_.target.files?.[0]), _.target.value = "";
                }
              }
            )
          ] }),
          it && /* @__PURE__ */ S.jsxs(S.Fragment, { children: [
            /* @__PURE__ */ S.jsxs("p", { children: [
              "Import ",
              it.length,
              " records? Existing names and IDs will be skipped."
            ] }),
            /* @__PURE__ */ S.jsx(
              "button",
              {
                disabled: Ll || A,
                onClick: () => Hl("import", it),
                children: "Confirm import"
              }
            ),
            /* @__PURE__ */ S.jsx("button", { onClick: () => Pl(void 0), children: "Cancel" })
          ] }),
          !!X.length && /* @__PURE__ */ S.jsx("button", { disabled: A, onClick: ee, children: "Export saved customers" })
        ] })
      ] }),
      /* @__PURE__ */ S.jsx("div", { className: "editor", ref: Vl, children: U ? /* @__PURE__ */ S.jsx(
        zh,
        {
          record: U,
          change: tl,
          busy: A,
          dirty: Ll,
          cancel: () => tl(k ?? qi()),
          save: () => Hl("save", U),
          remove: () => Hl("delete", U.id)
        },
        U.id
      ) : /* @__PURE__ */ S.jsx("p", { children: "Select a customer or add one to connect stops across your timeline." }) }),
      k && /* @__PURE__ */ S.jsx(
        Sh,
        {
          host: z,
          visits: H.visits.filter((_) => _.customer === k.id)
        },
        k.id
      )
    ] })
  ] });
}
function Nh(z, G) {
  const H = gh.createRoot(z), h = { dirty: !1, busy: !1 };
  return H.render(
    /* @__PURE__ */ S.jsxs("div", { className: "sunrise", children: [
      /* @__PURE__ */ S.jsx("style", { children: _h }),
      /* @__PURE__ */ S.jsx(Oh, { host: G, guard: h })
    ] })
  ), {
    destroy: () => H.unmount(),
    canLeave: () => !h.busy && As(h.dirty)
  };
}
export {
  Nh as mount
};
